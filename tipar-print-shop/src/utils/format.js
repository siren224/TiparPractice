export const formatPrice = (n) =>
  `${Number(n).toLocaleString("ru-RU", { maximumFractionDigits: 2 })} руб.`;

export const formatDate = (iso, options) =>
  new Date(iso).toLocaleDateString("ru-RU", options);

export const todayIso = (offsetDays = 0) => {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().slice(0, 10);
};
