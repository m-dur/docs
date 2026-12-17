(() => {
  const $ = selector => document.querySelector(selector);
  const format = n => n.toLocaleString('en-US');
  // A set of offset contour lines echoes the portfolio's mountain illustration.
  for (let i = 0; i < 36; i++) {
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    const r = 316 - i * 4.35;
    path.setAttribute('d', 'M ' + (340 - r) + ' 320 a ' + r + ' ' + (207-i*3.75) +
      ' 0 1 0 ' + (2*r) + ' 0 a ' + r + ' ' + (207-i*3.75) + ' 0 1 0 ' + (-2*r) + ' 0');
    path.setAttribute('transform','rotate(' + (-35 + i*.85) + ' 340 320)');
    path.setAttribute('opacity', .38 + i*.013);
    $('#contours').append(path);
  }

  // Illustrative workouts only. All changes live in this page until reset or reload.
  const lifts = [
    {name:'Bench press', color:'#ff703d', weights:[115,120,125,125,130,135,135]},
    {name:'Back squat', color:'#59d889', weights:[155,165,175,175,185,190,195]},
    {name:'Deadlift', color:'#569ef9', weights:[185,195,205,215,210,225,235]}
  ];
  const date = day => new Date(Date.UTC(2026, 10, 2+day));
  const stamp = day => date(day).toLocaleDateString('en-US',{month:'short',day:'numeric',timeZone:'UTC'});
  const weeks = [0,1,2,3,4,5,6];
  const today = 45;
  const base = [];
  weeks.forEach(w => {
    const reps = [6,8,6,9,7,8,9][w];
    for (const [idx, offset] of [0,2,3].entries()) {
      const weight = lifts[idx].weights[w];
      const count = idx === 2 ? (w === 6 ? 2 : 3) : 4;
      for (let n=0; n<count; n++) {
        base.push({day:w*7+offset,idx,weight:weight-(n===0?20:0),reps:idx===2?5:reps});
      }
    }
  });
  const changes = [];
  const all = () => base.concat(changes);
  const volume = sets => sets.reduce((sum,set)=>sum+set.weight*set.reps,0);
  const personalBest = idx => Math.max(...all().filter(s=>s.idx===idx).map(s=>s.weight));
  const summary = s => s.weight + ' lb × ' + s.reps;
  const row = (idx, text) => '<div class="entry"><i style="--tone:' + lifts[idx].color + '"></i>' +
    lifts[idx].name + '<b>' + text + '</b></div>';
  const weekButtons = weeks.map(w => {
    const button = document.createElement('button');
    const day = date(w*7).getUTCDate();
    button.innerHTML = '<i></i>' + (day<=7 ? stamp(w*7) : day);
    button.addEventListener('click', () => showWeek(w));
    $('.bars').append(button);
    return button;
  });
  function showWeek(w) {
    const volumes = weeks.map(i=>volume(all().filter(s=>Math.floor(s.day/7)===i)));
    $('#period').textContent = stamp(w*7) + ' – ' + stamp(w*7+6);
    $('#total').textContent = format(volumes[w]);
    weekButtons.forEach((b,i) => {
      b.setAttribute('aria-label','Week of '+ stamp(i*7)+', '+format(volumes[i])+' lb');
      b.setAttribute('aria-pressed',i===w);
      b.firstElementChild.style.height = (volumes[i] / Math.max(...volumes) * 77)+'%';
    });
  }
  function updateStats() {
    showWeek(6);
    $('#best').innerHTML = lifts.map((lift,idx)=>row(idx,personalBest(idx)+' <small>lb</small>')).join('');
  }
  function history() {
    const days = new Map();
    for (const s of all().reverse()) {
      if (!days.has(s.day)) days.set(s.day,[]);
      days.get(s.day).push(s);
    }
    $('#days').innerHTML = Array.from(days, ([day,sets]) => {
      const title = day === today ? 'Today' : stamp(day);
      return '<details class="card"'+(day===today?' open':'')+'><summary>'+ title +
        '<small>'+sets.length+' sets · '+ format(volume(sets)) +' lb</small></summary>' +
        sets.map(s=>row(s.idx,summary(s))).join('')+'</details>';
    }).join('');
  }

  const lift = $('#lift');
  lifts.forEach(({name},i)=>lift.add(new Option(name,i)));
  let weight, reps;
  function renderValues() {
    $('#weight').value = weight;
    $('#reps').value = reps;
    for (const b of document.querySelectorAll('[data-change]')) {
      const delta = Number(b.dataset.change);
      const byWeight = Math.abs(delta) === 5;
      const next = (byWeight?weight:reps) + delta;
      b.disabled = byWeight ? next < 5 || next > 995 : next < 1 || next > 99;
    }
  }
  function prepareLift() {
    const idx = Number(lift.value);
    const previous = base.filter(s=>s.idx===idx && s.day<today).at(-1);
    $('#last').textContent = 'Last time · '+summary(previous);
    weight = Math.min(995, personalBest(idx)+5);
    reps = previous.reps;
    $('#feedback').textContent = '';
    renderValues();
  }
  lift.addEventListener('change',prepareLift);
  for (const b of document.querySelectorAll('[data-change]')) {
    b.addEventListener('click', () => {
      const delta = Number(b.dataset.change);
      if (Math.abs(delta)===5) weight += delta;
      else reps += delta;
      renderValues();
    });
  }
  function updateWorkout(message) {
    $('#feedback').textContent = message;
    $('#sets').innerHTML = all().reverse().filter(s=>s.day===today).map(s=>row(s.idx,summary(s))).join('');
    $('#sets').scrollTop = 0;
    $('#undo').hidden = !changes.length;
    $('#reset').hidden = !changes.length;
    updateStats();
    history();
  }
  $('#save').addEventListener('click', () => {
    const idx = Number(lift.value);
    const prior = all().filter(s=>s.idx===idx && s.weight===weight);
    const beatWeight = weight > personalBest(idx);
    const beatReps = prior.length && reps > Math.max(...prior.map(s=>s.reps));
    changes.push({day:today, idx, weight, reps});
    updateWorkout((beatWeight?'★ Weight record':beatReps?'★ Rep record':'Set logged')+
      ' · +'+format(weight*reps)+' lb this week');
  });
  $('#undo').addEventListener('click', () => {
    changes.pop();
    updateWorkout('Last set removed');
    if (!changes.length) $('#save').focus({preventScroll:true});
  });

  const tabs = Array.from(document.querySelectorAll('.dock button'));
  function openView(view) {
    for (const tab of tabs) {
      const id = tab.getAttribute('aria-controls');
      tab.setAttribute('aria-pressed',view===id);
      document.getElementById(id).hidden = view!==id;
      if (view===id) $('#viewName').textContent = tab.textContent.trim();
    }
    $('.views').scrollTop = 0;
    $('.try span').textContent = view==='log'?'View stats':'Log a sample set';
  }
  for (const b of tabs) b.addEventListener('click',()=>openView(b.getAttribute('aria-controls')));
  $('.try').addEventListener('click',()=>{
    openView($('#log').hidden?'log':'stats');
    $('#viewName').focus({preventScroll:true});
    const rect = $('#demo').getBoundingClientRect();
    if (rect.top<0 || rect.bottom>innerHeight) {
      $('#demo').scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    }
  });
  function reset() {
    changes.length = 0;
    lift.value = '0';
    prepareLift();
    updateWorkout('');
    openView('stats');
  }
  $('#reset').addEventListener('click',()=>{
    reset();
    $('#viewName').focus({preventScroll:true});
  });
  reset();
})();
