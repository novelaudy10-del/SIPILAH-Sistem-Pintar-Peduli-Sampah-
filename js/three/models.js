// SIPILAH • original toy-like characters. +Y is up, +Z faces the child.
// Clones share immutable geometry/materials. Eyes and poses are animated separately.
(() => {
  const T = window.THREE;
  if (!T) return;
  const prototypes = new Map(), paints = new Map();
  const ink = 0x302543, milk = 0xfff9e4, blush = 0xff7886, gold = 0xffbc2c;
  const mint = 0x36ce93, red = 0xf5484e, blue = 0x2999ef, wood = 0x92512e;
  const sphere = new T.SphereGeometry(1, 22, 16);
  function mesh(parent, geometry, color, x=0, y=0, z=0) {
    if (!paints.has(color)) paints.set(color, new T.MeshStandardMaterial({ color: new T.Color(color).convertSRGBToLinear(), roughness: 0.72 }));
    const obj = new T.Mesh(geometry, paints.get(color));
    obj.position.set(x,y,z);
    obj.castShadow = true;
    parent.add(obj);
    return obj;
  }
  function ball(p,c,x,y,z,w,h=w,d=w) {
    const m = mesh(p,sphere,c,x,y,z);
    m.scale.set(w,h,d);
    return m;
  }
  function drum(p,c,y,top,bottom,h,x=0,z=0) {
    return mesh(p,new T.CylinderGeometry(top,bottom,h,32),c,x,y,z);
  }
  function strip(p,c,r,...points) {
    const curve = new T.CatmullRomCurve3(points.map(a=>new T.Vector3(...a)));
    return mesh(p,new T.TubeGeometry(curve,18,r,9,false),c);
  }
  function slab(p,c,x,y,z,w,h,d,r=.05) {
    const path = new T.Shape();
    const a=w/2-r,b=h/2-r;
    path.moveTo(-a,-b);
    path.lineTo(a,-b); path.lineTo(a,b); path.lineTo(-a,b); path.closePath();
    const bevel=Math.min(r,d*.48);
    const geo=new T.ExtrudeGeometry(path,{depth:d-bevel*2,bevelSize:r,bevelThickness:bevel,bevelSegments:4});
    geo.center();
    return mesh(p,geo,c,x,y,z);
  }
  function face(p,y,z,s=1,mood='happy',curve=0) {
    const f=new T.Group();
    f.position.set(0,y,z); f.scale.setScalar(s); p.add(f);
    for (const side of [-1,1]) {
      const eye = new T.Group();
      eye.name='eye'; eye.position.set(side*.208,.04,0); f.add(eye);
      if (mood==='joy' || (mood==='wink' && side>0)) {
        strip(eye,ink,.029,[-.077,0,0],[0,.066,0],[.077,0,0]);
      } else {
        ball(eye,ink,0,0,0,.092,.119,.058);
        ball(eye,0xffffff,-.024,.042,.049,.034);
        ball(eye,0xffffff,.027,-.04,.048,.014);
      }
      ball(f,blush,.32*side,-.093,-curve,.089,.045,.034);
    }
    if (mood==='o') ball(f,ink,0,-.09,curve,.06,.075,.031);
    else if (mood==='happy') {
      ball(f,ink,0,-.09,curve,.094,.092,.04);
      ball(f,blush,0,-.133,curve+.03,.062,.035,.018);
    } else if (mood!=='duck') strip(f,ink,.023,[-.087,-.055,curve],[0,-.115,curve],[.087,-.055,curve]);
  }
  function leaf(p,x,y,z,angle) {
    ball(p,0x42b553,x,y,z,.13,.254,.07).rotation.z=angle;
  }
  function character(key) {
    const p=new T.Group();
    switch (key) {
      case 'banana':
        // Three rolled peel flaps around a curved fruit.
        strip(p,0xffdc38,.32,[.14,-.35,0],[.01,.1,0],[.07,.54,0],[.26,.81,0]);
        ball(p,0xffdc38,.25,.79,0,.32,.25,.32);
        strip(p,wood,.08,[.32,.91,0],[.38,1.04,0],[.49,1.1,0]);
        for(const side of [-1,1]) {
          strip(p,gold,.158,[0,-.35,0],[side*.38,-.57,0],[side*.8,-.59,0],[side*.98,-.4,0]);
          strip(p,milk,.113,[0,-.27,0],[side*.38,-.49,0],[side*.78,-.48,0],[side*.97,-.34,0]);
          ball(p,wood,side*.998,-.35,0,.094);
        }
        ball(p,gold,.08,-.46,.24,.27,.16,.48);
        ball(p,milk,.08,-.386,.24,.25,.12,.47);
        face(p,.22,.29,.71,'wink',.04); break;
      case 'apple':
        ball(p,0xffefb1,0,0,0,.5,.78,.5);
        for(const side of [-1,1]){
          ball(p,red,side*.235,.49,0,.49,.32,.59);
          ball(p,red,side*.17,-.53,0,.44,.232,.47);
        }
        strip(p,wood,.057,[0,.65,0],[0,.89,0],[.095,1.06,0]);
        leaf(p,.22,.94,0,-1.02);
        ball(p,milk,-.42,.65,.42,.115,.043,.036).rotation.z=.4;
        face(p,-.033,.477,.925,'happy',.058); break;
      case 'leaf': {
        const shape=new T.Shape();
        shape.moveTo(0,-.78);
        shape.bezierCurveTo(-.79,-.5,-.88,.35,0,1.02);
        shape.bezierCurveTo(.88,.35,.79,-.5,0,-.78);
        mesh(p,new T.ExtrudeGeometry(shape,{depth:.115,bevelSegments:4,bevelSize:.052,bevelThickness:.047}),0xe88b29);
        strip(p,wood,.039,[0,-1.06,0],[0,-.72,.17],[0,-.27,.17]);
        for(const side of [-1,1]) strip(p,0xffc956,.032,[0,-.5,.172],[side*.2,-.4,.172],[side*.425,-.24,.172]);
        strip(p,0xffc956,.03,[0,.35,.17],[0,.56,.17],[0,.8,.17]);
        face(p,.088,.18,1.18,'joy'); p.rotation.z=-.24;break;
      }
      case 'bread':
        for(const [c,z,w] of [[0xb65c23,0,1.34],[0xffda89,.181,1.115]]){
          slab(p,c,0,-.115,z,w,w,.31,.15);
          ball(p,c,0,.42,z,w*.612,w*.37,.157);
        }
        for(const [x,y] of [[-.36,.47],[.35,-.39],[.02,.56],[-.47,-.36]])ball(p,0xce8e4e,x,y,.34,.052,.049,.023);
        face(p,0,.35,1.21,'wink');break;
      case 'bottle':
      case 'medicine': {
        const medicine=key==='medicine', c=medicine?0xb86827:0x77dbee, lid=medicine?red:blue;
        const r=medicine?.57:.47;
        drum(p,c,-.11,r,r,1.18);
        ball(p,c,0,.46,0,r,.27,r);ball(p,c,0,-.67,0,r,.135,r);
        drum(p,c,.72,.22,.22,.22);
        drum(p,lid,.866,medicine?.41:.26,medicine?.41:.26,.23);
        drum(p,milk,-.08,r+.01,r+.01,.696);
        drum(p,lid,-.44,r+.014,r+.014,.064);
        if(medicine){
          slab(p,red,0,.465,.562,.285,.091,.04,.01);
          slab(p,red,0,.465,.569,.091,.285,.04,.01);
        }else for(const y of [.37,-.61])drum(p,0x40b3e8,y,.479,.479,.059);
        face(p,-.06,r-.016,.972,medicine?'o':'smile',.055);break;
      }
      case 'can':
        drum(p,0xef4254,0,.559,.559,1.34);
        for(const side of [-1,1]) {
          drum(p,0xc8dce2,side*.72,.52,.52,.12);
          drum(p,0x7f91aa,side*.78,.535,.535,.04);
          drum(p,milk,side*.455,.561,.561,.043);
        }
        ball(p,ink,.184,.806,0,.167,.02,.204);
        ball(p,milk,-.08,.812,0,.17,.026,.094);
        face(p,0,.531,1.1,'joy',.06);break;
      case 'duck':
        ball(p,0xffd728,0,-.314,-.025,.75,.49,.65);
        ball(p,0xffdf39,0,.29,.11,.59,.57,.57);
        for(const side of [-1,1])ball(p,gold,side*.602,-.29,.21,.232,.229,.43).rotation.z=side*.34;
        ball(p,gold,-.08,.815,.126,.092,.18,.115).rotation.z=.52;
        face(p,.341,.642,1.13,'duck',.07);
        ball(p,0xff762f,0,.133,.697,.24,.092,.221);
        ball(p,0xff9638,0,.183,.713,.249,.082,.222);break;
      case 'straw':
        drum(p,0xff6395,-.15,.594,.413,1.24);
        drum(p,milk,.451,.65,.65,.131);
        drum(p,milk,.555,.546,.609,.079);
        drum(p,milk,-.61,.451,.434,.118);
        strip(p,0x7043b6,.064,[0,.54,0],[.054,.927,0],[.363,1.115,0]);
        face(p,-.04,.506,.994,'happy',.058);break;
      case 'battery':
        drum(p,0x414160,-.23,.503,.503,1.19);
        drum(p,0xff9333,.575,.503,.503,.443);
        drum(p,0xc6dcf2,.859,.212,.212,.154);
        drum(p,gold,.315,.51,.51,.068);
        drum(p,0xbacee0,-.809,.51,.51,.082);
        slab(p,ink,0,.572,.505,.248,.061,.05,.016);
        slab(p,ink,0,.572,.51,.061,.248,.05,.016);
        drum(p,0xffea8f,-.126,.507,.507,.572);
        face(p,-.11,.482,.96,'smile',.045);break;
      case 'bulb':
        ball(p,0xffdd4f,0,.326,0,.706,.72,.706);
        drum(p,0xffdd4f,-.184,.603,.317,.58);
        for(let i=0;i<3;i++)drum(p,i===1?0x8699b9:0xb6cfde,-.51-i*.125,.373,.373,.117);
        ball(p,ink,0,-.849,0,.216,.093,.216);
        ball(p,milk,-.351,.715,.466,.157,.061,.046).rotation.z=.64;
        face(p,.245,.66,1.212,'happy',.065);break;
      case 'thermometer':
        slab(p,0xa5d8ea,0,.11,0,.484,1.933,.32,.172);
        slab(p,milk,0,.24,.158,.357,1.54,.044,.07);
        slab(p,red,-.053,-.037,.192,.093,1.218,.053,.021);
        for(let i=0;i<8;i++)slab(p,ink,.11,.871-i*.149,.2,i%2?.071:.133,.024,.025,.01);
        ball(p,red,0,-.657,0,.439,.448,.379);
        face(p,-.604,.362,.796,'smile',.036);p.rotation.z=-.205;break;
      case 'box':
        slab(p,0xe9a451,0,-.069,0,1.63,1.284,1.21,.068);
        slab(p,0xf9c174,0,.461,0,1.729,.285,1.316,.046);
        slab(p,0xffe0a1,0,.38,.03,.369,.472,1.304,.024);
        slab(p,wood,-.503,-.532,.608,.359,.061,.028,.01);
        face(p,-.092,.62,1.463,'wink');break;
      case 'paper':
      case 'newspaper': {
        const news=key==='newspaper';
        for(let i=2;i>=0;i--) {
          const page=slab(p,i?0xb5c9d3:milk,.048*i,-.033*i,-.124*i,1.329,1.612,.107,.043);
          page.rotation.z=-.087*i;
        }
        slab(p,news?ink:blue,0,.605,.066,1.14,news?.202:.049,.038,.016);
        if(news) {
          slab(p,0x86b6ba,-.315,-.451,.061,.431,.39,.035,.016);
          for(let i=0;i<4;i++)slab(p,0x68647c,.296,-.284-i*.107,.066,.511,.045,.039,.014);
        } else {
          for(let i=0;i<3;i++)slab(p,0x6bb7ee,0,-.311-i*.158,.066,.986,.035,.03,.008);
          for(let i=0;i<6;i++)ball(p,0x6b758c,-.563,.49-i*.205,.059,.036);
          slab(p,0xff8282,-.455,-.064,.069,.024,1.339,.03,.01);
        }
        face(p,.091,.085,1.176,news?'smile':'happy');break;
      }
      case 'carton':
        slab(p,milk,0,-.158,0,1.079,1.351,.879,.055);
        slab(p,blue,0,-.624,0,1.088,.364,.886,.053);
        for(const side of [-1,1])slab(p,0x63c5ec,0,.677,.219*side,1.098,.604,.085,.03).rotation.x=-side*.811;
        slab(p,blue,0,.967,0,1.088,.169,.09,.028);
        drum(p,milk,.756,.134,.134,.103,.267,.294).rotation.x=.76;
        face(p,-.042,.452,1.094,'joy');break;
      default: throw new Error('Model tidak dikenal: '+key);
    }
    p.name=key;
    const bounds=new T.Box3().setFromObject(p);
    const size=bounds.getSize(new T.Vector3());
    const scale=1.87/Math.max(size.x,size.y,size.z);
    p.scale.setScalar(scale);
    p.position.copy(bounds.getCenter(new T.Vector3())).multiplyScalar(-scale);
    const group=new T.Group(); group.add(p);
    group.userData.isTrashItem=true;
    return group;
  }

  class ModelFactory3D {
    static createTrashMesh(data) {
      const key=data.meshType.replace(/^gltf_/,'');
      if (!prototypes.has(key)) prototypes.set(key,character(key));
      return prototypes.get(key).clone();
    }
    static animate(group,t) {
      const blink=Math.sin(t*2.85)>.985;
      group.rotation.y=.23*Math.sin(t*1.6);
      group.rotation.z=.048*Math.sin(t*2.2);
      group.traverse(m=>{ if(m.name==='eye')m.scale.y=blink?.1:1; });
    }
    static createTrashBin(category,color,label,icon,x) {
      const g=new T.Group();
      g.userData.category=category; g.position.set(x,0,-2.68);
      const shade=new T.Color(color).multiplyScalar(.62);
      slab(g,color,0,1,0,1.87,1.855,1.39,.16);
      for(const side of [-1,1]){
        ball(g,ink,side*.66,.138,0,.19,.18,.25);
        ball(g,color,side*.971,1.133,0,.164,.329,.268);
      }
      slab(g,shade,0,1.841,0,2.075,.232,1.587,.09);
      slab(g,color,0,1.988,0,2.139,.181,1.61,.077);
      slab(g,ink,0,2.081,0,1.725,1.209,.042,.147).rotation.x=Math.PI/2;
      face(g,1.381,.71,1.424,({organik:'wink',anorganik:'happy',b3:'o',daurulang:'joy'})[category]);
      const cv=document.createElement('canvas');
      cv.width=512;cv.height=158;
      const ctx=cv.getContext('2d');
      ctx.fillStyle='#fffbea';ctx.fillRect(0,0,512,158);
      ctx.fillStyle='#17294a';ctx.font='bold 69px Trebuchet MS, Arial';
      ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(label,256,84,470);
      const texture=new T.CanvasTexture(cv);
      texture.encoding=T.sRGBEncoding;
      const sign=new T.Mesh(new T.PlaneGeometry(1.633,.499),new T.MeshBasicMaterial({map:texture}));
      sign.position.set(0,.622,.715);g.add(sign);
      return g;
    }
  }
  window.ModelFactory3D=ModelFactory3D;
})();
