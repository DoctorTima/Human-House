'use strict';
/*
  Общая карта домов «Письма Деду Морозу» (Human House).
  Yandex Cloud Function (Node.js 18+) + YDB Serverless. Данные хранятся в России.

  GET                                 → {n, houses:[{p,label,a,fl,t}]}  последние 200 видимых домов (готовая строка 'pub')
  POST {op:'put', s, a, fl}           → сохранить или обновить свой дом (подпись не хранится)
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

/* ---------- хранилище ----------
   Таблица kv (k, v) в YDB Serverless. Чтобы каждая запись стоила мало (бесплатный объём — 1 млн RU в месяц):
     'pub'      — готовый ответ для карты: {n, houses} — последние 200 видимых домов (~18 КБ);
     'h:'+id    — один дом участника (~200 байт);
     'r:'+ipHash — время последних новых домов с этого IP (ограничение частоты).
   Запись дома: одна транзакция читает и пишет эти три строки (~45 RU), сколько бы домов ни было на карте.
   Полный просмотр всех домов нужен только модерации (list / hide / show). */
const HP = 'h:';
const pubItem = (id, e) => ({ p: pub(id), label: e.l || '', a: e.a, fl: e.f ? 1 : 0, t: e.t });
function pubFrom(houses) {                      // houses: {id: entry}
  const vis = Object.entries(houses).filter(([, e]) => !e.x).sort((x, y) => y[1].t - x[1].t);
  return { n: vis.length, houses: vis.slice(0, LIMIT).map(([id, e]) => pubItem(id, e)) };
}
const emptyPub = () => ({ n: 0, houses: [] });

let storePromise = null;
let iamToken = null;   // {value, exp}
function getStore() {
  if (!storePromise) storePromise = (process.env.STORE === 'memory' ? Promise.resolve(memoryStore()) : ydbStore()).catch((e) => { storePromise = null; throw e; });
  return storePromise;
}

// tx(keys, fn): прочитать строки keys → fn(map) → {skip:true, ...} или {put:{k:obj}, del:[k], ...}
function memoryStore() {
  const kv = new Map();
  return {
    async get(k) { return kv.has(k) ? JSON.parse(kv.get(k)) : null; },
    async tx(keys, fn) {
      const m = {}; keys.forEach((k) => { m[k] = kv.has(k) ? JSON.parse(kv.get(k)) : null; });
      const res = fn(m) || {};
      if (res.skip) return res;
      Object.entries(res.put || {}).forEach(([k, v]) => kv.set(k, JSON.stringify(v)));
      (res.del || []).forEach((k) => kv.delete(k));
      return res;
    },
    async scan(prefix) {
      const out = {};
      [...kv.keys()].filter((k) => k.startsWith(prefix)).forEach((k) => { out[k.slice(prefix.length)] = JSON.parse(kv.get(k)); });
      return out;
    },
  };
}

