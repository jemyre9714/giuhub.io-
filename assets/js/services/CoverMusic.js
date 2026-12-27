// Background music is intentionally disabled at the user's request.
// Keep the public interface so game controllers can continue to render safely.
export function syncMusic(root, model) {
  for (const id of ['cover-music', 'court-music']) {
    root?.querySelector?.('#' + id)?.remove();
  }
}
