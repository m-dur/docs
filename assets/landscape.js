function drawMountain(){
 const {cos,sin,exp,pow,abs,PI}=Math;
 let out='<defs><linearGradient id="sun" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#f15731"/><stop offset="1" stop-color="#ff9d63"/></linearGradient></defs>'
 const stroke='#1b383a',paper='#f7f6f1';
 for(let x=35;x<=635;x+=100)out+='<path d="M'+x+' 18v325" stroke="#c6cbc5" stroke-dasharray="2 4"/>'
 for(let y=23;y<=343;y+=80)out+='<path d="M34 '+y+'H635" stroke="#c6cbc5" stroke-dasharray="2 4"/>'
 out+='<circle cx="435" cy="133" r="103" fill="url(#sun)"/>'
 for(let i=0;i<7;i++){let y=143+i*10,w=Math.sqrt(103**2-(y-133)**2);out+='<path d="M'+(435-w)+' '+y+'h'+2*w+'" stroke="#f7f6f1" stroke-width="'+(.35+i*.3)+'"/>'}
 function ridge(x,t){
  const q=x-314-38*sin(t*2.8)+13*sin(t*7.6)
  const mound=(n,w)=>exp(-((n/w)**2));
  const peaks=(162*mound(q,107+t*27)+38*mound(q+59,59)+42*mound(q-132,89)+34*mound(q+140,62)+53*mound(q+222-160*t,86)+60*mound(q-246+125*t,47))*(1-t)**1.16;
  const jag=(4*sin(x*.054+t*5)+2.6*cos(x*.123-t*6)+1.6*sin(x*.28-t*4)+1.15*cos(x*.363+t*7)+.76*cos(x*.91+t*18))*(1-t)**3.7;
  const d=q/(1+t*2);
  const fold= (12*sin(.07*d+t*1.7)+7*cos(.135*d+t*2)+4*sin(.239*d))*(1-t)**1.3;
  const fore= sin(PI*t)*(39*sin(x*.015-4*t)-28*sin(x*.019+2*t)+16*cos(x*.028+t*4));
  return 258+79*t-peaks+fore+fold+jag
 }
 let paths='';
 for(let i=0;i<=61;i++){
  let t=i/61,d='';
  for(let x=1;x<=659;x+=2){let w=sin(PI*x/660),y=ridge(x,t);y=285+(y-285)*Math.min(1,w*4.5)**.55;d+=(x===1?'M':'L')+x+' '+y.toFixed(1)}
  paths+='<path d="'+d+' L659 351H1Z" fill="'+paper+'"/><path d="'+d+'" fill="none" stroke="'+stroke+'" stroke-linejoin="round" stroke-width="'+(i===0?1.9:1.13)+'"/>'
 }
 out+=paths;
 for(let x of [35,635])for(let y of [23,343])out+='<path d="M'+(x-6)+' '+y+'h12m-6-6v12" stroke="#405652" stroke-width="1.2"/>'
 document.getElementById('mountain').innerHTML=out;
}
drawMountain()
