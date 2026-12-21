// Offline game shell only. Never cache config, photos, APIs or other applications.
const PREFIX='pilahsampah-sany-';
const CACHE=PREFIX+'v12';
const files=[
  "index.html",
  "manifest.json",
  "favicon.ico",
  "assets/vendor/fonts.css",
  "assets/vendor/fa.css",
  "assets/vendor/three.min.js",
  "assets/vendor/confetti.js",
  "css/style.css",
  "css/kelas.css",
  "js/audio.js",
  "js/lessons.js",
  "js/voice.js",
  "js/uiFeedback.js",
  "js/cloudDB.js",
  "js/dbStore.js",
  "js/leaderboard.js",
  "js/certificate.js",
  "js/eduSlides.js",
  "js/three/scene.js",
  "js/three/models.js",
  "js/three/gameLogic3D.js",
  "js/teacherDashboard.js",
  "js/app.js",
  "assets/icons/icon-192.png",
  "assets/icons/icon-512.png",
  "assets/teman/apple.png",
  "assets/teman/banana.png",
  "assets/teman/battery.png",
  "assets/teman/bottle.png",
  "assets/teman/box.png",
  "assets/teman/bread.png",
  "assets/teman/bulb.png",
  "assets/teman/can.png",
  "assets/teman/carton.png",
  "assets/teman/duck.png",
  "assets/teman/leaf.png",
  "assets/teman/medicine.png",
  "assets/teman/newspaper.png",
  "assets/teman/paper.png",
  "assets/teman/straw.png",
  "assets/teman/thermometer.png",
  "assets/suara/again.mp3",
  "assets/suara/apple.mp3",
  "assets/suara/banana.mp3",
  "assets/suara/battery.mp3",
  "assets/suara/bin1.mp3",
  "assets/suara/bin2.mp3",
  "assets/suara/bin3.mp3",
  "assets/suara/bin4.mp3",
  "assets/suara/bottle.mp3",
  "assets/suara/box.mp3",
  "assets/suara/bread.mp3",
  "assets/suara/bulb.mp3",
  "assets/suara/can.mp3",
  "assets/suara/carton.mp3",
  "assets/suara/choose.mp3",
  "assets/suara/done.mp3",
  "assets/suara/duck.mp3",
  "assets/suara/end.mp3",
  "assets/suara/good.mp3",
  "assets/suara/leaf.mp3",
  "assets/suara/medicine.mp3",
  "assets/suara/menu.mp3",
  "assets/suara/newspaper.mp3",
  "assets/suara/next.mp3",
  "assets/suara/paper.mp3",
  "assets/suara/play.mp3",
  "assets/suara/practice.mp3",
  "assets/suara/rules.mp3",
  "assets/suara/safety.mp3",
  "assets/suara/slide0.mp3",
  "assets/suara/slide1.mp3",
  "assets/suara/slide2.mp3",
  "assets/suara/slide3.mp3",
  "assets/suara/slide4.mp3",
  "assets/suara/slide5.mp3",
  "assets/suara/slide6.mp3",
  "assets/suara/start.mp3",
  "assets/suara/straw.mp3",
  "assets/suara/thermometer.mp3",
  "assets/suara/tip-apple.mp3",
  "assets/suara/tip-banana.mp3",
  "assets/suara/tip-battery.mp3",
  "assets/suara/tip-bottle.mp3",
  "assets/suara/tip-box.mp3",
  "assets/suara/tip-bread.mp3",
  "assets/suara/tip-bulb.mp3",
  "assets/suara/tip-can.mp3",
  "assets/suara/tip-carton.mp3",
  "assets/suara/tip-duck.mp3",
  "assets/suara/tip-leaf.mp3",
  "assets/suara/tip-medicine.mp3",
  "assets/suara/tip-newspaper.mp3",
  "assets/suara/tip-paper.mp3",
  "assets/suara/tip-straw.mp3",
  "assets/suara/tip-thermometer.mp3",
  "assets/vendor/fa-brands-400.woff2",
  "assets/vendor/fa-regular-400.woff2",
  "assets/vendor/fa-solid-900.woff2",
  "assets/vendor/font1.ttf",
  "assets/vendor/font2.ttf",
  "assets/vendor/font3.ttf",
  "assets/vendor/font4.ttf",
  "assets/vendor/font5.ttf",
  "assets/vendor/font6.ttf",
  "assets/vendor/font7.ttf",
  "assets/vendor/font8.ttf",
  "assets/vendor/font9.ttf"
];
const urls=new Set(files.map(file=>new URL(file,self.registration.scope).href));
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(files.map(file=>new Request(file,{cache:'reload'})))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE)
    .map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',event=>{
  const req=event.request;
  if(req.method!=='GET')return;
  const url=new URL(req.url);
  if(url.href===self.registration.scope)url.pathname+='index.html';
  if(!urls.has(url.href))return;
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    const res=await cache.match(url.href);
    if(!res)return fetch(req);
    const match=/^bytes=(\d+)-(\d*)$/.exec(req.headers.get('Range')||'');
    if(!match)return res;
    const data=await res.blob(),start=Number(match[1]),end=match[2]?Math.min(data.size-1,Number(match[2])):data.size-1;
    if(start>end)return new Response(null,{status:416});
    return new Response(data.slice(start,end+1,data.type),{status:206,headers:{
      'Content-Type':data.type,'Accept-Ranges':'bytes','Content-Length':String(end-start+1),
      'Content-Range':'bytes '+start+'-'+end+'/'+data.size
    }});
  })());
});
