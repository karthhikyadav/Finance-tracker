export function generateId() {
  return "t" + Date.now() + Math.random().toString(36).slice(2, 7);
}
