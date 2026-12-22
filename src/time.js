// Months from a YYYY-MM start to today, counted inclusively the way LinkedIn does.
export function tenure(start) {
  const [y, m] = start.split('-').map(Number);
  const now = new Date();
  const months = (now.getFullYear() - y) * 12 + (now.getMonth() + 1 - m) + 1;
  const yrs = Math.floor(months / 12);
  const mos = months % 12;
  const part = (n, unit) => (n ? `${n} ${unit}${n === 1 ? '' : 's'}` : '');
  return [part(yrs, 'yr'), part(mos, 'mo')].filter(Boolean).join(' ');
}
