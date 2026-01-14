export function toDateTimeLocalInputValue(value) {
  if (!value) return "";

  const date = new Date(value);
  if (Number.isNaN(date.valueOf())) return "";

  const pad = (n) => String(n).padStart(2, "0");
  const yyyy = String(date.getFullYear());
  const mm = pad(date.getMonth() + 1);
  const dd = pad(date.getDate());
  const hh = pad(date.getHours());
  const min = pad(date.getMinutes());
  return `${yyyy}-${mm}-${dd}T${hh}:${min}`;
}

