import { rulings } from './case-chronicle.js';

const events = [
  {
    title: '大安溪土石查扣',
    context: '民國91年7月，檢方到大安溪查扣土石。後來第三河川局公開標售土石，西瓜寮得標並繳清價金。剩餘土石涉入另案返還爭議，西瓜寮向第三河川局請求賠償。',
    question: '第一審怎麼認定西瓜寮取得土石的情形？',
    options: ['認為西瓜寮善意取得系爭土石所有權', '認為點交當然無效，西瓜寮從未取得任何土石'],
    answer: 0,
    alternative: '判命第三河川局賠償全部請求金額',
    river: true
  },
  {
    title: '撤回上訴的後果',
    context: '第三河川局曾在第1381號返還土石事件輔助西瓜寮。西瓜寮撤回前案上訴後，第三河川局主張自己失去在第二審提出防禦的機會。',
    question: '這次第二審如何處理第1381號判決的參加效力？',
    options: ['認為第三河川局仍受參加效力拘束', '認為撤回使第三河川局無法防禦，因此不受拘束'],
    answer: 1,
    alternative: '撤銷第一審，直接改判西瓜寮全部勝訴'
  },
  {
    title: '說清楚失去哪項防禦',
    context: '西瓜寮上訴最高法院，爭執第二審單憑撤回前案上訴，就排除了前案參加效力。',
    question: '最高法院要求就哪件事提出具體證明？',
    options: ['有哪些已提出的防禦方法因西瓜寮的行為未能使用', '西瓜寮得標後是否曾經轉售土石'],
    answer: 0,
    alternative: '維持原判決，駁回西瓜寮上訴'
  },
  {
    title: '追查參加人的防禦方法',
    context: '第一次發回後，更一審重新查閱前案卷證，檢視第三河川局原先提出的刑案扣押資料，以及西瓜寮撤回上訴對第二審防禦的影響。',
    question: '更一審是否認定第三河川局受前案參加效力拘束？',
    options: ['認定受拘束，因為第一審參加即不得例外', '仍認定不受拘束，並審究扣押卷證與撤回上訴的影響'],
    answer: 1,
    alternative: '判命第三河川局按起訴時市價賠償'
  },
  {
    title: '賣方的權利瑕疵擔保',
    context: '西瓜寮繳清價金，第三人漢臨公司卻在前案獲判返還土石。最高法院重新檢視賣方應擔保的權利內容。',
    question: '最高法院指出權利瑕疵擔保屬於哪一類責任？',
    options: ['必須證明賣方故意或過失的責任', '法律所定的無過失責任'],
    answer: 1,
    alternative: '駁回上訴，維持更一審判決'
  },
  {
    title: '用得標總價估算短少',
    context: '更二審處理未取得的559,221立方公尺土石。兩造爭執應按當初的得標價，還是依起訴時的市價折算。',
    question: '更二審用哪個基準算出本金？',
    options: ['以得標總價按未取得土石的數量比例計算', '以起訴時每立方公尺275元扣除清運費'],
    answer: 0,
    alternative: '改判給付新臺幣127,222,777元及利息'
  },
  {
    title: '兩造上訴，重新審究市價',
    context: '更二審部分准許賠償後，西瓜寮與第三河川局都上訴。最高法院檢查履行利益的估價時點、利息損害及權利濫用抗辯。',
    question: '若債權人起訴前未曾請求賠償，這份判決採哪個時點的市價作為估算基準？',
    options: ['以得標日單價為準', '以起訴時市價為準'],
    answer: 1,
    alternative: '兩造上訴均駁回，維持更二審金額'
  },
  {
    title: '清運費與一億兩千萬判賠',
    context: '更三審面對下列數字：未取得土石559,221立方公尺、起訴時每立方公尺市價275元、每立方公尺清運費47.5元。',
    question: '更三審如何處理西瓜寮因未取得土石而省下的清運費？',
    options: ['把免支出的清運費從損害中扣除', '把清運費加到土地與土石的價值上'],
    answer: 0,
    alternative: '維持更二審本金新臺幣50,505,690元'
  }
];

export const rulingModes = rulings.map((ruling, index) => ({ ...ruling, ...events[index] }));

export function rulingScenes(caseIndex) {
  const ruling = rulingModes[caseIndex];
  if (!ruling) return [];
  const alternatives = [ruling.result, ruling.alternative];
  const resultAnswer = (caseIndex + 1) % 2;
  if (resultAnswer === 1) alternatives.reverse();
  return [
    { type: 'ruling_brief', ruling },
    { type: 'ruling_question', ruling, question: ruling.question, options: ruling.options, answer: ruling.answer, explanation: ruling.reason },
    {
      type: 'ruling_question', ruling, question: '這份判決的主文結果是什麼？',
      options: alternatives, answer: resultAnswer, explanation: ruling.result
    },
    { type: 'ruling_result', ruling }
  ];
}
