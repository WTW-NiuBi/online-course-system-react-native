export const formatDate = (date: string, locale: string = 'zh-CN') =>
  new Intl.DateTimeFormat(locale, { year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(date));

export const formatTimeRange = (start: string, end: string) => `${start} - ${end}`;

