function showSpending(){
 const rows=sample.spending[$('#month').value],peak=Math.max(...rows.map(r=>r[1]));
 $('#spendrows').innerHTML='<div class="value">'+usd(sum(rows.map(r=>r[1])),true)+'</div><div class="bars">'+rows.map(([name,v])=>'<div class="barrow"><span>'+name+'</span><div><i style="width:'+v*100/peak+'%"></i></div><strong>'+usd(v,true)+'</strong></div>').join('')+'</div>'
}
$('#month').onchange=showSpending;showSpending();
const total=sum(sample.assets.map(r=>r[1])),colors=['#edbd72','#77c4b1'];
$('#assetrows').innerHTML='<div class="value">'+usd(total,true)+'</div><div class="alloc">'+sample.assets.map(([name,v],i)=>'<i style="flex:'+v+';background:'+colors[i]+'"></i>').join('')+'</div><div class="bars">'+sample.assets.map(([name,v],i)=>'<div class="asset"><i style="background:'+colors[i]+'"></i><span>'+name+'</span><small>'+(v*100/total).toFixed(1)+'%</small><strong>'+usd(v)+'</strong></div>').join('')+'</div>';
$('#upcoming').innerHTML='<div class="value" style="margin-bottom:18px">'+usd(sum(sample.payments.map(p=>p.amount)),true)+' <span class="summarylabel">in recurring bills</span></div>'+sample.payments.map(p=>'<div class="lineitem"><time datetime="'+p.date+'">'+shortDay(p.date)+'</time><span>'+p.name.toLowerCase().replace(/\b\w/g,c=>c.toUpperCase())+'</span><strong>'+usd(p.amount,true)+'</strong></div>').join('')+'<p class="floor">Projected low balance &nbsp; '+usd(sample.minBalance,true)+'</p>';
function indicate(id){
 all('.dnav a').forEach(a=>{if(a.hash==='#'+id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})
}
const section=()=>indicate(location.hash.slice(1)||'dashboard');
section();addEventListener('hashchange',section);
all('.dnav a').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const target=$(a.hash);history.replaceState(null,'',a.hash);target.scrollIntoView({block:'start'});section();target.classList.remove('accent-panel');void target.offsetHeight;target.classList.add('accent-panel')}));
