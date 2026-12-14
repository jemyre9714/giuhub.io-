const FILE_ART = {
  submission: 0,
  gavel: 1,
  book: 2,
  scales: 3,
  money: 4,
  folder: 5,
  envelope: 6,
  transcript: 7,
  gravel: 8
};
const COURT_FILES = {
  e_prep: 'submission',
  e_join: 'envelope',
  e_1381: 'gavel',
  e_min: 'transcript',
  e_tender: 'book',
  e_withdraw: 'folder',
  e_deliver: 'gravel',
  e_abuse: 'scales'
};
const NOVELTY_ART = ['j_vegetable_bugs', 'j_over_my_dead_body', 'j_bicycle_robe', 'j_ferris_wheel', 'j_730_clock', 'j_gun', 'j_badge', 'j_wig', 'j_pineapple', 'j_chicken', 'j_pokeball', 'j_popcorn', 'j_earbuds', 'j_leaf'];
const COURT_STAFF = ['judge_left', 'judge_right', 'bailiff'];
const ADVOCATES = {
  melon: 0,
  melon_point: 1,
  water: 2,
  water_point: 3
};
function atlasCell(sheet, size, index, cls, label = '') {
  const x = index % size * 100 / (size - 1);
  const y = Math.floor(index / size) * 100 / (size - 1);
  const description = label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"';
  return `<span class="atlas-cell atlas-${sheet} ${cls}" style="--art-x:${x}%;--art-y:${y}%" ${description}></span>`;
}
export function courtStaffPortrait(key, cls = '', label = '') {
  const index = COURT_STAFF.indexOf(key);
  if (index === -1) return '';
  const x = index * 50;
  const description = label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"';
  if(key==='bailiff') return `<span class="atlas-cell atlas-court-staff atlas-bailiff ${cls}" style="--atlas-image:url(assets/staff57.webp);--art-x:50%;--art-y:100%" ${description}></span>`;
  return `<span class="atlas-cell atlas-court-staff ${cls}" style="--art-x:${x}%;--art-y:100%" ${description}></span>`;
}
export function advocatePortrait(key, cls = '', label = '') {
  if (!Object.hasOwn(ADVOCATES, key)) return '';
  const pose = ADVOCATES[key];
  return atlasCell(pose % 2 ? 'point' : 'advocates', pose % 2 ? 3 : 2, Math.floor(pose / 2), cls, label);
}
export function fileArtwork(kind, cls = '') {
  if (!Object.hasOwn(FILE_ART, kind)) return '';
  return atlasCell('files', 3, FILE_ART[kind], cls);
}
const MEME_ART = {
  j_over_my_dead_body: {
    x: 0,
    caption: 'over my dead body',
    theme: 'rally'
  },
  j_vegetable_bugs: {
    x: 100,
    caption: '南北菜蟲一起串聯',
    theme: 'council'
  }
};
export function evidenceArtwork(id, cls = '') {
  if (id === 'j_gun') return `<span class="evidence-sidearm ${cls}" role="img" aria-label="黑色法警制式手槍"><img src="assets/bailiff-sidearm.webp?v=1" alt="" draggable="false"></span>`;
  const meme = MEME_ART[id];
  if (meme) {
    return `<span class="atlas-cell atlas-memes meme-${meme.theme} ${cls}" style="--art-x:${meme.x}%;--art-y:50%" aria-hidden="true"><span class="meme-caption">${meme.caption}</span></span>`;
  }
  const kind = COURT_FILES[id];
  if (kind) return fileArtwork(kind, cls);
  const item = NOVELTY_ART.indexOf(id);
  return item === -1 ? '' : atlasCell('novelties', 4, item, cls);
}
