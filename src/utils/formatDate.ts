// Helpers de DOMINIO (formateo, calculos). Diferencia con /lib:
// /lib = utilidades tecnicas genericas; /utils = helpers del negocio.
export function formatDate(date: Date | string, locale = 'es-BO'): string {
  return new Intl.DateTimeFormat(locale, { dateStyle: 'medium' }).format(new Date(date));
}
