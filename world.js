// One perspective camera drives the rasterizer, HTML labels, picking and plane drags.
// Y is up. All distances, the sun projection and contact shadows use world units.
function atlasWorld(canvas,portrait){
 const gl=canvas.getContext('webgl',{antialias:false,alpha:false,depth:true,preserveDrawingBuffer:true,powerPreference:'high-performance'});
 if(!gl)return null;
 const {cos,sin,sqrt,min,max,hypot,abs}=Math;
 const vs=`
  attribute vec3 vertex,normal,paint;
  attribute float finish;
  uniform vec4 spin,origin,target,optics;
  uniform vec3 aim;
  uniform vec2 motion;
  varying vec3 P,N,C;
  varying float spec;
  vec3 turn(vec3 v){
    return vec3(spin.x*v.x+spin.y*v.z,v.y,spin.x*v.z-spin.y*v.x);
  }
  void main(){
    vec3 v=vertex;
    float t=motion.x;
    if(optics.w<.5){
      if(motion.y==1.&&v.y>.265){
        float breath=sin(t*1.76);
        v.y+=.021*(v.y-.26)*breath;
        v.x+=.018*(v.y-.26)*sin(.88*t);
        v.z*=1.-.008*breath;
      }
      if(motion.y==5. && (finish==3.||finish==4.)){
        float side=finish==3.?-1.:1.;
        float phase=mod(t+5.4-(side+1.)*.066,7.);
        float flex=smoothstep(-.06,.41,v.z);
        float flick=sin(phase*13.)*(1.-smoothstep(.28,1.07,phase))*flex;
        v.y+=.068*flick;v.x+=side*.041*flick;v.z+=.031*flick;
      }
      if(motion.y==6. && finish==5.){
        float phase=mod(t,4.8);
        float stroke=.5-.5*cos(min(phase,2.4)*7.85398163);
        v.y-=.31*stroke;v.z+=.106*stroke;
        v.x+=.084*stroke+.028*sin(stroke*3.14159);
      }
      if(motion.y==2.){
        float a=.046*sin(t*1.69);
        v.xy=mat2(cos(a),sin(a),-sin(a),cos(a))*v.xy;
        v.y+=.031*sin(2.23*t);v.x+=.049*sin(1.26*t);
      }
      if(motion.y==3.&&v.y>2.045){
        float h=v.y-2.045;
        v.x+=.143*h*sin(1.57*t-h*3.);
        v.z+=.068*h*cos(1.57*t-h*2.);
        v.y+=.055*h*sin(1.57*t);
      }
      if(motion.y==4.&&paint.r>.9&&paint.b>.95){
        v.x+=.095*sin(t*1.45+v.z*1.3);
        v.z+=.051*sin(t*1.8+v.x*3.);
      }
    }
    P=turn(v)*origin.w+origin.xyz;
    N=normalize(turn(normal)); C=paint;spec=finish;
    vec3 dir=P-aim;
    float x=dir.x*target.x-dir.z*target.y;
    float z=dir.x*target.y+dir.z*target.x;
    float y=dir.y*target.z-z*target.w;
    float d=optics.z-dir.y*target.w-z*target.z;
    gl_Position=optics.w>0.0?vec4((P.xz+P.y*vec2(.44,.365))/16.,-P.y*.114,1.):vec4(x*optics.x,y*optics.y,(1.+min(.0047*optics.z,.00015*optics.z*optics.z))*d-min(.94*optics.z,.03*optics.z*optics.z),d);
  }`;
 const fs=`
  precision highp float;
  varying vec3 N,C,P;
  varying float spec;
  uniform vec4 spin,opts,optics;
  uniform sampler2D shade;
  uniform vec2 mapInv;
  uniform vec3 moonEye;
  float occlusion(vec2 q,float bias){
    vec3 s=texture2D(shade,q).rgb;
    float gap=(s.r+s.g/255.)*16.-8.-P.y;
    // A single sculpture can shade its base. On a rounded face, fade
    // grazing self-shadows before they turn into sawtooth edges.
    if(opts.z>=7.&&abs(opts.z-s.b*255.)<.4){
      return smoothstep(.085,.55,gap)*.67;
    }
    return smoothstep(bias,.095+bias,gap);
  }
  void main(){
   if(optics.w>0.0){
     float u=clamp(.5+P.y*.0625,0.,.9999);
     gl_FragColor=vec4(floor(u*255.)/255.,fract(u*255.),opts.z/255.,1.);return;
   }
   vec3 n=normalize(N);
   vec2 sun=(P.xz+P.y*vec2(.44,.365))/32.+.5;
   float inbounds=step(max(abs(sun.x-.5),abs(sun.y-.5)),.4998);
   float d=dot(n,normalize(vec3(-.72,.95,.39)));
   float bias=.026+.134*(1.-abs(dot(n,normalize(vec3(-.44,1.,-.365)))));
   float shadow=inbounds*occlusion(sun,bias);
   // Filter the cast shadows consistently on both sides of a zoom step.
   if(opts.z>=7.||opts.z==1.){
     vec2 corner=vec2(.000302);
     shadow=shadow*.20+.20*inbounds*(
       occlusion(sun+corner,bias)+
       occlusion(sun-corner,bias)+
       occlusion(sun+vec2(-corner.x,corner.y),bias)+
       occlusion(sun+vec2(corner.x,-corner.y),bias));
   }
   float tone=.78+.084*smoothstep(-.55,-.29,d)+.081*smoothstep(-.071,.15,d)+.084*max(0.,d);
   vec3 color=C*(spec<0.0?1.:tone);
   if(spec>.33&&spec<1.&&d>.91)color=mix(color,vec3(1.,1.,.92),.32);
   if(opts.z==1.&&P.y>-.1){
     // Lightly streaked timber.
     float streak=P.z+.076*sin(P.x*.82+P.z*1.7)+.057*cos(P.x*.33+P.z*3.3);
     float k=.009*sin(12.*streak)+.018*sin(2.8*P.z+P.x*.11)+.006*sin(27.*streak);
     color+=vec3(k,k*.55,k*.34);
   }
   if(opts.z==2.&&C.g>.65&&C.r<.6){
     float k=.015*sin(5.*P.z+P.x*2.)+.012*sin(2.3*P.x-3.*P.z);
     color+=vec3(k*.7,k*.8,k)+vec3(.011,.008,.001)*P.z;
   }
   if(opts.z>=3.&&opts.z<=5.){
     color+=vec3(.022,.017,.008)*sin(.87*P.x+1.7*P.z);
     color+=vec3(.009,.012,.018)*sin(1.92*P.x-.76*P.z);
   }
   if(opts.z>7.5){
     float rim=pow(max(0.,1.-abs(dot(n,normalize(vec3(-.5,.72,.55))))),3.);
     color+=rim*vec3(.017,.015,.012);
   }
   color*=mix(vec3(1.),vec3(.79,.725,.74),shadow*(spec<0.?.46:.86));
   if(opts.x>.5){
    float lantern=1.-smoothstep(.25,8.,distance(P,vec3(opts.w,1.79,opts.y)));
    // Moonlight follows the map plane and uses the existing directional shadow.
    vec2 q=(P.xz-P.y*vec2(.30,.20))*mapInv+vec2(.18,.05);
    float pool=(1.-smoothstep(.32,1.52,length(q*vec2(.91,1.04))))*smoothstep(-.65,.18,P.y);
    float moon=pool*(.53+.47*max(0.,dot(n,normalize(vec3(-.44,1.,-.365)))))*(1.-.69*shadow);
    vec3 dusk=color*vec3(.49,.50,.69)+vec3(.01,.02,.055);
    dusk+=moon*(color*vec3(.28,.365,.30)+vec3(.035,.071,.106));
    // Parallel shafts, intersected analytically up to the visible surface.
    vec2 slope=vec2(.92,.42);
    vec2 foot=(P.xz-P.y*slope)*mapInv+vec2(.17,.06);
    float across=foot.x-.58*foot.y;
    float stripe=1.-smoothstep(.18,.39,abs(across));
    stripe+=.54*(1.-smoothstep(.025,.094,abs(across+.47)));
    float lit=stripe*(1.-smoothstep(.74,1.32,abs(foot.y)))*smoothstep(-.4,.2,P.y);
    dusk+=lit*vec3(.135,.181,.205)*(1.-.83*shadow)*(.45+.55*max(n.y,0.));
    vec3 ray=moonEye-P;
    vec2 d=(ray.xz-ray.y*slope)*mapInv;
    float t=clamp(-dot(foot,d)/max(dot(d,d),.0001),0.,1.);
    float h=P.y+ray.y*t;
    float air=(1.-smoothstep(.16,.36,length(foot+t*d)))*smoothstep(-.1,2.,h)*(1.-smoothstep(7.,17.,h));
    dusk+=vec3(.14,.188,.248)*air;
    color=mix(dusk,color*vec3(1.18,1.,.82)+vec3(.12,.043,.007),lantern);
    if(opts.z==9.&&C.g>.39)color+=vec3(.15,.075,0.);
   }

   if(opts.z==1. && P.y< -3.64 && P.y> -3.85){
     vec2 thread=P.xz*vec2(36.,42.);
     color+=.012*sin(thread.x)*cos(thread.y)+.009*sin(9.*P.x+6.*P.z);
   }
   // Separate object silhouettes even when both sides have the same paint.
   float tag=spec>6.5?.94:spin.z;
   // Small coral details need a fine ink edge against peach at table scale.
   if(spec>1.5 && spec<6.5 && C.r>.92 && C.g<.60 && C.b>.27)tag=.835;
   if(spec>1.5 && spec<6.5 && C.r>.98 && C.g<.45 && C.b>.35)tag=.70;
   if(opts.z==2.&&C.r>.87&&C.b<.20)tag=.775;
   if((opts.z==6.&&C.r>.90&&C.b>.95)||(opts.z==2.&&C.g>.65&&C.r<.6))tag=.99;
   if(opts.z==7.&&C.g>.54&&C.r<.7)tag=.891;
   if(spec==6.)color=vec3(.092,.052,.061);
   gl_FragColor=vec4(color,tag);
  }`;
 const inkVS='attribute vec2 pt;varying vec2 uv;void main(){uv=pt*.5+.5;gl_Position=vec4(pt,0.,1.);}';
 const inkFS=`
  precision highp float;
  varying vec2 uv;
  uniform vec2 texel;
  uniform float weight;
  uniform sampler2D view;
  float edge(vec4 a,vec4 b){
   vec3 dif=abs(a.rgb-b.rgb);

   float e=smoothstep(.30,.46,max(dif.r,max(dif.g,dif.b)));
   float hard=smoothstep(.004,.029,abs(a.a-b.a));
   return max(.87*e,hard)*(1.-smoothstep(.962,.986,min(a.a,b.a)));
  }
  void main(){
   vec4 center=texture2D(view,uv);
   float w=.68*weight;
   vec2 X=vec2(w,0.)*texel,Y=vec2(0.,w)*texel;
   vec2 A=(X+Y)*.7071,B=(X-Y)*.7071;
   float e=0.;
   e=max(edge(center,texture2D(view,uv+X)),edge(center,texture2D(view,uv-X)));
   e=max(e,max(edge(center,texture2D(view,uv+Y)),edge(center,texture2D(view,uv-Y))));
   e=max(e,max(edge(center,texture2D(view,uv+A)),edge(center,texture2D(view,uv-A))));
   e=max(e,max(edge(center,texture2D(view,uv+B)),edge(center,texture2D(view,uv-B))));
   vec3 c=mix(center.rgb,vec3(.065,.042,.054),.91*e);

   gl_FragColor=vec4(c,1.);
  }`;
 const G=gl;
 function pipeline(vertex,fragment,names){
   const pg=G.createProgram();
   for(const [src,kind] of [[vertex,G.VERTEX_SHADER],[fragment,G.FRAGMENT_SHADER]]){
    const s=G.createShader(kind);G.shaderSource(s,src);G.compileShader(s);
    if(!G.getShaderParameter(s,G.COMPILE_STATUS))throw Error(G.getShaderInfoLog(s));
    G.attachShader(pg,s);G.deleteShader(s)
   }
   names.forEach((v,i)=>G.bindAttribLocation(pg,i,v));
   G.linkProgram(pg);if(!G.getProgramParameter(pg,G.LINK_STATUS))throw Error(G.getProgramInfoLog(pg));
   const loc={};return {pg,u:k=>loc[k]??(loc[k]=G.getUniformLocation(pg,k))}
 }
 const solid=pipeline(vs,fs,['vertex','normal','paint','finish']),ink=pipeline(inkVS,inkFS,['pt']);
 function buf(target,data){
   const b=G.createBuffer();G.bindBuffer(target,b);G.bufferData(target,data,G.STATIC_DRAW);return b
 }
 const quad=buf(G.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]));
 function buffer(linear){
  const tex=G.createTexture(),depth=G.createRenderbuffer(),fb=G.createFramebuffer();
  G.bindTexture(G.TEXTURE_2D,tex);
  for(const n of [G.TEXTURE_MIN_FILTER,G.TEXTURE_MAG_FILTER])G.texParameteri(G.TEXTURE_2D,n,linear?G.LINEAR:G.NEAREST);
  for(const n of [G.TEXTURE_WRAP_S,G.TEXTURE_WRAP_T])G.texParameteri(G.TEXTURE_2D,n,G.CLAMP_TO_EDGE);
  return {fb,tex,size(w,h){
    G.bindTexture(G.TEXTURE_2D,tex);G.texImage2D(G.TEXTURE_2D,0,G.RGBA,w,h,0,G.RGBA,G.UNSIGNED_BYTE,null);
    G.bindRenderbuffer(G.RENDERBUFFER,depth);G.renderbufferStorage(G.RENDERBUFFER,G.DEPTH_COMPONENT16,w,h);
    G.bindFramebuffer(G.FRAMEBUFFER,fb);
    G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,tex,0);
    G.framebufferRenderbuffer(G.FRAMEBUFFER,G.DEPTH_ATTACHMENT,G.RENDERBUFFER,depth);
    if(G.checkFramebufferStatus(G.FRAMEBUFFER)!==G.FRAMEBUFFER_COMPLETE)throw Error('Framebuffer');
   }}
 }
 const light=buffer(false),screen=buffer(true);
 const shadowSize=min(2048,G.getParameter(G.MAX_TEXTURE_SIZE));light.size(shadowSize,shadowSize);
 G.disable(G.DITHER);
 let data,batches,ratio=1,w=0,h=0,shadowDirty=true;
 let ax,az,cp,sp,focal,dist,aimX,aimZ,scalePx;
 function rebuild(vertical){
  if(batches)for(const ob of batches){G.deleteBuffer(ob.v);G.deleteBuffer(ob.i)}
  portrait=!!vertical;data=buildAtlas(portrait);batches=data.batches;data.targets=data.props.concat(data.pieces);
  for(const ob of batches){
   if(ob.geometry.length/10>65535)throw Error('Split this mesh');
   ob.v=buf(G.ARRAY_BUFFER,ob.geometry);ob.i=buf(G.ELEMENT_ARRAY_BUFFER,new Uint16Array(ob.indices));
   ob.length=ob.indices.length;ob.yoffset=0;
   const lo=[Infinity,Infinity,Infinity],hi=lo.map(()=>-Infinity);
   for(let i=0;i<ob.geometry.length;i+=10)for(let k=0;k<3;k++){
    lo[k]=min(lo[k],ob.geometry[i+k]);hi[k]=max(hi[k],ob.geometry[i+k])
   }
   ob.lo=lo;ob.hi=hi;
   if(!ob.mid){if(!ob.details)ob.indices=null;ob.geometry=null}
   else{
    // Adjacent triangles tend to describe the same small part of the model.
    // A ray can skip whole blocks before the exact intersection test.
    const boxes=[],v=ob.geometry,idx=ob.indices;
    for(let start=0;start<idx.length;start+=144){
     const end=min(idx.length,start+144);
     let x=Infinity,y=x,z=x,X=-x,Y=-x,Z=-x;
     for(let k=start;k<end;k++){
      const n=idx[k]*10;
      x=min(x,v[n]);y=min(y,v[n+1]);z=min(z,v[n+2]);
      X=max(X,v[n]);Y=max(Y,v[n+1]);Z=max(Z,v[n+2])
     }
     boxes.push({x,y,z,X,Y,Z,start,end})
    }
    ob.boxes=boxes
   }
  }
  shadowDirty=true;
 }
 function update(cam){
   w=innerWidth;h=innerHeight;
   ax=cos(cam.turn);az=sin(cam.turn);cp=cos(cam.pitch);sp=sin(cam.pitch);
   aimX=cam.x;aimZ=cam.z;
   scalePx=portrait?min(w/12.18,h/21.65):min(w/22.05,h/13.04);
   dist=(portrait?59:41)/cam.zoom;
   focal=scalePx*(portrait?59:41)
 }
 function project(x,y,z){
   const a=x-aimX,b=z-aimZ,depth=a*az+b*ax,t=dist-depth*cp-(y-.31)*sp;
   return [w*.5+(a*ax-b*az)*focal/t,h*.5+(depth*sp-(y-.31)*cp)*focal/t,t]
 }
 function unproject(px,py,y=.31){
   const q=(px-w*.5)/focal,v=(h*.5-py)/focal;
   const d=(dist*sp+.31-y)/max(.061,sp-v*cp),x=d*q,z=(dist-d)*cp-d*v*sp;
   return [aimX+x*ax+z*az,aimZ-x*az+z*ax]
 }
 function worldPoint(ob,x,y,z){
  const c=cos(ob.yaw)*ob.scale,s=sin(ob.yaw)*ob.scale;
  return [ob.x+c*x+s*z,ob.y+ob.yoffset+y*ob.scale,ob.z-s*x+c*z]
 }
 function projectBox(ob){
   let x1=Infinity,x2=-Infinity,y1=x1,y2=x2;
   for(let k=0;k<8;k++){
    let p=project(...worldPoint(ob,(k&1?ob.hi:ob.lo)[0],(k&2?ob.hi:ob.lo)[1],(k&4?ob.hi:ob.lo)[2]));
    x1=min(p[0],x1);x2=max(p[0],x2);y1=min(p[1],y1);y2=max(p[1],y2)
   }
   return {x1,x2,y1,y2}
 }
 // Identify the actual frontmost triangle under the pointer, independent of labels.
 function pick(px,py,withHeight=false){
   const eye=[aimX+az*cp*dist,.31+sp*dist,aimZ+ax*cp*dist],a=unproject(px,py);
   const ray=[a[0]-eye[0],.31-eye[1],a[1]-eye[2]];
   let closest=Infinity,result=null;
   for(const ob of data.targets){
    const b=ob.bounds||projectBox(ob);
    if(project(ob.x,ob.y,ob.z)[2]<0||px<b.x1||px>b.x2||py<b.y1||py>b.y2)continue;
    const C=cos(ob.yaw)/ob.scale,S=sin(ob.yaw)/ob.scale;
    const rot=(x,y,z)=>[x*C-z*S,y/ob.scale,z*C+x*S];
    const [ox,oy,oz]=rot(eye[0]-ob.x,eye[1]-ob.y-ob.yoffset,eye[2]-ob.z),[dx,dy,dz]=rot(...ray);
    const v=ob.geometry,t=ob.indices;
    const ix=1/(dx||1e-16),iy=1/(dy||1e-16),iz=1/(dz||1e-16);
    for(const b of ob.boxes){
     const u0=(b.x-ox)*ix,u1=(b.X-ox)*ix,v0=(b.y-oy)*iy,v1=(b.Y-oy)*iy,w0=(b.z-oz)*iz,w1=(b.Z-oz)*iz;
     if(max(0,min(u0,u1),min(v0,v1),min(w0,w1))>min(closest,max(u0,u1),max(v0,v1),max(w0,w1))+1e-7)continue;
     for(let j=b.start;j<b.end;j+=3){
     const i=t[j]*10,b=t[j+1]*10,c=t[j+2]*10;
     const x=v[i],y=v[i+1],z=v[i+2],ex=v[b]-x,ey=v[b+1]-y,ez=v[b+2]-z,fx=v[c]-x,fy=v[c+1]-y,fz=v[c+2]-z;
     const px=dy*fz-dz*fy,py=dz*fx-dx*fz,pz=dx*fy-dy*fx,k=ex*px+ey*py+ez*pz;
     if(abs(k)<1e-8)continue;
     const sx=ox-x,sy=oy-y,sz=oz-z,u=(sx*px+sy*py+sz*pz)/k;
     if(u<0||u>1)continue;
     const qx=sy*ez-sz*ey,qy=sz*ex-sx*ez,qz=sx*ey-sy*ex;
     const m=(dx*qx+dy*qy+dz*qz)/k;
     if(m<0||m+u>1)continue;
     const r=(fx*qx+fy*qy+fz*qz)/k;
     if(r>0&&r<closest){result=ob;closest=r}
     }
    }
   }
   if(withHeight)return result?min(2.35,max(0,eye[1]+closest*ray[1])):.31;
   return result
 }
 function movePieces(positions){
  data.pieces.forEach((ob,i)=>{
   let [x,z]=data.at(positions[i]);ob.x=x;ob.z=z;
   let high=data.landHeight(x,z);
   // Keep a rigid base above either shore of a step in the terrain.
   for(let j=0;j<12;j++)high=max(high,data.landHeight(x+.84*ob.scale*cos(j*.5236),z+.84*ob.scale*sin(j*.5236)));
   ob.y=high+.006
  });
  for(const layer of batches){
   if(!layer.details)continue;
   const cut=layer.details.filter(d=>data.pieces.some(o=>hypot(o.x-d.x,o.z-d.z)<o.scale*.925+d.r));
   const key=cut.map(d=>d.start).join(',');
   if((layer.removed||'')===key)continue;
   const buf=new Uint16Array(layer.indices.length);
   let end=0,next=0;
   for(const d of cut){
    buf.set(layer.indices.subarray(end,d.start),next);next+=d.start-end;end=d.end
   }
   buf.set(layer.indices.subarray(end),next);layer.length=next+buf.length-end;
   layer.removed=key;
   G.bindBuffer(G.ELEMENT_ARRAY_BUFFER,layer.i);G.bufferSubData(G.ELEMENT_ARRAY_BUFFER,0,buf.subarray(0,layer.length))
  }
  shadowDirty=true
 }
 // Allocate once per actual viewport size. Hovering and navigation never
 // change resolution, noise frequency or stroke width.
 const maxSide=min(4096,G.getParameter(G.MAX_TEXTURE_SIZE),G.getParameter(G.MAX_RENDERBUFFER_SIZE));
 // Reuse the scene clock and camera. Keep motes above the miniatures.
 let motes;
 function dust(night){
   if(!night){if(motes){motes.remove();motes=null}return}
   if(!motes){
     motes=document.createElement('div');
     motes.setAttribute('aria-hidden','true');
     motes.style.cssText='position:absolute;inset:0;overflow:hidden;pointer-events:none';
     for(let i=0;i<36;i++){
       const dot=document.createElement('i');
       dot.style.cssText='position:absolute;left:0;top:0;width:3px;height:3px;border-radius:50%;background:#fffef0;box-shadow:0 0 4px #c9ebff';
       motes.append(dot)
     }
     canvas.after(motes)
   }
   for(let i=0;i<36;i++){
     const phase=(clock*(.018+.002*(i%6))+(i*13%37)/37)%1;
     const y=2.55+phase*5.6,a=i*2.4,r=.27*sqrt((i*17%36)/36);
     const x=(r*cos(a)-.17)*data.U+.92*y+.18*sin(clock*.42+i);
     const z=(r*sin(a)-.06)*data.L+.42*y+.13*cos(clock*.31+i);
     const [px,py,d]=project(x,y,z),style=motes.children[i].style;
     style.opacity=d>1?(.74*sin(phase*3.14159)*(.88+.12*sin(clock*.67+i))).toFixed(2):'0';
     const size=min(1.35,max(.48,focal/max(d,1)*(.011+.0027*(i%4))));
     style.transform='translate('+px.toFixed(2)+'px,'+py.toFixed(2)+'px) scale('+size.toFixed(2)+')'
   }
 }
 let clock=0,tiles=[];
 function render(night,elapsed=0,partial=elapsed>0){
   clock+=elapsed;dust(night);
   
   ratio=min(max(1.63,devicePixelRatio||1),2,maxSide/max(w,h),sqrt(3160000/(w*h)));
   const width=Math.round(w*ratio),height=Math.round(h*ratio);
   if(canvas.width!==width||canvas.height!==height||!screen.ready){
    canvas.width=width;canvas.height=height;screen.size(width,height);screen.ready=true
   }
   const u=solid.u;
   G.useProgram(solid.pg);G.enable(G.DEPTH_TEST);
   if(night)G.uniform3f(u('moonEye'),aimX+az*cp*dist,.31+sp*dist,aimZ+ax*cp*dist);
   G.uniform2f(u('mapInv'),1/data.U,1/data.L);
   G.uniform4f(u('target'),ax,az,cp,sp);G.uniform3f(u('aim'),aimX,.31,aimZ);
   const fire=data.props[1];
   function draw(sun){
    G.bindFramebuffer(G.FRAMEBUFFER,sun?light.fb:screen.fb);
    G.viewport(0,0,sun?shadowSize:width,sun?shadowSize:height);
    G.activeTexture(G.TEXTURE0);G.bindTexture(G.TEXTURE_2D,sun?null:light.tex);
    G.uniform4f(u('optics'),2*focal/w,2*focal/h,dist,+sun);
    G.clearColor(.16,.105,.17,0);G.clear(G.COLOR_BUFFER_BIT|G.DEPTH_BUFFER_BIT);
    for(let k=0;k<4;k++)G.enableVertexAttribArray(k);
    batches.forEach((o,i)=>{
      if(partial&&!region.ids.has(o.id))return;
      G.uniform2f(u('motion'),clock,o.id==='piece0'?1:o.id==='piece1'?5:o.id==='piece2'?6:o.id==='ship'?2:o.id==='censer'?3:o.id==='rivers'?4:0);
      G.uniform4f(u('origin'),o.x,o.y+o.yoffset,o.z,o.scale);
      G.uniform4f(u('spin'),cos(o.yaw),sin(o.yaw),(i+1)*.032,0);
      G.uniform4f(u('opts'),+night,fire.z,i+1,fire.x);
      G.bindBuffer(G.ARRAY_BUFFER,o.v);G.bindBuffer(G.ELEMENT_ARRAY_BUFFER,o.i);
      for(let k=0;k<4;k++)G.vertexAttribPointer(k,k===3?1:3,G.FLOAT,false,40,k*12);
      G.drawElements(G.TRIANGLES,o.length,G.UNSIGNED_SHORT,0)
    })
   }
   let region;
   if(!partial){
    if(shadowDirty){draw(true);shadowDirty=false}
    tiles=null
   }else if(!tiles){
    // Project idle bounds once after the camera stops, never during a drag.
    // Limit idle drawing to the small animated parts of the current view.
    const bounds=batches.map(o=>[o,projectBox(o)]);
    tiles=[];
    for(const [ob,b] of bounds){
      if(!['piece0','piece1','piece2','ship','censer','rivers'].includes(ob.id))continue;
      let {x1,x2,y1,y2}=b;
      if(ob.id==='piece1'||ob.id==='piece2'){
        const ears=ob.id==='piece1';
        const box=projectBox({...ob,lo:ears?[-.89,1.61,-.24]:[-.34,.89,.67],hi:ears?[.63,2.35,.53]:[.07,1.54,1.12]});
        ({x1,x2,y1,y2}=box)
      }
      if(ob.id==='rivers'){
        const points=[];
        for(const xx of [-.38,.99])for(const zz of [-.49,1])points.push(project(xx*data.U,.3,zz*data.L));
        x1=min(...points.map(p=>p[0]));x2=max(...points.map(p=>p[0]));
        y1=min(...points.map(p=>p[1]));y2=max(...points.map(p=>p[1]));
      }
      if(ob.id==='censer'){
       const a=project(ob.x,ob.y+2*ob.scale,ob.z),b=project(ob.x,ob.y+3.75*ob.scale,ob.z),pad=focal/max(1,b[2])*1.15;
       x1=min(a[0],b[0])-pad;x2=max(a[0],b[0])+pad;
       y1=min(a[1],b[1])-pad;y2=max(a[1],b[1])+pad
      }
      const m=14+.16*focal/dist;
      x1=max(0,x1-m);x2=min(w,x2+m);y1=max(0,y1-m);y2=min(h,y2+m);
      if(x1>=x2||y1>=y2)continue;
      const ids=new Set(['table','mat',ob.id]);
      for(const [o,b] of bounds)if(b.x1<x2+m&&b.x2>x1-m&&b.y1<y2+m&&b.y2>y1-m)ids.add(o.id);
      tiles.push({id:ob.id,ids,box:[Math.floor(x1*ratio),Math.floor((h-y2)*ratio),Math.ceil((x2-x1)*ratio)+1,Math.ceil((y2-y1)*ratio)+1]})
    }
   }
   if(partial)G.enable(G.SCISSOR_TEST);
   for(region of partial?tiles:[null]){
    if(region){
     // Include a final rest frame after each gesture.
     if(region.id==='piece1' && (clock+5.4)%7>1.5)continue;
     if(region.id==='piece2' && clock%4.8>2.65)continue;
     let [x,y,w,h]=region.box;
     G.scissor(x-8,y-8,w+16,h+16);
     G.useProgram(solid.pg);G.enable(G.DEPTH_TEST)
    }
   draw(false);
   G.useProgram(ink.pg);G.disable(G.DEPTH_TEST);
   G.bindFramebuffer(G.FRAMEBUFFER,null);G.bindTexture(G.TEXTURE_2D,screen.tex);
   G.bindBuffer(G.ARRAY_BUFFER,quad);G.vertexAttribPointer(0,2,G.FLOAT,false,0,0);
   for(let i=1;i<4;i++)G.disableVertexAttribArray(i);
   G.uniform2f(ink.u('texel'),1/width,1/height);
   G.uniform1f(ink.u('weight'),min(6.1,max(.89*ratio,scalePx*.029*ratio*sqrt((portrait?59:41)/dist))));
   if(region)G.scissor(...region.box);
   G.drawArrays(G.TRIANGLE_STRIP,0,4)
   }
   if(partial)G.disable(G.SCISSOR_TEST)
 }
 rebuild(portrait);
 return {canvas,get data(){return data},rebuild,render,update,project,projectBox,unproject,pick,movePieces,invalidate(){shadowDirty=true},scaleAt(p){return focal/max(.01,p[2])}}
}
