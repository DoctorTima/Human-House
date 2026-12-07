/*
  «Письмо Деду Морозу» — резервный канал заявок.
  Заявка из письма сначала уходит обычной формой Тильды (в заявки Тильды, AmoCRM и Telegram, как все формы сайта).
  Тильда иногда требует капчу «Я не робот» (часто — с VPN), а у части людей галочка не появляется вовсе.
  Тогда интерактив тихо отправляет ту же заявку сюда, и функция создаёт сделку в той же AmoCRM
  (и, если настроен бот, дублирует менеджерам в Telegram). Человек видит обычное «отправлено».

  Переменные окружения:
    AMO_TOKEN    — долгосрочный токен приватной интеграции AmoCRM (вводит владелец в консоли сам);
    AMO_DOMAIN   — адрес AmoCRM, по умолчанию mgstroy1.amocrm.ru;
    AMO_PIPELINE, AMO_STATUS — необязательно: воронка и этап для сделки (иначе — первый этап основной воронки);
    TG_TOKEN     — необязательно: токен бота из @BotFather;
    TG_CHATS     — id чатов через запятую, куда слать заявки (пока пусто — режим настройки, см. ?op=chats).
  Node.js 22, index.handler, 128 МБ, таймаут 10 с, публичная, без зависимостей.

  POST (text/plain с JSON):  {id, name, phone, channel, form, fields:[[имя, значение],…], page, reason}
    → {ok:true, delivered:true|false}
  GET ?op=chats — пока TG_CHATS не задан: список чатов, куда добавлен бот (чтобы узнать их id).
*/
const ORIGINS = ['https://humhouse.ru', 'https://www.humhouse.ru', 'https://doctortima.github.io'];
const seen = new Map();      // id заявки → время: повтор той же заявки не шлём второй раз
const ipc = new Map();       // ip → {n, t}: не больше 8 заявок в час с одного адреса (в пределах экземпляра функции)

function cors(origin) {
  return {
    'Access-Control-Allow-Origin': ORIGINS.includes(origin) ? origin : ORIGINS[0],
    'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Cache-Control': 'no-store',
    'Content-Type': 'application/json; charset=utf-8'
  };
}
const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const clip = (s, n) => String(s == null ? '' : s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').trim().slice(0, n);

async function amo(path, body) {
  const r = await fetch(`https://${process.env.AMO_DOMAIN || 'mgstroy1.amocrm.ru'}/api/v4/${path}`, {
    method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + process.env.AMO_TOKEN },
    body: JSON.stringify(body), signal: AbortSignal.timeout(7000)
  });
  const t = await r.text();
  if (!r.ok) throw new Error('amo ' + r.status + ' ' + t.slice(0, 300));
  return t ? JSON.parse(t) : {};
}
async function tg(method, body) {
  const r = await fetch(`https://api.telegram.org/bot${process.env.TG_TOKEN}/${method}`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body || {}),
    signal: AbortSignal.timeout(6000)
  });
  return r.json();
}

