const DAY = 86400000;

export function parseDay(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const time = Date.parse(value + 'T00:00:00Z');
  return Number.isFinite(time) && isoDay(time) === value ? time : null;
}

export function isoDay(time) {
  return new Date(time).toISOString().slice(0, 10);
}

export function datesBetween(start, end) {
  const first = parseDay(start);
  const last = parseDay(end);
  if (first === null || last === null || last <= first || last - first > 366 * DAY) {
    throw new RangeError('Informe um intervalo de 1 a 366 noites, com saída exclusiva.');
  }
  return Array.from({ length: (last - first) / DAY }, (_, index) => isoDay(first + index * DAY));
}

export function quote(inventory, checkIn, checkOut, today) {
  const dates = datesBetween(checkIn, checkOut);
  const arrival = inventory.nights[checkIn];
  if (!arrival || checkIn < today || dates.length < arrival.min_nights) return null;
  let lodging = 0;
  for (const date of dates) {
    const night = inventory.nights[date];
    if (!night?.available) return null;
    lodging += night.rate_minor;
  }
  const fees = inventory.fees_minor;
  const tax = Math.floor(((lodging + fees) * inventory.tax_basis_points + 5000) / 10000);
  return {
    check_in: checkIn, check_out: checkOut, nights: dates.length,
    min_nights: arrival.min_nights, currency: 'BRL',
    lodging_minor: lodging, fees_minor: fees, tax_minor: tax,
    total_minor: lodging + fees + tax, inventory_version: inventory.version,
  };
}

export function dailyFeed(inventory, start, end, today) {
  return datesBetween(start, end).map(date => {
    const period = inventory.nights[date];
    const minimum = period?.min_nights ?? null;
    const departure = minimum === null ? null : isoDay(parseDay(date) + minimum * DAY);
    const stay = departure ? quote(inventory, date, departure, today) : null;
    return {
      date, available: stay !== null, min_nights: minimum, currency: 'BRL',
      check_out: stay?.check_out ?? null,
      price_total: stay ? stay.total_minor / 100 : null,
    };
  });
}
