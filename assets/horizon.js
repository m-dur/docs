const figure = document.querySelector('.trend');
const target = figure.querySelector('input');
const readout = figure.querySelector('.readout');
const dot = readout.querySelector('i');
const price = readout.querySelector('output');
const values = sample.wealth.map(row => row[1]);
const low = Math.min(...values), high = Math.max(...values);
const points = values.map((v, i) => [
  1200 * i / (values.length - 1), 216 - 187 * (v-low) / (high-low)
]);
const path = 'M'+points.map(([x,y])=>x.toFixed(2)+' '+y.toFixed(2)).join('L');
document.getElementById('area').setAttribute('d',path+'V260H0Z');
document.getElementById('curve').setAttribute('d',path);
target.max=points.length-1;
function selectDay(index,show=true){
  target.value=index;
  const [day,amount] = sample.wealth[index];
  const label = new Date(day+'T12:00:00').toLocaleDateString('en-US',{month:'short',day:'numeric'})
      +'  ·  '+amount.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});
  target.setAttribute('aria-valuetext',label);
  if (!show) return;
  const x=points[index][0]/1200,y=points[index][1]/260;
  readout.hidden=false;
  price.textContent=label;
  dot.style.left=x*100+'%'; dot.style.top=y*100+'%';
  price.style.left=Math.max(0,Math.min(figure.clientWidth-price.offsetWidth,figure.clientWidth*x-price.offsetWidth/2))+'px';
  price.style.top=(figure.clientHeight*y-49)+'px';
}
function fromPointer(event){
  const box=target.getBoundingClientRect();
  const fraction=(event.clientX-box.left)/box.width;
  selectDay(Math.max(0,Math.min(values.length-1,Math.round(fraction*(values.length-1)))));
}
target.addEventListener('input',()=>selectDay(+target.value));
target.addEventListener('focus',()=>selectDay(+target.value));
target.addEventListener('pointermove',fromPointer);
target.addEventListener('pointerdown',fromPointer);
target.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')readout.hidden=true});
target.addEventListener('blur',()=>readout.hidden=true);
target.addEventListener('keydown',e=>{if(e.key==='Escape')readout.hidden=true});
selectDay(points.length-1,false);
