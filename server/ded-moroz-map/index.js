'use strict';
/*
  Общая карта домов «Письма Деду Морозу» (Human House).
  Yandex Cloud Function (Node.js 18+) + YDB Serverless. Данные хранятся в России.

  GET                                 → {n, houses:[{p,label,a,fl,t}]}  последние 200 видимых домов
  POST {op:'put', s, label, a, fl}    → сохранить или обновить свой дом
  POST {op:'del', s}                  → убрать свой дом с карты (снята галочка «Показать мой дом»)
  POST {op:'list', key}               → модерация: все дома, вместе со скрытыми
  POST {op:'hide'|'show', p, key}     → модерация: скрыть / вернуть дом по его публичному номеру p

  s — секрет браузера участника (случайная строка из localStorage). В базе лежит только его хеш (id),
  наружу отдаётся первые 16 знаков хеша (p). Зная p, чужой дом изменить или удалить нельзя.
  Тело POST — JSON с Content-Type: text/plain, чтобы браузер не делал предварительный запрос OPTIONS.

  Переменные окружения функции:
    YDB_ENDPOINT   grpcs://ydb.serverless.yandexcloud.net:2135
    YDB_DATABASE   /ru-central1/b1g…/etn…
    ADMIN_KEY      длинная случайная строка для модерации
    SALT           любая случайная строка (для хеша IP при ограничении частоты записей)
    ALLOW_ORIGINS  через запятую: https://humhouse.ru,https://doctortima.github.io
    STORE=memory   только для локальной проверки, без YDB
*/
const crypto = require('crypto');

// число вариантов ответа на каждый вопрос: с кем / чего не хватает / что важнее / спальни / площадь / новоселье
const OPTS = [4, 3, 3, 4, 4, 3];
const WHEN = 5;            // «Когда справляем новоселье?» — для менеджера, на общую карту не публикуем
const LIMIT = 200;         // сколько домов отдаём на карту
const PER_HOUR = 20;       // не больше стольких новых записей с одного IP за час

const sha = (x) => crypto.createHash('sha256').update(String(x)).digest('hex');
const pub = (id) => id.slice(0, 16);
// числа из YDB (Uint64) приходят как Long — приводим к обычным
const num = (x) => (x && typeof x === 'object' && typeof x.toNumber === 'function' ? x.toNumber() : Number(x) || 0);

