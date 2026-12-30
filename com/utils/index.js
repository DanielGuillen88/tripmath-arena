// Formatea fecnas forma corta y legible
const formatDateRange = (startDate, endDate) => {
    if (!startDate && !endDate) return null;
    const fmt = (d) =>
      new Date(d).toLocaleDateString('es-ES', { day: '2-digit', month: 'short' });
    if (startDate && endDate) return `${fmt(startDate)} – ${fmt(endDate)}`;
    if (startDate) return `Desde ${fmt(startDate)}`;
    return `Hasta ${fmt(endDate)}`;
  };

// Trae la fecha actual en formato local (YYYY-MM-DD)
const getTodayLocal = () => {
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - offset).toISOString().slice(0, 10);
};

// Convierte una fecha ISO a formato local (YYYY-MM-DD)
const toDateInput = (isoDate, fallback = '') => {
  if (!isoDate) return fallback;
  return new Date(isoDate).toISOString().slice(0, 10);
};

export const UTILS = {
    formatDateRange,
    getTodayLocal,
    toDateInput,
}