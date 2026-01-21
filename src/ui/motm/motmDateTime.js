export function toDateTimeLocalInputValue(value) {
  if (!value) return "";

  const date = new Date(value);
  if (Number.isNaN(date.valueOf())) return "";

  const yyyy = String(date.getFullYear());
  const mm = padDatePart(date.getMonth() + 1);
  const dd = padDatePart(date.getDate());
  const hh = padDatePart(date.getHours());
  const min = padDatePart(date.getMinutes());
  return `${yyyy}-${mm}-${dd}T${hh}:${min}`;
}

function padDatePart(value) {
  return String(value).padStart(2, "0");
}

export function formatMatchDate(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.valueOf())) return "";

  const yyyy = String(date.getFullYear());
  const mm = padDatePart(date.getMonth() + 1);
  const dd = padDatePart(date.getDate());
  const hh = padDatePart(date.getHours());
  const min = padDatePart(date.getMinutes());
  return `${yyyy}-${mm}-${dd} ${hh}:${min}`;
}