async function ydbStore() {
  const { Driver, TokenAuthService, getCredentialsFromEnv, TypedValues, TypedData, TableDescription, Column, Types } = require('ydb-sdk');
  // IAM-токен сервисного аккаунта функции: из context вызова, иначе из сервиса метаданных
  // (MetadataAuthService из ydb-sdk требует тяжёлый @yandex-cloud/nodejs-sdk — обходимся без него)
  const iamAuth = {
    async getAuthMetadata() {
      let token = iamToken && iamToken.exp > Date.now() ? iamToken.value : '';
      if (!token) {
        const r = await fetch('http://169.254.169.254/computeMetadata/v1/instance/service-accounts/default/token', { headers: { 'Metadata-Flavor': 'Google' } });
        const j = await r.json();
        iamToken = { value: j.access_token, exp: Date.now() + Math.max(60, (j.expires_in || 600) - 300) * 1000 };
        token = iamToken.value;
      }
      return new TokenAuthService(token).getAuthMetadata();
    },
  };
  const authService = process.env.YDB_ACCESS_TOKEN_CREDENTIALS || process.env.YDB_SERVICE_ACCOUNT_KEY_FILE_CREDENTIALS
    ? getCredentialsFromEnv() : iamAuth;
  const driver = new Driver({ endpoint: process.env.YDB_ENDPOINT, database: process.env.YDB_DATABASE, authService });
  if (!(await driver.ready(10000))) throw new Error('YDB: нет соединения');
  const tc = driver.tableClient;
  const rowsOf = (res) => (res.resultSets[0] ? TypedData.createNativeObjects(res.resultSets[0]) : []);
  const params = (list, name) => {          // ['a','b'] → {decl, refs:['$name0','$name1'], vals}
    const vals = {}; const refs = list.map((x, i) => { vals['$' + name + i] = TypedValues.utf8(String(x)); return '$' + name + i; });
    return { decl: refs.map((r) => `DECLARE ${r} AS Utf8;`).join(' '), refs, vals };
  };

  // таблица создаётся сама при первом запуске
  await tc.withSession(async (s) => {
    try { await s.describeTable('kv'); } catch (e) {
      await s.createTable('kv', new TableDescription()
        .withColumn(new Column('k', Types.optional(Types.UTF8)))
        .withColumn(new Column('v', Types.optional(Types.UTF8)))
        .withPrimaryKey('k'));
    }
  });

  return {
    async get(k) {
      const r = await tc.withSessionRetry((s) => s.executeQuery('DECLARE $k AS Utf8; SELECT v FROM kv WHERE k = $k;', { $k: TypedValues.utf8(k) }));
      const row = rowsOf(r)[0];
      return row && row.v ? JSON.parse(row.v) : null;
    },
    // при конфликте транзакций YDB повторит всё сам
    async tx(keys, fn) {
      return tc.withSessionRetry(async (s) => {
        const kp = params(keys, 'k');
        const r = await s.executeQuery(`${kp.decl} SELECT k, v FROM kv WHERE k IN (${kp.refs.join(', ')});`, kp.vals,
          { beginTx: { serializableReadWrite: {} }, commitTx: false });
        const txId = r.txMeta && r.txMeta.id;
        const m = {}; keys.forEach((k) => { m[k] = null; });
        rowsOf(r).forEach((row) => { if (row.v) m[row.k] = JSON.parse(row.v); });
        const res = fn(m) || {};
        if (res.skip) { if (txId) await s.rollbackTransaction({ txId }); return res; }
        const put = Object.entries(res.put || {});
        if (put.length) {
          const pk = params(put.map(([k]) => k), 'pk'); const pv = params(put.map(([, v]) => JSON.stringify(v)), 'pv');
          await s.executeQuery(`${pk.decl} ${pv.decl} UPSERT INTO kv (k, v) VALUES ${pk.refs.map((r, i) => `(${r}, ${pv.refs[i]})`).join(', ')};`,
            { ...pk.vals, ...pv.vals }, { txId });
        }
        const del = res.del || [];
        if (del.length) {
          const dk = params(del, 'd');
          await s.executeQuery(`${dk.decl} DELETE FROM kv WHERE k IN (${dk.refs.join(', ')});`, dk.vals, { txId });
        }
        await s.commitTransaction({ txId });
        return res;
      });
    },
    // все строки с префиксом, страницами по 1000 (только для модерации)
    async scan(prefix) {
      const out = {}; let last = prefix; const stop = prefix.slice(0, -1) + String.fromCharCode(prefix.charCodeAt(prefix.length - 1) + 1);
      for (;;) {
        const r = await tc.withSessionRetry((s) => s.executeQuery(
          'DECLARE $last AS Utf8; DECLARE $stop AS Utf8; SELECT k, v FROM kv WHERE k > $last AND k < $stop ORDER BY k LIMIT 1000;',
          { $last: TypedValues.utf8(last), $stop: TypedValues.utf8(stop) }));
        const rows = rowsOf(r);
        rows.forEach((row) => { if (row.v) out[row.k.slice(prefix.length)] = JSON.parse(row.v); });
        if (rows.length < 1000) break;
        last = rows[rows.length - 1].k;
      }
      return out;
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

module.exports.handler = async function handler(ev, context) {
  const t = context && context.token;
  if (t && t.access_token) iamToken = { value: t.access_token, exp: Date.now() + Math.max(60, (t.expires_in || 600) - 300) * 1000 };
  const origin = header(ev, 'origin');
  const cors = corsFor(origin);
  const method = (ev.httpMethod || 'GET').toUpperCase();
  if (method === 'OPTIONS') return { statusCode: 204, headers: cors.headers, body: '' };

  try {
    const store = await getStore();

    if (method === 'GET') {
      if (cache && Date.now() - cache.at < 60000) return reply(200, cache.body, { ...cors.headers, 'Cache-Control': 'public, max-age=60' });
      const body = (await store.get('pub')) || emptyPub();
      cache = { at: Date.now(), body };
      return reply(200, body, { ...cors.headers, 'Cache-Control': 'public, max-age=60' });
    }

    if (method !== 'POST') return reply(405, { error: 'method' }, cors.headers);
    let raw = ev.body || '';
    if (ev.isBase64Encoded) raw = Buffer.from(raw, 'base64').toString('utf8');
    if (raw.length > 4000) return reply(413, { error: 'too large' }, cors.headers);
    let d; try { d = JSON.parse(raw); } catch (e) { return reply(400, { error: 'json' }, cors.headers); }

    const admin = process.env.ADMIN_KEY && typeof d.key === 'string' && d.key.length >= 16 && d.key === process.env.ADMIN_KEY;
    if (d.op === 'list') {
      if (!admin) return reply(403, { error: 'key' }, cors.headers);
      const all = await store.scan(HP);
      const houses = Object.entries(all).sort((x, y) => y[1].t - x[1].t)
        .map(([id, e]) => ({ p: pub(id), label: e.l, a: e.a, fl: e.f, t: e.t, hidden: !!e.x }));
      return reply(200, { n: houses.length, houses }, cors.headers);
    }
    if (d.op === 'hide' || d.op === 'show') {
      if (!admin) return reply(403, { error: 'key' }, cors.headers);
      if (typeof d.p !== 'string' || !/^[0-9a-f]{16}$/.test(d.p)) return reply(400, { error: 'p' }, cors.headers);
      const all = await store.scan(HP);
      const ids = Object.keys(all).filter((id) => pub(id) === d.p);
      let found = 0;
      if (ids.length) {
        ids.forEach((id) => { all[id].x = d.op === 'hide' ? 1 : 0; });
        const put = { pub: pubFrom(all) };
        ids.forEach((id) => { put[HP + id] = all[id]; });
        await store.tx(['pub'], () => ({ put }));
        found = ids.length;
      }
      const res = { found };
      cache = null;
      return reply(200, { ok: true, found: res.found }, cors.headers);
    }

    // запись — только со своих страниц
    if (!cors.ok) return reply(403, { error: 'origin' }, cors.headers);
    if (typeof d.s !== 'string' || d.s.length < 16 || d.s.length > 100) return reply(400, { error: 's' }, cors.headers);
    const id = sha(d.s);

    if (d.op === 'del') {
      await store.tx(['pub', HP + id], (m) => {
        const old = m[HP + id]; if (!old) return { skip: true };
        const p = m.pub || emptyPub();
        if (!old.x) { p.houses = p.houses.filter((h) => h.p !== pub(id)); p.n = Math.max(0, p.n - 1); }
        return { put: { pub: p }, del: [HP + id] };
      });
      cache = null; return reply(200, { ok: true, p: pub(id) }, cors.headers);
    }
    if (d.op !== 'put') return reply(400, { error: 'op' }, cors.headers);

    const a = cleanAnswers(d.a);
    if (!a || a.slice(0, WHEN).some((x) => x < 0)) return reply(400, { error: 'a' }, cors.headers);
    const ip = sha((ev.requestContext && ev.requestContext.identity && ev.requestContext.identity.sourceIp) + (process.env.SALT || '')).slice(0, 24);
    const now = Date.now(); const label = ''; const fl = d.fl === 1 ? 1 : 0;   // имён на общей карте не храним и не показываем — только дом
    const rk = 'r:' + ip;
    const res = await store.tx(['pub', HP + id, rk], (m) => {
      const old = m[HP + id];
      const put = {};
      if (!old) {
        const recent = ((m[rk] && m[rk].t) || []).filter((x) => x > now - 3600e3);
        if (recent.length >= PER_HOUR) return { skip: true, rate: true };
        recent.push(now); put[rk] = { t: recent };
      }
      const e = { l: label, a, f: fl, t: now, ip, x: old && old.x ? 1 : 0 };   // скрытый модератором дом не возвращается
      put[HP + id] = e;
      if (!e.x) {
        const p = m.pub || emptyPub();
        const was = p.houses.some((h) => h.p === pub(id));
        p.houses = [pubItem(id, e)].concat(p.houses.filter((h) => h.p !== pub(id))).slice(0, LIMIT);
        if (!old) p.n += 1; else if (!was && p.n < p.houses.length) p.n = p.houses.length;
        put.pub = p;
      }
      return { put };
    });
    if (res.rate) return reply(429, { error: 'rate' }, cors.headers);
    cache = null;
    return reply(200, { ok: true, p: pub(id) }, cors.headers);
  } catch (e) {
    console.error(e);
    return reply(500, { error: 'server' }, cors.headers);
  }
};

module.exports._test = { cleanLabel, cleanAnswers, pubFrom };
