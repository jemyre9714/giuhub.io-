import { rulings, partyNames } from '../models/Rulings.js';
export function installCaseChronicle() {
  const dialog = document.getElementById('case-chronicle');
  dialog.querySelector('.chronicle-list').innerHTML = rulings.map((ruling, index) => `
    <li class="${index === rulings.length - 1 ? 'chronicle-main' : ''}">
      <details ${index === rulings.length - 1 ? 'open' : ''}>
        <summary>
          <span class="chronicle-stage">${ruling.stage} <time>民國 ${ruling.date}</time></span>
          <strong>${ruling.number}</strong>
          <span>${ruling.result}</span>
        </summary>
        <div class="chronicle-reason">
          <p>${ruling.positions.melon}：${partyNames.melon}<br>${ruling.positions.water}：${partyNames.water}</p>
          <p>${ruling.reason}</p>
          <small>來源｜${ruling.court} ${ruling.number}民事判決</small>
        </div>
      </details>
    </li>`).join('');
  return () => dialog.showModal();
}
