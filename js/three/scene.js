// The same orthographic framing keeps all four targets visible on narrow screens.
(() => {
  class ParkScene3D {
    constructor(containerId) {
      this.container=document.getElementById(containerId);
      const T=window.THREE;
      this.scene=new T.Scene();
      this.camera=new T.OrthographicCamera(-8,8,5,-5,.1,150);
      try {
        this.renderer=new T.WebGLRenderer({antialias:true,alpha:true});
      } catch (error) {
        // Keep the audio game playable on computers without WebGL.
        this.flat=true;
        document.body.classList.add('flat-mode');
        this.renderer={domElement:document.createElement('canvas')};
        return;
      }
      this.renderer.outputEncoding=T.sRGBEncoding;
      this.renderer.setPixelRatio(Math.min(devicePixelRatio,1.65));
      this.container.append(this.renderer.domElement);
      this.scene.add(new T.HemisphereLight(0xfff8ed,0xffead7,.73));
      const sun=new T.DirectionalLight(0xfffaff,.81);
      sun.position.set(-4,7,6);this.scene.add(sun);
      this.createEnvironment();
      this.resize();
      window.addEventListener('resize',()=>this.resize());
    }
    createEnvironment() {
      const T=window.THREE, scene=this.scene;
      const orb=new T.SphereGeometry(1,14,12);
      const paint=new Map();
      function put(shape,c,x,y,z,w=1,h=1,d=1) {
        if (!paint.has(c)) paint.set(c,new T.MeshStandardMaterial({color:new T.Color(c).convertSRGBToLinear()}));
        const m=new T.Mesh(shape,paint.get(c));
        m.position.set(x,y,z);m.scale.set(w,h,d);scene.add(m);return m;
      }
      const disk=(c,x,y,z,w,d)=>put(orb,c,x,y,z,w,.016,d);
      put(new T.BoxGeometry(130,.15,80),0x79c95e,0,-.09,27);
      for(let i=-10;i<=10;i++) {
        const x=i*3.04;
        put(orb,i%2?0x76cb88:0x57ba8a,x,-.2,-14,4,1.7+.75*Math.sin(5*i),3);
        if(Math.abs(i)<2)continue;
        const z=-7+Math.cos(i*3.4)*2;
        put(new T.CylinderGeometry(.154,.23,2.4,10),0x995330,x,1,z);
        put(orb,i%2?0x1aab72:0x59c858,x,2.55,z,1.41,1.58,1.43);
        put(orb,0x8cd445,x+.31,3.37,z,.967,1.13,1.055);
        disk(0x68bf5f,x,.008,z,1.56,1.17);
      }
      for(let i=-13;i<=13;i++){
        put(new T.BoxGeometry(.469,1.06,.19),0xffdf96,i*.68,.55,-5.6);
        put(orb,0xffdf96,i*.68,1.08,-5.6,.234,.16,.098);
      }
      for (const y of [.31,.83])put(new T.BoxGeometry(18,.193,.12),0xf4bd7f,0,y,-5.701);
      for(let i=0;i<49;i++) {
        const x=Math.sin(i*738.2)*12,z=Math.cos(i*108.6)*6+3.5;
        if(Math.abs(x)<2.66 || z<0 && Math.abs(x)<5)continue;
        disk(0x77cc59,x,.014,z,.285,.115);
        if(i%3)continue;
        for(let j=0;j<5;j++)put(orb,i%2?0xfffceb:0xff93b5,x+.108*Math.sin(j*1.257),.135+.104*Math.cos(j*1.257),z,.082,.084,.065);
        put(orb,0xffb526,x,.136,z+.063,.071,.071,.056);
      }
      this.shadows=[-3.8,-1.3,1.3,3.8].map(x=>disk(0x61b65b,x,.012,-2.68,1.213,1.059));
      this.table=new T.Group();
      for(const [y,r,h,c] of [[.12,1.55,.24,0xa75730],[.28,1.585,.23,0xe9914d],[.44,1.72,.2,0xffcd7d],[.552,1.38,.024,0xffefc5]]) {
        const part=put(new T.CylinderGeometry(r,r,h,48),c,0,y,0);
        this.table.add(part);
      }
      this.table.add(disk(0xbf7634,0,.575,0,.72,.4));
      scene.add(this.table);
    }
    resize() {
      const aspect=innerWidth/innerHeight,h=Math.max(10.65,11.1/aspect);
      const camera=this.camera;
      Object.assign(camera,{left:-h*aspect/2,right:h*aspect/2,top:h/2,bottom:-h/2});
      const extra=h-10.65;
      this.factor=1+extra*.052;
      this.binZ=-2.68-extra*.26;
      this.table.position.z=6.44+extra*.74;
      this.table.scale.setScalar(this.factor);
      this.shadows.forEach(s=>s.position.z=this.binZ);
      camera.position.set(0,18.2+.018*extra,46);
      camera.lookAt(0,1.12+.018*extra,0);
      camera.updateProjectionMatrix();
      this.renderer.setSize(innerWidth,innerHeight);
    }
    render(){ if(!this.flat)this.renderer.render(this.scene,this.camera); }
  }
  window.ParkScene3D=ParkScene3D;
})();
