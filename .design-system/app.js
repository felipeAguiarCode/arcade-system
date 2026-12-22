'use strict';
const get = (id) => document.getElementById(id);
const load = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
const setText = (id, value) => { get(id).textContent = String(value); };
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const formatNumber = (value) => new Intl.NumberFormat('en-US').format(value);
const root = document.documentElement;
const prefersMotion = matchMedia('(prefers-reduced-motion: reduce)');
const mobile = matchMedia('(max-width: 840px)');
const getSavedPreference = (key, fallback) => { try { return localStorage.getItem('afterburn.' + key) ?? fallback; } catch { return fallback; } };
const setSavedPreference = (key, value) => { try { localStorage.setItem('afterburn.' + key, value); } catch {} };

function showToast(title, tone = 'success', message = 'Demonstração do componente.') {
  const mapped = { success:'success', warning:'warning', error:'error', info:'info-tone' };
  const toast = document.createElement('div');
  toast.className = 'toast ' + (mapped[tone] || 'info-tone');
  const content = document.createElement('div'), heading = document.createElement('b'), description = document.createElement('p');
  heading.textContent = title; description.textContent = message;
  content.append(heading,description);
  const close = document.createElement('button'); close.type = 'button'; close.setAttribute('aria-label','Dispensar notificação'); close.textContent = '×';
  toast.append(content,close); get('toastHost').append(toast);
  const timer = setTimeout(() => toast.remove(), 4200);
  close.addEventListener('click', () => { clearTimeout(timer); toast.remove(); });
  const items = load('.toast',get('toastHost')); if (items.length > 3) items[0].remove();
}
async function copyText(value) {
  try {
    if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(value);
    else {
      const area = document.createElement('textarea'); area.value = value; area.style.position='fixed'; area.style.opacity='0'; document.body.append(area); area.select();
      const copied = document.execCommand('copy'); area.remove(); if (!copied) throw new Error('copy unavailable');
    }
    showToast('Copiado!', 'success', value.length > 40 ? 'Exemplo de código copiado.' : value);
  } catch {
    showToast('Não foi possível copiar', 'warning', 'Selecione o texto e copie manualmente.');
  }
}
const colorTokens = [
 ['bg','Asfalto','Fundo principal'],['surface','Pit lane','Superfícies'],['surface-raised','Cockpit','Elevação'],['line','Guard rail','Bordas'],
 ['text','Headlight','Texto primário'],['muted','Fog','Texto secundário'],['accent','Acceleration','Ação primária'],['cyan','Frosted Glass','Dados e informação'],
 ['yellow','Checkpoint','Destaque / alerta'],['green','Clear track','Sucesso'],['danger','Red flag','Erro / risco'],['violet','Metallic','Raridade']
];
function getToken(key) { return getComputedStyle(root).getPropertyValue('--'+key).trim().toUpperCase(); }
function renderSwatches() {
  const container = get('swatchGrid'); container.replaceChildren();
  colorTokens.forEach(([key,name,purpose]) => {
    const value = getToken(key), button = document.createElement('button'); button.className='swatch'; button.type='button';
    button.style.setProperty('--swatch','var(--'+key+')');
    button.setAttribute('aria-label','Copiar '+name+' '+value);
    button.innerHTML = '<div class="swatch-color"><span class="swatch-copy">'+value+'</span></div><div class="swatch-info"><b>'+name+'</b><span class="small muted">'+purpose+'</span><code>--'+key+'</code></div>';
    button.addEventListener('click',()=>copyText(value)); container.append(button);
  });
}
function setTheme(theme) {
  const next = theme === 'sunset' ? 'sunset' : 'night';
  root.dataset.theme = next; setSavedPreference('theme',next);
  setText('themeLabel', next === 'night' ? '◉ Chrome 2K' : '◉ Night 2K');
  load('[data-theme-choice]').forEach(button => button.setAttribute('aria-pressed',String(button.dataset.themeChoice === next)));
  renderSwatches(); drawMaps();
}
function setReducedMotion(enabled) {
  root.classList.toggle('reduce-motion',enabled);
  get('reduceMotionCheck').checked=enabled; get('motionToggle').setAttribute('aria-pressed',String(enabled));
  get('motionToggle').title = enabled ? 'Movimento reduzido' : 'Reduzir movimento';
  setSavedPreference('motion',String(enabled));
}
function setMenuState() {
  const open = mobile.matches ? document.body.classList.contains('sidebar-open') : !document.body.classList.contains('sidebar-collapsed');
  get('menuToggle').setAttribute('aria-expanded',String(open)); get('menuToggle').setAttribute('aria-controls','sidebar');
}
function toggleMenu() { document.body.classList.toggle(mobile.matches ? 'sidebar-open' : 'sidebar-collapsed'); setMenuState(); }
function setActiveNav(id) { load('.nav-link').forEach(a=>{const active=a.hash==='#'+id;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});}
function openDialog(id) { const dialog=get(id); if(dialog && !dialog.open) dialog.showModal(); }
function closeDialog(element) { const dialog=element.closest('dialog'); if(dialog?.open) dialog.close(); }
const nav = load('.nav-link');
function renderSearch(query='') {
  const normalize = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const aliases = {overview:'inicio visão geral',colors:'colors palette temas token cores',type:'font typography',layout:'spacing shapes',buttons:'button botao',badges:'tags chips',cards:'garage carro track card',forms:'inputs range switch stepper',accordion:'details faq',navigation:'tabs menus paginacao',feedback:'alert toast skeleton empty',overlays:'modal drawer tooltip dialog',hud:'speed nitro drift gear rpm',data:'leaderboard tabela',motions:'motion animation animacao',patterns:'templates telas',code:'css js html tokens'};
  const search = normalize(query.trim());
  const result = nav.filter(a=>normalize(a.textContent+' '+aliases[a.hash.slice(1)]).includes(search));
  const container=get('searchResults'); container.replaceChildren();
  result.forEach(link=>{const button=document.createElement('button');button.className='search-result';button.textContent=link.textContent.trim().replace(/^\d\d/,'');button.addEventListener('click',()=>{get('searchDialog').close(); setActiveNav(link.hash.slice(1)); location.hash=link.hash;});container.append(button);});
  if (!result.length) { const p=document.createElement('p');p.className='muted';p.textContent='Nenhum componente encontrado.';container.append(p); }
}
function openSearch() { get('searchInput').value='';renderSearch();openDialog('searchDialog');get('searchInput').focus(); }
function setTabs(tab) {
  load('[role=tab]',tab.parentElement).forEach(item=>{const selected=item===tab;item.setAttribute('aria-selected',String(selected));item.tabIndex=selected?0:-1;get(item.getAttribute('aria-controls')).hidden=!selected;});
}
function setChipsCount() { const active=load('#filterChips .chip[aria-pressed=true]').length;setText('chipsCount',active+' ativo'+(active===1?'':'s')); }
function setPage(page) {
  const current=clamp(page,1,4);
  load('#pagination [data-page]').forEach(button=>{const key=button.dataset.page;if(key==='prev'||key==='next')button.disabled=(key==='prev'?current===1:current===4);else if(Number(key)===current)button.setAttribute('aria-current','page');else button.removeAttribute('aria-current');});
  setText('pageStatus','Página '+current+' de 4');
}
function setProgress(id,value,max) {
  const bar=get(id);bar.style.setProperty('--pct',(value/max*100)+'%');bar.parentElement.setAttribute('aria-valuenow',String(value));
}
let challenge=3, raceProgress=3, laps=3, page=1, drift=3, driftPoints=2450, timerID=null;
function setLaps(value) {
  laps=clamp(value,1,10);setText('lapsValue',laps);get('lapsDown').disabled=laps===1;get('lapsUp').disabled=laps===10;
}
function setDropdown(open) {get('dropdownMenu').hidden=!open;get('dropdownToggle').setAttribute('aria-expanded',String(open));}
function setSpeed(value) {
  const speed=clamp(Number(value),0,320);
  get('speedGauge').style.setProperty('--needle-angle',(-130+speed/320*260)+'deg');
  get('speedRange').value=String(speed);setText('speedOut',speed+' km/h');setText('hudSpeed',speed);
  const gear=speed<2?'N':String(Math.min(6,Math.floor(speed/50)+1));
  const rpm=speed<2?900:Math.min(8600,Math.round((1200+(speed%50)/50*7500)/100)*100);
  setText('hudGear',gear);setText('hudRpm',formatNumber(rpm));
  const active=Math.round(rpm/8600*16);
  load('#rpmBar i').forEach((item,index)=>item.classList.toggle('on', index<active));
}
function setNitro(value) {
  const nitro=clamp(Number(value),0,100);get('nitroRange').value=String(nitro);setText('hudNitro',nitro+'%');setText('nitroOut',nitro+'%');get('nitroFill').style.width=nitro+'%';get('boostButton').disabled=nitro===0;
}
const trackPoints=[[.18,.75],[.09,.52],[.16,.26],[.34,.18],[.41,.31],[.36,.48],[.50,.64],[.65,.59],[.75,.25],[.88,.28],[.91,.51],[.78,.77],[.56,.88],[.32,.86],[.18,.75]];
function drawTrack(canvas, mini=false) {
  if (!canvas) return;
  const ctx=canvas.getContext('2d');if(!ctx)return;
  const w=canvas.width,h=canvas.height;ctx.clearRect(0,0,w,h);ctx.lineJoin='round';ctx.lineCap='round';
  const trace=()=>{ctx.beginPath();ctx.moveTo(trackPoints[0][0]*w,trackPoints[0][1]*h);for(let i=1;i<trackPoints.length;i++){const p=trackPoints[i],prev=trackPoints[i-1],mid=[(prev[0]+p[0])/2,(prev[1]+p[1])/2];ctx.quadraticCurveTo(prev[0]*w,prev[1]*h,mid[0]*w,mid[1]*h);}ctx.closePath();};
  trace();ctx.strokeStyle='#06070c';ctx.lineWidth=mini?13:18;ctx.stroke();trace();ctx.strokeStyle=mini?'#ffffffb8':getToken('cyan');ctx.lineWidth=mini?5:7;ctx.stroke();
  [[.18,.75],[.39,.4],[.75,.25]].forEach((point,index)=>{ctx.beginPath();ctx.arc(point[0]*w,point[1]*h,mini?7:9,0,Math.PI*2);ctx.fillStyle=index===0?getToken('accent'):index===1?getToken('yellow'):'#ffffff';ctx.fill();});
}
function drawMaps(){drawTrack(get('trackCardMap'));drawTrack(get('hudMap'),true);}
const drivers=[{name:'Kitsune',car:'Apex R9',time:88.409,rank:'S',initial:'KT'},{name:'NightFox',car:'Vortex GT',time:89.213,rank:'B',initial:'NF',you:true},{name:'Raven',car:'Mirage X',time:90.621,rank:'A',initial:'RV'},{name:'Zero',car:'Neon RS',time:92.095,rank:'A',initial:'ZR'},{name:'Ghost',car:'Falcon R',time:95.102,rank:'B',initial:'GH'}];
let ascending=true;
function formatTime(seconds) {
  const mins=Math.floor(seconds/60), rest=seconds%60;return String(mins).padStart(2,'0')+':'+rest.toFixed(3).padStart(6,'0');
}
function renderLeaderboard() {
  const ranked=drivers.slice().sort((a,b)=>a.time-b.time);
  const sorted=ascending?ranked:ranked.slice().reverse();
  get('leaderboard').innerHTML=sorted.map(driver=>{const rank=ranked.indexOf(driver)+1;return '<tr class="'+(driver.you?'highlight':'')+'"><td><span class="rank '+(rank===1?'first':'')+'">'+String(rank).padStart(2,'0')+'</span></td><td><span class="avatar">'+driver.initial+'</span><b>'+driver.name+'</b> '+(driver.you?'<span class="badge accent">Você</span>':'')+'</td><td>'+driver.car+'</td><td class="mono '+(rank===1?'yellow':'')+'">'+formatTime(driver.time)+'</td><td><span class="badge '+(driver.rank==='S'?'yellow':driver.rank==='A'?'accent':'cyan')+'">'+driver.rank+'</span></td></tr>';}).join('');
  get('sortTimeTh').setAttribute('aria-sort',ascending?'ascending':'descending'); setText('sortTime','Melhor tempo '+(ascending?'↑':'↓'));
}
const animations=[['enter','Fade / rise','220–420ms','Entrada de conteúdo'],['boost','Speed slide','420ms','Mudança de tela'],['pop','Impact pop','420ms','Recordes e conquistas'],['slide','Side in','220–420ms','Drawers e menus'],['pulse','Focus pulse','800ms','Destaque pontual'],['shake','Error nudge','350ms','Validação de erro'],['chrome','Chrome wipe','460ms','Entrada de menu'],['lens','Lens lock','300ms','Seleção e confirmação'],['orbit','Orbital sweep','520ms','Transição de tela']];
function renderMotionCards() {
  get('motionGrid').innerHTML=animations.map(([key,title,time,purpose])=>'<div class="panel motion-card"><div class="split"><b>'+title+'</b><span class="motion-info">'+time+'</span></div><div class="motion-stage" data-anim="'+key+'"><div class="motion-block">GO!</div></div><div class="small muted">'+purpose+'</div><button class="btn secondary sm motion-play">▶ Reproduzir</button></div>').join('');
}
function playMotion(button) {const stage=button.closest('.motion-card').querySelector('.motion-stage');stage.classList.remove('motion-run');void stage.offsetWidth;stage.classList.add('motion-run');}
function loadScales() {
  get('spaceScale').innerHTML=[4,8,12,16,24,32,48,64].map((size,index)=>'<div class="spacing-row"><span>SPACE-'+(index+1)+'</span><span class="spacebar" style="--size:'+size+'px"></span><span>'+size+' px</span></div>').join('');
  get('layoutGrid').innerHTML=Array.from({length:12},(_,i)=>'<div>'+(i+1)+'</div>').join('');
  get('rpmBar').innerHTML=Array.from({length:16},(_,i)=>'<i class="'+(i>=12?'hot':'')+'"></i>').join('');
}
function startCountdown() {
  if(timerID) return; let value=3;const button=get('countdownButton'), counter=get('countdown');button.disabled=true;counter.classList.remove('go');counter.textContent='03';
  timerID=setInterval(()=>{value--;if(value>0)counter.textContent=String(value).padStart(2,'0');else{clearInterval(timerID);timerID=null;counter.textContent='GO!';counter.classList.add('go');button.disabled=false;showToast('Largada!', 'success','Teste da contagem regressiva concluído.');}},1000);
}
function bindEvents() {
  get('themeToggle').addEventListener('click',()=>setTheme(root.dataset.theme==='night'?'sunset':'night'));
  load('[data-theme-choice]').forEach(button=>button.addEventListener('click',()=>setTheme(button.dataset.themeChoice)));
  get('motionToggle').addEventListener('click',()=>setReducedMotion(!get('reduceMotionCheck').checked));
  get('reduceMotionCheck').addEventListener('change',event=>setReducedMotion(event.target.checked));
  get('menuToggle').addEventListener('click',toggleMenu);mobile.addEventListener('change',()=>{document.body.classList.add('sidebar-collapsed');document.body.classList.remove('sidebar-open');setMenuState();});
  get('searchOpen').addEventListener('click',openSearch);get('searchInput').addEventListener('input',event=>renderSearch(event.target.value));
  nav.forEach(a=>a.addEventListener('click',()=>{setActiveNav(a.hash.slice(1));document.body.classList.remove('sidebar-open');document.body.classList.add('sidebar-collapsed');setMenuState();}));
  window.addEventListener('hashchange',()=>setActiveNav(location.hash.slice(1)||'overview'));
  const sections=load('main section[id]'); let scheduled=false;
  window.addEventListener('scroll',()=>{if(scheduled)return;scheduled=true;requestAnimationFrame(()=>{const visible=sections.filter(section=>section.getBoundingClientRect().top<145).pop();if(visible)setActiveNav(visible.id);scheduled=false;});},{passive:true});
  document.addEventListener('keydown',event=>{
    const editing=event.target.matches('input,textarea,select,[contenteditable=true]');if(editing||document.querySelector('dialog[open]'))return;
    if(event.key.toLowerCase()==='m'){event.preventDefault();toggleMenu();}
    if(event.key==='/'){event.preventDefault();openSearch();}
    if(event.key==='Escape'){setDropdown(false);document.body.classList.remove('sidebar-open');document.body.classList.add('sidebar-collapsed');setMenuState();}
  });
  document.addEventListener('click',event=>{
    const button=event.target.closest('button');if(!button)return;
    if(button.dataset.toast)showToast(button.dataset.toast,button.dataset.tone||'success');
    if(button.hasAttribute('data-copy-code'))copyText(button.closest('.snippet').querySelector('code').textContent.trim());
    if(button.dataset.dialog)openDialog(button.dataset.dialog);
    if(button.hasAttribute('data-close'))closeDialog(button);
    if(button.hasAttribute('data-confirm-exit')){closeDialog(button);showToast('Garagem aberta.','info','Saída da corrida demonstrada.');}
    if(button.hasAttribute('data-favorite')){const selected=button.textContent==='☆';button.textContent=selected?'★':'☆';button.setAttribute('aria-pressed',String(selected));showToast(selected?'Adicionado aos favoritos':'Removido dos favoritos','info');}
    if(button.classList.contains('motion-play'))playMotion(button);
    if(button.dataset.menuAction){setDropdown(false);get('dropdownToggle').focus();showToast(button.dataset.menuAction,'info');}
  });
  document.addEventListener('click',event=>{if(!event.target.closest('.menu-wrap'))setDropdown(false);});
  load('dialog').forEach(dialog=>dialog.addEventListener('click',event=>{if(event.target===dialog){const rect=dialog.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)dialog.close();}}));
  get('loadButton').addEventListener('click',()=>{const button=get('loadButton');button.disabled=true;button.classList.add('loading');button.setAttribute('aria-busy','true');button.textContent='Carregando';setTimeout(()=>{button.disabled=false;button.classList.remove('loading');button.removeAttribute('aria-busy');button.textContent='Carregar';showToast('Carregamento finalizado.');},1100);});
  load('#filterChips .chip').forEach(button=>button.addEventListener('click',()=>{button.setAttribute('aria-pressed',String(button.getAttribute('aria-pressed')!=='true'));setChipsCount();}));
  get('clearChips').addEventListener('click',()=>{load('#filterChips .chip').forEach(button=>button.setAttribute('aria-pressed','false'));setChipsCount();});
  load('[data-select-car]').forEach(button=>button.addEventListener('click',()=>{const selected=button.getAttribute('aria-pressed')==='true';button.setAttribute('aria-pressed',String(!selected));button.textContent=selected?'Selecionar carro →':'Selecionado ✓';button.closest('[data-car-card]').classList.toggle('selected',!selected);showToast(selected?'Veículo desmarcado.':'Vortex GT selecionado.','info');}));
  get('challengeButton').addEventListener('click',()=>{challenge=challenge===5?0:challenge+1;setText('challengeCount',challenge+' / 5');setProgress('challengeBar',challenge,5);setText('challengeButton',challenge===5?'Reiniciar desafio':'Registrar drift +');if(challenge===5)showToast('Desafio concluído!', 'success','5 drifts registrados.');});
  get('driverForm').addEventListener('submit',event=>{event.preventDefault();const input=get('driverName'),valid=input.value.trim().length>=3;input.setAttribute('aria-invalid',String(!valid));setText('driverHint',valid?'Perfil pronto.':'Informe pelo menos 3 caracteres.');get('driverHint').classList.toggle('field-error',!valid);if(!valid){input.focus();return;}showToast('Perfil atualizado.', 'success','Piloto: '+input.value.trim());});
  get('driverName').addEventListener('input',()=>{get('driverName').removeAttribute('aria-invalid');get('driverHint').classList.remove('field-error');setText('driverHint','De 3 a 20 caracteres.');});
  get('handling').addEventListener('input',event=>setText('handlingValue',event.target.value+'%'));
  get('drawerVolume').addEventListener('input',event=>setText('volumeOut',event.target.value+'%'));
  get('lapsDown').addEventListener('click',()=>setLaps(laps-1));get('lapsUp').addEventListener('click',()=>setLaps(laps+1));
  get('saveRaceOptions').addEventListener('click',()=>showToast('Configurações aplicadas.', 'success',laps+' voltas · '+get('handling').value+'% sensibilidade.'));
  get('saveDrawer').addEventListener('click',()=>{get('drawerDialog').close();showToast('Preferências salvas.');});
  load('#faq details').forEach(item=>item.addEventListener('toggle',()=>{if(item.open&&get('exclusiveAccordion').checked)load('#faq details').filter(other=>other!==item).forEach(other=>other.open=false);}));
  get('exclusiveAccordion').addEventListener('change',event=>{if(event.target.checked)load('#faq details[open]').slice(1).forEach(item=>item.open=false);});
  load('[role=tab]').forEach(tab=>{tab.addEventListener('click',()=>setTabs(tab));tab.addEventListener('keydown',event=>{const items=load('[role=tab]',tab.parentElement);let index=items.indexOf(tab),next=index;if(event.key==='ArrowRight')next=Math.min(index+1,items.length-1);else if(event.key==='ArrowLeft')next=Math.max(index-1,0);else if(event.key==='Home')next=0;else if(event.key==='End')next=items.length-1;else return;event.preventDefault();setTabs(items[next]);items[next].focus();});});
  const raceTexts={'Sprint':'Sprint — corrida ponto a ponto.','Drift':'Drift — acumule pontos em curvas.','Time attack':'Time attack — supere o melhor tempo.'};
  load('#raceSegment button').forEach(button=>button.addEventListener('click',()=>{load('#raceSegment button').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));setText('raceModeText',raceTexts[button.textContent]);}));
  load('#pagination button').forEach(button=>button.addEventListener('click',()=>{const action=button.dataset.page;page=clamp(action==='prev'?page-1:action==='next'?page+1:Number(action),1,4);setPage(page);}));
  get('dropdownToggle').addEventListener('click',()=>setDropdown(get('dropdownMenu').hidden));
  get('speedRange').addEventListener('input',event=>setSpeed(event.target.value));get('nitroRange').addEventListener('input',event=>setNitro(event.target.value));
  get('boostButton').addEventListener('click',()=>{const nitro=Number(get('nitroRange').value);if(!nitro)return;setSpeed(Number(get('speedRange').value)+Math.min(28,nitro));setNitro(nitro-12);showToast('BOOST!', 'info','Nitro utilizado na demonstração.');});
  get('driftButton').addEventListener('click',()=>{drift=drift===9?1:drift+1;driftPoints+=350*drift;setText('hudDrift','DRIFT ×'+drift);setText('hudPoints','+ '+formatNumber(driftPoints)+' PTS');});
  get('countdownButton').addEventListener('click',startCountdown);
  get('nextCheckpoint').addEventListener('click',()=>{raceProgress=raceProgress===5?0:raceProgress+1;setText('raceProgressText',raceProgress+' / 5');setProgress('raceProgress',raceProgress,5);setText('nextCheckpoint',raceProgress===5?'Reiniciar progresso':'Próximo checkpoint');if(raceProgress===5)showToast('Todos os checkpoints!');});
  get('sortTime').addEventListener('click',()=>{ascending=!ascending;renderLeaderboard();});
}

