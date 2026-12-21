// Launch the local HTML file in isolated Chrome profiles. All names and images are test data.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
try{
const p=await browser.newPage({viewport:{width:1140,height:760}});p.setDefaultTimeout(6000);
p.on('pageerror',e=>console.log(e.stack));
await p.goto('file:///'+process.cwd().replaceAll('\\','/')+'/index.html');
const click=id=>p.click('#'+id);
await click('btn-open-teacher-login');await click('btn-demo-login-agung');
await p.click('[data-tab="tab-banksampah"]');await click('btn-add-item-modal');await p.fill('#item-input-nama','Botol Plastik');await p.fill('#item-input-tip','Botol plastik.');await p.fill('#item-input-poin','275');await p.selectOption('#item-input-kategori','2');await p.click('#form-item-editor [type=submit]');
await click('btn-teacher-back-game');await click('btn-start-game');await click('btn-edu-skip-game');
await p.evaluate(()=>{const g=appInstance.gameEngine;g.deck.push(dbStore.getAllItems().at(-1));g.spawnNextItem()});
await p.waitForTimeout(700);
const points=await p.evaluate(()=>{
const g=appInstance.gameEngine,t=g.park.camera;
return [g.model,g.bins[1]].map((m,i)=>{const a=m.position.clone();if(i)a.y+=1;a.project(t);return [(a.x+1)*innerWidth/2,(1-a.y)*innerHeight/2]});
});
await p.mouse.click(...points[0]);await p.waitForTimeout(300);
assert(await p.evaluate(()=>appInstance.gameEngine.selected));
await p.mouse.click(...points[1]);await p.waitForFunction(()=>appInstance.gameEngine.score===275);
await click('btn-toggle-sound');assert(await p.evaluate(()=>audioSystem.muted));
await click('listen-item');assert(!await p.evaluate(()=>audioSystem.muted));
await p.evaluate(()=>appInstance.gameEngine.timeLeft=.05);
await p.waitForSelector('#input-student-name');
await p.setInputFiles('#input-photo-file','assets/teman/leaf.png');
await p.waitForSelector('#photo-preview');await p.fill('#input-student-name','<Bintang>');await click('btn-claim-certificate');await click('btn-close-cert');await click('btn-restart-game');
assert(await p.evaluate(()=>!appInstance.capturedPhotoImg&&!document.getElementById('input-student-name').value));
await click('btn-home-from-hud');await click('btn-confirm-ok');
const result=await p.evaluate(()=>{
 const log=dbStore.getLogsByHasilId(1)[0];
 dbStore.updateItem(17,{nama_item:'Nama Baru',id_kategori:4});dbStore.deleteItem(17);
 const ok=dbStore.getLogsByHasilId(1)[0];
 const scores=LeaderboardManager.getScores().length;
 dbStore.toggleSesiStatus(1);
 const active=dbStore.getActiveSesi(),empty=LeaderboardManager.getScores().length;
 dbStore.setActiveSesi(1);
 for(let i=0;i<15;i++)dbStore.saveHasilBermain({studentName:'Contoh',score:i});
 const top=LeaderboardManager.getScores();
 const second=dbStore.createSesi('Kelas Baru','tes').sesi;
 dbStore.saveHasilBermain({studentName:'Contoh B',score:32});
 dbStore.resetHasilBySesi(1);
 return [log.poin,ok.nama_item,ok.kategori_benar,scores,active,empty,top.length,top[0].score,dbStore.getLogsByHasilId(1).length,dbStore.getHasilBySesi(second.id_sesi).length,appInstance.gameEngine.running];
});
assert.deepEqual(result,[275,'Botol Plastik','Anorganik',1,null,0,10,275,0,1,false]);console.log('Lulus uji data dan klik objek 3D',result);
const flat=await browser.newPage({viewport:{width:360,height:720}});
await flat.addInitScript(()=>{const get=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(k,...p){return k.includes('webgl')?null:get.call(this,k,...p)}});
await flat.goto(p.url());await flat.click('#btn-practice');await flat.click('#flat-item',{timeout:3500});await flat.click('.bin-organik');await flat.waitForSelector('#btn-close-feedback',{timeout:4000});
console.log('Lulus tanpa WebGL');
}finally{await browser.close()}})()
