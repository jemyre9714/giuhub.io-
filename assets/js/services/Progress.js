// Keep saved results from previous releases. Private browsing may disable storage.
const key = (role, index, series) => [series, role, index].join(':');
export function clearedCase(role, index, series = 'long') {
  try {
    return localStorage.getItem(key(role, index, series)) === '1';
  } catch {
    return false;
  }
}
export function markCleared(role, index, series = 'long') {
  try {
    localStorage.setItem(key(role, index, series), '1');
  } catch {}
}
