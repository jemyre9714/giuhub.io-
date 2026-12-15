import {library} from "./General.js?v=71";
// Fictional dossier. Numbers refer to the 41 headings of the procedure syllabus.
// heading | title | place | scene | exhibit | move | trap | challenge | question | consequence | comparative sources
const script=`
24|午夜的報案|高雄港・值班室|23:48，報關行的杜小姐打電話給值班檢察官。保管室的藍色封袋不見了，裡面有一枚價值八十萬元的晶片。她只記得一件橘色雨衣。|報案錄音：封袋編號 B17，失蹤時間約在 23:30，尚不知來人姓名。|先保留報案內容，查明進出紀錄|等查出全名才准立案|嫌疑人姓名還空著，檢察官不能開始偵查。|啟動偵查需要姓名，還是具體犯罪嫌疑？|失物位置和時間已可查證。檢方開始偵查，門禁資料出現快遞員林澈的名字。|neutral initiate
0|另一張收據|翌日・律師事務所|林澈來電。「律師，我拿的是退件。那張收據，怎麼沒人看？」你收到他從貨車裡拍的照片。|複寫收據：23:32，退件 B71，經手人林澈。末兩碼有暈墨。|請承辦人一併調取退件原單|只整理對林澈不利的進出表|承辦公務員只須收集指控他的資料。|誰要注意有利於被告的線索？|收據進卷，但照片尚不足以確認真偽。你把 B17、B71 並排寫在筆記上。|neutral initiate
1|倉庫的私規|港務會議室|主任拿出員工簽過的保管規約。「我們投票就能定他有罪，大家都同意過。」|規約第八款：違反出入規定，由內部評議。|分開處理公司紀律和刑事程序|簽署同意由公司直接科刑的協議|全員同意就可以取代法定刑事程序。|處理內部違規和國家追訴的界線在哪裡？|主任只能提供規約與證言。違規本身不能代替法院對犯罪的審理。|charge scope
20|會消失的九十秒|保全機房|機房每隔一天循環覆寫。檢察事務官說要等下週才能調帶，距離舊檔消失只剩十五分鐘。|維護通知：北門鏡頭於今晚 23:30 自動輪替。|立即具體聲請檢察官保全北門原檔|等一審再請法官傳喚管理員|偵查中辯護人沒有聲請保全影像的途徑。|要說明哪項證據、什麼風險、向誰聲請？|你列出鏡頭、時段及覆寫風險。原檔獲保存，但值班員先交來的截圖只有半張臉。|verify jmap
4|玻璃門外|分局・詢問室|林澈已被列為犯罪嫌疑人。你帶著委任書趕到，值班員說：「先問完再叫律師。」|通話紀錄：林澈在第一次警詢前已要求選任辯護人。|表明受任並要求依法在場|等起訴後才接受委任|沒有起訴，犯罪嫌疑人就沒有選任辯護人的權利。|選任辯護與限制在場的條件相同嗎？|先確認選任權，再獨立審查在場、筆記及陳述意見的限制。你陪林澈坐下。|assist jcounsel
10|錄音燈亮起|分局・詢問室|「先告訴我，封袋是不是你拿的？」員警只說出竊盜罪名，林澈看向你。|錄音開頭：告知罪名後直接詢問，未提緘默或有利證據。|請先完整告知權利再回答|要求他立刻回答以免被視為認罪|警方只要念出罪名，就完整履行告知義務。|警詢前有哪幾項資訊不能省略？|警詢準用訊問告知規則。林澈確認可以保持緘默，並請求調取當晚派車單。|record jnight
5|被剪掉的半句|分局・簽名桌|筆錄寫著「我拿了藍袋」。林澈說：「後面還有一句，是主管交給我的退件。」|錄音 04:17：我拿了藍袋，是主管交給我的退件。|請附記補充內容並核對錄音|先簽名，讓承辦人自行決定是否補記|筆錄只要保留前半句，當事人請求補充也可不理。|先問筆錄如何製作，再問與錄音不符的效果。|筆錄補進後半句。若對內容仍有爭執，要再比對原始影音，不能只看摘要。|record jnight
6|搬離宿舍|事務所・委任資料|林澈的港區宿舍漏水，他暫住臺南。戶籍仍在臺中，他擔心傳票寄錯。|租約：臺南市安平區，租期六個月，已入住。|向承辦機關陳明實際居所|只留無人收件的戶籍地址|送達處所只能填戶籍地。|住所、居所和代收人如何區分？|你協助他陳明居所並確認收件安排，另外檢查是否須指定代收人。|service delivery
8|停航的早晨|地檢署・候訊區|傳票合法送達。林澈在離島送貨，返航班次因颱風取消。承辦人準備依一般不到場規定拘提。|停航公告：開庭日前一晚起至次日中午全線停航。|提出停航證明，請查明是否有正當理由|只核對簽收日就同意拘提|合法傳喚後沒出現，縱有正當理由也能依第75條拘提。|本次走一般拘提，還是另有逕行拘提事由？|承辦人核實交通中斷，改期傳喚。若另主張逕行拘提，須提出獨立依據。|stop jstop
9|單程船票|地檢署・複訊室|檢方調出一張單程船票，認為林澈打算離境。他交給你返程派車單和雇主證明。|訂票單：高雄到澎湖，返程由公司另行安排。|要求說明具體逃亡風險與必要性|把國內航程直接當成出境紀錄|只要持有船票且涉案，就必須限制出境出海。|船票究竟支持哪個法定事由？|國內航程不等於逃亡。你要求逐一核對重大嫌疑、具體事由與必要性。|a0 jbail
14|第三個日落|偵查卷・定位報告|另一輛貨車也使用林澈的門禁卡。卷內顯示警方預定對林澈連續定位七十二小時，卻沒有許可文件。|定位日誌：同一對象、連續三日，未見中斷或法院許可。|調閱實施起迄及法院許可紀錄|認為只記位置便可無限追蹤|未錄到對話，定位一週也完全不涉及法院許可。|追蹤多久？是連續時間還是累計日數？|本案超過連續二十四小時與累計二日的界線。要查許可與法定程序，不能憑資料種類跳過審查。|a4 jphone
13|沒有簽名的紙|林澈租屋處|調查人員出示檢察官簽名的公文，想進屋翻找失物。林澈沒有同意，現場也無其他無票例外。|公文影本：標題為調查函，沒有法官簽名。|核對搜索票簽發人及搜索範圍|把調查函當成法官搜索票|檢察官在調查函簽名就等同核發搜索票。|本題沒有無票例外，誰有簽發權？|你記錄異議。後來法院另行核發搜索票，執行人員只找到 B71 的簽收底單。|a6 jentry
11|聲押庭的空位|地院・羈押審查庭|檢方提出林澈刪除群組訊息的照片，聲請羈押。你拿出已完整備份的對話和固定住址證明。|備份回條：公司伺服器已封存相關對話，管理權限已收回。|請求揭示聲押事實並提出具保替代|承認有重大嫌疑就放棄必要性審查|即使備份完整，只要嫌疑重大就一定要押。|原因是否仍存在？有沒有侵害較小的作法？|法官訊問後採具保替代。這只是保全決定，林澈是否有罪仍待審判。|a0 p737
23|兩個編號|地檢署・偵查終結|檢察官取得刷卡表與倉管指述，認為已有足夠嫌疑。你手中的退件底單仍有一處污漬。|偵結清單：刷卡資料、目擊指述、退件底單，袋碼仍有爭議。|區分起訴門檻與審判證明程度|把起訴決定直接當成定罪證明|能起訴就等於已經排除合理懷疑。|誰作起訴決定？誰在審判中認定犯罪？|檢方決定提起公訴。仍有爭點可在法院調查，辯方也可主張犯罪嫌疑不足。|neutral initiate
25|空白的犯罪事實欄|地檢署・起訴書|檢方打電話通知要告林澈，隨後寄來一份起訴書。你要辨認哪一步才是通常公訴的提起。|收文戳：高雄地院收受書狀，列有被告、B17失竊經過、證據及法條。|查法院收文及起訴書所載事實|以電話通知日當作法院收案日|檢察官電話通知辯護人，就已向法院提起通常公訴。|書狀交給誰？犯罪事實怎麼界定？|正式起訴書指控林澈在北門取走 B17。你把卷內另一件退貨爭議另外標記。|a1 scope
2|兩座城市|高雄地院・收案處|控方指稱取貨地在高雄。林澈的住所位於臺中，辯護團隊有人建議主張高雄毫無管轄權。|起訴書附圖：涉嫌取走封袋之處位於高雄港北門。|分別核對犯罪地、住所及居所|只准住所地法院受理|戶籍在臺中，高雄的犯罪地法院當然無權審理。|同一件事可以有數個土地管轄連結嗎？|高雄有被指控的犯罪地連結。判斷管轄不代表先認定他真的拿走封袋。|jurisdiction p14
15|舉證的方向|地院・準備程序|合議庭整理爭點。檢察官把橘色雨衣放在桌上：「請辯方證明穿這件的人不是他。」|發放清冊：當班共有十二名員工領用同款雨衣。|要求檢方證明身分和取物事實|承擔證明被告絕對清白的責任|被告已經被起訴，不能自證無罪就應判有罪。|誰負舉證責任？衣服能識別到個人嗎？|法院把「人是誰」及「拿哪一袋」列為不同待證事實。橘色只能縮小範圍。|neutral jphone
26|隔壁座位的指認|地院・審判庭|共同被告、倉管周岑指向林澈：「我看他抱著藍袋離開。」法官要用這句話認定林澈的行為。|庭訊筆錄：周岑起先只以被告身分接受訊問，辯方尚未詰問。|要求就林澈部分依法踐行人證程序|把共同被告的陳述直接當證人證言|合併審判就可以一律省略人證程序和詰問。|同一個人對自己與對他人的案件，身分有何不同？|法院區分兩人的程序地位。你取得對指認基礎提問的機會。|lin cr4
17|證人停了三秒|地院・證人席|保全何叔說，當晚有人借走他的門禁卡。再問下去，答案可能顯示他也參與犯罪。|訊問提綱：何叔是否明知用途而借出門禁卡？|請法官確認自陷刑事追訴風險並依法告知|要求他無條件回答所有問題|證人不是被告，絕對不能拒絕這個問題。|這個回答可能使誰遭受刑事追訴或處罰？|法院先處理具體問題的拒證事由。你改從門禁系統的借用紀錄查證。|a2 jwitness
16|那句「是我」|地院・證據調查|周岑撤回指認。檢方改播放林澈另一次自願承認拿走 B17 的錄音，要求單靠自白認定失竊。|錄音逐字稿：林澈說「是我拿的」。稍後才提到他沒看清編號。|要求指出獨立補強資料及其證明內容|把同一錄音抄成兩份作獨立補強|只要自白出於自由意志，單憑它就可以定罪。|任意性解決了真實性和補強問題嗎？|辯方要求比對原始派件表。重複同一句自白不會使它變成獨立來源。|huang jtime
18|慢了七分鐘的鐘|地院・鑑定席|影像鑑定人表示，北門錄影的鐘慢了七分鐘。檢方只交結論，沒說拿什麼當校時基準。|鑑定附件：只列差值 420 秒，未交代取樣及比對方法。|請說明專業、資料、方法和本案適用|只核對鑑定人的學位就結束|鑑定人有資格就不用交代校時方法。|什麼資料能讓第三人重查這七分鐘？|鑑定人補交對時資料。你發現檢方截圖的時間點可能落在另一班車進站時。|expert report
19|北門的死角|高雄港・勘驗現場|法官帶同雙方回到北門。站在周岑當晚的位置，中間隔著一排貨櫃和濕透的帆布。|勘驗圖：值班亭能看見出口，但封袋架被貨櫃遮住。|請法院記明觀察位置、遮蔽物與差異|否認法院有權到現場觀察|只有檢察官能勘驗，法院不能親自查明視線。|誰得實施勘驗？今天的條件和當晚一樣嗎？|勘驗紀錄區分看得到出口與看得到袋碼。雨量未能重現，這項限制也寫入筆錄。|verify jmap
22|他還有話要說|地院・辯論終結前|你說完辯論意旨。林澈握著衣角：「我想講清楚，退件時為什麼簽了兩次。」|審判筆錄草稿：辯護人已辯論，被告本人尚未獲詢問。|請審判長詢問被告有無最後陳述|由律師代替被告放棄發言|辯護人講過就能略過被告本人的最後陳述。|哪個動作必須發生在宣示辯論終結以前？|林澈說出收據一式兩聯。法院重新核對後給雙方辯論及最後陳述機會。|sentence last
21|第一份判決|地院・宣判日|審判長宣示無罪。證據無法排除林澈拿的是 B71。書記官把判決與先前的具保裁定分開歸檔。|卷面：終局無罪判決一份、程序裁定一份。|區分終局判決與其他裁定|將法院所有決定一律稱為判決|只要法院作成決定，就全部是判決。|法律指定用判決處理嗎？|本件無罪用判決。其他事項原則以裁定處理。檢方仍可在法定期間提出上訴。|neutral jappeal
29|宣判隔天的上訴狀|地院・收狀窗口|檢方在宣示無罪隔天就提出上訴。書面判決還沒送達，林澈問：「是不是已經結束了？」|時間表：週一宣判，週二收狀，週五才送達判決。|核對宣示、送達與提起日|主張送達前一切上訴都無效|只要送達前提出就必然無效。|期間從何時起算？宣示後能否先行上訴？|上訴期間為二十日，送達後起算。宣示後送達前的上訴仍有效。|service delivery
30|四個字的理由|高院・二審準備|初稿只有「認事錯誤」。承辦檢察官隨後提出補充理由，指摘第一審比錯監視器時間。|補充理由書：逐一指出影像時間碼與派件表的差異。|檢查具體指摘與補正程序|接受任何空泛的不服宣言|第二審永遠不用敘述具體上訴理由。|理由能否指向原判決的某一處錯誤？|法院檢查補提是否合法。二審重新調查，採另一份對時表，改判竊盜有罪。|appeal jappeal
28|檢察官寄來的副本|二審宣判後・閱卷室|林澈第一次被判有罪。檢察官發現判決理由把 B71 寫成 B17，主動交給你一份核對表。|核對表：原始碼 B71，二審理由第六頁卻記為 B17。|區分為被告利益上訴與本案第三審資格|斷言檢察官永遠只能求重判|檢察官在任何案件都不能為被告利益上訴。|誰能為被告利益上訴？特別限制是否另有規定？|一般規則容許檢方為被告利益上訴。但竊盜初次有罪的例外另有限定，本案由林澈一方提起。|appeal p752
3|熟悉的署名|最高法院・分案通知|準備第三審時，你在合議庭名單看見參與本案第二審有罪判決的法官。|人事核對：同一法官已在下級審簽署本案實體判決。|指出曾參與前審裁判的事實|等對方同意後才處理法定迴避|雙方都沒聲請，參與前審的法官就能在上級審繼續裁判。|這是跨審級，還是同審級發回更審？|法院核對後更換法官。不要把本例直接套用到同一審級更審。|review p14
31|最後一道門|最高法院・上訴理由書|竊盜案一審無罪、二審首次有罪。二審對兩份相反的對時報告沒有交代理由，你受林澈委任撰狀。|判決節本：一處認為時鐘準確，另一處卻採用七分鐘校正。|先查第376條例外，再指摘理由矛盾|只要求最高法院重新看一次雨衣顏色|只要能上第三審，就不用指出任何判決違法。|先判斷能否上訴，再問理由具體指向哪種違法。|本案依初次有罪例外上訴。故事中最高法院因理由矛盾撤銷發回，更審核對原始條碼後改判無罪。|appeal p752
`.trim().split('\n').map(r=>r.split('|'));
const mainCount=script.length;
script.push(...`
7|風災後的信封|收狀處|假設二審判決送達後，林澈因災害受困，非因過失錯過上訴期限。今日剛獲救。|救援紀錄記載受困起迄時間。|聲請回復並同時補行上訴|等准許後才補上訴|只要提出證明，何時補上訴都行。|原因消滅後多久？要同時做什麼？|原因消滅後十日內向原審法院以書狀聲請，釋明原因與消滅時期，同時補行上訴。|service delivery
12|病歷的陰影|地院訊問室|檢方拿出多年前的失眠門診單，聲請將林澈暫行安置，未提出現時危險資料。|舊診斷書只描述難以入睡。|逐項檢查危險與急迫性|以有過就診紀錄為充分理由|看過精神科就必須暫行安置。|病歷能證明行為時狀態和目前危險嗎？|要求法院訊問並審查重大嫌疑、刑法第19條前二項原因之可能、公共安全危險及緊急必要，不能靠標籤決定。|expert time
27|另一條起點|地院服務台|假設失主杜小姐尚未報案，想直接向法院追訴竊盜。|她帶著所有權證明及親筆自訴狀，未委任律師。|提醒須委任律師|以親自到場取代代理|被害人親簽便可免除自訴的律師代理。|自訴和向警方提告有何不同？|直接自訴應委任律師。另讀准許提起自訴的途徑，兩者前提不同。|charge complaint
32|羈押裁定送達|看守所接見室|假設法院裁定羈押，林澈希望上級法院撤銷。|封面記載羈押裁定及送達日期。|向原法院提出抗告書狀|撰寫對有罪判決的上訴狀|羈押裁定要用判決上訴程序救濟。|先看裁判種類，再查抗告限制。|羈押裁定可抗告，原則於送達後十日內向原法院提出，勿混同撤銷羈押。|jurisdiction jbail
33|遺失的底片|確定後兩年|假設有罪確定，清倉找到從未評價的另一角度原檔，可見袋號 B71。|新原檔和舊收據時間吻合。|連同全卷檢驗能否動搖原判|只看檔案建立日期|判決前已存在的資料絕不可能是新證據。|原審有無調查斟酌？新舊資料合看如何？|為受判決人利益聲請再審，具體交代未及斟酌及足以導向無罪的理由，仍待法院審查。|review jmap
34|判決之外|最高檢察署|假設有罪確定，卷內清楚記載法院未給被告最後陳述機會。|審判筆錄在律師發言後直接記載終結。|向檢察總長陳請審查|由被告直接提非常上訴|當事人本人能向最高法院提非常上訴。|確定案件違法由誰發動救濟？|檢察總長得向最高法院提起。陳請不等於已經提起，也不同於發現新證據。|review last
35|缺席的庭期|簡易庭|檢察官聲請簡易判決處刑，但卷中只有模糊背影，連失物編號也無法確認。|鑑識結果無從辨識人物。|說明證據不足，請改通常程序|因案情簡短直接判刑|只要檢察官聲請，證據不足也可簡易處刑。|現有資料是否足以認定犯罪？|檢查偵查自白或其他現存證據、可科刑種及訊問必要。本例應改行通常程序。|simple brief
36|不能代簽的名字|準備程序|普通竊盜公訴案，家屬已賠償。林澈拒絕承認取走晶片。|和解書只有父親和失主簽名。|確認本人意願及認罪|用家屬賠償換取協商判決|家屬簽署和解就等於被告認罪並達成協商。|哪些人須形成合意？|民事和解不能代替被告認罪及法定協商。仍須檢查檢方聲請、法院同意與審查等程序。|plea settled
37|寄放的貨車|第三人到庭|檢方擬沒收租賃公司的車，公司說自己不知車輛用途。|行照與租約均指向第三人。|通知車主並處理參與程序|未聽車主陳述就認定其知情|第三人不是被告，永遠不能參與沒收程序。|財產可能被沒收時，如何讓權利人防禦？|第三人得在最後事實審辯論終結前聲請參與，另查法院依職權裁定及例外。參與不等於沒收成立。|confiscate jmoney
38|旁聽席的請求|地院服務台|失主杜小姐以單純普通竊盜被害人身分聲請訴訟參與。|起訴書只有普通竊盜。|查列舉範圍，另保障表示意見|一律當作正式參與人|所有財物失竊的被害人都當然有訴訟參與資格。|表示意見與法定參與資格是否相同？|本例不在第455條之38列舉範圍內，仍應另外檢查被害人陳述意見的保障。|victim participate
39|提早寄出的通知|執行科|假設一審判有期徒刑，被告已合法上訴，卻收到立即入監服刑的通知。|收狀戳顯示上訴未逾期，案件尚未確定。|核對確定日及執行依據|把宣判當作一律確定|普通有期徒刑一宣判就必須立即執行。|本案是否有特別規定？|原則待裁判確定後執行。本例尚未確定，若執行指揮不當，另查聲明異議。|execute enforce
40|八十萬元的去向|地院民事收狀台|假設公訴後一審辯論尚未終結，晶片所有人杜小姐想在刑事程序內求償。|發票與序號顯示她是直接受損人。|向刑事法院提起附帶民事訴訟|認為只能找檢察官代為收款|犯罪直接受損者必須等刑事有罪確定才可附帶求償。|何人能對何人請求？何時提出？|可對被告及依民法負賠償責任者起訴。注意起訴後至二審辯論終結前，一審辯論終結後至提起上訴前除外。|civil damages
`.trim().split('\n').map(r=>r.split('|')));
script.push(...`
41|失去的四十分鐘|精神鑑定室|改設林澈突發非自招的精神障礙，行為時完全不能辨識違法。鑑定人要你區別失憶和辨識能力。|急診病歷、當晚錄影與鑑定一致支持完全喪失。|聚焦行為當時的能力|只問隔天能否背出袋號|完全不能辨識違法也只能減刑。|不能辨識與顯著減低有何區別？|符合第19條第1項時不罰，法院應為法律判斷，不能把記憶缺口直接視為無責任能力。|alic j19
42|仍能停下來嗎|鑑定人出庭|另設非自招疾病使林澈依辨識行為的能力顯著減低，但沒有完全喪失。|鑑定報告記載控制能力仍部分保留。|主張法院得減輕其刑|主張必然不罰|顯著減低與完全喪失的法律效果相同。|條文寫得減輕，還是應減輕？|第19條第2項保留裁量。應具體說明症狀如何影響行為控制，再論是否減刑。|alic j19
43|雨夜之前・借酒壯膽|刑事庭・勘驗通話與北門影像|獨立假設。林澈為殺害周平而飲酒壯膽，明知會陷入失控仍刻意如此。其後他依計畫出拳，周平倒地後送醫不治。假設經法院調查，出拳時確已欠缺控制能力。|通話原檔確認殺意早於飲酒。監視器記錄出拳與倒地。法醫確認死亡由本次攻擊造成。精神鑑定另就控制能力提出意見。|分別調查飲酒前的殺意、失控原因和死亡因果|只憑醉態推定殺意與責任能力|所有喝酒後致人死亡的案件都能直接排除減免，不必調查喝酒前的想法。|把時間拉回第一杯之前。他有什麼計畫？失控後發生的是原先預想的侵害嗎？|本例先有殺意，再故意使自己失控，實現原計畫。依刑法第19條第3項排除前二項減免。工具理論把清醒者看成利用失去責任能力的自己犯罪，著手前移仍有爭議。殺人故意及死亡因果須另證，不能從醉態直接推出。|alic j19
44|沒有預告的反應|醫師補充意見|改設依醫囑用藥後首次出現無法預見的嚴重反應，無資料顯示服藥前對後來侵害有故意或預見可能。|處方與用藥紀錄相符，無類似病史。|調查服藥前預見可能性|以親手服藥直接排除減免|凡自行服藥必屬原因自由行為。|自主用藥等於可歸責地引起犯罪嗎？|尚不能套用第3項。回到行為時審查前兩項，並獨立檢驗犯罪故意。過失不能替代竊盜故意。|alic j19
45|和解的重量|科刑辯論|另設竊盜成立，林澈賠償並致歉。檢方說量刑只能看晶片價格。|收據證明全額給付，失主另陳述停工損失。|併陳動機、損害與事後態度|只念估價單|宣告刑不得衡量犯罪後態度。|如何呈現有利和不利量刑資料？|以責任為基礎綜合審酌，和解不保證減刑，並應聽取被害人意見。|sentence j59
46|最低刑的界線|量刑辯論|假設林澈因家庭突遭變故而犯案。雙方對最低刑是否仍嫌過重有爭執。|急難救助申請、返還證明和失主損害表並列。|解釋為何法定下限仍過重|單以初犯要求必減|只要初犯又和解，法院就必須酌減。|普通量刑與突破下限的門檻相同嗎？|綜觀犯罪情狀，須顯可憫恕且最低刑仍過重，才得酌減。戶況本身不能自動成立。|sentence j59
47|凌晨的來電|警局值班台|假設警方只知失竊，尚無確切根據懷疑林澈。他主動報明自己犯罪並接受裁判。|錄音早於門禁名單送達，值班簿只載失物。|比對嫌疑形成時點|認為有報案就已發覺行為人|警方一知道失竊，就再無自首可能。|知道案件是否等於已合理懷疑特定人？|本例可成立自首，普通竊盜得減輕，非必減。若早已有確切根據合理懷疑他，再承認可能僅屬自白。|sentence j62
48|手伸到一半|庫房錄影|假設林澈意圖據為己有，已伸手抓取眼前他人管領的晶片，未碰到就被制止。|連續畫面可見手伸向晶片，尚未取得支配。|檢查著手與未遂處罰規定|只問損失是否為零|沒有拿到晶片就絕無刑責。|已對財產造成直接危險嗎？分則有處罰未遂嗎？|依本例已著手而未遂。竊盜明定罰未遂，得按既遂犯之刑減輕。若僅在家盤算則不同。|sentence j25
`.trim().split('\n').map(r=>r.split('|')));
const code={271:['殺人罪','故意殺人既遂須證明殺人故意、實行行為、死亡結果及其因果與歸責。僅有傷害故意時須另作評價。'],19:['責任能力','精神障礙或其他心智缺陷導致行為時不能辨識違法或欠缺依辨識而行為的能力，不罰。能力顯著減低得減刑。故意或過失自行招致者另查第3項。'],57:['科刑基準','以行為人責任為基礎，綜合動機、手段、危害及犯罪後態度等情狀。'],59:['酌量減輕','犯罪情狀顯可憫恕且最低度刑仍嫌過重，得酌減。'],62:['自首','對未發覺之罪自首而受裁判，得減輕其刑。特別規定優先。'],25:['未遂','已著手實行犯罪行為而不遂。處罰須有特別規定，得按既遂犯之刑減輕。'],320:['竊盜','意圖為自己或第三人不法所有，竊取他人動產。第3項處罰未遂。']};
const cast=['不安','緘默','否認','說明','釋然','懊悔','驚愕','堅定','周岑・倉管','何叔・保全','杜晴・報案人','江序・影像鑑定人','沈禾・承辦人','顧蘭・精神科醫師','方律・檢察官','葉岑青・辯護人'];
const voice={
24:[10,'我看到一件橘色雨衣。臉？雨打在玻璃上，我根本看不清。'],
0:[0,'律師，我明明把底單交出去了……怎麼卷裡沒有？'],
1:[8,'每個人入職那天，都在規約最後一頁簽過名。'],
20:[9,'這排燈跳到最後一格，昨天的影像就沒了。'],
4:[7,'請等一下，我已經委任律師了。'],10:[1,'（林澈保持緘默，望向辯護人。）'],5:[2,'等一下！「拿了退件」跟「拿了失物」差很多！'],
6:[0,'我搬家了，法院還找得到我嗎？'],8:[12,'船公司剛回傳了停航通知，我把日期圈起來了。'],9:[3,'回程我跟車，所以只有去程的票。'],
14:[12,'定位表跨了三個日期，請把許可文件也調來。'],13:[2,'我沒同意讓你們進來。那張紙是誰簽的？'],11:[0,'我換過手機，但備份一直都在。'],
23:[14,'刷卡紀錄和倉管的話，足夠讓我決定是否起訴了嗎？'],25:[15,'先找法院的收狀紀錄，再核對犯罪事實欄。'],
15:[2,'同一班的人都有這件外套！'],26:[8,'我只說看見他抱了一袋，沒說看見號碼。'],17:[9,'那張卡……我說出是誰借的，我自己會怎樣？'],
16:[5,'我以為只要認了，大家就能回家了。'],18:[11,'你看到的時間是畫面上的，還是校正過的？'],19:[8,'帆布放下來以後，我只能看見他的肩膀。'],
22:[7,'還有一件事，請讓我自己說。'],21:[4,'終於有人把兩個號碼分開看了。'],29:[6,'昨天才宣判，今天又要上訴？'],30:[14,'補充書狀的第二頁，有兩個時間點。'],28:[14,'這處錯誤對被告不利，我也必須指出來。'],31:[7,'律師，請讓他們看清楚那七分鐘。'],
12:[13,'單憑一次門診，我無法評估他現在的危險。'],27:[10,'如果我自己去法院，還要委任誰嗎？'],32:[0,'我想請上級法院看看這份裁定。'],33:[11,'這個角度的原檔，前次鑑定沒有收到。'],36:[2,'父親願意賠，但我沒有認罪！'],38:[10,'我想坐進庭裡，親口說明我的損失。'],40:[10,'這張發票上有我的名字，還有晶片序號。'],
41:[13,'記不得和當時不能辨識，是兩個問題。'],42:[13,'他還有控制能力，只是明顯降低。'],43:[5,'那段話……是我喝酒以前錄的。'],44:[13,'請把處方和他過去的反應一起看。'],45:[5,'錢還了，她停工的那幾天卻回不來。'],46:[15,'最低刑為何仍太重？我們得拿出具體理由。'],47:[3,'報警時我就說出自己的名字，也願意到案。'],48:[11,'把畫面往前一格，手還沒有碰到晶片。']};
const references=[
['alic','theory','工具理論與例外模式','劉邦揚《刑法總則講義》','工具理論類比間接正犯，將醉後無責任能力的自己視為工具。構成要件模式將實行起點前移到原因行為，須解釋何時著手。例外模式保持實行時點，但容許例外回溯責任，須說明與責任同時原則的關係。','https://www.angle.com.tw/BookPre_pdf/5C339RA.pdf#page=165'],
['j19','practice','最高法院108台上1292','最高法院裁判書彙編第78期','回到清醒時，檢驗對後續侵害的故意或預見可能。不能僅憑自行用藥、飲酒就排除減免。','https://tps.judicial.gov.tw/tw/dl-153153-04fbb2bfe4ec422b8bba8f765709a121.html#page=10'],
['j59','practice','最高法院115台上2744','量刑與酌減','裁量須符合比例與罪刑相當。已依法減輕時，再檢驗減輕後的最低刑是否仍嫌過重。','https://judgment.judicial.gov.tw/FJUD/printData.aspx?id=TPSM%2C115%2C%E5%8F%B0%E4%B8%8A%2C2744%2C20261008%2C1'],
['j62','practice','最高法院112台上1387','自首與自白','已經有確切根據合理懷疑特定人即可發覺，無須確信犯人是誰。對照本題時間軸。','https://judgment.judicial.gov.tw/FJUD/printData.aspx?id=TPSM%2C112%2C%E5%8F%B0%E4%B8%8A%2C1387%2C20230517%2C1'],
['j25','practice','臺中地院114簡2152','竊盜的著手','比較侵入和搜尋財物。判決以搜尋行為與侵害財物之密接性認定著手。','https://judgment.judicial.gov.tw/FJUD/printData.aspx?id=TCDM%2C114%2C%E7%B0%A1%2C2152%2C20260422%2C1']
];
const key69='rainport69';
function saved(){
 try{const i=Number(localStorage.getItem(key69));if(Number.isInteger(i)&&i>0&&i<mainCount*2)return i}catch{}
 return 0;
}
export function saveRain(m){
 if(m.track==='rain')try{localStorage.setItem(key69,String(m.i))}catch{}
}
const supplement={0:['l15'],1:['l2'],2:['l3'],3:['l2'],5:['s100-1'],6:['l7'],8:['l9'],9:['l11'],14:['l13'],17:['l26'],19:['l18'],20:['l19'],21:['l22'],22:['l21'],24:['l23'],25:['l23'],27:['s258-1'],28:['s376'],29:['l30'],30:['l29'],33:['l34'],34:['l33'],35:['l36'],36:['l35'],37:['l38'],38:['l40'],41:['c57'],42:['c59'],4:['s245'],7:['r68'],10:['r100-2'],11:['s101-2'],12:['c19'],13:['s131','s131-1'],15:['burden'],16:['weight'],18:['s206'],23:['l15'],26:['s286'],31:['s376','s379'],32:['r406'],39:['s457','s484'],40:['r488'],43:['c271'],44:['c320'],45:['c59'],46:['c57'],47:['c57'],48:['c320']};
export function rainCase(data,key,syllabus){
 const {deck}=data;
 function add(id,group,name,origin,desc,url){
  deck[id]={id,group,name,origin,desc,url,art:'book',category:group==='theory'?'學說導讀':'實務對照'};
 }
 for(const row of references)add(...row);
 for(const [n,[title,desc]] of Object.entries(code))add('c'+n,'law','刑法 §'+n+' '+title,'中華民國刑法',desc,'https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=C0000001&flno='+n);
 for(const [n,t,d] of [['68','聲請方式','以書狀敘明並釋明非因過失的原因及其消滅的時期。聲請時應同時補行期間內應為的訴訟行為。'],['100-2','警詢準用','司法警察官或司法警察詢問犯罪嫌疑人，準用被告訊問章規定。'],['406','抗告期間','除特別規定外為十日，自送達裁定後起算。宣示後送達前亦可提出。'],['488','附民期間','刑事起訴後至第二審辯論終結前，排除第一審辯論終結後至提起上訴前。']])add('r'+n,'law','§'+n+' '+t,'刑事訴訟法',d,'https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=C0010001&flno='+n);
 const single=script.find(r=>key==='rain-'+r[0]);
 const rows=single?[single]:key==='rainCode'?script.slice(41):key==='rainSide'?script.slice(mainCount,41):script.slice(0,mainCount);
 data.track=key==='rainResume'?'rain':key;
 data.label=single?'單章演練':key==='rainCode'?'刑法總則變例':key==='rainSide'?'程序變例':'雨港疑雲';
 data.scenes=rows.flatMap(([id,name,place,fact,exhibit,good,bad,claim,q,result,refs],i)=>{
  const n=+id,base=n<41?'l'+n:'c'+[19,19,19,19,57,59,62,25][n-41];
  const label=n<41?syllabus[n][0]:'刑法總則・'+deck[base].name;
  const title=(i+1)+' / '+rows.length+'　'+name;
  const clue='clue'+id;
  add(clue,'evidence',exhibit.split(/[：，。]/)[0].slice(0,13),'虛構教具・下方連結供核對法條',exhibit,deck[base].url);
  const groups={law:[base,...(supplement[id]||[])],evidence:[clue],theory:[],practice:[]};
  for(const k of refs.split(' '))groups[deck[k].group].push(k);
  const record={label,groups,tabs:Object.keys(groups)};
  const [actor,line]=voice[id]||[15,q];
  const rain={id:n,night:n===43,actor,line,place,exhibit,good,bad,q,alt:script.findIndex(r=>r[0]===id)>=mainCount};
  const target=(n+1)%3,lines=[fact,'請辯方指出適用的規定和理由。'];lines.splice(target,0,claim);
  const ans=[base,...({10:['r100-2','clue10'],40:['r488'],7:['r68'],15:['burden'],16:['huang'],18:['s206','report'],26:['cr4'],31:['s379'],43:['j19'],44:['j19'],45:['j59'],46:['j59'],47:['j62'],48:['j25','c320']}[id]||[])];
  if([0,5,8,9,11,12,14,15,18,26,33,36,43,44,47,48].includes(n))ans.push(clue);
  for(const k of [...groups.theory,...groups.practice,clue])deck[k].reading=true;
  if(n===18)ans.shift();
  if(n===43||n===44)ans.push('alic');
  if(n===24)ans.push('initiate');
  if(n===22)ans.push('last');
  if(n===3)ans.push('p14');
  if(n===11)ans.push('s101-2');
  if(n%2)groups.law.reverse();
  const success=result+'　'+deck[ans[0]].name+'｜'+deck[ans[0]].desc;
  return [{type:'story',speaker:'辯護人',title,text:fact,record,rain},
  {type:'trial',speaker:'檢察官',title,phase:place,hint:'模擬攻防 ｜ '+fact,record,rain,target,ans,success,fbOk:success,fbNg:'再比對一次。'+q,
   statements:lines.map((text,j)=>({text,pressQ:j===target?q:'你是依據哪份資料？',pressA:j===target?'我主張「'+claim+'」請指出我忽略的要件。':exhibit,contradictionHint:j===target?q:'對照卷內資料與法律結論。'}))}];
 });
 if(key==='rainResume'){data.i=saved();data.score=Math.floor(data.i/2)*10}
 data.scenes.push({type:'criminalJudgment',title:'庭後研討',record:data.scenes.at(-1).record});
 return data;
}
const css=`<style>
.r69{--paper:#fff1d7;--red:#de4132;background:#101218;color:var(--paper);text-align:left;line-height:1.65;font-family:system-ui,sans-serif;padding:clamp(12px,2.4vw,28px);isolation:isolate}
.r69 .poster{position:relative;margin:-8px -8px 14px;background:#0a0b10}
.r69 img{width:100%;display:block}
.r69 h2{position:relative;margin:-12% 0 0 4%;font:italic 1000 clamp(38px,7vw,84px)/1.2 serif;text-shadow:3px 4px #aa211d,6px 6px #050505;letter-spacing:.05em}
.r69 small,.r69 strong{display:block;color:#ffc088;letter-spacing:.07em}.r69 small{font-size:13px}
.r69 summary,.r69 button{cursor:pointer;font-weight:800}
.r69 summary{padding:14px 2px;border-bottom:1px solid #484047}
.r69 button{background:#242631;color:inherit;text-align:left;border-left:4px solid #ce6a52;padding:12px;font-size:16px}
.r69 button:hover,.r69 button:focus-visible{background:#573032;outline:1px solid #ffd39d}
.r69 .lead{background:#b92823;border-color:#ffe0a8;color:white}
.r69 .grid69{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(225px,100%),1fr));gap:8px;margin:12px 0}
.r69 .actor69{display:flex;align-items:center;gap:4%;background:linear-gradient(110deg,#352731,#1b2231);margin:12px 0;padding-right:10px;font-size:clamp(16px,2vw,22px)}
.r69 .face69{display:block;aspect-ratio:1;width:100%;background:url(assets/cast69.svg) 0 0/400% 400%;box-shadow:inset 0 0 0 2px #111}
.r69 .actor69 .face69{flex:0 0 min(36%,210px)}
.r69 p{margin:12px auto;font-size:17px}
.r69 .list69{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(132px,44%),1fr));gap:10px}
.r69 .case69{padding:14px;background:#eedfca;color:#251e21;transform:rotate(-.4deg);margin:12px 0}
</style>`;
function face(i){
 return `<span class="face69" role="img" aria-label="${cast[i]}" style="background-position:${i%4*100/3}% ${Math.floor(i/4)*100/3}%"></span>`;
}
export function rainMenu(syllabus,more){
 const btn=(key,title,sub,cls='')=>`<button class="${cls}" data-action='criminal' data-arg0="${key}"><small>${sub}</small>${title}　›</button>`;
 const index=list=>list.map(([id,title])=>btn('rain-'+id,title,syllabus[id]?.[0]||'刑法 §'+[19,19,19,19,57,59,62,25][id-41])).join('');
 const i=saved();
 return css+`<section class="r69"><div class="poster"><img src="assets/rainport69.svg" alt="高雄港雨夜，林澈手握封袋與白飾帶辯護人並肩站立"><h2>雨港疑雲</h2></div>
 <small>刑事訴訟法　／　DEFENSE FILE　・　B17</small>
 <p>一枚失蹤的晶片，兩個數字對調的袋號。你是林澈的辯護人，趕在監視器覆寫前，找回那九十秒。</p>
 <div class="grid69">${i?btn('rainResume','接續・'+script[Math.floor(i/2)][1],'本機存檔','lead'):''}${btn('rain','開始辯護','主線　29 幕','lead')}${btn('rainSide','程序分支','12 個獨立假設')}</div>
 ${library(btn,syllabus)}
 <details><summary>依刑訴法編章節選案　／　41 場</summary><div class="grid69">${index(script.slice(0,41).sort((a,b)=>a[0]-b[0]))}</div></details>
 ${btn('rain-43','借酒壯膽・雨夜之前','劇情演示　刑法 §19 × §271')}<details><summary>刑法變例選案　／　8 場</summary><div class="grid69">${index(script.slice(41))}</div></details>
 <details><summary>專項研習　／　強制處分、證據與原有課程</summary>${more}</details>
 <p style="font-size:13px;color:#bcb8b7">虛構教學案。偵查、審判與救濟各階段均用模擬攻防複習，實際程序以場景標示為準。判決與文獻供比較，卷證為劇情設計。</p>
 <button data-action="showRoleSelect">‹ 返回主選單</button></section>`;
}
export function rainStory(m){
 const s=m.cur,r=s.rain;
 const moves=[r.good,r.bad];
 if((s.text.length+r.place.length)%2)moves.reverse();
 return css+`<section class="r69"><small>${r.alt?'獨立變例':'雨港主線'}　／　${s.record.label}</small>
 <h3 style="font-size:22px;font-weight:bold">${r.place}</h3>
 ${r.night?nightScene:''}<p>${s.text}</p><div class="actor69">${face(r.actor)}<div><small>${r.actor<8?'林澈・'+(r.actor===1?'行使緘默權':cast[r.actor]):cast[r.actor]}</small>${r.line}</div></div>
 ${s.choice==='ok'?`<strong>已採取行動　／　${r.good}</strong><div class="case69">卷證入卷　｜　${r.exhibit}</div><button class="lead" id="btnNext">進入模擬攻防　›</button>`:`<strong>你會如何處理？</strong><div class="grid69">${moves.map(t=>'<button data-action="rainMove" data-arg0="'+(t===r.good?'ok':'retry')+'">'+t+'</button>').join('')}</div>${s.choice?'<p role="status">請再評估　｜　'+r.q+'</p>':''}<details><summary>教學提示</summary>${r.q}</details>`}</section>`;
}

