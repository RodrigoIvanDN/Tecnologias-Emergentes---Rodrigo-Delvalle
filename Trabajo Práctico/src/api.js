export async function api(path, { token, method = "GET", body, signal } = {}) {
  const headers = { Accept: "application/json" };
  if (token) headers.Authorization = `Bearer ${token}`;
  if (body !== undefined) headers["Content-Type"] = "application/json";

  const response = await fetch(path, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
    signal,
  });

  if (response.status === 204) return;

  const data = await response.json().catch(() => null);
  if (!response.ok) {
    const error = new Error("No se pudo completar la solicitud.");
    error.status = response.status;
    error.details = data;
    throw error;
  }

  return data;
}