const ARCADE_MODES = [
  {id:'sprint', name:'STREET RACE', detail:'Corrida ponto a ponto. Cruze a linha em primeiro!'},
  {id:'time', name:'TIME ATTACK', detail:'Corra contra o relógio e bata seu melhor tempo.'},
  {id:'drift', name:'DRIFT CHALLENGE', detail:'Encadeie drifts sem perder seu multiplicador.'}
];
let arcadeModeIndex=0, arcadeCredits=0;
function setArcadeMode(index) {
  arcadeModeIndex=clamp(index,0,ARCADE_MODES.length-1);
  const mode=ARCADE_MODES[arcadeModeIndex];
  load('[data-arcade-mode]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.arcadeMode===mode.id)));
  setText('arcadeModeDetail',mode.detail);
  get('arcadePrev').disabled=arcadeModeIndex===0;
  get('arcadeNext').disabled=arcadeModeIndex===ARCADE_MODES.length-1;
}
function setArcadeCredits(value) {
  arcadeCredits=clamp(value,0,99);
  setText('arcadeCredit',String(arcadeCredits).padStart(2,'0'));
  setText('arcadePrompt',arcadeCredits===0?'INSERT COIN':'PRESS START');
  get('arcadeStart').disabled=arcadeCredits===0;
  get('coinButton').disabled=arcadeCredits===99;
}
function setCRT(enabled) {
  get('cabinet').classList.toggle('no-crt',!enabled);
  get('crtToggle').setAttribute('aria-pressed',String(enabled));
  setText('crtToggle', enabled?'CRT: ON':'CRT: OFF');
  setSavedPreference('crt',String(enabled));
}
async function startArcadeDemo() {
  if(arcadeCredits<1)return;
  setArcadeCredits(arcadeCredits-1);
  if(document.fullscreenElement) {try{await document.exitFullscreen();}catch{}}
  location.hash='#hud';
  setActiveNav('hud');
  showToast(ARCADE_MODES[arcadeModeIndex].name, 'success', 'Demonstração da interface de corrida iniciada.');
}
function bindArcadeEvents() {
  setArcadeMode(0);
  setArcadeCredits(0);
  setCRT(getSavedPreference('crt','false')==='true');
  load('[data-arcade-mode]').forEach((button,index)=>button.addEventListener('click',()=>setArcadeMode(index)));
  get('arcadePrev').addEventListener('click',()=>setArcadeMode(arcadeModeIndex-1));
  get('arcadeNext').addEventListener('click',()=>setArcadeMode(arcadeModeIndex+1));
  get('coinButton').addEventListener('click',()=>setArcadeCredits(arcadeCredits+1));
  get('arcadeStart').addEventListener('click',startArcadeDemo);
  get('crtToggle').addEventListener('click',()=>setCRT(get('crtToggle').getAttribute('aria-pressed')!=='true'));
  get('fullscreenButton').addEventListener('click',async()=>{
    try {
      if(document.fullscreenElement)await document.exitFullscreen();
      else if(get('cabinet').requestFullscreen)await get('cabinet').requestFullscreen();
      else throw new Error('fullscreen not supported');
    } catch {showToast('Tela cheia indisponível','warning','Seu navegador não permitiu o modo fullscreen.');}
  });
  document.addEventListener('fullscreenchange',()=>setText('fullscreenButton',document.fullscreenElement?'⛶ EXIT FULL SCREEN':'⛶ FULL SCREEN'));
  get('arcadeScreen').addEventListener('keydown',event=>{
    if(event.key==='ArrowRight'||event.key==='ArrowDown'){event.preventDefault();setArcadeMode(arcadeModeIndex+1);}
    if(event.key==='ArrowLeft'||event.key==='ArrowUp'){event.preventDefault();setArcadeMode(arcadeModeIndex-1);}
    if(event.key==='Enter' && event.target===get('arcadeScreen')){event.preventDefault();startArcadeDemo();}
  });
}


const MACHINES = [
  {id:'falcon',name:'FALCON R',class:'CLASS A',type:'SPEED TYPE / RWD',speed:302,stats:[88,95,62,70],alt:'Supercarro amarelo em estilo arcade'},
  {id:'vortex',name:'VORTEX GT',class:'CLASS B',type:'DRIFT TYPE / RWD',speed:276,stats:[78,82,97,65],alt:'Cupê esportivo branco em estilo arcade'},
  {id:'apex',name:'APEX RS',class:'CLASS A',type:'GRIP TYPE / AWD',speed:290,stats:[94,88,72,95],alt:'Cupê esportivo grafite em estilo arcade'}
];
let machineIndex=0;
function setMachine(index) {
  machineIndex=clamp(index,0,MACHINES.length-1);
  const machine=MACHINES[machineIndex];
  const buttons=load('[data-machine]');
  buttons.forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.machine===machine.id)));
  const chosen=buttons[machineIndex];
  get('garageImage').src=chosen.querySelector('img').src;
  get('garageImage').alt=machine.alt;
  setText('garageClass',machine.class);setText('garageCarName',machine.name);setText('garageCarType',machine.type);
  setText('garageTopSpeed',machine.speed);setText('garageChosen','MACHINE '+String(machineIndex+1).padStart(2,'0')+' / 03');
  ['Accel','Speed','Drift','Grip'].forEach((key,i)=>{
    setProgress('garage'+key,machine.stats[i],100);
    setText('garage'+key+'Value',machine.stats[i]);
  });
}
function bindGarage() {
  const buttons=load('[data-machine]');
  buttons.forEach((button,index)=>{
    button.addEventListener('click',()=>setMachine(index));
    button.addEventListener('keydown',e=>{
      if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
        e.preventDefault();setMachine(machineIndex+(e.key==='ArrowRight'?1:-1));buttons[machineIndex].focus();
      }
    });
  });
  get('garageConfirm').addEventListener('click',()=>showToast('MACHINE SELECTED','success',MACHINES[machineIndex].name+' selecionado para a demonstração.'));
  setMachine(0);
}


