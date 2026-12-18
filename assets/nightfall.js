// Nightfall · Seattle after dark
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
const disk=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
const rect=(x,y,w,h,fill)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+fill+'"/>';
function gradient(name,colors) {
  return '<linearGradient id="'+name+'" x1="0" x2="0" y1="0" y2="1">'+colors.map((c,i)=>'<stop offset="'+i/(colors.length-1)+'" stop-color="'+c+'"/>').join('')+'</linearGradient>';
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
 function layout(){
   svg.setAttribute('viewBox',compact.matches?'503 0 648 414':'0 0 1148 414');
   svg.parentElement.querySelector('canvas')?.remove();
   draw=night(svg);
   draw(elapsed);
 }
 svg.innerHTML=sound();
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
