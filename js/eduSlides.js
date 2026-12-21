(() => {
  const $=id=>document.getElementById(id);
  class EduSlidesController {
    constructor(start,home) {
      this.index=0;
      $('btn-edu-prev').onclick=()=>this.index?this.show(this.index-1):home();
      $('btn-edu-next').onclick=()=>this.index===lessons.cards.length-1?start(true):this.show(this.index+1);
      $('btn-edu-skip-game').onclick=()=>start(false);
      $('listen-lesson').onclick=()=>this.narrate();
      $('edu-home').onclick=home;
    }
    reset(){this.show(0);}
    narrate(){voice.say('slide'+this.index,this.index===lessons.cards.length-1?'start':'next');}
    show(index) {
      this.index=index;
      const [icon,title,desc,models]=lessons.cards[index];
      const total=lessons.cards.length;
      $('edu-progress-fill').style.width=(index+1)*100/total+'%';
      $('edu-slide-counter').textContent=(index+1)+' / '+total;
      $('btn-edu-prev').innerHTML='<i class="fa-solid fa-arrow-left"></i> '+(index?'Kembali':'Menu');
      $('btn-edu-next').innerHTML=index===total-1?'<i class="fa-solid fa-star"></i> Latihan':'Lanjut <i class="fa-solid fa-arrow-right"></i>';
      const content=$('edu-slide-content');
      content.dataset.lesson=index;
      content.innerHTML='<h2><i class="fa-solid fa-'+icon+'"></i> '+title+'</h2><p>'+desc+'</p><div class="examples"></div>';
      models.forEach(key=>{
        const button=document.createElement('button');
        button.innerHTML='<img alt="" src="assets/teman/'+key+'.png"><span>'+lessons.items[key][0]+'</span>';
        button.onclick=()=>voice.say(key,'tip-'+key,...(index===3?['safety']:[]));
        content.lastChild.append(button);
      });
      this.narrate();
    }
  }
  window.EduSlidesController=EduSlidesController;
})();
