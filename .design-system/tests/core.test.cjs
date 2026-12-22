/* Logic-level smoke tests: node --test tests/core.test.cjs */
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');

function createHarness(){
  const elements=new Map(), selectors=new Map();
  const make=()=>({textContent:'',value:'',disabled:false,attrs:{},style:{values:{},setProperty(k,v){this.values[k]=v;}},classList:{values:new Set(),toggle(k,b){b?this.values.add(k):this.values.delete(k);}},setAttribute(k,v){this.attrs[k]=v;},getAttribute(k){return this.attrs[k]||null;},removeAttribute(k){delete this.attrs[k];}});
  const get=id=>{if(!elements.has(id)){const el=make();el.parentElement=make();elements.set(id,el);}return elements.get(id);};
  selectors.set('#rpmBar i',Array.from({length:16},make));
  selectors.set('#pagination [data-page]',['prev','1','2','3','4','next'].map(page=>Object.assign(make(),{dataset:{page}})));
  selectors.set('[data-arcade-mode]',['sprint','time','drift'].map(mode=>Object.assign(make(),{dataset:{arcadeMode:mode}})));
  selectors.set('[data-machine]',['falcon','vortex','apex'].map((mode,i)=>Object.assign(make(),{dataset:{machine:mode},querySelector:()=>({src:'car'+i+'.webp'})})));
  const document={documentElement:{},getElementById:get,querySelectorAll:s=>selectors.get(s)||[]};
  const context=vm.createContext({document,matchMedia:()=>({matches:false}),Intl,console});
  const src=fs.readFileSync(path.join(__dirname,'..','app.js'),'utf8').replace(/\nloadScales\(\);renderMotionCards\(\);[\s\S]*$/,'');
  vm.runInContext(src,context);
  return {get,selectors,run:code=>vm.runInContext(code,context)};
}
test('speed clamps, updates velocity and selects gear',()=>{
 const h=createHarness();h.run('setSpeed(100)');assert.equal(h.get('hudSpeed').textContent,'100');assert.equal(h.get('hudGear').textContent,'3');h.run('setSpeed(999)');assert.equal(h.get('hudSpeed').textContent,'320');h.run('setSpeed(-9)');assert.equal(h.get('hudGear').textContent,'N');
});
test('nitro drains and disables boost at zero',()=>{
 const h=createHarness();h.run('setNitro(50)');assert.equal(h.get('nitroFill').style.width,'50%');assert.equal(h.get('boostButton').disabled,false);h.run('setNitro(-1)');assert.equal(h.get('hudNitro').textContent,'0%');assert.equal(h.get('boostButton').disabled,true);
});
test('lap stepper clamps at 1 and 10',()=>{const h=createHarness();h.run('setLaps(0)');assert.equal(h.get('lapsValue').textContent,'1');assert.equal(h.get('lapsDown').disabled,true);h.run('setLaps(99)');assert.equal(h.get('lapsValue').textContent,'10');assert.equal(h.get('lapsUp').disabled,true);});
test('progress exposes values through ARIA and CSS token',()=>{const h=createHarness();h.run("setProgress('challengeBar',3,5)");assert.equal(h.get('challengeBar').style.values['--pct'],'60%');assert.equal(h.get('challengeBar').parentElement.attrs['aria-valuenow'],'3');});
test('pagination selects correct page and bounds navigation',()=>{const h=createHarness();const buttons=h.selectors.get('#pagination [data-page]');h.run('setPage(4)');assert.equal(h.get('pageStatus').textContent,'Página 4 de 4');assert.equal(buttons[4].attrs['aria-current'],'page');assert.equal(buttons[5].disabled,true);h.run('setPage(1)');assert.equal(buttons[0].disabled,true);assert.equal(buttons[4].getAttribute('aria-current'),null);});
test('time formatting is consistent',()=>{const h=createHarness();assert.equal(h.run('formatTime(88.409)'),'01:28.409');assert.equal(h.run('formatTime(65.2)'),'01:05.200');});

test('arcade coin credit starts disabled and updates the start prompt',()=>{const h=createHarness();h.run('setArcadeCredits(0)');assert.equal(h.get('arcadeStart').disabled,true);assert.equal(h.get('arcadePrompt').textContent,'INSERT COIN');h.run('setArcadeCredits(1)');assert.equal(h.get('arcadeCredit').textContent,'01');assert.equal(h.get('arcadeStart').disabled,false);assert.equal(h.get('arcadePrompt').textContent,'PRESS START');h.run('setArcadeCredits(150)');assert.equal(h.get('arcadeCredit').textContent,'99');assert.equal(h.get('coinButton').disabled,true);});
test('arcade mode selection clamps and updates states',()=>{const h=createHarness();h.run('setArcadeMode(2)');assert.equal(h.get('arcadeNext').disabled,true);assert.equal(h.selectors.get('[data-arcade-mode]')[2].attrs['aria-pressed'],'true');h.run('setArcadeMode(-1)');assert.equal(h.get('arcadePrev').disabled,true);assert.equal(h.selectors.get('[data-arcade-mode]')[0].attrs['aria-pressed'],'true');});
test('machine selector updates visual, specs, and active tile',()=>{const h=createHarness();h.run('setMachine(1)');assert.equal(h.get('garageCarName').textContent,'VORTEX GT');assert.equal(h.get('garageImage').src,'car1.webp');assert.equal(h.get('garageTopSpeed').textContent,'276');assert.equal(h.get('garageDriftValue').textContent,'97');assert.equal(h.get('garageDrift').style.values['--pct'],'97%');assert.equal(h.get('garageDrift').parentElement.attrs['aria-valuenow'],'97');assert.equal(h.selectors.get('[data-machine]')[1].attrs['aria-pressed'],'true');});

test('physical controls update speed, gear and input count',()=>{
 const h=createHarness();
 h.run("setHardwareInput('boost')");
 assert.equal(h.get('buttonTestSpeed').textContent,'155');
 assert.equal(h.get('buttonTestCount').textContent,'01');
 assert.equal(h.get('buttonTestAction').textContent,'BOOST!');
 h.run("setHardwareInput('shift')");
 assert.equal(h.get('buttonTestGear').textContent,'4');
 h.run("setHardwareInput('brake')");
 assert.equal(h.get('buttonTestSpeed').textContent,'125');
 assert.equal(h.get('buttonTestCount').textContent,'03');
});
test('hardware demo clamps speed and gear and resets state',()=>{
 const h=createHarness();
 h.run("for(let i=0;i<20;i++)setHardwareInput('boost')");
 assert.equal(h.get('buttonTestSpeed').textContent,'320');
 h.run("for(let i=0;i<20;i++)setHardwareInput('brake')");
 assert.equal(h.get('buttonTestSpeed').textContent,'0');
 h.run("for(let i=0;i<20;i++)setHardwareInput('shift')");
 assert.equal(h.get('buttonTestGear').textContent,'6');
 h.run("setHardwareInput('reset')");
 assert.equal(h.get('buttonTestSpeed').textContent,'120');
 assert.equal(h.get('buttonTestGear').textContent,'3');
 assert.equal(h.get('buttonTestCount').textContent,'00');
});
