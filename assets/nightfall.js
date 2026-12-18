// Mount Rainier by day · Seattle after dark
(() => {
'use strict';
 const {sin,cos,PI,abs,pow,round,min,max} = Math;
 const tau=2*PI;
 const find=(n,s)=>n.querySelector(s);
 const list=(n,s)=>Array.from(n.querySelectorAll(s));
 const translate=(el,x,y)=>el.setAttribute('transform','translate('+x.toFixed(2)+' '+y.toFixed(2)+')');
 const alpha=(el,v)=>el.setAttribute('opacity',max(0,min(1,v)).toFixed(2));
function randomSource(seed) {
  return () => ((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
}
const path=(d,c)=>'<path d="'+d+'" fill="'+c+'"/>';
const line=(d,c,w=1)=>'<path d="'+d+'" stroke="'+c+'" fill="none" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
const clip=(id,d,content)=>'<clipPath id="'+id+'"><path d="'+d+'"/></clipPath><g clip-path="url(#'+id+')">'+content+'</g>';
const disk=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
const rect=(x,y,w,h,fill)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+fill+'"/>';
function gradient(name,colors) {
  return '<linearGradient id="'+name+'" x1="0" x2="0" y1="0" y2="1">'+colors.map((c,i)=>'<stop offset="'+i/(colors.length-1)+'" stop-color="'+c+'"/>').join('')+'</linearGradient>';
}
function rainier(){
 const rnd=randomSource(25),paper='#fcf7eb',dark='#103f37',ink='#215953',mid='#51837a',light='#9ebdae',snow='#fff5db';
 let s=gradient('copper',['#e56138','#ffbb71'])+gradient('mist',['#f9d09c','#ffebbf']);
 const bounds='M3 269C3 158 101 46 236 40C429 25 537 140 557 259L557 354H3Z';
 s+=disk(350,151,130,'url(#copper)');
 for(const [x,y,w] of [[390,113,140],[423,119,56],[325,160,198],[374,166,154],[136,93,131],[83,99,118],[120,105,39],[202,122,109]]){
  s+='<g class="cloud">'+line('M'+x+' '+y+'h'+w,paper,2.6)+'</g>';
 }
 s+='<g id="flock">';
 for(const [x,y,w] of [[109,66,10],[125,56,7],[138,71,6]]){
   s+='<g transform="translate('+x+' '+y+') scale('+w/10+')">'+line('M-10 0Q-4 -1 0 6Q3 -2 10 -2',dark,2)+'</g>';
 }
 s+='</g>';
 // Silhouettes cut from successive layers of the print.
 function ridge(start,pts,hue,noise=0) {
   let [x,y]=start,d='M'+x+' '+y;
   for(const [ex,ey] of pts) {
    const n=Math.max(1,round(abs(ex-x)/3));
    for(let i=1;i<=n;i++)d+='L'+round(x+(ex-x)*i/n)+' '+round(y+(ey-y)*i/n+(rnd()-.5)*noise);
    x=ex;y=ey;
   }
   return path(d+'V370H0Z',hue);
 }
 let scene=ridge([0,196],[[59,183],[105,196],[166,167],[201,201],[355,191],[442,168],[489,188],[540,171],[560,193]],light,6);
 const silhouette='M18 224L78 198L111 181L136 174L163 163L187 141L206 134L219 116L237 109L250 94L259 92L275 76L288 79L299 74L324 77L331 86L342 91L348 103L369 116L383 134L401 145L417 163L436 171L448 184L464 187L512 223V296H16Z';
 scene+=path(silhouette,snow);
 let rock=path('M298 75L322 78L332 86L336 92L345 94L348 103L374 115L384 132L436 160L451 179L497 192L535 239L343 243L327 207L345 201L327 173L334 165L324 146L331 148L317 116L305 109L310 104Z',ink);
 rock+=path('M299 81L311 88L329 114L342 117L353 136L377 148L390 170L416 179L444 201L397 181L378 161L363 153L349 145L339 125L328 119L328 130L322 120L316 109Z M331 92L350 110L366 119L346 113Z M352 159L380 182L409 196L390 193L377 184Z',snow);
 rock+=path('M291 82L282 103L286 109L268 133L261 149L252 151L267 124L277 115L274 104Z M272 90L256 114L244 127L252 114L237 124Z M228 127L203 151L173 170L136 197L202 164Z M301 107L323 139L309 129L309 137L322 151L304 140L286 163L298 137L295 124Z M280 123L277 159L258 184L246 205L246 185L267 154Z M245 144L203 180L178 200L160 218L229 178Z',mid);
 rock+=path('M238 109L219 129L206 134L183 153L197 136Z M255 96L238 119L220 127L233 108Z M271 84L264 101L251 108L255 95Z M318 98L339 116L359 122L360 129L336 125Z M306 160L326 179L318 178L341 207L310 186L306 176L288 185Z M358 181L379 195L391 214L368 202Z',ink);
 for(let i=0;i<96;i++){
  let x=106+rnd()*349,y=112+rnd()*107,dir=(x-297)/110,l=rnd()*16+3;
  rock+=line('M'+round(x)+' '+round(y)+'l'+round(l*dir)+' '+round(l*.76)+'l'+round(l*dir*.9)+' '+round(l*.33),x>327?(i%3?mid:snow):i%3?light:ink,rnd()*1.4+.45)
 }
 scene+=clip('snow',silhouette,rock);
 scene+=ridge([0,233],[[92,200],[167,223],[212,211],[266,207],[311,189],[324,186],[385,217],[444,203],[495,180],[560,215]],mid,4);
 scene+=ridge([0,208],[[61,213],[105,207],[169,228],[231,235],[270,227],[302,232],[364,221],[406,233],[479,212],[512,218],[560,185]],ink,3);
 scene+=rect(0,243,560,120,'url(#mist)');
 for(let i=0;i<156;i++){
   let x=rnd()*551,y=245+rnd()*92;
   scene+='<g class="lake">'+rect(round(x),round(y),round(3+rnd()*36),rnd()*1.5+.45,[paper,'#df9763','#e7a66d','#89a99a'][i%4])+'</g>'
 }
 const pine=(x,y,h,c)=>{
   let d='M'+x+' '+round(y-h);
   let a=[];
   for(let j=0;j<9;j++){
    const dx=(j+2)*.014*h;
    const yy=y-h+h*(j+1)*.092;
    d+='L'+(x+dx).toFixed(1)+' '+round(yy)+'l-'+round(dx*.61)+' -1';
    a.unshift('L'+round(x-dx*.36)+' '+round(yy-1)+'L'+round(x-dx)+' '+round(yy));
   }
   return path(d+'L'+round(x+1)+' '+y+'h-2'+a.join('')+'Z',c);
 };
 for(let i=0;i<165;i++){
   const x=round(rnd()*560),left=x<278,y=round(left?254-x*.026:247+(x-278)*.036);
   scene+=pine(x,y,((abs(x-278)/270)**1.75)*(12+rnd()*65)+3,ink)
 }
 scene+=path('M0 248L123 250L185 249L253 247L272 251L231 254L236 257L107 258L174 263L195 266L0 288Z M560 248L371 248L339 253L351 255L324 257L456 262L370 266L560 278Z',ink);
 const shore=path('M0 253Q95 259 160 289L215 298L212 300L268 311L298 317L339 321L389 305L382 302L441 293Q475 279 560 264V368H0Z',dark);
 // A two-deck Sound ferry and its wake.
 scene+='<g id="ferry">'+path('M255 279H333L326 285H262Z M267 270H319V278H267Z M274 265H312V270H274Z M289 261H295V267H289Z',dark);
 scene+=line('M292 261V254M287 257H297M258 278H330',dark,1.3);
 for(let i=0;i<10;i++)scene+=rect(269+i*5,272,3,3,snow);
 scene+='<g id="wake">'+line('M257 284L206 286M265 287L243 288M274 290L229 292',ink,1.25)+'</g>';
 scene+=line('M317 286H282',ink,1.1)+'</g>';
 scene+=shore;
 for(let side=0;side<2;side++)for(let i=0;i<53;i++){
   const a=round(rnd()*205),x=side?556-a:a+4;
   scene+=pine(x,round(271+a*.27),(10+rnd()*94)*pow(1-a/217,1.5)+5,dark);
 }
 s+=clip('paper',bounds,scene);
 return s;
}
function sound(){
 const rnd=randomSource(9107);
 let s=gradient('moon',['#ffecc5','#f7996e'])+gradient('hills',['#43678a','#183455']);
 s+='<radialGradient id="sky"><stop stop-color="#c3756a" stop-opacity=".62"/><stop offset=".43" stop-color="#504883" stop-opacity=".7"/><stop offset="1" stop-color="#091525" stop-opacity="0"/></radialGradient>';
 s+='<ellipse cx="858" cy="157" rx="358" ry="210" fill="url(#sky)"/>';
 for(let i=0;i<120;i++){
   const x=round(520+rnd()*627),y=round(7+rnd()*195);
   s+='<g class="star">'+disk(x,y,(rnd()*.94+.32).toFixed(1),i%7?'#b9d6e7':'#ffc088');
   if(i%21===0)s+=line('M'+(x-3)+' '+y+'h6m-3 -3v6', '#dcecff',.9);
   s+='</g>';
 }
 s+='<linearGradient id="meteorLight" x1="0" x2="1"><stop stop-color="#f4e2ce" stop-opacity="0"/><stop offset="1" stop-color="#fff4df"/></linearGradient>';
 s+='<g id="meteor" opacity="0">'+line('M-105 -41L0 0','url(#meteorLight)',1.3)+disk(0,0,1.7,'#fff5e1')+'</g>';
 s+='<g id="luna">'+disk(862,137,85,'url(#moon)')+'</g>';
 for(let j=0;j<3;j++){
  let d='M0 259';
  for(let x=0;x<=1160;x+=4){
    const strength=Math.max(0,Math.min(1,(x-325)/300));
    const y=255-strength*((68-j*18)+(16-j*3)*sin(x*.023+j*2.7)+9*sin(x*.041+j)+3*sin(x*.08)+rnd()*6+24*cos(x/99+3*j));
    d+='L'+x+' '+round(y);
  }
  s+=path(d+'V265H0Z',['url(#hills)','#1a324c','#0c1d31'][j])
 }
 s+=rect(0,243,1160,200,'#091525');
 // A low-lit skyline.
 for(let i=0;i<61;i++){
   let x=round(531+rnd()*583),h=round(10+rnd()*117*Math.exp(-(((x-968)/95)**2))),w=round(7+rnd()*19),y=244-h;
   let c=['#0a1524','#112438','#102033'][i%3];
   s+=rect(x,y,w,h,c);
   if(i%4===0)s+=rect(x+2,y-5,w-6,6,c);
   for(let b=x+3;b<x+w-2;b+=4)for(let a=y+4;a<236;a+=5){
     if(rnd()<.3)s+='<g class="window">'+rect(b,a,1.55,1.9,rnd()<.51?'#f5bc90':'#6e9ab0')+'</g>';
   }
 }
 const steel='#081425';
 s+=path('M742 245Q762 151 746 106H764Q750 149 770 245H761L755 159L750 245Z',steel);
 s+=line('M755 107V239',steel,3)+line('M755 40V99',steel,2)+disk(755,40,1.8,'#ff916c');
 s+='<g id="beacon">'+disk(755,40,6,'#ff774622')+disk(755,40,3.5,'#ff774666')+disk(755,40,1.8,'#ffceab')+'</g>';
 s+=path('M727 96L743 91L748 83L752 81L755 61L759 81L764 84L768 91L784 96L772 100L769 107L759 111H750L740 106L737 100Z',steel);
 s+=line('M739 100Q755 103 771 100M743 105Q755 107 767 105','#edcda3',1.45);
 s+=line('M731 96H779','#fda075',1.15);
 s+=line('M750 149L747 229M760 149L766 228','#5a7c98',.95);
 s+=line('M867 242a27 27 0 1 1 46 0M883 243l7 -14 7 14','#e5ba9f',1.1);
 s+='<g id="wheel">';
 for(let i=0;i<24;i++){
   const a=i*2*PI/24,x=890+27*cos(a),y=228+27*sin(a);
   if(!(i%3))s+=line('M890 228L'+x+' '+y,'#ffe5c255',.7);
   s+=disk(x,y,i%3===0?1.65:1.15,i%3===0?'#fff3c5':'#f5b88e');
 }
 s+='</g>';
 s+='<linearGradient id="edge"><stop stop-color="#091525" stop-opacity="0"/><stop offset="1" stop-color="#091525"/></linearGradient><linearGradient id="top" x2="0" y2="1"><stop stop-color="#091525"/><stop offset="1" stop-color="#091525" stop-opacity="0"/></linearGradient>';
 s+=rect(1078,0,76,410,'url(#edge)')+rect(0,0,1152,42,'url(#top)');
 return s;
}
 function layer(svg,top=0) {
   const {x,width,height}=svg.viewBox.baseVal;
   const h=height-top;
   const canvas=document.createElement('canvas');
   svg.after(canvas);
   const ratio=min(2,window.devicePixelRatio||1);
   canvas.width=round(width*ratio);canvas.height=round(h*ratio);
   canvas.style.height=(100*h/height)+'%';
   const ctx=canvas.getContext('2d');
   ctx.setTransform(canvas.width/width,0,0,canvas.height/h,-x*canvas.width/width,-top*canvas.height/h);
   return ctx;
 }
 function night(svg){
   const ctx=layer(svg,243);
   const stars=list(svg,'.star').filter((_,i)=>i%3===0);
   const windows=list(svg,'.window').filter((_,i)=>i%11===0);
   const wheel=find(svg,'#wheel'),moon=find(svg,'#luna'),meteor=find(svg,'#meteor'),beacon=find(svg,'#beacon');
   const rnd=randomSource(2153);
   const waveCount=75,step=4;
   const left=svg.viewBox.baseVal.x;
   // Swells travel in different directions. Cache the spatial component
   // of each harmonic so only its phase needs to change between frames.
   const waves=Array.from({length:waveCount},(_,i)=>{
     const z=i/waveCount;
     const x0=round(max(left-12,rnd()*65+71*z)),end=round(1128-rnd()*25-60*z);
     const depth=244+149*z**1.6, amp=.09+.69*z;
     const points=new Float32Array((Math.floor((end-x0)/step)+1)*8);
     let k=0;
     for(let x=x0;x<=end;x+=step){
       const a=x*.020+z*22,b=x*.051+z*15,c=x*.142+z*36,d=x*.007+z*6;
       points[k++]=sin(a)*6*amp;points[k++]=cos(a)*6*amp;
       points[k++]=cos(b)*3.7*amp;points[k++]=sin(b)*3.7*amp;
       points[k++]=sin(c)*1.7*amp;points[k++]=cos(c)*1.7*amp;
       points[k++]=sin(d)*11*amp;points[k++]=cos(d)*11*amp;
     }
     return {z,x0,depth,points};
   });
   const glints=Array.from({length:224},(_,i)=>{
     const z=rnd()**1.22;
     return {z,
       x:862-z*56+(rnd()-.5)*(67+z*158),
       y:245+147*z,length:3+rnd()*(13+15*z),
       phase:rnd()*tau,rate:.85+rnd()*1.55,
       color:['#ffdfaa','#ffb179','#f88c6c','#ffd5a5'][i%4]};
   });
   const edge=ctx.createLinearGradient(1078,0,1152,0);
   edge.addColorStop(0,'rgba(9,21,37,0)');edge.addColorStop(1,'#091525');
   function water(t,dx){
     ctx.globalAlpha=1;
     ctx.fillStyle='#091525';ctx.fillRect(0,243,1152,172);
     ctx.lineCap='round';
     const a=cos(t*.78),b=-sin(t*.78),c=cos(t*1.19),d=-sin(t*1.19);
     const e=cos(t*1.93),f=-sin(t*1.93),g=cos(t*.37),h=sin(t*.37);
     for(let i=0;i<waves.length;i++) {
       const {depth,z,x0,points:p}=waves[i];
       ctx.beginPath();let x=x0;
       for(let k=0;k<p.length;k+=8,x+=step){
         const y=depth+p[k]*a+p[k+1]*b+p[k+2]*c+p[k+3]*d+p[k+4]*e+p[k+5]*f+p[k+6]*g+p[k+7]*h;
         ctx.lineTo(x,y);
       }
       ctx.strokeStyle=i%3?'#33627d':'#62b2bd';
       ctx.globalAlpha=(1-z*.82)*(.89+.11*cos(9*z-t));
       ctx.lineWidth=.62+.67*z;
       ctx.stroke();
     }
     // A reflection at each depth breaks and reforms with the local swell.
     for(const dot of glints){
       const {x,y,z,phase,rate,length}=dot;
       const crest=sin(phase+t*rate+z*8);
       const light=(.5+.5*crest)*(.81+.19*cos(19*z-1.8*t));
       const xx=x+dx+(3+z*11)*sin(phase*.78+t*1.06)+z*12*cos(12*z-t*.83);
       const yy=y+(.54+2.7*z)*sin(z*21-t*.85+phase*.19)+z*1.07*cos(z*36-t*1.95);
       const w=length*(.32+.9*light);
       ctx.globalAlpha=(.29+.71*light)*(1-.29*z);
       ctx.strokeStyle=dot.color;
       ctx.lineWidth=.82+1.95*light;
       ctx.beginPath();ctx.moveTo(xx-w*.5,yy);ctx.lineTo(xx+w*.5,yy);ctx.stroke();
     }
     ctx.globalAlpha=1;
     ctx.fillStyle=edge;ctx.fillRect(1078,243,75,172);
   }
   return t=>{
     const dx=8*sin(.075*t);
     translate(moon,dx,-6*sin(.101*t));
     stars.forEach((s,i)=>alpha(s,.63+.33*sin(t*(.78+i%6*.18)+2.3*i)+.08*sin(t*2.2+i)));
     windows.forEach((s,i)=>alpha(s,.62+.38*Math.tanh(3*cos(.26*t+i*6.6))));
     alpha(beacon,.14+.86*pow((1+cos(t*2.9))*.5,6));
     wheel.setAttribute('transform','rotate('+(t*8.5).toFixed(2)+' 890 228)');
     const pass=(t+13)%18;
     if(pass<1.6){
       const u=pass/1.6;
       translate(meteor,546+216*u,12+84*u);
       alpha(meteor,.88*pow(sin(PI*u),1.4));
     }else alpha(meteor,0);
     water(t,dx);
   };
 }
 function animateRainier(svg){
   const boat=find(svg,'#ferry'),wake=find(svg,'#wake'),flock=find(svg,'#flock');
   const birds=list(flock,'path'),clouds=list(svg,'.cloud'),sparkles=list(svg,'.lake').filter((_,i)=>i%3===0);
   return t=>{
     const crossing=t*.126,speed=cos(crossing);
     translate(boat,-9+75*sin(crossing),.77*sin(2.12*t));
     // Double-ended ferries switch bows as they reverse direction.
     wake.setAttribute('transform','translate(294 0) scale('+speed.toFixed(3)+' 1) translate(-294 0)');
     alpha(wake,abs(speed)*(.8+.18*cos(3.8*t)));
     clouds.forEach((c,i)=>translate(c,(i<4?25:37)*sin(t*(i<4?.082:.106)+.2*(i%2)),0));
     translate(flock,60*sin(.165*t)+9*sin(.68*t),10*sin(t*.45)+7*sin(.17*t));
     birds.forEach((wing,i)=>{
       const beat=.6+.4*cos(t*1.5+2*i);
       const y=round((-4+8*beat*sin(t*5.6+i*2.1))*10)/10;
       wing.setAttribute('d','M-10 '+y+'Q-4 '+(y-.6)+' 0 5Q4 '+(y-2)+' 10 '+(y-1.8));
       translate(wing,1.4*sin(i+t),2.8*cos(i+t*.9));
     });
     sparkles.forEach((s,i)=>{
       translate(s,4.3*sin(i*2.3+t*.91),.7*cos(i*5+t*1.41));
       alpha(s,.59+.38*cos(t*1.27+i*1.73));
     });
   };
 }
 const svg=document.getElementById('illustration');
 const button=document.querySelector('.motion');
 const compact=matchMedia('(max-width: 730px)');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let override=null, inView=true, elapsed=0, last=0, frame=0, draw;
 try { if (sessionStorage.getItem('nightfall-paused')==='yes') override=false; } catch {}
 const playing=()=>override??!reduced.matches;
 function tick(now){
   if(!last)last=now;
   const dt=now-last;
   if(dt>=31){
     elapsed+=Math.min(.085,dt/1000);
     draw(elapsed);
     last=now;
   }
   frame=requestAnimationFrame(tick);
 }
 function stop(){
   if(frame)cancelAnimationFrame(frame);
   frame=last=0;
 }
 function sync(){
   const active=playing();
   button.dataset.paused=String(!active);
   button.title=active?'Pause animation':'Play animation';
   button.setAttribute('aria-label',button.title);
   if(active && inView && !document.hidden){
     if(!frame)frame=requestAnimationFrame(tick);
   }else stop();
 }
 const root=document.documentElement;
 function layout(){
   const day=root.dataset.scene==='rainier';
   svg.parentElement.querySelector('canvas')?.remove();
   svg.setAttribute('viewBox',day?'0 0 560 354':compact.matches?'503 0 648 414':'0 0 1148 414');
   svg.innerHTML=day?rainier():sound();
   draw=day?animateRainier(svg):night(svg);
   draw(elapsed);
 }
 root.addEventListener('scenechange',layout);
 layout();
 button.hidden=false;
 button.addEventListener('click',()=>{
   override=!playing();
   try{
     if(override)sessionStorage.removeItem('nightfall-paused');
     else sessionStorage.setItem('nightfall-paused','yes');
   }catch{}
   sync();
 });
 compact.addEventListener('change',layout);
 reduced.addEventListener('change',()=>{override=null;sync()});
 document.addEventListener('visibilitychange',sync);
 window.addEventListener('pagehide',stop);
 window.addEventListener('pageshow',sync);
 if('IntersectionObserver' in window){
   const observer=new IntersectionObserver(([entry])=>{
     inView=entry.isIntersecting;
     sync();
   });
   observer.observe(svg);
 }
 sync();
})();