let hardwareDemo={speed:120,gear:3,count:0,action:'READY'};
let buttonAudio=null;
function renderHardwareDemo() {
  setText('buttonTestSpeed',hardwareDemo.speed);setText('buttonTestGear',hardwareDemo.gear);
  setText('buttonTestCount',String(hardwareDemo.count).padStart(2,'0'));
  setText('buttonTestAction',hardwareDemo.action);
}
function setHardwareInput(action) {
  if(action==='reset') hardwareDemo={speed:120,gear:3,count:0,action:'READY'};
  else {
    if(action==='shift') {hardwareDemo.gear=clamp(hardwareDemo.gear+1,1,6);hardwareDemo.action='SHIFT ↑';}
    else if(action==='boost') {hardwareDemo.speed=clamp(hardwareDemo.speed+35,0,320);hardwareDemo.action='BOOST!';}
    else if(action==='brake') {hardwareDemo.speed=clamp(hardwareDemo.speed-30,0,320);hardwareDemo.action='BRAKE';}
    else return;
    hardwareDemo.count++;
  }
  renderHardwareDemo();
}
function playHardwareClick() {
  if(!get('buttonSoundToggle').checked)return;
  try{
    const Audio=window.AudioContext||window.webkitAudioContext;
    if(!Audio)return;
    if(!buttonAudio)buttonAudio=new Audio();
    if(buttonAudio.state==='suspended')buttonAudio.resume().catch(()=>{});
    const start=buttonAudio.currentTime, duration=.055;
    const frames=Math.ceil(buttonAudio.sampleRate*duration);
    const buffer=buttonAudio.createBuffer(1,frames,buttonAudio.sampleRate);
    const data=buffer.getChannelData(0);
    for(let i=0;i<frames;i++){const t=i/frames;data[i]=(Math.random()*2-1)*Math.exp(-9*t)*.30;}
    const source=buttonAudio.createBufferSource(),filter=buttonAudio.createBiquadFilter(),gain=buttonAudio.createGain();
    source.buffer=buffer;filter.type='lowpass';filter.frequency.value=1800;gain.gain.value=.21;
    source.connect(filter);filter.connect(gain);gain.connect(buttonAudio.destination);source.start(start);
  }catch{}
}
function bindHardwareDemo(){
  get('buttonSoundToggle').checked=getSavedPreference('buttonSound','false')==='true';
  get('buttonSoundToggle').addEventListener('change',event=>setSavedPreference('buttonSound',String(event.target.checked)));
  load('[data-hardware]').forEach(button=>button.addEventListener('click',()=>setHardwareInput(button.dataset.hardware)));
  get('buttonTestReset').addEventListener('click',()=>setHardwareInput('reset'));
  document.addEventListener('click',event=>{
    if(event.target.closest('button.arcade-round:not(:disabled),button.btn:not(:disabled),button.arcade-mode:not(:disabled),button.coin-button:not(:disabled)'))playHardwareClick();
  });
  renderHardwareDemo();
}

loadScales();renderMotionCards();renderLeaderboard();setTheme(getSavedPreference('theme','night'));setReducedMotion(getSavedPreference('motion',String(prefersMotion.matches))==='true');setMenuState();setSpeed(244);setNitro(68);setLaps(3);setPage(1);setActiveNav(location.hash.slice(1)||'overview');bindEvents();bindArcadeEvents();bindGarage();bindHardwareDemo();
