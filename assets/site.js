const $ = s => document.querySelector(s), all = s => Array.from(document.querySelectorAll(s));
const usd=(v,cents=false)=>v.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:cents?2:0,minimumFractionDigits:cents?2:0});
const sum=values=>values.reduce((a,b)=>a+b,0);
const shortDay=iso=>new Date(iso+'T12:00:00').toLocaleDateString('en-US',{month:'short',day:'numeric'});
function setupChart(el){
  const dash=el.dataset.chart==='dash';
  const labels=['May','Jun','Jul','Aug','Sep','Oct'];
  el.innerHTML='<div class="between"><div class="tabs" role="group" aria-label="Chart metric"><button aria-pressed="true">Net worth</button><button aria-pressed="false">Cash flow</button></div><span class="mono">Sample data</span></div><div aria-live="polite"><div class="value"></div><div class="gain"></div></div><div class="chartarea"><svg viewBox="0 0 512 141" preserveAspectRatio="none" aria-hidden="true"></svg><output hidden></output><input type="range" min="0" aria-label="Inspect chart values"></div><div class="axis"></div>'+(dash?'<a class="detail" href="/docs/demo/reports/?route=/net-worth">View net worth →</a>':'');
  const find=selector=>el.querySelector(selector);
  const buttons=el.querySelectorAll('.tabs button'),svg=find('svg'),input=find('input'),tip=find('output'),area=find('.chartarea');
  let points, cash=false;
  let svgData='';
  const clear=()=>{tip.hidden=true;svg.innerHTML=svgData};
  function highlight(pos,show=true){
    const [x,y,n,t]=points[pos];input.value=pos;
    const txt=t+' · '+usd(n,true);
    input.setAttribute('aria-valuetext',txt);
    if(!show)return;
    tip.hidden=false;tip.textContent=txt;
    tip.style.left=Math.min(area.clientWidth-tip.offsetWidth,Math.max(0,area.clientWidth*x/512-tip.offsetWidth/2))+'px';
    tip.style.top=(y<62?y+12:y-43)/141*100+'%';
    svg.innerHTML=svgData+'<line x1="'+x+'" x2="'+x+'" y1="3" y2="141" stroke="#fff8" stroke-dasharray="4 3"/><circle cx="'+x+'" cy="'+y+'" r="4.5" fill="#fff"/>';
  }
  input.addEventListener('input',()=>highlight(+input.value));
  input.addEventListener('focus',()=>highlight(+input.value));
  input.addEventListener('blur',clear);
  input.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')clear()});
  input.addEventListener('pointermove',e=>{
    if(e.pointerType==='mouse')highlight(Math.min(points.length-1,Math.max(0,Math.round(e.offsetX/input.offsetWidth*(points.length-1)))));
  });
  function render(i){
    cash=!!i;buttons.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
    const h=sample.wealth,delta=h.at(-1)[1]-h[0][1],flows=sample.flow;
    find('.value').textContent=usd(cash?sum(flows):h.at(-1)[1]);
    find('.gain').textContent=cash?'Net cash flow · May 1 – Oct 14':'↗ '+(100*delta/h[0][1]).toFixed(1)+'% · +'+usd(delta)+' over six months';
    if(dash){const link=find('.detail');link.href='/docs/demo/reports/?route=/'+(cash?'analysis':'net-worth');link.textContent=cash?'View spending analysis →':'View net worth →'}
    const ticks=cash?labels:['Apr 15','May','Jun','Jul','Aug','Sep','Oct 14'];
    find('.axis').innerHTML=ticks.map(t=>'<span>'+t+'</span>').join('');
    let s='<defs><linearGradient id="fill" x2="0" y2="1"><stop stop-color="#f6c87b" stop-opacity=".36"/><stop offset="1" stop-color="#edc782" stop-opacity="0"/></linearGradient></defs>';
    for(let y of [11,49,87,125])s+='<path d="M4 '+y+'h504" stroke="#354855" stroke-dasharray="3 5"/>';
    if(cash){
      let peak=Math.max(...flows.map(Math.abs));
      points=flows.map((v,i)=>{
        let bh=Math.abs(v)/peak*95,x=23+93*i,y=v>0?109-bh:109;
        s+='<rect x="'+(x-19)+'" y="'+y+'" width="38" height="'+bh+'" rx="4" fill="'+(v>0?'#83d4b4':'#ec9b81')+'"/>';
        return [x,v>0?y:109+bh,v,labels[i]]
      })
    }else{
      const values=h.map(r=>r[1]),lo=Math.min(...values),hi=Math.max(...values);
      points=h.map(([date,n],j)=>[+(5+502*j/(h.length-1)).toFixed(1),+(129-118*(n-lo)/(hi-lo)).toFixed(1),n,shortDay(date)]);
      const line='M'+points.map(([x,y])=>x+' '+y).join('L');
      s+='<path d="'+line+'V141H5Z" fill="url(#fill)"/><path d="'+line+'" stroke="#f0c47e" fill="none" stroke-width="2.3" stroke-linejoin="round" vector-effect="non-scaling-stroke"/><circle cx="507" cy="'+points.at(-1)[1]+'" r="4.5" fill="#ffdf9d"/>'
    }
    svg.innerHTML=svgData=s;tip.hidden=true;
    input.max=points.length-1;input.setAttribute('aria-label',cash?'Monthly cash flow':'Daily net worth');highlight(points.length-1,false)
  }
  buttons.forEach((button,i)=>button.onclick=()=>render(i));render(0)
}
all('.chart').forEach(setupChart);
