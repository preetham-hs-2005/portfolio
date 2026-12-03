// The section frame follows the trefoil. Keeping it periodic avoids a seam in the ribbing.
const TAU = Math.PI * 2;
const unit = a => {
  const l = Math.hypot(...a);
  return a.map(v => v / l);
};
const cross = (a, b) => [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]];
const difference = (a, b) => a.map((v,i) => v-b[i]);
function path(t) {
  const radius = 1.03 + 0.35*Math.cos(3*t);
  return [radius*Math.cos(2*t), radius*Math.sin(2*t), 0.61*Math.sin(3*t)];
}
function surface(t, v) {
  const center = path(t);
  const tangent = unit(difference(path(t+.0005), path(t-.0005)));
  const side = unit(cross(tangent,[0,0,1]));
  const up = cross(side,tangent);
  const twist = .63*Math.sin(3*t+.5) + .48;
  const ridge = Math.pow(.5+.5*Math.cos(t*96), 1.6);
  const size = .975+.045*ridge;
  const width = .345*Math.cos(v)*size, height = .225*Math.sin(v)*size;
  const x = width*Math.cos(twist)-height*Math.sin(twist);
  const y = width*Math.sin(twist)+height*Math.cos(twist);
  return center.map((p,i) => p + side[i]*x + up[i]*y);
}
function mesh() {
  const around = 768, section = 36;
  const vertex = [], index = [];
  for (let i=0;i<=around;i++) for(let j=0;j<=section;j++) {
    const t=TAU*i/around, v=TAU*j/section;
    const p=surface(t,v);
    const n=unit(cross(difference(surface(t,v+.001),surface(t,v-.001)), difference(surface(t+.0001,v),surface(t-.0001,v))));
    vertex.push(...p,...n,i/around,j/section);
    if(i<around && j<section) {
      const k=i*(section+1)+j;
      index.push(k,k+section+1,k+1,k+1,k+section+1,k+section+2);
    }
  }
  return [new Float32Array(vertex),new Uint16Array(index)];
}
const vert = `
attribute vec3 pos, normal;
attribute vec2 uv;
uniform vec2 aspect, turn;
varying vec3 N, P;
varying vec2 U;
vec3 rotate(vec3 p){
  float c=cos(turn.x),s=sin(turn.x);
  p=vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z);
  c=cos(turn.y);s=sin(turn.y);
  p=vec3(p.x,c*p.y-s*p.z,s*p.y+c*p.z);
  c=.938;s=-.346;
  return vec3(c*p.x-s*p.y,s*p.x+c*p.y,p.z);
}
void main(){
  P=rotate(pos);N=rotate(normal);U=uv;
  float w=1.-.095*P.z;
  gl_Position=vec4(P.xy*aspect,-.15*P.z,w);
}`;
const frag = `
precision mediump float;
varying vec3 N,P;
varying vec2 U;
void main(){
  vec3 n=normalize(N);
  vec3 eye=normalize(vec3(0.,0.,8.)-P);
  if(dot(n,eye)<0.) n=-n;
  vec3 r=reflect(-eye,n);
  float h=dot(r,normalize(vec3(-.32,.91,.25)));
  float sky=smoothstep(-.18,.25,h);
  float panel=smoothstep(.56,.66,h)*(1.-smoothstep(.87,.95,h));
  float strip=smoothstep(.905,.98,dot(r,normalize(vec3(.79,.24,.53))));
  float floorLight=smoothstep(.6,.97,dot(r,normalize(vec3(-.3,-.91,.3))));
  float view=clamp(dot(n,eye),0.,1.);
  float glint=pow(1.-view,3.);
  float rib=.5+.5*cos(U.x*603.1858);
  vec3 metal=mix(vec3(.052,.062,.071),vec3(.61,.63,.63),sky);
  metal+=panel*vec3(.34,.34,.32)+strip*.55+floorLight*vec3(.55,.51,.47);
  metal+=.09*glint;
  float painted=smoothstep(.36,.385,cos(U.x*6.283185-1.2)+.32*sin(U.y*6.283185+.4));
  float key=clamp(dot(n,normalize(vec3(-.45,.72,.65))),0.,1.);
  vec3 red=vec3(.46,.055,.013)+key*vec3(.52,.17,.035);
  red+=panel*vec3(.23,.13,.065)+strip*.56+glint*.19;
  vec3 color=mix(metal,red,painted);
  float groove=smoothstep(.03,.55,rib);
  color*=mix(.76,1.,groove)*(.88+.12*smoothstep(-.85,.8,P.z));
  gl_FragColor=vec4(color,1.);
}`;
function programFor(gl) {
  const program=gl.createProgram();
  for(const [kind,source] of [[gl.VERTEX_SHADER,vert],[gl.FRAGMENT_SHADER,frag]]) {
    const shader=gl.createShader(kind);
    gl.shaderSource(shader,source);gl.compileShader(shader);
    if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader));
    gl.attachShader(program,shader);gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
  return program;
}
function createRenderer(gl) {
  const program=programFor(gl);
  gl.useProgram(program);
  const [vertices, indices]=mesh();
  const buffers=[gl.createBuffer(),gl.createBuffer()];
  gl.bindBuffer(gl.ARRAY_BUFFER,buffers[0]);
  gl.bufferData(gl.ARRAY_BUFFER,vertices,gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,buffers[1]);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,indices,gl.STATIC_DRAW);
  for(const [name,size,offset] of [['pos',3,0],['normal',3,12],['uv',2,24]]) {
    const attribute=gl.getAttribLocation(program,name);
    gl.enableVertexAttribArray(attribute);
    gl.vertexAttribPointer(attribute,size,gl.FLOAT,false,32,offset);
  }
  const aspect=gl.getUniformLocation(program,'aspect'), turn=gl.getUniformLocation(program,'turn');
  gl.enable(gl.DEPTH_TEST);
  return {
    draw(w,h,x,y) {
      gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      const scale=Math.min(w,h)*.55;
      gl.uniform2f(aspect,scale/w,scale/h);gl.uniform2f(turn,x,y);
      gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_SHORT,0);
    },
    dispose(){buffers.forEach(b=>gl.deleteBuffer(b));gl.deleteProgram(program);}
  };
}
// Studio-rendered views share the WebGL geometry, lighting, camera and transparent backdrop.
function turntable(canvas, requestDraw) {
  const ctx=canvas.getContext('2d');
  const images=new Map();
  let alive=true, lastFrame=-1, lastW=0, lastH=0;
  function getImage(path) {
    if(!images.has(path)) {
      const image=new Image();
      image.onload=()=>{if(alive)requestDraw();};
      image.src=path;images.set(path,image);
    }
    const image=images.get(path);
    return image.complete && image.naturalWidth ? image : null;
  }
  const poster='/art/sculpture.webp';
  getImage(poster);
  const atlas=group=>getImage('/art/sculpture-turn-'+group+'.webp');
  return {
    draw(w,h,x,y) {
      if(!ctx)return;
      const angle=x+.28+(y-.32)*.75;
      const frame=((Math.round(angle/TAU*60)%60)+60)%60;
      const group=Math.floor(frame/10);
      const sheet=frame===0?null:atlas(group);
      const photo=sheet || getImage(poster);
      if(!photo)return;
      const drawn=sheet?frame:0;
      if(lastFrame===drawn && lastW===w && lastH===h)return;
      const span=Math.min(w,h),left=(w-span)/2,top=(h-span)/2;
      ctx.clearRect(0,0,w,h);
      ctx.imageSmoothingQuality='high';
      if(sheet)ctx.drawImage(sheet,(frame%5)*512,Math.floor(frame%10/5)*512,512,512,left,top,span,span);
      else ctx.drawImage(photo,left,top,span,span);
      lastFrame=drawn;lastW=w;lastH=h;
      atlas(group);
      if(frame%10>=7)atlas((group+1)%6);
      if(frame%10<=2)atlas((group+5)%6);
    },
    dispose(){alive=false;images.forEach(image=>{image.onload=null;});images.clear();}
  };
}
export function mountScene(canvas) {
  let surfaceCanvas=canvas;
  let renderer;
  try {
    const gl=canvas.getContext('webgl',{alpha:true,antialias:true,powerPreference:'low-power'});
    if(gl) {renderer=createRenderer(gl);} else renderer=turntable(surfaceCanvas,schedule);
  } catch {
    surfaceCanvas=canvas.cloneNode(false);canvas.replaceWith(surfaceCanvas);renderer=turntable(surfaceCanvas,schedule);
  }
  const target=surfaceCanvas;
  const media=matchMedia('(prefers-reduced-motion: reduce)');
  let x=-.28,y=.32,spin=0,drag=null,frame=0,previous=0,visible=true,disposed=false;
  function paint(now) {
    frame=0;
    if(disposed||!visible||document.hidden)return;
    const delta=previous?Math.min(now-previous,50):0;previous=now;
    if(!media.matches && !drag) spin+=delta*.00014;
    const w=Math.max(1,Math.round(target.clientWidth*Math.min(devicePixelRatio,1.7)));
    const h=Math.max(1,Math.round(target.clientHeight*Math.min(devicePixelRatio,1.7)));
    if(w!==target.width || h!==target.height){target.width=w;target.height=h;}
    renderer.draw(w,h,x+.35*Math.sin(spin),y+.11*Math.sin(spin*.7));
    if(!media.matches && !drag) schedule();
  }
  function schedule(){if(!frame && !disposed) frame=requestAnimationFrame(paint);}
  function down(e){if(!e.isPrimary || e.button!==0)return;drag=[e.clientX,e.clientY,x,y];target.setPointerCapture(e.pointerId);}
  function move(e){if(!drag||!e.isPrimary)return;x=drag[2]+(e.clientX-drag[0])*.009;y=drag[3]+(e.clientY-drag[1])*.009;schedule();}
  function up(){drag=null;schedule();}
  function keys(e){
    if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home'].includes(e.key))return;
    e.preventDefault();
    if(e.key==='Home'){x=-.28;y=.32;spin=0;}
    else if(e.key==='ArrowLeft'||e.key==='ArrowRight')x+=e.key==='ArrowLeft'?-.18:.18;
    else y+=e.key==='ArrowUp'?-.18:.18;
    schedule();
  }
  if(!target.hasAttribute('tabindex'))target.tabIndex=0;
  if(!target.hasAttribute('aria-label'))target.setAttribute('aria-label','Kinetic sculpture. Drag or use the arrow keys to rotate.');
  target.style.touchAction='pan-y';target.style.cursor='grab';
  const resize=new ResizeObserver(schedule);resize.observe(target);
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;previous=0;if(visible)schedule();});observer.observe(target);
  const events=[[target,'pointerdown',down],[target,'pointermove',move],[target,'lostpointercapture',up],[target,'pointerup',up],[target,'pointercancel',up],[target,'keydown',keys],[document,'visibilitychange',schedule],[media,'change',schedule]];
  events.forEach(([el,event,fn])=>el.addEventListener(event,fn));schedule();
  return ()=>{disposed=true;cancelAnimationFrame(frame);resize.disconnect();observer.disconnect();events.forEach(([el,event,fn])=>el.removeEventListener(event,fn));renderer.dispose();};
}
