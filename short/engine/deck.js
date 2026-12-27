(()=>{const $=i=>document.getElementById(i),deck=$('deck'),S=[...deck.querySelectorAll('.slide')],N=S.length;let cur=0;
const fit=()=>{const s=$('stage');deck.style.transform='scale('+Math.min(s.clientWidth/1280,s.clientHeight/720)+')'};
const steps=i=>[...S[i].querySelectorAll('.step')],rev=i=>S[i].classList.toggle('rev',steps(i).some(s=>s.classList.contains('shown')));
function show(i,end){i=Math.max(0,Math.min(N-1,i));S[cur].classList.remove('on');cur=i;S[i].classList.add('on');steps(i).forEach(s=>s.classList.toggle('shown',!!end));rev(i);
$('n').textContent=i+1;$('prog').style.width=(i+1)/N*100+'%';if(location.hash!=='#/'+(i+1))history.replaceState(null,'','#/'+(i+1))}
function next(){const h=steps(cur).find(s=>!s.classList.contains('shown'));if(h){h.classList.add('shown');rev(cur)}else if(cur<N-1)show(cur+1)}
function prev(){const h=steps(cur).filter(s=>s.classList.contains('shown')).pop();if(h){h.classList.remove('shown');rev(cur)}else if(cur)show(cur-1,true)}
const ov=$('ov');function over(){if(!ov.classList.toggle('on'))return;ov.innerHTML='';S.forEach((s,i)=>{const t=document.createElement('button');t.className='th'+(i===cur?' cur':'');t.setAttribute('aria-label','Slide '+(i+1));const c=s.cloneNode(true);c.querySelectorAll('.step').forEach(x=>x.classList.add('shown'));t.append(c);t.onclick=()=>{ov.classList.remove('on');show(i)};ov.append(t)})}
const fs=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.();
addEventListener('keydown',e=>{const k=e.key;if(e.metaKey||e.ctrlKey||e.altKey)return;if(k==='Escape')ov.classList.remove('on');else if(k==='o'||k==='O')over();else if(k==='f'||k==='F')fs();
else if(ov.classList.contains('on'))return;else if(e.target.closest?.('button')&&(k===' '||k==='Enter'))return;
else if(['ArrowRight','ArrowDown',' ','PageDown','Enter'].includes(k)){e.preventDefault();next()}else if(['ArrowLeft','ArrowUp','PageUp','Backspace'].includes(k)){e.preventDefault();prev()}else if(k==='Home')show(0);else if(k==='End')show(N-1)});
deck.addEventListener('click',e=>{if(e.target.closest('button,a'))return;const r=deck.getBoundingClientRect();(e.clientX-r.left)<r.width*.2?prev():next()});
let tx=null;addEventListener('touchstart',e=>tx=e.touches[0].clientX,{passive:true});addEventListener('touchend',e=>{if(tx===null)return;const d=e.changedTouches[0].clientX-tx;tx=null;if(Math.abs(d)>40&&!ov.classList.contains('on'))d<0?next():prev()});
$('bp').onclick=prev;$('bn').onclick=next;$('bo').onclick=over;$('bf').onclick=fs;$('tot').textContent=N;
document.querySelectorAll('.timer').forEach(t=>{const T=+t.dataset.sec;let left=T,iv=null;const v=t.querySelector('.tv'),[go,rs]=t.querySelectorAll('button');
const draw=()=>{v.textContent=String(left/60|0).padStart(2,'0')+':'+String(left%60).padStart(2,'0');v.classList.toggle('done',!left)},stop=()=>{clearInterval(iv);iv=null;go.textContent='Start'};
go.onclick=()=>{if(iv)return stop();const end=Date.now()+left*1000;go.textContent='Pause';iv=setInterval(()=>{left=Math.max(0,Math.round((end-Date.now())/1000));draw();if(!left)stop()},250)};rs.onclick=()=>{stop();left=T;draw()};draw()});
const at=()=>+((location.hash.match(/#\/(\d+)/)||[])[1]||1)-1;addEventListener('resize',fit);addEventListener('hashchange',()=>at()!==cur&&show(at()));fit();show(at());(document.fonts?.ready||Promise.resolve()).then(()=>{const t=deck.style.transform;deck.style.transform='none';fitSlides();deck.style.transform=t;fit()})})();
