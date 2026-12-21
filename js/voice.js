// Local Indonesian clips. Only teacher-authored text needs a device voice.
(() => {
  const audio = new Audio();
  let ticket=0;
  function stop() {
    ticket++;
    audio.onended=audio.onerror=null;
    audio.pause();
    if (window.speechSynthesis) speechSynthesis.cancel();
  }
  function say(...clips) {
    stop();
    if (window.audioSystem.muted) return;
    const id=ticket;
    function next() {
      if (id!==ticket || !clips.length) return;
      const clip=clips.shift();
      if (typeof clip==='string') {
        audio.src='assets/suara/'+clip+'.mp3';
        audio.onended=next;
        function failed(){
          if(id!==ticket)return;
          stop();
          unavailable();
        }
        audio.onerror=failed;
        audio.play().catch(e=>{ if(e.name!=='AbortError')failed(); });
      } else {
        const voice=window.speechSynthesis?.getVoices().find(v=>/^id[-_]|^id$/i.test(v.lang)&&v.localService);
        if (!voice) { unavailable(); next(); return; }
        const msg=new SpeechSynthesisUtterance(clip.text);
        msg.voice=voice; msg.lang='id-ID'; msg.rate=.9;
        msg.onend=next;
        msg.onerror=()=>{ if(id===ticket){unavailable();next();} };
        speechSynthesis.speak(msg);
      }
    }
    next();
  }
  function unavailable(){
    window.uiFeedback.toast('Suara belum tersedia. Tekan pengeras suara atau minta bantuan guru.','info');
  }
  function item(data,tip=false) {
    const key=data.meshType.replace(/^gltf_/,'');
    const text=tip?data.tip:data.name;
    return lessons.items[key]?.[tip?1:0]===text?(tip?'tip-':'')+key:{text};
  }
  window.voice={say,stop,item};
})();
