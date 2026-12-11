export const rulings = [
  {
    stage: '第一審', date: '99.11.23', court: '臺灣臺中地方法院', number: '99年度重訴字第288號',
    positions: { melon: '原告', water: '被告' },
    result: '原告之訴及假執行聲請均駁回',
    reason: '法院認為西瓜寮已善意取得系爭土石所有權，因此第三河川局沒有不履行移轉所有權義務。判決也記載另案的土石扣押爭議：現場檢察官是徐錫祥，檢察事務官邵正興曾就查扣經過到庭作證。'
  },
  {
    stage: '第二審', date: '101.06.05', court: '臺灣高等法院臺中分院', number: '100年度重上字第28號',
    positions: { melon: '上訴人', water: '被上訴人' },
    result: '上訴及假執行聲請均駁回',
    reason: '法院認為西瓜寮撤回前案上訴，使第三河川局無法在第二審提出防禦方法，因此第三河川局不受第1381號判決參加效力拘束。'
  },
  {
    stage: '第一次發回', date: '102.06.13', court: '最高法院', number: '102年度台上字第1126號',
    positions: { melon: '上訴人', water: '被上訴人' },
    result: '原判決除假執行部分外廢棄發回',
    reason: '西瓜寮撤回上訴這件事，尚不足以證明民訴法第63條但書的要件。應查明第三河川局具體有哪些防禦方法因此未能使用。'
  },
  {
    stage: '更一審', date: '103.05.06', court: '臺灣高等法院臺中分院', number: '102年度重上更（一）字第25號',
    positions: { melon: '上訴人', water: '被上訴人' },
    result: '上訴駁回',
    reason: '更一審仍認為第三河川局不受前案參加效力拘束，並維持駁回西瓜寮的損害賠償請求。'
  },
  {
    stage: '第二次發回', date: '104.07.22', court: '最高法院', number: '104年度台上字第1360號',
    positions: { melon: '上訴人', water: '被上訴人' },
    result: '原判決廢棄發回',
    reason: '最高法院指出權利瑕疵擔保是法定無過失責任。土石經第三人主張所有並獲判返還確定，應再審究買受人能否依民法第353條行使債務不履行的權利。'
  },
  {
    stage: '更二審', date: '105.01.26', court: '臺灣高等法院臺中分院', number: '104年度重上更（二）字第40號',
    positions: { melon: '上訴人', water: '被上訴人' },
    result: '改判給付新臺幣50,505,690元及利息',
    reason: '法院以總得標價按未取得土石的數量比例計算損害，採用得標單價，而西瓜寮主張採起訴時市價。'
  },
  {
    stage: '第三次發回', date: '107.03.21', court: '最高法院', number: '106年度台上字第342號',
    positions: { melon: '上訴人', water: '上訴人' },
    result: '原判決除假執行部分外廢棄發回',
    reason: '兩造都提起上訴。最高法院要求再審究履行利益的市價基準、利息損害與權利濫用抗辯，也要求釐清所受損害與所失利益。'
  },
  {
    stage: '更三審・遊戲主案', date: '108.09.24', court: '臺灣高等法院臺中分院', number: '107年度重上更三字第17號',
    positions: { melon: '上訴人', water: '被上訴人' },
    result: '改判給付新臺幣127,222,777元及利息',
    reason: '法院採起訴時市價每立方公尺275元，扣除免支出的每立方公尺47.5元清運費。主文命自民國99年6月8日起按年利率5%計息。'
  }
];

export const partyNames = {
  melon: '西瓜寮開發股份有限公司',
  water: '經濟部水利署第三河川局'
};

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
  window.openCaseChronicle = () => dialog.showModal();
}
