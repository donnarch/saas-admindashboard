import { AUTH_TOKEN_KEY, API_BASE_URL, API_TIMEOUT } from "@/constants";

// ─── Base fetch wrapper ───────────────────────────────────────────────────
// We use native fetch (no axios) to keep bundle lean.
// All feature services import from here.

const defaultHeaders = () => {
  const headers = { "Content-Type": "application/json" };
  const token = localStorage.getItem(AUTH_TOKEN_KEY);
  if (token) headers["Authorization"] = `Bearer ${token}`;
  return headers;
};

// ─── Core request ─────────────────────────────────────────────────────────
async function request(endpoint, options = {}) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), API_TIMEOUT);

  const config = {
    headers: { ...defaultHeaders(), ...options.headers },
    signal: controller.signal,
    ...options,
  };

  try {
    const res = await fetch(`${API_BASE_URL}${endpoint}`, config);
    clearTimeout(timeoutId);

    // Parse response
    const contentType = res.headers.get("content-type") || "";
    const data = contentType.includes("application/json")
      ? await res.json()
      : await res.text();

    if (!res.ok) {
      const error = new Error(data?.message || `HTTP ${res.status}`);
      error.status = res.status;
      error.data = data;
      throw error;
    }

    return data;
  } catch (err) {
    clearTimeout(timeoutId);

    if (err.name === "AbortError") {
      throw new Error("Request timed out. Please try again.");
    }

    // Unauthorised — clear token and redirect to login
    if (err.status === 401) {
      localStorage.removeItem(AUTH_TOKEN_KEY);
      window.location.href = "/login";
    }

    throw err;
  }
}

// ─── HTTP methods ─────────────────────────────────────────────────────────
export const api = {
  get: (endpoint, options = {}) =>
    request(endpoint, { method: "GET", ...options }),
  post: (endpoint, body, options = {}) =>
    request(endpoint, {
      method: "POST",
      body: JSON.stringify(body),
      ...options,
    }),
  put: (endpoint, body, options = {}) =>
    request(endpoint, {
      method: "PUT",
      body: JSON.stringify(body),
      ...options,
    }),
  patch: (endpoint, body, options = {}) =>
    request(endpoint, {
      method: "PATCH",
      body: JSON.stringify(body),
      ...options,
    }),
  delete: (endpoint, options = {}) =>
    request(endpoint, { method: "DELETE", ...options }),
};

export default api;