/* ---------- подпись: чистим и не пускаем мат, ссылки и телефоны ---------- */
const LOOK = { a: 'а', e: 'е', o: 'о', p: 'р', c: 'с', y: 'у', x: 'х', k: 'к', m: 'м', t: 'т', h: 'н', b: 'б', z: 'з', '3': 'з', '0': 'о', '6': 'б', '@': 'а' };
// латиница транслитом: suka, huy, blyad…
const TR2 = { sh: 'ш', ch: 'ч', zh: 'ж', kh: 'х', ya: 'я', yu: 'ю', yo: 'ё', ts: 'ц' };
const TR1 = { a: 'а', b: 'б', v: 'в', g: 'г', d: 'д', e: 'е', z: 'з', i: 'и', j: 'й', k: 'к', l: 'л', m: 'м', n: 'н', o: 'о', p: 'п', r: 'р', s: 'с', t: 'т', u: 'у', f: 'ф', h: 'х', c: 'ц', x: 'кс', w: 'в', q: 'к' };
const translit = (s, y) => s.replace(/sh|ch|zh|kh|ya|yu|yo|ts/g, (m) => TR2[m]).replace(/[a-z]/g, (ch) => (ch === 'y' ? y : TR1[ch] || ch));
const BAD = [
  /(^|[^а-яё])(по|на|от|за|ни|до)?ху[йеёияю]/,
  /пи[зс]д/,
  /(^|[^а-яё])(за|до|на|по|у|вы|от|раз|рас|при|съ|из|об|под|недо|пере)?[её]б(а|у|л|н|ё|о|и|ы|т)/,
  /бл[яэ][дт]/, /(^|[^а-яё])бля(?![а-яё])/,
  /(^|[^а-яё])сук[аиу](?![а-яё])/,
  /муд[аи]к|мудил|мудо[зх]/,
  /пид[оа]р|педик|педр[иы]л/,
  /г[ао]нд[оа]н/, /залуп/, /шлюх/, /долб[оа][её]б/,
  /(^|[^а-яё])манд[ауеы](?![а-яё])/, /(^|[^а-яё])хер(?![а-яё])|хрен[оа]с/,
  /говн|дерьм|жоп[аеуы]/,
  /(^|[^а-яё])(fuck|shit|dick|cock|cunt|bitch|porn|sex|xxx)/,
];
function cleanLabel(v) {
  if (typeof v !== 'string') return '';
  let s = v.normalize('NFC').replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2066-\u2069]/g, '');
  s = s.replace(/[^\p{L}\p{N}\s.,\-–—!?«»"'()&+]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 40);
  if (!s) return '';
  const low = s.toLowerCase();
  if (/(https?:|www\.|\.(ru|рф|com|net|org|su)\b|@|\d{4,}|t\.me|vk\.com)/i.test(low)) return '';
  // похожие латинские буквы и цифры внутри русских слов («сyкa») — меняем на русские
  const fold = low.replace(/\S+/g, (w) => (/[а-яё]/.test(w) ? w.replace(/[aeopcyxkmthbz306@]/g, (ch) => LOOK[ch] || ch) : w));
  const vars = [fold, translit(low, 'ы'), translit(low, 'й')];
  for (const v of vars.slice()) vars.push(v.replace(/[^а-яёa-z]/g, ''));
  for (const re of BAD) if (vars.some((v) => re.test(v))) return '';
  return s;
}

function cleanAnswers(a) {
  if (!Array.isArray(a) || a.length !== OPTS.length) return null;
  const out = a.map((x, k) => (Number.isInteger(x) && x >= -1 && x < OPTS[k] ? x : -1));
  out[WHEN] = -1;
  return out;
}

/* ---------- хранилище ---------- */
let storePromise = null;
function getStore() {
  if (!storePromise) storePromise = process.env.STORE === 'memory' ? Promise.resolve(memoryStore()) : ydbStore();
  return storePromise;
}

function memoryStore() {
  const rows = new Map();
  return {
    async count(ip, since) { let c = 0; for (const r of rows.values()) if (r.ip === ip && r.t > since) c++; return c; },
    async put(r) { const old = rows.get(r.id); rows.set(r.id, { ...r, hidden: old ? old.hidden : false }); },
    async del(id) { rows.delete(id); },
    async setHidden(p, hidden) { let n = 0; for (const r of rows.values()) if (pub(r.id) === p) { r.hidden = hidden; n++; } return n; },
    async list(all) {
      const v = [...rows.values()].filter((r) => all || !r.hidden).sort((x, y) => y.t - x.t);
      return { n: v.length, rows: all ? v : v.slice(0, LIMIT) };
    },
  };
}

async function ydbStore() {
  const { Driver, MetadataAuthService, getCredentialsFromEnv, TypedValues, TypedData, TableDescription, Column, Types } = require('ydb-sdk');
  const authService = process.env.YDB_ACCESS_TOKEN_CREDENTIALS || process.env.YDB_SERVICE_ACCOUNT_KEY_FILE_CREDENTIALS
    ? getCredentialsFromEnv() : new MetadataAuthService();
  const driver = new Driver({ endpoint: process.env.YDB_ENDPOINT, database: process.env.YDB_DATABASE, authService });
  if (!(await driver.ready(10000))) throw new Error('YDB: нет соединения');
  const tc = driver.tableClient;
  const run = (q, params) => tc.withSession((s) => s.executeQuery(q, params || {}));
  const rowsOf = (res) => (res.resultSets[0] ? TypedData.createNativeObjects(res.resultSets[0]) : []);

  // таблица создаётся сама при первом запуске
  await tc.withSession(async (s) => {
    try { await s.describeTable('houses'); } catch (e) {
      await s.createTable('houses', new TableDescription()
        .withColumn(new Column('id', Types.optional(Types.UTF8)))
        .withColumn(new Column('label', Types.optional(Types.UTF8)))
        .withColumn(new Column('a', Types.optional(Types.UTF8)))
        .withColumn(new Column('fl', Types.optional(Types.UINT8)))
        .withColumn(new Column('t', Types.optional(Types.UINT64)))
        .withColumn(new Column('ip', Types.optional(Types.UTF8)))
        .withColumn(new Column('hidden', Types.optional(Types.BOOL)))
        .withPrimaryKey('id'));
    }
  });

  return {
    async count(ip, since) {
      const r = await run(`DECLARE $ip AS Utf8; DECLARE $since AS Uint64;
        SELECT COUNT(*) AS c FROM houses WHERE ip = $ip AND t > $since;`,
      { $ip: TypedValues.utf8(ip), $since: TypedValues.uint64(since) });
      const x = rowsOf(r)[0]; return x ? num(x.c) : 0;
    },
    async put(r) {
      // hidden не трогаем: если модератор скрыл дом, повторное сохранение его не вернёт
      await run(`DECLARE $id AS Utf8; DECLARE $label AS Utf8; DECLARE $a AS Utf8; DECLARE $fl AS Uint8; DECLARE $t AS Uint64; DECLARE $ip AS Utf8;
        UPSERT INTO houses (id, label, a, fl, t, ip) VALUES ($id, $label, $a, $fl, $t, $ip);`, {
        $id: TypedValues.utf8(r.id), $label: TypedValues.utf8(r.label), $a: TypedValues.utf8(JSON.stringify(r.a)),
        $fl: TypedValues.uint8(r.fl), $t: TypedValues.uint64(r.t), $ip: TypedValues.utf8(r.ip),
      });
    },
    async del(id) {
      await run('DECLARE $id AS Utf8; DELETE FROM houses WHERE id = $id;', { $id: TypedValues.utf8(id) });
    },
    async setHidden(p, hidden) {
      await run(`DECLARE $p AS Utf8; DECLARE $h AS Bool;
        UPDATE houses SET hidden = $h WHERE StartsWith(id, $p);`, { $p: TypedValues.utf8(p), $h: TypedValues.bool(hidden) });
      return 1;
    },
    async list(all) {
      const where = all ? '' : 'WHERE hidden IS NULL OR hidden = false';
      const r = await run(`SELECT id, label, a, fl, t, hidden FROM houses ${where} ORDER BY t DESC LIMIT ${all ? 5000 : LIMIT};
        SELECT COUNT(*) AS c FROM houses ${where};`);
      const rows = rowsOf(r).map((x) => ({ ...x, a: JSON.parse(x.a || '[]'), t: num(x.t), fl: num(x.fl) }));
      const c = r.resultSets[1] ? TypedData.createNativeObjects(r.resultSets[1])[0] : null;
      return { n: c ? num(c.c) : rows.length, rows };
    },
  };
}

/* ---------- HTTP ---------- */
function header(ev, name) {
  const h = ev.headers || {}; const k = Object.keys(h).find((x) => x.toLowerCase() === name);
  return k ? h[k] : '';
}
function corsFor(origin) {
  const allow = (process.env.ALLOW_ORIGINS || '').split(',').map((s) => s.trim()).filter(Boolean);
  const ok = !allow.length || allow.includes(origin);
  return { ok, headers: { 'Access-Control-Allow-Origin': ok && origin ? origin : (allow[0] || '*'), 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', Vary: 'Origin' } };
}
const reply = (code, body, headers) => ({ statusCode: code, headers: { 'Content-Type': 'application/json; charset=utf-8', ...headers }, body: JSON.stringify(body) });

let cache = null; // {at, body}

module.exports.handler = async function handler(ev) {
  const origin = header(ev, 'origin');
  const cors = corsFor(origin);
  const method = (ev.httpMethod || 'GET').toUpperCase();
  if (method === 'OPTIONS') return { statusCode: 204, headers: cors.headers, body: '' };

  try {
    const store = await getStore();

    if (method === 'GET') {
      if (cache && Date.now() - cache.at < 15000) return reply(200, cache.body, { ...cors.headers, 'Cache-Control': 'public, max-age=15' });
      const { n, rows } = await store.list(false);
      const body = { n, houses: rows.map((r) => ({ p: pub(r.id), label: r.label || '', a: r.a, fl: r.fl ? 1 : 0, t: r.t })) };
      cache = { at: Date.now(), body };
      return reply(200, body, { ...cors.headers, 'Cache-Control': 'public, max-age=15' });
    }

    if (method !== 'POST') return reply(405, { error: 'method' }, cors.headers);
    let raw = ev.body || '';
    if (ev.isBase64Encoded) raw = Buffer.from(raw, 'base64').toString('utf8');
    if (raw.length > 4000) return reply(413, { error: 'too large' }, cors.headers);
    let d; try { d = JSON.parse(raw); } catch (e) { return reply(400, { error: 'json' }, cors.headers); }

    const admin = process.env.ADMIN_KEY && typeof d.key === 'string' && d.key.length >= 16 && d.key === process.env.ADMIN_KEY;
    if (d.op === 'list') {
      if (!admin) return reply(403, { error: 'key' }, cors.headers);
      const { n, rows } = await store.list(true);
      return reply(200, { n, houses: rows.map((r) => ({ p: pub(r.id), label: r.label, a: r.a, fl: r.fl, t: r.t, hidden: !!r.hidden })) }, cors.headers);
    }
    if (d.op === 'hide' || d.op === 'show') {
      if (!admin) return reply(403, { error: 'key' }, cors.headers);
      if (typeof d.p !== 'string' || !/^[0-9a-f]{16}$/.test(d.p)) return reply(400, { error: 'p' }, cors.headers);
      await store.setHidden(d.p, d.op === 'hide'); cache = null;
      return reply(200, { ok: true }, cors.headers);
    }

    // запись — только со своих страниц
    if (!cors.ok) return reply(403, { error: 'origin' }, cors.headers);
    if (typeof d.s !== 'string' || d.s.length < 16 || d.s.length > 100) return reply(400, { error: 's' }, cors.headers);
    const id = sha(d.s);

    if (d.op === 'del') { await store.del(id); cache = null; return reply(200, { ok: true, p: pub(id) }, cors.headers); }
    if (d.op !== 'put') return reply(400, { error: 'op' }, cors.headers);

    const a = cleanAnswers(d.a);
    if (!a || a.slice(0, WHEN).some((x) => x < 0)) return reply(400, { error: 'a' }, cors.headers);
    const ip = sha((ev.requestContext && ev.requestContext.identity && ev.requestContext.identity.sourceIp) + (process.env.SALT || '')).slice(0, 24);
    const now = Date.now();
    if ((await store.count(ip, now - 3600e3)) >= PER_HOUR) return reply(429, { error: 'rate' }, cors.headers);
    await store.put({ id, label: cleanLabel(d.label), a, fl: d.fl === 1 ? 1 : 0, t: now, ip });
    cache = null;
    return reply(200, { ok: true, p: pub(id) }, cors.headers);
  } catch (e) {
    console.error(e);
    return reply(500, { error: 'server' }, cors.headers);
  }
};

module.exports._test = { cleanLabel, cleanAnswers };
