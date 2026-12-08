/** Read Vite / CRA-compatible public env vars. */
export function env(name, fallback = "") {
  const viteKey = `VITE_${name}`;
  const craKey = `REACT_APP_${name}`;
  const meta = typeof import.meta !== "undefined" ? import.meta.env : {};
  return meta[viteKey] || meta[craKey] || fallback;
}