module.exports.handler = async (event) => {
  const h = (event && event.headers) || {};
  const origin = h.Origin || h.origin || '';
  const head = cors(origin);
  const method = (event && event.httpMethod) || 'GET';
  if (method === 'OPTIONS') return { statusCode: 204, headers: head, body: '' };
  const reply = (code, obj) => ({ statusCode: code, headers: head, body: JSON.stringify(obj) });

  // режим настройки: показать чаты, куда добавлен бот (только пока TG_CHATS пустой)
  const q = (event && event.queryStringParameters) || {};
  if (method === 'GET' && q.op === 'chats') {
    if (!process.env.TG_TOKEN) return reply(200, { ok: false, error: 'TG_TOKEN не задан' });
    if (process.env.TG_CHATS) return reply(200, { ok: true, configured: true });
    try {
      const u = await tg('getUpdates', { allowed_updates: ['message', 'my_chat_member', 'channel_post'] });
      const chats = {};
      (u.result || []).forEach(x => {
        const c = (x.my_chat_member || x.message || x.channel_post || {}).chat;
        if (c) chats[c.id] = { id: c.id, type: c.type, title: c.title || [c.first_name, c.last_name].filter(Boolean).join(' ') };
      });
      const me = await tg('getMe');
      return reply(200, { ok: true, bot: me.result && me.result.username, chats: Object.values(chats) });
    } catch (e) { return reply(200, { ok: false, error: 'telegram недоступен' }); }
  }
  if (method !== 'POST') return reply(405, { ok: false });
  if (origin && !ORIGINS.includes(origin)) return reply(403, { ok: false });

  let d;
  try { d = JSON.parse(event.isBase64Encoded ? Buffer.from(event.body || '', 'base64').toString('utf8') : (event.body || '')); }
  catch (e) { return reply(400, { ok: false }); }
  const digits = String(d.phone || '').replace(/\D/g, '').replace(/^[78](?=\d{10}$)/, '');
  if (digits.length !== 10) return reply(400, { ok: false, error: 'phone' });
  const id = clip(d.id, 40) || digits;

  const now = Date.now();
  for (const [k, t] of seen) if (now - t > 3600e3) seen.delete(k);
  for (const [k, v] of ipc) if (now - v.t > 3600e3) ipc.delete(k);
  if (seen.has(id)) return reply(200, { ok: true, delivered: true, repeat: true });
  const ip = ((event.requestContext || {}).identity || {}).sourceIp || '';
  const ipv = ipc.get(ip) || { n: 0, t: now };
  if (ip && ipv.n >= 8) return reply(429, { ok: false });

  const phone = '+7 (' + digits.slice(0, 3) + ') ' + digits.slice(3, 6) + '-' + digits.slice(6, 8) + '-' + digits.slice(8);
  const name = clip(d.name, 60) || 'Без имени';
  const fields = [];
  (Array.isArray(d.fields) ? d.fields : []).slice(0, 20).forEach(p => {
    if (!Array.isArray(p)) return;
    const k = clip(p[0], 60), v = clip(p[1], 400);
    if (k && k !== 'Способ связи') fields.push([k, v || '—']);
  });
  console.log(JSON.stringify({ lead: id, name, phone, channel: clip(d.channel, 40), reason: clip(d.reason, 60) }));

  let delivered = false, amoOk = false;
  // 1) AmoCRM — та же CRM, куда пишет Тильда
  if (process.env.AMO_TOKEN) {
    try {
      const lead = {
        name: 'Письмо Деду Морозу — ' + name,
        _embedded: {
          tags: [{ name: 'Письмо Деду Морозу' }],
          contacts: [{ first_name: name, custom_fields_values: [{ field_code: 'PHONE', values: [{ value: '+7' + digits, enum_code: 'WORK' }] }] }]
        }
      };
      if (process.env.AMO_PIPELINE) lead.pipeline_id = Number(process.env.AMO_PIPELINE);
      if (process.env.AMO_STATUS) lead.status_id = Number(process.env.AMO_STATUS);
      const r = await amo('leads/complex', [lead]);
      const leadId = Array.isArray(r) && r[0] && r[0].id;
      if (leadId) {
        amoOk = delivered = true;
        const note = ['Заявка из интерактива «Письмо Деду Морозу» (humhouse.ru/ded-moroz).',
          'Способ связи: ' + (clip(d.channel, 40) || '—')].concat(fields.map(f => f[0] + ': ' + f[1]))
          .concat(['', 'Пришла напрямую: форма Тильды попросила капчу или не ответила' + (d.reason ? ' (' + clip(d.reason, 60) + ')' : '') + '.']).join('\n');
        try { await amo('leads/notes', [{ entity_id: leadId, note_type: 'common', params: { text: note.slice(0, 4000) } }]); } catch (e) { console.log('amo note: ' + e.message); }
      }
    } catch (e) { console.log(e.message); }
  }
  // 2) Telegram — если настроен бот
  const chats = String(process.env.TG_CHATS || '').split(',').map(s => s.trim()).filter(Boolean);
  if (process.env.TG_TOKEN && chats.length) {
    const lines = ['🎄 <b>Заявка: Письмо Деду Морозу</b>',
      '<i>' + (amoOk ? 'Уже в AmoCRM (тег «Письмо Деду Морозу»).' : 'В AmoCRM не попала — занесите вручную.') + ' Форма Тильды не прошла' + (d.reason ? ' (' + esc(clip(d.reason, 60)) + ')' : '') + '.</i>',
      '', '<b>Имя:</b> ' + esc(name), '<b>Телефон:</b> ' + phone, '<b>Способ связи:</b> ' + esc(clip(d.channel, 40) || '—')]
      .concat(fields.map(f => '<b>' + esc(f[0]) + ':</b> ' + esc(f[1])));
    if (d.page) lines.push('', esc(clip(d.page, 300)));
    const text = lines.join('\n').slice(0, 4000);
    for (const chat of chats) {
      try { const r = await tg('sendMessage', { chat_id: chat, text, parse_mode: 'HTML', disable_web_page_preview: true }); if (r && r.ok) delivered = true; }
      catch (e) { /* следующий чат */ }
    }
  }
  if (delivered) { seen.set(id, now); if (ip) ipc.set(ip, { n: ipv.n + 1, t: ipv.t }); }
  return reply(200, { ok: true, delivered, amo: amoOk });
};
