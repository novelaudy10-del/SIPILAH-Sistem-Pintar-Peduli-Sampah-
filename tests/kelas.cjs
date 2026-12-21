// Run against a local copy served on loopback port 8341. Uses an isolated browser profile.
const {chromium}=require('playwright'), assert=require('node:assert/strict'), fs=require('fs');
(async()=>{const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
try{
const ctx=await b.newContext({viewport:{width:1220,height:800},reducedMotion:'reduce',hasTouch:true});
const p=await ctx.newPage();
p.setDefaultTimeout(7000);
const errors=[];
p.on('pageerror',e=>{console.log(e.stack);errors.push(e.message)});p.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,140))});
const snap=async key=>{
  if(!process.env.SIPILAH_SHOTS)return;
  await p.waitForTimeout(480);
  const out=process.env.SIPILAH_SHOTS;
  fs.mkdirSync(out,{recursive:true});
  await p.screenshot({path:out+'/'+key+'.png'});
};
const click=id=>p.click('#'+id);
await p.goto('http://127.0.0.1:8341/');
await p.waitForFunction(()=>!!navigator.serviceWorker.controller);

await ctx.setOffline(true);await p.reload();await snap('home');
console.log('Offline reload',await p.title());
const mp3s=fs.readdirSync('assets/suara').filter(f=>f.endsWith('.mp3'));
const durations=await p.evaluate(async names=>{
  const ac=new AudioContext();let times=[];
  for(const name of names){
    const resp=await fetch('assets/suara/'+name);
    const buf=await ac.decodeAudioData(await resp.arrayBuffer());
    if(!buf.getChannelData(0).some(x=>Math.abs(x)>.07))throw Error('silent '+name);
    times.push(buf.duration);
  }await ac.close();return times;
},mp3s);
console.log('Decoded clips',durations.length,Math.min(...durations),Math.max(...durations));
await click('btn-open-edu');
for(let i=0;i<3;i++)await click('btn-edu-next');
await snap('lesson');
await click('edu-home');await click('btn-start-game');
await click('btn-edu-skip-game');
const game=(fn)=>p.evaluate(fn);
const get=()=>game(()=>{const g=appInstance.gameEngine;return [g.data.category,g.score,g.lives,g.timeLeft,g.paused,g.roundLogs.length]});
const setModel=async n=>p.evaluate(n=>{const g=appInstance.gameEngine;g.deck.push(dbStore.getAllItems()[n]);g.spawnNextItem()},n);
await setModel(1);await snap('arena');await click('listen-item');
await p.waitForTimeout(360);
await p.tap('#target-item-banner');await p.tap('.bin-organik');await p.waitForFunction(()=>appInstance.gameEngine.score===100);
console.log('touch OK',await get());
await setModel(5);await p.keyboard.press('Space');await p.keyboard.press('2');await p.waitForFunction(()=>appInstance.gameEngine.score===220);
await setModel(8);
await p.setViewportSize({width:390,height:844});await snap('phone');
await p.setViewportSize({width:1220,height:800});
for(let i=0;i<3;i++){
  await setModel([8,3,12][i]);
  const cat=(await get())[0];
  await click('target-item-banner');
  await p.click(cat==='organik'?'.bin-b3':'.bin-organik');
  await p.waitForSelector('#btn-close-feedback');
  if(!i){const remaining=(await get())[3];await snap('feedback');assert.equal((await get())[3],remaining);}
  await click('btn-close-feedback');
}
await p.waitForSelector('#input-student-name');await p.fill('#input-student-name','Bintang');
await snap('hasil');await click('btn-claim-certificate');await snap('sertifikat');
await click('btn-close-cert');await click('btn-claim-certificate');await click('btn-close-cert');
assert.deepEqual(await game(()=>[LeaderboardManager.getScores().length,dbStore.getLogsByHasilId(1).length,LeaderboardManager.getScores()[0].accuracy]),[1,5,40]);
const [download]=await Promise.all([p.waitForEvent('download'),click('btn-claim-certificate').then(()=>click('btn-download-cert'))]);
console.log(download.suggestedFilename()); await click('btn-close-cert');
await click('btn-view-leaderboard');await snap('papan');await click('btn-close-leaderboard');
await click('btn-restart-game');await click('btn-home-from-hud');await click('btn-confirm-ok');
await click('btn-open-teacher-login');await click('btn-demo-login-agung');await p.waitForTimeout(3300);await snap('sesi');
await p.click('[data-tab="tab-rapor"]');await snap('rapor');
await p.click('.btn-view-student-log');await snap('rincian');await click('btn-close-student-log');
const [csv]=await Promise.all([p.waitForEvent('download'),click('btn-export-rapor-csv')]);
console.log(csv.suggestedFilename());
await p.click('[data-tab="tab-banksampah"]');await snap('bank');
await p.click('[data-tab="tab-sesi"]');await p.fill('#input-sesi-nama','Kelas Coba');await p.fill('#input-sesi-kode','SIP-1');await p.click('.btn-sesi-submit');
assert.equal(await game(()=>LeaderboardManager.getScores().length),0);
await click('btn-teacher-back-game');await click('btn-practice');
for(let i=0;i<16;i++){
 await click('target-item-banner');await p.click('.bin-'+(await get())[0]);await p.waitForSelector('#btn-close-feedback');await click('btn-close-feedback');
}
assert.equal(await p.locator('#result-title').innerText(),'Latihan selesai!');
assert.equal(await game(()=>LeaderboardManager.getScores().length),0);
console.log('Practice complete. Browser errors:',errors);
await click('btn-home-from-gameover');await click('btn-start-game');await click('btn-edu-skip-game');
await game(()=>appInstance.gameEngine.timeLeft=.1);await p.waitForSelector('#result-title');
assert.equal(await p.locator('#res-accuracy').innerText(),'0%');
assert.equal(mp3s.length,55);
assert.equal(errors.length,0);
}finally{await b.close()}})()
