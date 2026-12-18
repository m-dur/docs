(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const $$ = selector => [...document.querySelectorAll(selector)];
  const number = n => n.toLocaleString('en-US');
  const minutes = seconds => number(Math.round(seconds / 60));
  const plural = (n, noun) => number(n) + ' ' + noun + (n === 1 ? '' : 's');

  // A small screen print inspired by the contour lines on the portfolio.
  const layers = [];
  const inks = ['#81be88','#4a9b72','#24765b','#105443','#0c4137','#0c382f','#0d3028'];
  for (let row=0; row<40; row++) {
    let path = 'M-3 300';
    for (let x=-3; x<=303; x+=2) {
      const a = x/300;
      const left = Math.exp(-(((x-83-row*1.1)/47)**2));
      const right = Math.exp(-(((x-251+row*1.4)/32)**2));
      const y = 151 + row*4.9 - (47*left+26*right)*Math.max(0,1-row/21)
        + 9*Math.sin(10*a-.21*row) + 11*Math.sin(6*a+.19*row) + 3*Math.cos(24*a-row*.15);
      path += 'L' + x + ' ' + y.toFixed(1);
    }
    layers.push('<path d="'+path+'V301Z" fill="'+inks[Math.min(Math.floor(row/5),6)]+'" stroke="#e3f4c6" stroke-opacity=".77" stroke-width=".95"/>');
  }
  $('#waves').innerHTML = layers.join('');

  // All names, track metadata and plays here are synthetic. Nothing is fetched.
  const catalog = [
    ['Coastline Club','Half Light','After the Ferry','Indie pop'],
    ['Mira North','Amber Room','West of Here','R&B'],
    ['Low Signal','Soft Focus','In Transit','Electronic'],
    ['Juniper Arcade','Second Summer','Always Sunday','Indie rock'],
    ['Velvet Avenue','Stay a Little','Sundown Drive','Soul'],
    ['Hana Vale','Silver Thread','Daylight Savings','Folk'],
    ['Night Orchard','Quiet Hours','Nocturne 04','Ambient'],
    ['Aster Radio','Out of Range','Between Stations','Electronic'],
    ['Pacific Dial','Blue Ferry','Window Seat','Jazz'],
    ['Cass Linden','One More Mile','Paper Moons','Indie pop'],
    ['Summer Index','Lake Effect','Wild Irises','Dream pop'],
    ['Elliot Mossley','Turn Around','No Rush','Soul'],
    ['Atlas Pines','Green Lake','Slow Season','Folk'],
    ['Sage Harbor','After Midnight','Echo Park','R&B'],
    ['Westline Trio','No Rain Today','Yellow Glass','Jazz'],
    ['Evening Dial','Tidal Shift','Far Shore','Electronic'],
    ['Lou Reedley','Orbit Lines','On the Pier','Ambient'],
    ['The Fir Tapes','Corner Store','Long Weekend','Indie rock']
  ];
  const tracks = catalog.flatMap(([artist, a, b, genre], i) =>
    [a,b].map((title,j) => ({id:i*2+j,title,artist,genre,seconds:157+(91*i+37*j)%114,bpm:74+(i*7+j*21)%68})));
  let seed=45687;
  function random() {
    seed = (Math.imul(seed,1664525)+1013904223) >>> 0;
    return seed/4294967296;
  }
  const day = 86400000;
  const start = Date.UTC(2025,5,1);
  const history = Array.from({length:365},(_,index)=>{
    const date = new Date(start+index*day);
    const weekday = date.getUTCDay();
    const loud = 1+.25*Math.sin(index*.060)+.22*Math.cos(index*.025);
    const count = Math.floor((9+random()*32)*loud*(weekday===0||weekday===6?1.4:1));
    const plays = Array.from({length:count},()=>{
      const favorite = Math.floor(index/29)%6;
      const artist = random()<.28 ? favorite : Math.floor(random()**2.6*catalog.length);
      return tracks[2*artist+(random()>.7 ? 1 : 0)];
    });
    return {date,plays};
  });
  const format = (date,opts) => date.toLocaleDateString('en-US',{timeZone:'UTC',...opts});
  const month = date => format(date,{month:'short'});
  const dateLabel = date => format(date,{month:'short',day:'numeric'});
  function span(days){
    const a=days[0].date, b=days[days.length-1].date;
    if (days.length===1) return format(a,{weekday:'short',day:'numeric',month:'short'});
    if (days.length>300) return month(a)+' '+a.getUTCFullYear()+' – '+month(b)+' '+b.getUTCFullYear();
    if (days.length>27 && a.getUTCMonth()===b.getUTCMonth()) return month(a)+' '+a.getUTCFullYear();
    return dateLabel(a)+' – '+(a.getUTCMonth()===b.getUTCMonth()?b.getUTCDate():dateLabel(b));
  }
  function buckets(days){
    const groups = new Map();
    days.forEach((item,i)=>{
      const key=days.length===365 ? item.date.getUTCMonth() : days.length===30 ? Math.floor(i/5) : i;
      if (!groups.has(key)) groups.set(key,[]);
      groups.get(key).push(item);
    });
    return [...groups.values()].map(items=>{
      const date=items[0].date;
      const label=days.length===365 ? month(date) : days.length===30 ? date.getUTCDate()+'–'+items[items.length-1].date.getUTCDate() : format(date,{weekday:'short'});
      return {items,label,count:items.reduce((n,d)=>n+d.plays.length,0)};
    });
  }

  const palettes=[
    ['#ec7953','#ffdda8','#572936'],['#b6b1ed','#293765','#f8b7ad'],
    ['#bfefbc','#13423c','#f3e590'],['#efcf79','#ca4936','#5a2525'],
    ['#e8a2c9','#553453','#fcdfd2'],['#589aae','#142f47','#e6dfac'],
    ['#9cb3dd','#36345e','#f77956'],['#97cac6','#176b5d','#f3edc9']
  ];
  function cover(track,round=false){
    const n=track.id;
    const [base,ink,light]=palettes[(Math.floor(n/2)+n%2*3)%palettes.length];
    const disk=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
    const repeat=(k,f)=>Array.from({length:k},(_,i)=>f(i)).join('');
    const shapes=[
      () => disk(62,39,25,light)+repeat(8,i=>'<path d="M0 '+(45+7*i)+'q25 -19 50 0t50 0v5q-25 19-50 0t-50 0Z" fill="'+ink+'"/>'),
      () => repeat(10,i=>'<ellipse cx="50" cy="50" rx="15" ry="45" fill="none" stroke="'+ink+'" stroke-width="2" transform="rotate('+18*i+' 50 50)"/>')+disk(50,50,11,light),
      () => repeat(11,i=>disk(20+6*i,57-2*i,37-i*2,i%2?base:ink))+disk(79,27,12,light),
      () => repeat(8,i=>'<rect x="'+(i*14-26)+'" y="-40" width="9" height="190" fill="'+ink+'" transform="rotate(31 50 50)"/>')+disk(50,50,23,light),
      () => disk(50,50,40,ink)+disk(64,37,30,base)+disk(60,51,18,light),
      () => repeat(6,i=>'<path d="M10 '+(95-i*7)+'V50a40 40 0 0 1 80 0v45" fill="none" stroke="'+(i%2?light:ink)+'" stroke-width="5" transform="translate('+5*i+' '+7*i+') scale('+(1-.10*i)+')"/>')
    ];
    return '<svg aria-hidden="true" viewBox="0 0 100 100" class="cover'+(round?' round':'')+'"><rect width="100" height="100" fill="'+base+'"/>'+shapes[(Math.floor(n/2)+n%2)%shapes.length]()+'</svg>';
  }

  let period=365, selected=-1, mode='tracks', periods=[], ranked=[];
  const totalTime=plays=>plays.reduce((n,t)=>n+t.seconds,0);
  const currentDays=()=>selected<0?history.slice(-period):periods[selected].items;
  function renderList(plays) {
    const artists=mode==='artists';
    const grouped=new Map();
    for (const track of plays) {
      const key=artists?track.artist:track.title;
      if (!grouped.has(key)) grouped.set(key,[]);
      grouped.get(key).push(track);
    }
    ranked=[...grouped].sort(([a,x],[b,y])=>y.length-x.length||a.localeCompare(b)).slice(0,5);
    $('#ranking').innerHTML=ranked.map(([name,group],i)=>{
      const t=group[0], subtitle=artists ? plural(new Set(group.map(p=>p.id)).size,'track')+' · '+t.genre : t.artist;
      return '<li><button data-row="'+i+'" aria-haspopup="dialog"><span class="rank">'+(i+1)+'</span>'+
        cover(t,artists)+'<span class="nameplate"><b>'+name+'</b><small>'+subtitle+'</small></span>'+
        '<span class="count">'+number(group.length)+'<span class="visually-hidden"> plays</span></span><span class="chevron" aria-hidden="true"></span></button></li>';
    }).join('');
  }
  function update(){
    const days=currentDays();
    const plays=days.flatMap(day=>day.plays);
    $('#plays').textContent=number(plays.length);
    $('#minutes').textContent=minutes(totalTime(plays));
    $('#artists').textContent=new Set(plays.map(track=>track.artist)).size;
    $('#dates').textContent=span(days);
    $('#clear').hidden=selected<0;
    $('#unit').textContent=period===365?'Monthly plays':period===30?'Plays per 5 days':'Daily plays';
    $$('.bars button').forEach((bar,i)=>bar.setAttribute('aria-pressed',i===selected));
    renderList(plays);
  }
  function changePeriod(next){
    selected=-1;
    period=next;
    periods=buckets(history.slice(-period));
    const peak=Math.max(...periods.map(g=>g.count));
    $$('[data-period]').forEach(el=>el.setAttribute('aria-pressed',Number(el.dataset.period)===period));
    $('.bars').innerHTML=periods.map(({items,label,count},i)=>{
      const info=span(items)+', '+plural(count,'play');
      return '<button data-bar="'+i+'" aria-label="'+info+'" title="'+info+'"><i style="height:'+(count/peak*75).toFixed(2)+'%"></i>'+label+'</button>';
    }).join('');
    update();
  }
  const modal=$('dialog');
  function show(html){
    $('#detail').innerHTML=html;
    modal.showModal();
  }
  function openRow(index){
    const [name,plays]=ranked[index],t=plays[0];
    const artists=mode==='artists';
    const rows=[['Plays',number(plays.length)],['Minutes listened',minutes(totalTime(plays))]];
    if(artists){
      const songs=[...new Set(plays)].sort((a,b)=>plays.filter(x=>x===b).length-plays.filter(x=>x===a).length);
      for(const song of songs) rows.push([song.title,plural(plays.filter(x=>x===song).length,'play')]);
    }else{
      rows.push(['Genre',t.genre],['Tempo',t.bpm+' BPM'],['Length',Math.floor(t.seconds/60)+'m '+(t.seconds%60)+'s']);
    }
    show(cover(t)+'<span class="sample">Sample data</span><h2 id="detail-title">'+name+'</h2><p>'+(artists?t.genre:t.artist)+' · '+span(currentDays())+'</p><dl>'+
      rows.map(([key,value])=>'<div><dt>'+key+'</dt><dd>'+value+'</dd></div>').join('')+'</dl>');
  }
  $('.controls').addEventListener('click',e=>{
    const btn=e.target.closest('[data-period]');
    if(btn)changePeriod(Number(btn.dataset.period));
  });
  $('.bars').addEventListener('click',e=>{
    const btn=e.target.closest('[data-bar]');
    if(!btn)return;
    const i=Number(btn.dataset.bar);
    selected=selected===i?-1:i;
    update();
  });
  $('#clear').addEventListener('click',()=>{
    $('.bars button[aria-pressed=true]')?.focus({preventScroll:true});
    selected=-1;update();
  });
  $('.ranking-head').addEventListener('click',e=>{
    const btn=e.target.closest('[data-rank]');
    if(!btn)return;
    mode=btn.dataset.rank;
    $$('[data-rank]').forEach(el=>el.setAttribute('aria-pressed',el===btn));
    renderList(currentDays().flatMap(day=>day.plays));
  });
  $('#ranking').addEventListener('click',e=>{
    const btn=e.target.closest('[data-row]');
    if(btn)openRow(Number(btn.dataset.row));
  });
  $('#about').addEventListener('click',()=>show(
    '<h2 id="detail-title">How it works</h2><p>I combine my Spotify history export with recent plays to build a continuous listening history. I group plays by date, track and artist to see how my favorites change.</p>'+
    '<p>This demo uses a fictional year of listening. Pick a period, select a bar to narrow the results, then open a track or artist for details.</p>'));
  modal.addEventListener('click',event=>{
    if(event.target!==modal)return;
    const r=modal.getBoundingClientRect();
    if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)modal.close();
  });
  changePeriod(period);
})();
