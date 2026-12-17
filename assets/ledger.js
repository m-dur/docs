let stage=0;
function receipt(n){
 stage=n;
 all('.steps button').forEach((b,i)=>b.setAttribute('aria-pressed',i===stage))
 let rows=['Mon · 8:12 AM · '+(n?'Hold released':'Pending'), 'Tue · 9:20 AM · Posted','Wed · 8:14 AM · Posted']
 $('#history').innerHTML=rows.slice(0,n+1).map((t,i)=>'<div class="purchase '+(i===0&&n?'off':'')+'"><svg class="icon" aria-hidden="true"><use href="#mug"/></svg><div>Rain City Coffee<small>'+t+'</small></div><strong>$6.40</strong></div>').join('')+'<div class="total between"><span>Spending total</span><b>'+(n===2?'$12.80':'$6.40')+'</b></div>';
 $('#next').innerHTML=['Post the charge <span>→</span>','Buy another coffee <span>→</span>','Start again <span>↺</span>'][n]
}
all('.steps button').forEach((b,i)=>b.onclick=()=>receipt(i));$('#next').onclick=()=>receipt((stage+1)%3);receipt(0);
