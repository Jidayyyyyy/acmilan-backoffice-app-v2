export async function fetchJson(url, init) {
  const res = await fetch(url, init);

  if (!res.ok) {
    let message = `Request failed with status ${res.status}.`;
    try {
      const body = await res.json();
      if (body && typeof body.message === "string") message = body.message;
    } catch {
      // ignore
    }
    const error = new Error(message);
    error.status = res.status;
    throw error;
  }

  const text = await res.text();
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

