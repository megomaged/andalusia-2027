import{c as e,f as t,h as n,i as r,l as i,m as a,n as o,o as s,p as c,r as l,s as u,t as d}from"./three.module-kiCY2Mpc.js";import{_ as f,i as p}from"./index-Bcksht-e.js";var m={sourceSpacing:81.18,sourcePetals:1184,length:.9522,halfWidth:.1155,angles:[90,30,150]},h={w:1.732051,h:1},g=[[0,.5,90],[.433013,.25,30],[.433013,-.25,150],[.866025,1,90],[1.299038,.75,30],[1.299038,.25,150]],_=2.4994,v=1.0502;function y(e,t){let n=[],r=Math.ceil(e/2/h.w)+1,i=Math.ceil(t/2/h.h)+1;for(let a=-i;a<=i;a++)for(let i=-r;i<=r;i++)g.forEach(([r,o,s])=>{let c=r+i*h.w,l=o+a*h.h;Math.abs(c)<=e/2&&Math.abs(l)<=t/2&&n.push({x:c,y:l,deg:s,dir:m.angles.indexOf(s)})});return n}var b={cine:{base:`--beige`,glow:`--impala`,peak:`--cream`,line:.15,fill:.02,lift:.24},system:{base:`--sage`,glow:`--white`,peak:`--white`,line:.16,fill:.03,lift:.15}},x=`
  attribute vec2 aCentre;
  attribute vec2 aAxis;
  attribute vec2 aLocal;
  attribute vec2 aSeed;
  attribute float aDir;
  uniform float uTime;
  uniform float uFill;
  uniform float uFlip;
  uniform float uDensity;
  uniform float uViewH;
  uniform float uFar;
  uniform vec2 uPointer;
  uniform float uPointerOn;
  uniform vec3 uPulse[3];
  varying float vGlow;
  varying float vFl;
  varying float vVis;
  varying float vDir;

  void main() {
    vec4 wc = modelMatrix * vec4(aCentre, 0.0, 1.0);

    // the wipe: a front that climbs the screen; behind it every petal widens until neighbours touch
    float g = clamp(wc.y / uViewH + 0.5, 0.0, 1.0);
    g = mix(g, 1.0 - g, uFlip);
    float fl = clamp(uFill * 2.3 - g - aSeed.x * 0.3, 0.0, 1.0) * (1.0 - uFar);
    fl = fl * fl * (3.0 - 2.0 * fl);

    // pulses travel outward as rings; the pointer lifts the petals under it
    float pulse = 0.0;
    for (int i = 0; i < 3; i++) {
      float age = uTime - uPulse[i].z;
      float ring = distance(wc.xy, uPulse[i].xy) - age * 2.1;
      pulse += exp(-ring * ring * 2.6) * exp(-age * 0.5) * step(0.0, age);
    }
    float d = distance(wc.xy, uPointer);
    float bump = exp(-d * d * 0.42) * uPointerOn;

    float breathe = 1.0 + 0.1 * sin(uTime * 0.7 + aSeed.x * 6.2832);
    float wide = mix(breathe + bump * 0.35 + pulse * 0.3, ${(_*1.04).toFixed(4)}, fl);
    float lng = mix(1.0, ${(v*1.012).toFixed(4)}, fl);
    vec2 perp = vec2(-aAxis.y, aAxis.x);
    vec2 p = aCentre + aAxis * aLocal.x * lng + perp * aLocal.y * wide;

    float wave = sin(aCentre.x * 0.5 + uTime * 0.32) * cos(aCentre.y * 0.42 - uTime * 0.26);
    float z = (wave * 0.4 + bump * 0.9 + pulse * 0.28) * (1.0 - fl);

    vGlow = clamp(bump + pulse, 0.0, 1.0);
    vFl = fl;
    vDir = aDir;
    // density: each petal has its own threshold; pulses and the wipe wake the sleeping ones
    float awake = smoothstep(uDensity + 0.04, uDensity - 0.04, aSeed.y);
    vVis = max(max(awake, pulse * 0.85), smoothstep(0.0, 0.12, fl));
    gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(p, z, 1.0);
  }
`,S=`
  uniform vec3 uBase;
  uniform vec3 uGlow;
  uniform vec3 uPeak;
  uniform vec3 uCoverA;
  uniform vec3 uCoverB;
  uniform float uAlpha;
  uniform float uLayer;
  uniform float uLift;
  varying float vGlow;
  varying float vFl;
  varying float vVis;
  varying float vDir;
  vec3 tone() {
    vec3 c = mix(uBase, uGlow, smoothstep(0.0, 0.5, vGlow));
    return mix(c, uPeak, smoothstep(0.55, 1.0, vGlow));
  }
`;function C(h,g){let _;try{_=new d({canvas:h,antialias:!0,alpha:!0,premultipliedAlpha:!0,powerPreference:`high-performance`})}catch{return null}_.setClearColor(0,0);let v=new t,C=new i(40,1,.1,80),w=y(46,46),T=w.length,E=new Float32Array(T*8),D=new Float32Array(T*8),O=new Float32Array(T*8),k=new Float32Array(T*8),A=new Float32Array(T*4),j=new Uint32Array(T*6),M=new Uint32Array(T*8),N=[[-m.length/2,0],[0,m.halfWidth],[m.length/2,0],[0,-m.halfWidth]];w.forEach((e,t)=>{let n=e.deg*Math.PI/180,r=Math.random(),i=Math.random();for(let a=0;a<4;a++){let o=(t*4+a)*2;E[o]=e.x,E[o+1]=e.y,D[o]=Math.cos(n),D[o+1]=Math.sin(n),O[o]=N[a][0],O[o+1]=N[a][1],k[o]=r,k[o+1]=i,A[t*4+a]=e.dir}let a=t*4;j.set([a,a+1,a+3,a+1,a+2,a+3],t*6),M.set([a,a+1,a+1,a+2,a+2,a+3,a+3,a],t*8)});let P=e=>{let t=new l;return t.setAttribute(`position`,new o(new Float32Array(T*12),3)),t.setAttribute(`aCentre`,new o(E,2)),t.setAttribute(`aAxis`,new o(D,2)),t.setAttribute(`aLocal`,new o(O,2)),t.setAttribute(`aSeed`,new o(k,2)),t.setAttribute(`aDir`,new o(A,1)),t.setIndex(new o(e,1)),t},F=P(j),I=P(M),L={uTime:{value:0},uFill:{value:0},uFlip:{value:0},uDensity:{value:.5},uViewH:{value:8},uPointer:{value:new a(0,0)},uPointerOn:{value:.8},uPulse:{value:[new n(0,0,-99),new n(0,0,-99),new n(0,0,-99)]},uBase:{value:new r},uGlow:{value:new r},uPeak:{value:new r},uCoverA:{value:new r(p(`--white`))},uCoverB:{value:new r(p(`--grey`))},uLift:{value:.2}},R={value:.03},z={value:.2},B=(e,t)=>new c({uniforms:{...L,uAlpha:e===`fill`?R:z,uFar:{value:t},uLayer:{value:t?.3:1}},transparent:!0,depthWrite:!1,depthTest:!1,side:2,blending:5,blendSrc:201,blendDst:205,blendSrcAlpha:201,blendDstAlpha:205,vertexShader:x,fragmentShader:S+(e===`fill`?`
            void main() {
              float k = smoothstep(0.0, 0.5, vFl);
              // the three petal directions carry slightly different light, as facets do
              float facet = vDir * 0.5;
              float a = (uAlpha * (0.5 + facet) + vGlow * uLift) * vVis * uLayer;
              vec3 c = mix(tone(), mix(uCoverA, uCoverB, facet), k);
              a = mix(a, 1.0, k);
              gl_FragColor = vec4(c * a, a * k);
            }`:`
            void main() {
              float a = (uAlpha + vGlow * uLift * 1.6) * vVis * uLayer * (1.0 - smoothstep(0.0, 0.5, vFl));
              gl_FragColor = vec4(tone() * a, 0.0);
            }`)}),V=[1,0].map(t=>{let n=new s,r=new e(F,B(`fill`,t)),i=new u(I,B(`line`,t));return r.frustumCulled=!1,i.frustumCulled=!1,n.add(r,i),n.position.z=t?-7:0,v.add(n),{group:n,far:t,mats:[r.material,i.material]}}),H=e=>{let t=b[e];L.uBase.value.set(p(t.base)),L.uGlow.value.set(p(t.glow)),L.uPeak.value.set(p(t.peak)),z.value=t.line,R.value=t.fill,L.uLift.value=t.lift};H(g);let U=new a(0,0),W=!1,G=-10,K=e=>{U.set(e.clientX/window.innerWidth*2-1,-(e.clientY/window.innerHeight)*2+1),W=!0,G=L.uTime.value};window.addEventListener(`pointermove`,K,{passive:!0});let q=4,J=4,Y=()=>{let e=window.innerWidth,t=window.innerHeight;_.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75)),_.setSize(e,t,!1),C.aspect=e/t;let n=Math.max(6.2,Math.min(9.5,t/108));C.position.z=n/2/Math.tan(C.fov*Math.PI/360),C.updateProjectionMatrix(),J=n/2,q=J*C.aspect,L.uViewH.value=n};Y(),window.addEventListener(`resize`,Y);let X=0,Z=1.2,Q=0,ee=(e,t)=>{L.uPulse.value[Q].set(e,t,L.uTime.value),Q=(Q+1)%3},$=e=>{if(document.hidden)return;L.uTime.value=e;let t=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);X+=(window.scrollY/t-X)*.1,V.forEach(e=>{e.group.position.y=(X-.5)*(e.far?7:15),e.group.position.x=e.far?.4:0}),L.uDensity.value=.4+.45*X,C.position.x+=(U.x*.55-C.position.x)*.05,C.position.y+=(U.y*.4-C.position.y)*.05,C.lookAt(C.position.x*.35,C.position.y*.35,0);let n=L.uPointer.value;if(W?(n.x+=(U.x*q+C.position.x*.65-n.x)*.12,n.y+=(U.y*J+C.position.y*.65-n.y)*.12):n.set(Math.sin(e*.31)*q*.6,Math.cos(e*.23)*J*.55),e>Z){Z=e+2.4+Math.random()*1.6;let t=W&&e-G<4;ee(t?n.x:(Math.random()-.5)*q*1.6,t?n.y:(Math.random()-.5)*J*1.6)}_.render(v,C)};return f.ticker.add($),{setFill(e,t){L.uFill.value=e,L.uFlip.value=+!!t},setGround:H,destroy(){f.ticker.remove($),window.removeEventListener(`pointermove`,K),window.removeEventListener(`resize`,Y),F.dispose(),I.dispose(),V.forEach(e=>e.mats.forEach(e=>e.dispose())),_.dispose()}}}export{C as t};