/* Grow the pictures and text of a slide until they fill the free space. */
function fitSlides(){document.querySelectorAll('.slide').forEach(s=>{const was=s.style.display;s.style.display='block';
const run=(box,kids,max)=>{if(!box||!kids.length)return;let z;const ok=()=>{const k=box.getBoundingClientRect().width/box.offsetWidth||1;
 if(box.scrollHeight>box.clientHeight+1||box.scrollWidth>box.clientWidth+1)return false;
 const b=box.getBoundingClientRect();return kids.every(c=>{const r=c.getBoundingClientRect();return r.top>=b.top-k&&r.bottom<=b.bottom+k&&r.right<=b.right+k&&[...c.children].every(d=>{const q=d.getBoundingClientRect();return q.left>=r.left-2&&q.right<=r.right+2})})&&(z<=1||[...box.querySelectorAll('.fx')].every(f=>f.lastElementChild.offsetTop===f.firstElementChild.offsetTop))&&[...box.querySelectorAll('code,h4,b,.fx,.bigt,td,pre')].every(e=>e.scrollWidth<=e.clientWidth+2||!e.clientWidth)};
 for(z=max;z>=.7;z-=.05){kids.forEach(c=>c.style.zoom=z);if(ok())return}};
const m=s.querySelector('.main');if(m&&!m.classList.contains('col'))m.querySelectorAll('.v>svg,.v>figure img').forEach(e=>{const v=e.closest('.v');let h=m.clientHeight-4;v.querySelectorAll('h4,figcaption').forEach(c=>{if(c.closest('.v')===v)h-=c.offsetHeight+12});e.style.maxHeight=Math.max(120,h)+'px'});if(m)run(m,[...m.children].filter(c=>!(c.classList.contains('v')&&c.children.length===1&&/^(svg|FIGURE)$/.test(c.firstElementChild.tagName))),s.classList.contains('do')?1.3:1.5);
const p=s.querySelector('.pts,.qs');if(p)run(p,[...p.children],1.35);
s.style.display=was})}
