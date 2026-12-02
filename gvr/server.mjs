import { createHash, timingSafeEqual } from 'node:crypto';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { dailyFeed, parseDay, quote } from './pricing.mjs';

const { GVR_FEED_TOKEN: token, GVR_INVENTORY_FILE: inventoryFile, GVR_MEDIA_FILE: mediaFile, PORT = '3000' } = process.env;
if (!token || token.length < 32 || !inventoryFile) {
  throw new Error('Configure GVR_FEED_TOKEN (32+ caracteres) e GVR_INVENTORY_FILE.');
}
const digest = value => createHash('sha256').update(value).digest();
const expected = digest('Bearer ' + token);
const money = value => Number.isSafeInteger(value) && value >= 0 && value <= 100000000;
const dateFormat = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo', dateStyle: 'short' });

async function readInventory() {
  const data = JSON.parse(await readFile(inventoryFile, 'utf8'));
  if (typeof data?.version !== 'string' || !data.version || !money(data.fees_minor) ||
      !Number.isInteger(data.tax_basis_points) || data.tax_basis_points < 0 ||
      data.tax_basis_points > 10000 || !data.nights || Array.isArray(data.nights) ||
      typeof data.nights !== 'object') throw new Error('Inventário inválido.');
  for (const [date, row] of Object.entries(data.nights)) {
    if (parseDay(date) === null || typeof row?.available !== 'boolean' ||
        !Number.isInteger(row.min_nights) || row.min_nights < 1 || row.min_nights > 366 ||
        !money(row.rate_minor)) throw new Error('Noite inválida.');
  }
  return data;
}

async function readMedia() {
  if (!mediaFile) throw new Error('Mídia indisponível.');
  const photos = JSON.parse(await readFile(mediaFile, 'utf8'));
  if (!Array.isArray(photos) || photos.length < 8) throw new Error('Fotos insuficientes.');
  const urls = new Set();
  return photos.map((photo, index) => {
    const url = new URL(photo.url);
    if (url.protocol !== 'https:' || url.username || url.password || urls.has(url.href) ||
        !Number.isInteger(photo.width) || photo.width < 1024 ||
        typeof photo.alt !== 'string' || !photo.alt.trim()) throw new Error('Foto inválida.');
    urls.add(url.href);
    return { order: index + 1, url: url.href, width: photo.width, alt: photo.alt };
  });
}

function json(response, status, data, headers = {}) {
  response.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff', ...headers,
  });
  response.end(JSON.stringify(data));
}

createServer(async (request, response) => {
  const url = new URL(request.url, 'http://localhost');
  const path = url.pathname;
  if (!['/api/availability', '/api/quote', '/api/media'].includes(path)) {
    return json(response, 404, { error: 'endpoint_not_found' });
  }
  if (request.method !== 'GET') return json(response, 405, { error: 'method_not_allowed' }, { Allow: 'GET' });
  if (path !== '/api/media' && !timingSafeEqual(expected, digest(request.headers.authorization ?? ''))) {
    return json(response, 401, { error: 'unauthorized' }, { 'WWW-Authenticate': 'Bearer' });
  }
  try {
    if (path === '/api/media') {
      return json(response, 200, { property_id: 'mar-azul-130', photos: await readMedia() });
    }
    const inventory = await readInventory();
    const today = dateFormat.format(new Date());
    if (path === '/api/availability') {
      const days = dailyFeed(inventory, url.searchParams.get('start'), url.searchParams.get('end'), today);
      return json(response, 200, { property_id: 'mar-azul-130', inventory_version: inventory.version, days });
    }
    const result = quote(inventory, url.searchParams.get('check_in'), url.searchParams.get('check_out'), today);
    return result
      ? json(response, 200, result)
      : json(response, 409, { error: 'stay_unavailable' });
  } catch (error) {
    if (error instanceof RangeError) return json(response, 400, { error: 'invalid_date_range' });
    return json(response, 503, { error: path === '/api/media' ? 'media_unavailable' : 'inventory_unavailable' });
  }
}).listen(Number(PORT));
