import {projects,experience,skillGroups,certifications,achievements} from './lib/data.ts';
import {mountScene} from './scene.js';
const byId=id=>document.getElementById(id);
const escape=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tags=items=>'<div class="tags">'+items.map(x=>'<span class="tag">'+escape(x)+'</span>').join('')+'</div>';
const art=['engine','voice','docs'];
byId('featured').innerHTML=projects.slice(0,3).map((p,i)=>`<button class="card" data-project="${p.id}"><span class="frame"><img src="./art/${art[i]}.webp" alt="" loading="lazy" width="810" height="540"></span><span class="card-meta">${escape(p.category)}</span><strong>${escape(p.title)}</strong></button>`).join('');
byId('index').innerHTML=projects.map(p=>`<button class="project-row" data-project="${p.id}"><span>${escape(p.title)}</span><span>${escape(p.category)}</span><span class="plus" aria-hidden="true">+</span></button>`).join('');
const dialog=byId('project');
document.querySelectorAll('[data-project]').forEach(btn=>btn.onclick=()=>{
 const p=projects.find(p=>p.id===btn.dataset.project);
 byId('details').innerHTML=`<p class="eyebrow">${escape(p.category)}</p><h2 id="detail-title">${escape(p.title)}</h2><p>${escape(p.summary)}</p><p class="detail-label">ENGINEERING</p><p>${escape(p.contribution)}</p><p class="detail-label">OUTCOME</p><p>${escape(p.outcome)}</p><p class="detail-label">STACK</p>${tags(p.stack)}${[[p.source,'Source code'],[p.demo,'Live demo']].filter(([url])=>url).map(([url,label])=>`<a class="detail-link" href="${escape(url)}">${label}</a>`).join('')}`;
 dialog.showModal();
});
dialog.querySelector('.close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()};
function entry(heading,meta,body){return `<article class="entry"><div><h3>${escape(heading)}</h3><small>${escape(meta)}</small></div><div>${body}</div></article>`;}
function showTab(name){
 document.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.tab===name)));
 byId('profile-panel').innerHTML=name==='Experience'?experience.map(e=>entry(e.company,e.date+' · '+e.place,'<strong>'+escape(e.role)+'</strong><p>'+escape(e.description)+'</p>')).join(''):name==='Skills'?skillGroups.map(s=>entry(s.title,'',tags(s.items))).join(''):certifications.map(c=>entry(c.name,'Certification',escape(c.issuer))).join('')+achievements.map(a=>entry(a.name,'Hackathon',escape(a.detail))).join('');
}
document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>showTab(b.dataset.tab));
showTab('Experience');
const clock=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit'});
function tick(){byId('clock').textContent=clock.format(new Date())+' IST'}tick();setInterval(tick,30000);
mountScene(byId('form'));
const reveals=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{if(isIntersecting){target.classList.add('enter');reveals.unobserve(target);}}));
document.querySelectorAll('.section-title,.card,.profile-head,footer h2').forEach(el=>{el.classList.add('reveal');reveals.observe(el);});
document.querySelectorAll('.card').forEach(el=>{
  el.onpointermove=e=>{if(e.pointerType!=='mouse')return;const r=el.getBoundingClientRect();el.style.setProperty('--rx',((.5-(e.clientY-r.top)/r.height)*7)+'deg');el.style.setProperty('--ry',(((e.clientX-r.left)/r.width-.5)*9)+'deg');};
  el.onpointerleave=()=>{el.style.removeProperty('--rx');el.style.removeProperty('--ry');};
});
