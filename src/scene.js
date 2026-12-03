// A relief portrait sampled from the portfolio photograph. Each particle keeps
// its image coordinate so the original likeness survives the depth projection.
export function mountScene(canvas) {
  const stage = canvas.closest('figure');
  const photo = stage.querySelector('img');
  const ctx = canvas.getContext('2d', { alpha: true });
  const controls = [...stage.querySelectorAll('[data-mode]')];
  const pause = stage.querySelector('#motion');
  if (!ctx) { stage.classList.add('photo-only'); return; }
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = reduced.matches, visible = true, mode = 'scan';
  let width = 1, height = 1, frame = 0, last = 0, elapsed = 0;
  let pointerX = 0, pointerY = 0, yaw = 0, pitch = 0, dots = [];
  const scale = 186;
  function sample() {
    if (!photo.naturalWidth) return;
    const h = Math.round(scale * photo.naturalHeight / photo.naturalWidth);
    const tmp = document.createElement('canvas');
    tmp.width = scale; tmp.height = h;
    const g = tmp.getContext('2d');
    g.drawImage(photo,0,0,scale,h);
    const pix = g.getImageData(0,0,scale,h).data;
    // Flood from the outside edge so pale facial highlights stay in the mesh.
    const bg = new Uint8Array(scale*h), queue = [];
    function visit(i) {
      if (bg[i]) return;
      const k=i*4;
      if (pix[k]<221 || pix[k+1]<218 || pix[k+2]<198 || pix[k+2]>pix[k+1]+1) return;
      bg[i]=1;queue.push(i);
    }
    for(let x=0;x<scale;x++) visit(x);
    for(let y=0;y<h;y++){visit(y*scale);visit(y*scale+scale-1);}
    for(let q=0;q<queue.length;q++){const i=queue[q],x=i%scale;
      if(x)visit(i-1); if(x<scale-1)visit(i+1);if(i>=scale)visit(i-scale);if(i+scale<bg.length)visit(i+scale);
    }
    const particles=[];
    for(let y=1;y<h;y+=1)for(let x=1;x<scale;x+=1){
      const i=y*scale+x;if(bg[i])continue;
      const k=i*4,l=(pix[k]*.24+pix[k+1]*.6+pix[k+2]*.16)/255;
      const u=x/scale-.5,v=y/h-.51;
      const dome=Math.max(0,1-(u/.38)**2-((v+.11)/.43)**2);
      const depth=.28*Math.sqrt(dome)+.08*l;
      const intensity=Math.pow(l,.82);
      const r=Math.round(23+192*intensity),g=Math.round(65+184*intensity),b=Math.round(67+162*intensity);
      particles.push({u,v,depth,color:'rgb('+r+','+g+','+b+')',size:.53+.46*intensity});
    }
    dots=particles.sort((a,b)=>a.color.localeCompare(b.color));stage.classList.add('ready');schedule();
  }
  function draw(now) {
    frame=0;
    if(!visible||document.hidden||mode!=='scan'||!dots.length)return;
    if(last&&!paused)elapsed+=Math.min(50,now-last)/1000;
    last=now;
    yaw+=((paused?0:pointerX*.27+Math.sin(elapsed*.51)*.075)-yaw)*.12;
    pitch+=((paused?0:pointerY*.13)-pitch)*.12;
    ctx.clearRect(0,0,width,height);
    const h=height*.975,w=h*photo.naturalWidth/photo.naturalHeight;
    const line=((elapsed*.15+.36)%1)-.5;
    const step=w/scale;
    const c=Math.cos(yaw),s=Math.sin(yaw);
    const forming=paused?0:Math.pow(Math.max(0,1-elapsed/1.35),3);
    for(const p of dots){
      const wave=Math.exp(-Math.abs(p.v-line)*64);
      const x=width*.5+w*(p.u*c+p.depth*s+forming*.22*Math.sin(p.v*31+p.u*11))+wave*Math.sin(p.v*255+elapsed)*1.6;
      const y=height*.51+h*(p.v+forming*.12*Math.cos(p.u*21+p.v*9))+p.depth*pitch*h;
      ctx.fillStyle=wave>.67?'#c6ffdf':p.color;
      const size=Math.max(.75,step*p.size);
      ctx.fillRect(x,y,size,size*.87);
    }
    if(!paused)schedule();
  }
  function schedule(){if(!frame&&visible&&!document.hidden&&mode==='scan')frame=requestAnimationFrame(draw);}
  function resize(){const rect=canvas.getBoundingClientRect();width=rect.width;height=rect.height;
    const dpr=Math.min(devicePixelRatio||1,1.6);canvas.width=Math.max(1,Math.round(width*dpr));canvas.height=Math.max(1,Math.round(height*dpr));ctx.setTransform(dpr,0,0,dpr,0,0);schedule();}
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;last=0;schedule();}).observe(stage);
  document.addEventListener('visibilitychange',()=>{last=0;schedule();});
  stage.addEventListener('pointermove',e=>{const r=stage.getBoundingClientRect();pointerX=(e.clientX-r.left)/r.width*2-1;pointerY=(e.clientY-r.top)/r.height*2-1;schedule();});
  stage.addEventListener('pointerleave',()=>{pointerX=0;pointerY=0;});
  function sync(){pause.textContent=paused?'Play':'Pause';pause.setAttribute('aria-label',paused?'Play animation':'Pause animation');pause.setAttribute('aria-pressed',String(paused));}
  pause.onclick=()=>{paused=!paused;last=0;sync();schedule();};
  reduced.addEventListener('change',e=>{paused=e.matches;sync();schedule();});
  controls.forEach(button=>button.onclick=()=>{mode=button.dataset.mode;stage.classList.toggle('photographic',mode==='photo');controls.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));pause.hidden=mode==='photo';last=0;schedule();});
  sync();resize();
  if(photo.complete)sample();else photo.addEventListener('load',sample,{once:true});
}
