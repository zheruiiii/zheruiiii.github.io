const showPage=()=>{const resume=location.hash==="#resume";const xianyu=location.hash==="#xianyu";const cocapture=location.hash==="#cocapture";const gameDesign=location.hash==="#game-design";document.getElementById("resume-page").hidden=!resume;document.getElementById("work-page").hidden=resume||xianyu||cocapture||gameDesign;document.getElementById("xianyu-page").hidden=!xianyu;document.getElementById("cocapture-page").hidden=!cocapture;document.getElementById("game-design-page").hidden=!gameDesign;document.body.classList.toggle("case-xianyu",xianyu);document.body.classList.toggle("case-cocapture",cocapture);document.getElementById("resume-nav").classList.toggle("active",resume);document.getElementById("work-nav").classList.toggle("active",!resume);document.getElementById("resume-nav").toggleAttribute("aria-current",resume);document.getElementById("work-nav").toggleAttribute("aria-current",!resume);window.scrollTo({top:0,behavior:"instant"});};window.addEventListener("hashchange",showPage);showPage();
const editorPreview=document.querySelector('.editor');const sizePreview=()=>{const w=editorPreview.clientWidth;if(w>0)editorPreview.style.setProperty('--preview-scale',w/1440);};sizePreview();if(typeof ResizeObserver!=='undefined')new ResizeObserver(sizePreview).observe(editorPreview);window.addEventListener('resize',sizePreview);
const aiCover=document.querySelector('.cover.ai');const fixedCoverRegions=[aiCover,editorPreview];fixedCoverRegions.forEach(el=>{if(!el)return;const reset=()=>{if(el.scrollLeft!==0)el.scrollLeft=0;if(el.scrollTop!==0)el.scrollTop=0;};el.addEventListener('scroll',reset,{passive:true});reset();});
const xianyuViewer = document.getElementById('xianyu-viewer');
const xianyuZoomImage = document.getElementById('xianyu-zoom-image');
const xianyuZoomButton = document.getElementById('xianyu-zoom');
const xianyuScrollArea = xianyuViewer.querySelector('.xianyu-viewer-scroll');
document.querySelectorAll('[data-case-image]').forEach(button => {
  button.addEventListener('click', () => {
    const image = button.querySelector('img');
    xianyuZoomImage.src = image.dataset.fullSrc || image.src;
    xianyuZoomImage.style.setProperty('--zoom-width', (image.dataset.fullWidth || image.naturalWidth || image.width) + 'px');
    xianyuZoomImage.alt = image.alt;
    xianyuZoomImage.classList.remove('actual-size');
    xianyuZoomButton.textContent = '实际尺寸';
    xianyuViewer.showModal();
    xianyuScrollArea.scrollTop = 0;
    xianyuScrollArea.scrollLeft = 0;
  });
});
xianyuZoomButton.addEventListener('click', () => {
  const actual = xianyuZoomImage.classList.toggle('actual-size');
  xianyuZoomButton.textContent = actual ? '适应窗口' : '实际尺寸';
  xianyuScrollArea.scrollTop = 0;
  xianyuScrollArea.scrollLeft = 0;
});
document.getElementById('xianyu-close').addEventListener('click', () => xianyuViewer.close());
xianyuViewer.addEventListener('close', () => {
  xianyuZoomImage.removeAttribute('src');
  xianyuZoomImage.classList.remove('actual-size');
});

