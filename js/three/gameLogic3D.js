(() => {
  const $=id=>document.getElementById(id);
  class GameEngine3D {
    constructor(park,onScoreChange,onFeedback,onGameOver) {
      Object.assign(this,{park,onScoreChange,onFeedback,onGameOver});
      this.reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
      this.ray=new THREE.Raycaster();
      this.bins=[
        ['organik',0x29cd78,'ORGANIK','🌿',-3.8],
        ['anorganik',0xffbc1b,'ANORGANIK','🥤',-1.3],
        ['b3',0xfa484b,'BAHAYA','!',1.3],
        ['daurulang',0x2998ff,'DAUR ULANG','📦',3.8]
      ].map((config,index)=>{
        const bin=ModelFactory3D.createTrashBin(...config);
        park.scene.add(bin);
        document.querySelector('.bin-'+config[0]).onclick=()=>this.choose(index);
        return bin;
      });
      $('target-item-banner').onclick=$('flat-item').onclick=()=>this.selectItem();
      $('listen-item').onclick=()=>this.repeat();
      park.renderer.domElement.onclick=e=>{
        if(!this.ready())return;
        const rect=e.currentTarget.getBoundingClientRect();
        this.ray.setFromCamera({x:2*(e.clientX-rect.left)/rect.width-1,y:1-2*(e.clientY-rect.top)/rect.height},park.camera);
        if(this.ray.intersectObject(this.model,true).length)return this.selectItem();
        const index=this.bins.findIndex(b=>this.ray.intersectObject(b,true).length);
        if(index>=0)this.choose(index);
      };
      document.addEventListener('keydown',e=>{
        if(!this.ready() || e.repeat || e.ctrlKey || e.altKey || e.metaKey)return;
        if(e.code==='Space'){e.preventDefault();this.selectItem();}
        if(/^[1-4]$/.test(e.key)) this.choose(Number(e.key)-1);
        if(e.key.toLowerCase()==='r')this.repeat();
      });
      document.addEventListener('visibilitychange',()=>{
        if(document.hidden)voice.stop();
        else { this.lastTick=performance.now(); if(this.ready())this.repeat(); }
      });
    }
    ready(){return this.running && !this.paused && !document.hidden && !this.throwing && !!this.model;}
    startGame(practice=false) {
      this.stop();
      Object.assign(this,{practice,score:0,combo:0,lives:3,maxCombo:0,correctCount:0,roundLogs:[],
        session:dbStore.getActiveSesi(),timeLeft:60,running:true,paused:false,throwing:false});
      this.bank=dbStore.getAllItems();
      this.deck=this.bank.slice();
      if(!this.deck.length){this.stop();window.appInstance.showScreen('screen-menu');uiFeedback.toast('Bank sampah kosong. Minta guru mengisi item.','warning');return;}
      this.total=this.deck.length;
      this.shuffle();
      $('screen-game').classList.toggle('practice',practice);
      $('time-label').textContent=practice?'BENDA':'WAKTU';
      $('hud-sesi-code').textContent=practice?'Latihan':this.session?.kode_sesi||'Mandiri';
      this.onScoreChange(0,0,3);
      this.spawnNextItem(true);
    }
    shuffle(){
      for(let i=this.deck.length-1;i>0;i--){
        const j=Math.floor(Math.random()*(i+1));
        [this.deck[i],this.deck[j]]=[this.deck[j],this.deck[i]];
      }
    }
    clear(){
      if(this.model)this.park.scene.remove(this.model);
      this.model=null;
      this.selected=false;
      this.throwing=false;
      $('flat-item').classList.add('hidden');
    }
    stop(){
      this.running=false;
      this.clear();
      voice.stop();
      $('edu-feedback-modal').classList.add('hidden');
    }
    updateTimer(){
      const value=this.practice?(this.roundLogs.length+1)+' / '+this.total:Math.ceil(this.timeLeft)+'s';
      if ($('hud-timer').textContent!==value) $('hud-timer').textContent=value;
    }
    spawnNextItem(first=false){
      this.clear();
      if(!this.deck.length){
        if(this.practice)return this.endGame();
        this.deck=this.bank.slice();
        this.shuffle();
      }
      this.data=this.deck.pop();
      this.model=ModelFactory3D.createTrashMesh(this.data);
      this.park.scene.add(this.model);
      this.paused=false;
      this.updateTimer();
      $('target-item-name').textContent=this.data.name;
      $('game-step').textContent='1. Ketuk benda di meja';
      $('screen-game').classList.remove('picked');
      $('danger-note').hidden=this.data.category!=='b3';
      if(this.park.flat){
        $('flat-item').classList.remove('hidden');
        $('flat-item').src='assets/teman/'+this.data.meshType.slice(5)+'.png';
      }
      const intro=first?[this.practice?'practice':'rules','play']:[];
      voice.say(voice.item(this.data),...intro,...(this.data.category==='b3'?['safety']:[]));
      this.lastTick=performance.now();
      this.updateAnimation(0);
    }
    repeat(){
      if(this.ready())voice.say(voice.item(this.data),this.selected?'choose':'play',...(this.data.category==='b3'?['safety']:[]));
    }
    selectItem(){
      if(!this.ready())return;
      this.selected=true;
      $('game-step').textContent='2. Pilih tong yang cocok';
      $('screen-game').classList.add('picked');
      audioSystem.playPop();
      voice.say(voice.item(this.data),'choose');
    }
    choose(index){
      if(!this.ready())return;
      if(!this.selected){voice.say('bin'+(index+1),'play');$('game-step').textContent='Ketuk bendanya dulu, ya!';return;}
      this.target=this.bins[index];
      this.throwing=true;
      this.progress=0;
      this.from=this.model.position.clone();
      voice.stop();audioSystem.playThrow();
    }
    updateAnimation(delta){
      if(!this.running)return;
      const now=performance.now(),p=this.park;
      const elapsed=Math.max(0,(now-this.lastTick)/1000);
      this.lastTick=now;
      if(this.paused||document.hidden)return;
      const scale=p.factor||1;
      for(const bin of this.bins)bin.position.z=p.binZ||-2.68;
      if(this.throwing){
        this.progress+=delta*(this.reduced||p.flat?10:2.25);
        const t=Math.min(1,this.progress);
        this.model.position.lerpVectors(this.from,this.target.position,t);
        this.model.position.y+=1.5*t+Math.sin(t*Math.PI)*2.05*scale;
        this.model.scale.setScalar(scale*(1-.7*t));
        if(t>=1)this.completeThrow();
        return;
      }
      if(!this.practice){
        this.timeLeft=Math.max(0,this.timeLeft-elapsed);
        this.updateTimer();
        if(!this.timeLeft)return this.endGame();
      }
      const bob=this.reduced?0:.067*Math.sin(now*.0033);
      this.model.position.set(0,(1.62+(this.selected ? .325 : 0)+bob)*scale,p.table?.position.z||0);
      this.model.scale.setScalar((this.selected?1.115:1)*scale);
      if(!this.reduced)ModelFactory3D.animate(this.model,now*.001);
    }
    completeThrow(){
      const item=this.data,chosen=this.target.userData.category,correct=chosen===item.category;
      this.clear();
      const points=correct?Number(item.poin_dasar)+20*this.combo:0;
      this.roundLogs.push({id_item:item.id_item,nama_item:item.name,id_kategori_dipilih:chosen,
        id_kategori_benar:item.id_kategori,pesan_edukasi:item.tip,poin:points,is_benar:Number(correct)});
      if(correct){
        this.score+=points;this.correctCount++;
        this.maxCombo=Math.max(++this.combo,this.maxCombo);
        audioSystem.playCorrect();
        if(!this.reduced)window.confetti?.({particleCount:19,spread:64,origin:{y:.52},ticks:55});
        if(!this.practice)uiFeedback.toast('Tepat! +'+points+' poin','success',950);
      }else{
        this.combo=0;
        if(!this.practice)this.lives--;
        audioSystem.playWrong();
      }
      this.onScoreChange(this.score,this.combo,this.lives);
      if(!correct||this.practice){
        this.paused=true;
        this.onFeedback(item,correct,()=>{
          if(!this.running)return;
          if(!this.lives)this.endGame();
          else this.spawnNextItem();
        });
      }else this.spawnNextItem();
    }
    endGame(){
      if(!this.running)return;
      this.stop();
      this.onGameOver({score:this.score,maxCombo:this.maxCombo,practice:this.practice,session:this.session,
        accuracy:Math.round(this.correctCount*100/(this.roundLogs.length||1)),roundLogs:this.roundLogs.slice()});
    }
  }
  window.GameEngine3D=GameEngine3D;
})();
