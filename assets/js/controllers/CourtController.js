import { createCourtModel } from '../models/CourtModel.js?v=44';
import { createCourtView } from '../views/CourtView.js?v=83';
async function start() {
  const model = createCourtModel(location.search, location.hash);
  const {
    opts,
    mood,
    guest,
    guestView,
    returns,
    presets,
    initial,
    zoom
  } = model;
  const view = await createCourtView(model);
  const c = view.canvas;
  let drag = null;
  function select(index) {
    model.select(index);
    view.highlight(index);
  }
  window.addEventListener('message',e=>{if(e.origin===location.origin&&e.source===window.parent&&e.data?.type==='court78-speaker'&&[2,3,7].includes(e.data.view)){select(e.data.view);view.setProsecutorPose(e.data.pose==='argument'?'argument':'neutral');}});
  view.mountControls(index => {
    if ([2, 3].includes(index - guestView)) {
      location.search = '?v=56&guest=' + (9 + index - guestView) + '&front=' + Number(returns);
    } else if (index < presets.length) select(index);else zoom(index === presets.length ? .82 : 1.22);
  });
  c.onpointerdown = e => {
    drag = e;
    c.setPointerCapture(e.pointerId);
  };
  c.onpointermove = e => {
    if (!drag) return;
    model.rotate(e.clientX - drag.clientX, e.clientY - drag.clientY);
    drag = e;
  };
  c.onpointerup = c.onpointercancel = () => drag = null;
  c.ondblclick = () => select(6);
  c.onwheel = e => {
    if (window === window.top || e.ctrlKey) {
      e.preventDefault();
      zoom(Math.exp(e.deltaY * .001));
    }
  };
  if (!opts.has('view') && !guest) {
    let b = document.createElement('button');
    b.textContent = mood ? '一般表情' : '反應預覽';
    b.onclick = () => {
      location.search = mood ? '?v=56' : '?v=56&mood=012345';
    };
    document.querySelector('nav').append(b);
  }
  window.addEventListener('resize', view.resize);
  view.resize();
  view.highlight(initial);
  view.draw();
  if(window.parent!==window)window.parent.postMessage({type:'court83-ready'},location.origin);
}
start().catch(error => {
  const header = document.querySelector('header');
  header.style.display = 'block';
  header.textContent = '場景載入失敗，請重新整理';
  console.error(error);
});