const nightScene=`<night-hearing style="display:block;max-width:680px;margin:12px auto;background:#08090c;padding:10px">
<small>獨立假設　／　含肢體衝突與死亡情節</small>
<div style="overflow:hidden"><div role="img" aria-label="林澈在餐館通話" style="aspect-ratio:1.5;background:url(assets/night70.svg) 0 0/400% 400%;transform:scale(1.02)"></div></div>
<strong>19:00　港邊餐館</strong><p>林澈看著手機，接起來電。</p>
<input aria-label="演示進度" type="range" min="0" max="24000" step="50" value="0" style="width:100%;accent-color:#ef6042">
<button>暫停</button> <button>重播</button> <button>跳至庭審</button>
<details><summary>庭審對照　／　工具理論</summary>
清醒的林澈若把後來無責任能力的自己當作犯罪工具，可類比間接正犯。但飲酒離侵害生命是否已足夠接近？若在餐館就被攔下，能否認定殺人未遂？例外模式則保留後段實行時點，從責任同時原則的例外說明歸責。
<a style="display:block;color:#8ce6ee" href="https://www.judicial.gov.tw/tw/dl-185348-4af1851957c642cdb0c3ba70350d9609.html#page=130" target="_blank" rel="noopener">司法院教材・原因自由行為 ↗</a></details></night-hearing>`;
const frames=[0,1100,1550,4450,5600,6700,7250,8600,10800,12400,13200,13500,13800,14150,15500,17800];
const captions=[
 [0,'19:00　港邊餐館','林澈看著手機，接起來電。'],
 [1550,'19:00　通話錄音','林澈「我今晚要殺周平。清醒時我不敢，才想靠酒壯膽。」'],
 [5600,'19:08　第一杯','他掛斷電話，端起酒杯。此刻他仍能辨識和控制自己的行為。'],
 [8600,'19:45　酒後','店員回憶「後來他又喝了好幾杯，連我叫他都沒反應。」'],
 [10800,'20:02　北門監視器','林澈腳步踉蹌，走向等在北門的周平。'],
 [13500,'20:03　衝突','林澈出拳，周平倒地。路人打電話求救。'],
 [15500,'20:12　救護車抵達','救護員到場急救，隨後送醫。'],
 [17800,'21:16　醫院紀錄','周平傷重死亡。死亡原因須再核對法醫意見。'],
 [20700,'庭審　回到第一杯前','影像看得見步態，卻不能單憑步態認定責任能力。請比對通話、鑑定和死亡原因。']
];
if(typeof customElements!=='undefined'&&!customElements.get('night-hearing')){
 customElements.define('night-hearing',class extends HTMLElement{
  connectedCallback(){
   queueMicrotask(()=>{
    if(!this.isConnected)return;
    const screen=this.querySelector('[role=img]'),slider=this.querySelector('input');
    const [toggle,replay,skip]=this.querySelectorAll('button');
    const end=Number(slider.max);
    let t=0,prev=0,playing=false,last=-1;
    const draw=()=>{
     const i=frames.filter(x=>x<=t).length-1;
     if(i!==last){
      screen.style.backgroundPosition=(i%4*100/3)+'% '+(Math.floor(i/4)*100/3)+'%';
      last=i;
     }
     const [,title,text]=captions.filter(c=>c[0]<=t).at(-1);
     if(this.querySelector('strong').textContent!==title){
      this.querySelector('strong').textContent=title;
      this.querySelector('p').textContent=text;
      screen.setAttribute('aria-label',text);
     }
     slider.value=t;
    };
    const tick=now=>{
     if(!playing||!this.isConnected)return;
     if(prev)t=Math.min(end,t+Math.min(now-prev,100));
     prev=now;draw();
     if(t>=end)set(false);else this.frame=requestAnimationFrame(tick);
    };
    const set=on=>{
     cancelAnimationFrame(this.frame);prev=0;playing=on;
     if(on&&t>=end)t=0;
     toggle.textContent=on?'暫停':t>=end?'從頭播放':'播放';
     if(on)this.frame=requestAnimationFrame(tick);
    };
    toggle.onclick=()=>set(!playing);
    slider.oninput=()=>{t=Number(slider.value);set(false);draw()};
    replay.onclick=()=>{t=0;set(true)};
    skip.onclick=()=>{t=end;set(false);draw();this.nextElementSibling.scrollIntoView({block:'center'})};
    const img=new Image();
    img.onload=()=>{if(this.isConnected&&!t&&!matchMedia('(prefers-reduced-motion: reduce)').matches)set(true)};
    img.src='assets/night70.svg';
    set(false);
   });
  }
  disconnectedCallback(){cancelAnimationFrame(this.frame)}
 });
}

