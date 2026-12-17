(()=>{
const groups=[
 ['Spending',[['transactions','Transactions'],['transaction-map','Transaction map'],['payment-history','Payment history'],['institutions','Institutions'],['expenses','Expenses'],['analysis','Analysis'],['subscriptions','Subscriptions']]],
 ['Wealth',[['income','Income'],['balances','Balances'],['investments','Investments'],['brokerage','Brokerage'],['student-loans','Student loans'],['net-worth','Net worth']]]
];
const base='/docs/demo/reports/';
const links=groups.map(([name,items])=>'<section><h3>'+name+'</h3>'+items.map(([slug,label])=>'<a href="'+base+'?route=/'+slug+'" '+(location.pathname===base+slug?'aria-current="page"':'')+'>'+label+'<span>→</span></a>').join('')+'</section>').join('');
const list=document.getElementById('reportlinks');
if(list)list.innerHTML='<details><summary>All reports</summary><div class="report-list">'+links+'</div></details>';
document.body.insertAdjacentHTML('beforeend','<dialog class="browse-modal" aria-labelledby="report-title"><div class="menu-top"><h2 id="report-title">All reports</h2><form method="dialog"><button aria-label="Close reports">×</button></form></div><div class="report-list">'+links+'</div><a href="/docs/demo/">Overview</a><a href="/docs/demo/reports/">Advanced dashboard</a></dialog>');
const modal=document.querySelector('.browse-modal');
document.querySelectorAll('[data-reports]').forEach(b=>b.onclick=()=>modal.showModal());
modal.addEventListener('click',event=>{if(event.target!==modal)return;const box=modal.getBoundingClientRect();if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)modal.close()});
})();
