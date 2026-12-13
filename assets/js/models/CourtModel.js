export function createCourtModel(search, hash) {
  const opts = new URLSearchParams(search);
  const mood = opts.get('mood') || '';
  const returns = opts.get('front') === '1';
  const guest = Number(opts.get('guest'));
  const presets = [[.23, .46, 0, 2.65, 0, 19], [0, .11, 0, 2.75, -3.52, 8.6], [1.08, .085, -4.16, 1.88, .58, 2.55], [-1.08, .085, 4.16, 1.88, .58, 2.55], [0, .085, 0, 2.8, -3.52, 2.82], [.18, .1, 5.17, 2.64, -2.52, 2.7], [0, .17, 0, 2.38, -1.5, 12.15]];
  presets.push(presets[4]); // 主持沿用審判長正面鏡位
  if (returns) presets.push([-1.05, .1, 4.28, 1.86, -1.94, 2.55]);
  if (opts.get('left') === '1') presets[1] = [0,.085,-2.8,2.60,-3.52,2.7];
  const guestView = presets.length;
  presets.push([-.18, .1, -5.17, 2.6, -2.52, 2.7], [0, .1, -3.45, 1.8, -1.88, 2.6], [0, .1, 0, 1.8, -.76, 2.7], [0, .1, 0, 1.8, -.76, 2.7]);
  const initial = guest >= 9 && guest <= 12 ? guestView + guest - 9 : hash === "#cast" ? 2 : /^[0-7]$/.test(opts.get("view")) ? Number(opts.get("view")) : 6;
  const goal = [...presets[initial]];
  function select(index) {
    if (!presets[index]) return;
    goal.splice(0, goal.length, ...presets[index]);
  }
  function rotate(dx, dy) {
    goal[0] = Math.max(-1.38, Math.min(1.38, goal[0] - dx * .006));
    goal[1] = Math.max(.08, Math.min(.82, goal[1] + dy * .005));
  }
  function zoom(k) {
    goal[5] = Math.min(26, Math.max(1.55, goal[5] * k));
  }
  return {
    opts,
    mood,
    returns,
    guest,
    guestView,
    presets,
    initial,
    goal,
    select,
    rotate,
    zoom
  };
}
