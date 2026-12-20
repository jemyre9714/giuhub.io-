export function createCourtModel(search, hash) {
  const opts = new URLSearchParams(search);
  const mood = opts.get('mood') || '';
  const returns = opts.get('front') === '1';
  const guest = Number(opts.get('guest'));
  // 面向法官席，右側為原告／上訴人，左側為被告／被上訴人。
  // x、z、人物底部高度、人物寬高、特寫角度
  const seats = {
    0:[6,1.35,1.04,1.55,-1.16], 1:[-6,1.35,1.04,1.55,1.16],
    2:[0,-3.52,1.54,1.66,0], 3:[-2.8,-3.52,1.54,1.39,0], 4:[2.8,-3.52,1.54,1.39,0],
    5:[7.5,5.35,1.02,1.59,-.74], 6:[-6,3.66,1.04,1.45,1.16],
    9:[-1.96,-.94,1.04,1.34,0], 10:[1.96,-.94,1.04,1.34,0],
    11:[-2.72,5.22,1.04,1.34,.24], 12:[2.72,5.22,1.04,1.34,-.24]
  };
  const closeUp = id => {
    const [x,z,base,size,angle]=seats[id];
    return [angle,.085,x,base+size*.54,z,Math.max(2.25,size*1.55)];
  };
  const presets = [
    [.09,.53,0,1.7,3.15,23.8], [0,.11,0,2.67,-3.52,8.95],
    closeUp(0),closeUp(1),closeUp(2),closeUp(5),[0,.24,0,2.12,-.45,16.05],closeUp(2)
  ];
  if (returns) presets.push(closeUp(6));
  const guestView = presets.length;
  presets.push(...[9,10,11,12].map(closeUp));
  const leftJudge = opts.get('left') === '1';
  const initial = guest >= 9 && guest <= 12 ? guestView + guest - 9 : hash === "#cast" ? 2 : /^[0-7]$/.test(opts.get("view")) ? Number(opts.get("view")) : 6;
  const goal = leftJudge ? closeUp(3) : [...presets[initial]];
  function select(index) {
    if (!presets[index]) return;
    goal.splice(0, goal.length, ...presets[index]);
  }
  function rotate(dx, dy) {
    goal[0] = Math.max(-1.17, Math.min(1.17, goal[0] - dx * .006));
    goal[1] = Math.max(.08, Math.min(.82, goal[1] + dy * .005));
  }
  function zoom(k) {
    goal[5] = Math.min(26, Math.max(1.55, goal[5] * k));
  }
  return {
    seats,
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
