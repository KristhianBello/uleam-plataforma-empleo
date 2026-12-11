// Persistencia simulada con localStorage (datos 100% ficticios).
const PREFIX = 'uleam-empleo:'
export const load = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(PREFIX + key)) ?? fallback } catch { return fallback }
}
export const save = (key, value) => localStorage.setItem(PREFIX + key, JSON.stringify(value))
