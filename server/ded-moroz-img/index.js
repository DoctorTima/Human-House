/*
  «Письмо Деду Морозу» — запасной адрес для фото проектов в «Похожих проектах».
  Если у человека не открывается CDN Тильды (thb/optim/static.tildacdn.com — бывает с VPN и у некоторых
  мобильных операторов), интерактив берёт фото отсюда: функция в Яндекс Облаке сама забирает картинку
  с Тильды и отдаёт её с долгим кешем.

  GET ?f=<tildXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX>/<файл>&w=640
  Сначала берёт сжатую WebP-версию (как сама Тильда), потом обычную уменьшенную, потом оригинал;
  отдаёт первую картинку до 300 КБ, а если все тяжелее — самую лёгкую.
  Пропускает только адреса картинок Тильды (никаких других сайтов), ширина 160–1280.
  Без зависимостей: Node.js 22, точка входа index.handler, 128 МБ, таймаут 10 с, публичная.
*/
const RX = /^til[ad][0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\/[A-Za-z0-9._()\-]{1,120}$/;
const MAX = 2400000; // ответ функции ≤ 3,5 МБ, в base64 картинка становится на треть больше

module.exports.handler = async (event) => {
  const q = (event && event.queryStringParameters) || {};
  const f = String(q.f || '');
  if (!RX.test(f)) return { statusCode: 400, headers: { 'Access-Control-Allow-Origin': '*' }, body: 'bad request' };
  const i = f.indexOf('/');
  const id = f.slice(0, i), file = f.slice(i + 1);
  const w = Math.min(1280, Math.max(160, parseInt(q.w, 10) || 640));
  const urls = [
    `https://optim.tildacdn.com/${id}/-/resize/${w}x/-/format/webp/${file}.webp`,
    `https://thb.tildacdn.com/${id}/-/resize/${w}x/${file}`,
    `https://optim.tildacdn.com/${id}/-/resize/${w}x/${file}`,
    `https://static3.tildacdn.com/${id}/${file}`,
    `https://static.tildacdn.com/${id}/${file}`
  ];
  // первый ответ ≤ 300 КБ отдаём сразу; если все тяжелее — самый лёгкий из полученных
  let best = null;
  for (let k = 0; k < urls.length; k++) {
    if (best && k >= 3) break; // оригиналы — только если уменьшенных нет совсем
    const u = urls[k];
    try {
      const r = await fetch(u, { headers: { Accept: 'image/webp,image/*;q=0.8' }, signal: AbortSignal.timeout(3500) });
      if (!r.ok) continue;
      const type = r.headers.get('content-type') || '';
      if (!/^image\//.test(type)) continue;
      const buf = Buffer.from(await r.arrayBuffer());
      if (!buf.length || buf.length > MAX) continue;
      if (!best || buf.length < best.buf.length) best = { buf, type };
      if (buf.length <= 300000) break;
    } catch (e) { /* следующий адрес */ }
  }
  if (best) return {
    statusCode: 200,
    headers: {
      'Content-Type': best.type,
      'Cache-Control': 'public, max-age=2592000, immutable',
      'Access-Control-Allow-Origin': '*'
    },
    body: best.buf.toString('base64'),
    isBase64Encoded: true
  };
  return { statusCode: 502, headers: { 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'no-store' }, body: 'unavailable' };
};
