// Geometry is made once in local coordinates. Every batch is a small indexed mesh.
function buildAtlas(tall){
 const W=tall?11:20,D=tall?24:15.2,U=tall?4.63:7.06,L=tall?7.25:4.8;
 const batches=[],props=[],pieces=[];
 let details=[];
 const {sqrt,abs,hypot,atan2,min,max,pow}=Math;
 let seed=1945,rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const PI=Math.PI,{cos,sin}=Math;
 const rgb=s=>[0,2,4].map(i=>parseInt(s.slice(i,i+2),16)/255);
 const palette={gold:'ffbc22',bright:'ffdf62',dark:'180f10',walnut:'d5582a',red:'fa2c1f',black:'170e0c',teal:'9edc60',jade:'89dda0',snow:'fffdf5',tile:'343146',blue:'85c6ee',cream:'fff1bf',fire:'ffbd29'};
 const colors=Object.fromEntries(Object.entries(palette).map(([k,v])=>[k,rgb(v)]));
 let V=[],I=[],c,m;
 function material(color,gloss=.22){c=typeof color==='string'?(colors[color]||rgb(color)):color;m=gloss}
 function vert(p,n){V.push(...p,...n,...c,m);return V.length/10-1}
 function diff(a,b){return a.map((x,i)=>x-b[i])}
 function normal(a,b,d){
  const [x,y,z]=diff(b,a),[u,v,w]=diff(d,a),r=[y*w-z*v,z*u-x*w,x*v-y*u],q=Math.hypot(...r)||1;
  return r.map(t=>t/q)
 }
 function face(a,b,d,e){
   const n=normal(a,b,d),i=vert(a,n);vert(b,n);vert(d,n);I.push(i,i+1,i+2);
   if(e){vert(e,n);I.push(i,i+2,i+3)}
 }
 function box(x,y,z,w,h,d,col,shine=.21){
  material(col,shine);
  const p=[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]].map(([a,b,c])=>[x+w*a/2,y+b*h/2,z+d*c/2]);
  for(const sides of [[4,5,6,7],[1,0,3,2],[0,4,7,3],[5,1,2,6],[3,7,6,2],[0,1,5,4]])face(...sides.map(i=>p[i]))
 }
 function lathe(x,z,profile,col,shine=.3,n=48){
  material(col,shine);
  for(let k=1;k<profile.length;k++){
   const [r0,y0]=profile[k-1],[r1,y1]=profile[k],len=Math.hypot(r1-r0,y1-y0)||1;
   for(let j=0;j<=n;j++){
    const a=2*PI*j/n,D=cos(a),E=sin(a),N=[D*(y1-y0)/len,(r0-r1)/len,E*(y1-y0)/len];
    const i=vert([x+D*r0,y0,z+E*r0],N);vert([x+D*r1,y1,z+E*r1],N);
    if(j)I.push(i-2,i-1,i,i,i-1,i+1)
   }
  }
 }
 function orb(x,y,z,w,h,d,color,shine=.45,segments=12){
  material(color,shine);
  const rows=segments>=16?12:6;for(let j=0;j<=rows;j++){
   const a=PI*j/rows;
   for(let k=0;k<=segments;k++){
    const u=sin(a)*cos(k*2*PI/segments),v=-cos(a),r=sin(a)*sin(k*2*PI/segments);
    const i=vert([x+u*w,y+v*h,z+r*d],[u/w,v/h,r/d]),s=segments+1;
    if(j&&k)I.push(i-1,i-s-1,i,i-s,i,i-s-1)
   }
  }
 }
 function base(col){
  const baseStart=V.length;

  lathe(0,0,[[.92,0],[.975,.055],[.975,.14],[.967,.196],[.912,.24],[0,.24]],'dark',.1,64);
  lathe(0,0,[[.966,.039],[.983,.052],[.983,.149],[.966,.178]],'gold',.32,64);
  lathe(0,0,[[.935,.222],[.925,.26],[0,.26]],col,.23,64);
  for(let j=baseStart+9;j<V.length;j+=10)V[j]=7;
 }
 function transform(start,t,f){
  for(let i=start;i<V.length;i+=10){
   const p=f(...V.slice(i,i+3)),n=f(...V.slice(i+3,i+6));
   for(let k=0;k<3;k++){V[i+k]=p[k]+t[k];V[i+3+k]=n[k]}
  }
 }
 function dog(){sculpture(-1)}
 function sculpture(index){
  base(['teal','walnut','blue'][index+1]);
  const [count,data,parts,runs,lo,step]=clayMeshes[index+1],str=atob(data),b=new Uint8Array(str.length);
  for(let i=0;i<b.length;i++)b[i]=str.charCodeAt(i);
  const start=V.length,v=start/10;
  // Seven bytes per vertex, with 12-bit coordinates and octahedral normals.
  let run=0;
  for(let i=0;i<count;i++){
   const j=i*7,h=b[j+3];
   const x=lo[0]+step[0]*(b[j]+256*(h&15)),y=lo[1]+step[1]*(b[j+1]+256*(h>>4)),z=lo[2]+step[2]*(b[j+2]+256*b[j+4]);
   let nx=b[j+5]/127.5-1,ny=b[j+6]/127.5-1,nz=1-abs(nx)-abs(ny);
   if(nz<0){const a=nx;nx=(1-abs(ny))*Math.sign(a);ny=(1-abs(a))*Math.sign(ny)}
   const inv=1/hypot(nx,ny,nz);
   if(index<0){
    if(i===0||i===1873)material(rgb('fff7e9'),.06);
    if(i===1552)material(rgb('fb8455'),.06);
    if(i===1696)material('black',-1);
    if(i===2730)material('red',.08);
   }else if(run<runs.length&&runs[run][0]===i){
    const col=runs[run++][1];material([(col>>16)/255,((col>>8)&255)/255,(col&255)/255],2);
   }
   V.push(x,y,z,nx*inv,ny*inv,nz*inv,...c,m);
  }
  for(const [first,end,code] of parts)for(let j=first;j<end;j++)V[(v+j)*10+9]=code;
  // Triangle codes 0–2 reuse an edge. Code 3 supplies three new indices.
  let pos=count*7,last=v;
  function readIndex(){
   let d=0,shift=0,t;
   do{t=b[pos++];d|=(t&127)<<shift;shift+=7}while(t&128);
   return last+=(d>>>1)^-(d&1)
  }
  while(pos<b.length){
   const edge=b[pos++],prev=I.length-3;
   if(edge===3)I.push(readIndex(),readIndex(),readIndex());
   else I.push(I[prev+(edge+1)%3],I[prev+edge],readIndex())
  }
  if(index<0){
   const a=-.4;
   transform(start,[0,1.134,-.213],(x,y,z)=>[x*.95,.95*(cos(a)*y-sin(a)*z),.95*(sin(a)*y+cos(a)*z)])
  }
 }
 function mesh(id,x=0,y=0,z=0,yaw=0,scale=1){
   if(!I.length)return;
   const obj={id,x,y,z,yaw,scale,geometry:new Float32Array(V),indices:new Uint32Array(I)};
   if(details.length){obj.details=details;details=[]}
   batches.push(obj);V=[];I=[];
   return obj
 }
 function part(x,y,z,ax,ay,az,fn){
   const start=V.length;fn();
   transform(start,[x,y,z],(a,b,c)=>{
    const v=b*cos(ax)-c*sin(ax),w=b*sin(ax)+c*cos(ax),u=a*cos(ay)+w*sin(ay);
    return [u*cos(az)-v*sin(az),v*cos(az)+u*sin(az),w*cos(ay)-a*sin(ay)]
   })
 }
 const dot=(x,y,z,r,col,sh=.12)=>orb(x,y,z,r,r,r,col,sh,16);
 function beam(a,b,r,col,r2=r,n=12){
   const [dx,dy,dz]=diff(b,a),len=hypot(dx,dy,dz);
   if(len<1e-5)return;
   part(...a,atan2(hypot(dx,dz),dy),atan2(dx,dz),0,()=>lathe(0,0,[[0,0],[r,0],[r2,len],[0,len]],col,.1,n))
 }
 function stroke(pts,r,col,end=true){
   // Continuous tube, with a shared ring at each joint.
   material(col,.09);
   const n=7;
   let ref=null,prior;
   for(let i=0;i<pts.length;i++){
     const p=pts[i],t=diff(pts[Math.min(i+1,pts.length-1)],pts[Math.max(0,i-1)]);
     const norm=v=>{let q=hypot(...v)||1;return v.map(k=>k/q)};
     const cross=([a,b,c],[u,v,w])=>[b*w-c*v,c*u-a*w,a*v-b*u];
     if(!ref)ref=abs(t[1])>abs(t[0])+abs(t[2])?[1,0,0]:[0,1,0];
     let a=norm(cross(ref,t)),b=norm(cross(t,a));
     ref=b;
     const idx=V.length/10;
     for(let j=0;j<n;j++){
       const u=2*PI*j/n,d=a.map((v,k)=>v*cos(u)+b[k]*sin(u));
       vert(p.map((v,k)=>v+r*d[k]),d);
       if(i){let k=(j+1)%n;I.push(prior+j,idx+j,idx+k,prior+j,idx+k,prior+k)}
     }
     prior=idx
   }
   if(end)for(const p of [pts[0],pts[pts.length-1]])orb(...p,r,r,r,col,.12,6)
 }
 function oval(x,y,z,w,h,d,col,sh=.12,n=20){orb(x,y,z,w,h,d,col,sh,n)}
 function edgeLoop(points,lo,hi,col){
   material(col);
   points.forEach(([x,z],i)=>{
    let [u,v]=points[(i+1)%points.length];
    face([u,lo,v],[x,lo,z],[x,hi,z],[u,hi,v])
   })
 }
 // Ear clipping for the irregular coastline and cut-paper layers.
 function cap(points,y,col){
  material(col);
  const cross=([x,z],[u,v],[a,b])=>(u-x)*(b-z)-(v-z)*(a-x);
  const q=points.slice(),area=q.reduce((a,[x,z],i)=>a+x*q[(i+1)%q.length][1]-z*q[(i+1)%q.length][0],0);
  if(area<0)q.reverse();
  while(q.length>2){
   let ok=false;
   for(let i=0;i<q.length;i++){
    const a=q[(i+q.length-1)%q.length],b=q[i],c=q[(i+1)%q.length];
    if(cross(a,b,c)<-1e-7)continue;
    if(q.some(p=>p!==a&&p!==b&&p!==c&&cross(a,b,p)>1e-7&&cross(b,c,p)>1e-7&&cross(c,a,p)>1e-7))continue;
    face([a[0],y,a[1]],[c[0],y,c[1]],[b[0],y,b[1]]);
    q.splice(i,1);ok=true;break
   }
   if(!ok)break
  }
 }
 function slab(x,y,z,w,h,d,r,col,trim=0){
   const ring=(inset=0)=>{
    let P=[];
    for(let k=0;k<4;k++){
     let vx=k===0||k===3?1:-1,vz=k<2?1:-1;
     for(let j=0;j<=6;j++){
      let a=(k+j/6)*PI/2;
      P.push([x+(w/2-r)*vx+(r-inset)*cos(a),z+(d/2-r)*vz+(r-inset)*sin(a)])
     }
    }
    return P
   };
   const P=ring(),Q=trim?ring(trim):P;
   edgeLoop(P,y,y+h-trim,col);
   material(col);
   if(trim)P.forEach(([u,v],i)=>{
    const j=(i+1)%P.length;
    face([u,y+h-trim,v],[Q[i][0],y+h,Q[i][1]],[Q[j][0],y+h,Q[j][1]],[P[j][0],y+h-trim,P[j][1]])
   });
   cap(Q,y+h,col)
 }
 const red='ed3825',pink='ff9c9b',milk='fff5da',ink='1b1014',black='100e11',white='fffdf5',gold='ffc832',turq='78d9ec',leaf='82c751';
 function eyes(x,y,z,r,tilt=.44,mis=.1,look=.2){
   for(const side of [-1,1]){
    const d=side*r;
    oval(x+d*.94,y+d*mis,z,r*1.10,r*1.12,r*1.04,black,-1);
    oval(x+d*.955,y+d*mis+.244*r,z+.216*r,r*.955,r*.986,r*.99,white,-1);
    dot(x+d*.89+look*r,y+d*mis+(.244+sin(tilt)*.925)*r,z+(.228+cos(tilt)*.925)*r,r*.198,black,-1)
   }
 }
 function table(){
  // A low writing table, with layered edges, aprons, four turned feet and gold inlay.
  const w=W+2.3,d=D+2.6;
  slab(0,-4.05,0,300,.2,300,1,'94543c');
  for(let i=-36;i<=36;i++)box(0,-3.845,2.5*i,120,.021,.045,'753c32');
  slab(0,-3.84,0,w+4.6,.053,d+4.5,1.2,'25454c');
  slab(0,-3.78,0,w+4.1,.022,d+4,1,'fbb05e');
  slab(0,-3.75,0,w+3.9,.022,d+3.8,.9,'33716f');
  for(const i of [-1,1]){
   box(0,-1.11,i*(d/2-1.07),w-2.1,1.14,.5,'8d351f');
   box(i*(w/2-1.07),-1.11,0,.5,1.14,d-2.1,'8d351f');
   for(const j of [-1,1]){
    const x=i*(w/2-1.14),z=j*(d/2-1.14);
    lathe(x,z,[[.42,-3.86],[.51,-3.65],[.36,-3.5],[.29,-2.3],[.5,-2],[.51,-1.47],[.74,-1.36],[.64,-.64]],'ae4524',.18,10);
    lathe(x,z,[[.47,-2.1],[.53,-2.01],[.54,-1.91]],gold,.35,10);
    lathe(x,z,[[.52,-3.69],[.52,-3.55]],'f7a731',.32,10)
   }
   box(0,-1.35,i*(d/2-.804),w-2,.096,.036,'ffc949');
   box(i*(w/2-.804),-1.35,0,.04,.096,d-2,'ffc949')
  }
  slab(0,-.86,0,w-.24,.48,d-.24,.69,'a33a21',.09);
  slab(0,-.54,0,w-.04,.135,d-.04,.72,'ffb34c',.04);
  slab(0,-.421,0,w,.421,d,.75,'e58143',.115);
  // Bent tapered strokes echo the original brush-drawn wood grain.
  for(let i=0;i<125;i++){
    const x=(rand()-.5)*(w-3.3),z=(rand()-.5)*(d-.7);
    if(abs(x)<U+.45&&abs(z)<L+.48)continue;
    const len=.16+rand()*1.7;
    oval(x,.006,z,len*.64,.018,.020+rand()*.034,i%5?'a34628':'fea255',.07,12);
    if(i%5===0)oval(x-.09,.008,z+.087,len*.34,.012,.022,'a94529',.07,10);
  }
  // Gold inlay follows the rail. A stepped return echoes the paper corners.
  for(const side of [-1,1]){
    const rx=w*.5-.33,rz=d*.5-.33;
    box(0,.009,side*rz,w-2.29,.015,.043,'fdb65d');
    box(side*rx,.009,0,.043,.015,d-2.29,'fdb65d');
    for(const j of [-1,1]){
     const key=[[.83,0],[.46,0],[.46,.36],[.11,.36],[.11,.11],[.65,.11],[.65,.62],[0,.62],[0,.83]];
     stroke(key.map(([u,v])=>[side*(rx-u),.018,j*(rz-v)]),.024,'fdc178',false)
    }
  }
  // Fallen plum petals lie on the wood with a small curl at one end.
  const petals=tall?[[-4.67,-7.98,.35],[-4.25,-7.87,-.31],[1.96,-10.22,.8],[4.82,8.9,-.5],[-2.27,9.9,.5]]:[[-8.83,-3.69,-.9],[-9.22,-3.26,.7],[-6.97,-6.52,.6],[-3.76,-6.09,-.84],[-8.36,2.65,1.11],[-8.87,2.91,-.21],[5.67,6.43,.6],[6.12,6.15,-.89]];
  for(const [x,z,a] of petals)part(x,.039,z,.085,a,.07,()=>{
    oval(0,0,0,.176,.038,.106,'ffaaa1',.08,14);
    oval(.092,.031,.012,.075,.014,.046,'ffd3af',.1,12)
  });
  for(const k of [-1,1]){
   const a=w/2+1.71,b=d/2+1.68;
   box(0,-3.71,k*b,2*a,.026,.08,'e5a749');
   box(k*a,-3.71,0,.08,.026,2*b,'e5a749');
   for(let j=-5;j<=5;j++)part(j*a/6,-3.696,k*b,0,PI/4,0,()=>box(0,0,0,.31,.035,.31,'f7c165'))
  }
  mesh('table')
 }
 const coords=([x,z])=>[(x*.02-1)*U,(z*.02-1)*L];
 const at=([x,z])=>[W*(x*.01-.5),D*(z*.01-.5)];
 const mapPos=([x,z],y)=>[(x*.02-1)*U,y,(z*.02-1)*L];
 function mat(){
   slab(0,.005,0,2*U+1.68,.065,2*L+1.66,.25,'a01515',.041);
   slab(0,.07,0,2*U+1.52,.02,2*L+1.51,.23,'ee2822');
   const cloud=(x,z,angle)=>part(x,.095,z,0,angle,0,()=>{
    for(const [u,v,r] of [[-.29,0,.185],[.24,-.02,.20],[-.03,-.052,.235]])oval(u,0,v,r,.025,r*.72,'ffd655',.02,14);
    oval(0,0,.07,.55,.02,.06,'ffce3c');
    stroke([[-.15,.029,.006],[-.07,.029,-.068],[.013,.029,-.048],[.023,.029,.012]],.027,'e43728')
   });
   for(let sign of [-1,1]){
    for(let k=-2;k<=2;k++)cloud(k*U*.418,sign*(L+.594),sign===1?0:PI);
    for(let k=-1;k<=1;k++)cloud(sign*(U+.595),k*L*.68,sign*PI/2)
   }
   slab(0,.095,0,2*U+.72,.115,2*L+.68,.13,'ffebbc',.038);
   slab(0,.21,0,2*U+.18,.032,2*L+.16,.08,'291c18');
   slab(0,.235,0,U*2,.032,L*2,.059,turq);
   for(let i of [-1,1])for(let j of [-1,1]) {
    let x=i*(U+.02),z=j*(L+.02);
    for(let k of [0,.11]){
      box(x+i*k,.224,z+j*.056,.036,.036,.54,ink);
      box(x+i*.056,.224,z+j*k,.54,.036,.036,ink)
    }
   }
   mesh('mat')
 }
 const coast=[[100,14],[95,15],[96,19],[91,22],[86,23],[82,27],[84,30],[78,32],[79,36],[74,38],[71,42],[67,41],[64,45],[61,45],[58,50],[54,51],[55,54],[49,56],[47,61],[43,62],[45,66],[41,68],[42,73],[38,75],[37,80],[32,82],[31,87],[27,88],[28,92],[25,93],[24,100]];
 const division=[[43,0],[42,6],[47,8],[45,12],[48,14],[46,18],[52,20],[51,26],[55,29],[53,36],[57,39],[57,43],[60,44],[61,45]];
 const south=[[0,56],[5,55],[9,58],[13,57],[18,61],[22,60],[26,63],[31,61],[36,63],[39,62],[43,62]];
 const shapes=[[[0,0],...division,...coast.slice(14,20),...south.slice(0,-1).reverse()],[[43,0],[100,0],...coast.slice(0,13),...division.slice(1).reverse()], [...south,...coast.slice(20),[0,100]]];
 function within(points,x,z){
   let inside=false;
   for(let i=0,j=points.length-1;i<points.length;j=i++){
     const [a,b]=points[i],[u,v]=points[j];
     if((b>z)!=(v>z)&&x<(u-a)*(z-b)/(v-b)+a)inside=!inside
   }
   return inside
 }
 const level=[.38,.426,.358];
 function landHeight(x,z){
   const k=shapes.findIndex(q=>within(q,50*(1+x/U),50*(1+z/L)));
   return k<0?.267:level[k]
 }
 // Save index ranges to clear small scenery under any custom placement.
 function detail(x,z,r,start){details.push({x,z,r,start,end:I.length})}
 function terrain(){
   const colors=['b9e76c','afbffe','ffbb51'];
   shapes.forEach((P,i)=>{
    const pts=P.map(coords);edgeLoop(pts,.258,level[i],['76ad4e','7d8ee2','e4843e'][i]);cap(pts,level[i],colors[i]);
    mesh('land'+i)
   });
   // Boxed river bed on top of the cut land. Low, smooth crescent bends.
   const river=[[23,9],[27,14],[24,18],[25,21],[28,24],[27,28],[20,30],[18,34],[19,41],[16,46],[20,50],[29,50],[34,52],[33,56],[38,58],[41,60],[43,62],[46,63],[48,65]];
   function curve(pts){
    let T=[];
    for(let i=0;i<pts.length-1;i++){
     const a=pts[Math.max(0,i-1)],b=pts[i],c=pts[i+1],d=pts[Math.min(pts.length-1,i+2)];
     for(let k=0;k<6;k++){let r=k/6;T.push(b.map((v,j)=>v+.5*r*(c[j]-a[j]+r*(2*a[j]-5*v+4*c[j]-d[j]+r*(3*v-a[j]-3*c[j]+d[j])))))}
    }
    return T.concat([pts.at(-1)])
   }
   let prev;
   const bends=curve(river.map(coords));
   bends.forEach(([x,z],i)=>{
    const [a,b]=bends[Math.max(0,i-1)],[c,d]=bends[Math.min(i+1,bends.length-1)],r=.099*min(1,.21+i*.12)/hypot(c-a,b-d);
    let y=.399-.119*max(0,(i-95)/7),P=[x+(b-d)*r,y,z+(c-a)*r],Q=[2*x-P[0],y,2*z-P[2]];
    material('75dbed',-1);if(prev)face(prev[0],P,Q,prev[1]);prev=[P,Q]
   });
   for(const [x,z,r] of [[90,32,.24],[86,35,.13],[95,41,.35],[66,54,.19],[60,57,.25],[87,77,.26],[83,79,.12],[76,85,.32],[89,91,.26],[53,78,.21],[38,95,.16],[92,62,.12],[82,88,.14]]){
    const [u,v]=coords([x,z]),start=I.length;oval(u,.31,v,r*1.37,.09,r,'ffe294');oval(u,.389,v,r,.133,r*.7,'90ca4a');detail(u,v,r*1.09,start)
   }
   for(const [u,v] of [[46,88],[56,72],[59,94],[74,53],[94,53],[80,69],[64,81],[85,48],[94,83],[72,93],[50,64],[34,90],[87,29],[74,75]]){
    const [x,z]=coords([u,v]);
    for(let k=0;k<2;k++){
     let pts=Array.from({length:13},(_,i)=>[x+(i-6)*.061*(1-.41*k)+k*.102,.276,z+.04*sin(i*.93)+k*.154]);
     stroke(pts,k?.023:.034,'effffd')
    }
   }
   mesh('rivers')
 }
 function mountain(x,z,r,h,tone){
   const rows=4,n=11,rings=[],start=I.length;
   for(let j=0;j<rows;j++){
    let ps=[];
    for(let k=0;k<n;k++){
     const a=k*2*PI/n,R=r*(1-.31*j)*(rand()*.2+.9);
     ps.push([x+R*cos(a)+.09*r*j,.26+h*[0,.45,.78,1][j]+(j===2?(k%2?.049:-.067):0),z+.72*R*sin(a)])
    }
    rings.push(ps)
   }
   for(let j=0;j<rows-1;j++)for(let k=0;k<n;k++){
    let m=(k+1)%n;material(j===2?white:tone);
    face(rings[j][k],rings[j+1][k],rings[j+1][m],rings[j][m])
   }
   material(white);for(let i=1;i<n-1;i++)face(rings[3][0],rings[3][i+1],rings[3][i]);
   detail(x,z,.81*r,start)
 }
 function grove(u,v,scale,fall=false){
   const [x,z]=coords([u,v]),start=I.length;
   for(let i=-1;i<=1;i++){
    let r=scale*(i===0?1:.72),a=x+i*.34*scale,b=z+abs(i)*.137*scale,h=landHeight(a,b);
    beam([a,h-.03,b],[a,h+r*.34,b],.065*r,'663620',.04*r);
    for(let k=-1;k<=1;k++)oval(a+k*r*.116,h+r*(k?.34:.435),b,.15*r,r*(k?.13:.15),r*.139,fall?k?'ff7936':'ef4020':k?'438b45':'5da842',0,10)
   }
   detail(x,z,.35*scale,start)
 }
 function eaves(w,y,col,flair=.3){
  for(let i=0;i<4;i++)part(0,y,0,0,i*PI/2,0,()=>{
   const pos=(u,v,b=0)=>[u*v*w,w*(flair*(1-v)**2+.16*u**4*v**5+b),v*w*.9999];
   for(let j=0;j<10;j++){
    const a=j/5-1,b=(j+1)/5-1;
    material(col);
    for(let k=0;k<4;k++){
     const v=1-k*.25,q=v-.25;
     face(pos(a,v),pos(b,v),pos(b,q),pos(a,q))
    }
    face(pos(a,1,-.116),pos(b,1,-.116),pos(b,1),pos(a,1));
    face(pos(b,1,-.116),pos(a,1,-.116),[0,-.11*w,0])
   }
  })
 }
 function temple(x,z,size,count){
   const [u,v]=coords([x,z]),start=I.length;
   for(let i=0;i<count;i++){
    let y=.35+i*.412*size,r=(1-i*.16)*size;
    part(u,y,v,0,-.21,0,()=>{
     box(0,.179*size,0,.56*r,.45*size,.56*r,'ff4421');
     box(0,.13*size,.281*r,.18*r,.26*size,.025,ink);
     box(0,.287*size,0,.62*r,.066*size,.62*r,gold);
     for(const side of [-1,1]){
      box(.195*side*r,.192*size,.285*r,.075*r,.096*size,.024,'ffbc46');
      box(.286*side*r,.192*size,0,.021,.104*size,.157*r,'ffbc46')
     }
     eaves(.438*r,.429*size,'4e3c43',.57);
     if(i===count-1){
      beam([0,.595*size,0],[0,.835*size,0],.066*size,gold,.012*size);
      dot(0,.715*size,0,.068*size,gold)
     }
    })
   }
   detail(u,v,.39*size,start)
 }
 function landmarks(){
  for(const [u,v,r,h] of [[5,14,.45,.63],[10,11,.83,1.1],[15,12,.49,.73],[19,10,.67,1.33],[23,8,.47,.65],[32,11,.59,.77],[38,10,.71,.98],[55,11,.6,.82],[61,12,.72,1.16],[73,10,.58,.97],[78,11,.69,.86],[91,11,.49,.78],[5,33,.54,.71],[9,31,.49,.98],[6,67,.38,.55],[11,66,.46,.61],[6,90,.43,.72],[13,92,.48,.6],[20,91,.41,.88],[54,33,.48,.68],[85,24,.38,.6]]){
   const [x,z]=coords([u,v]);mountain(x,z,r*(tall?.72:1),h*(tall?.72:1),v>60?'e58f43':u>45?'849adf':'64b76b')
  }
  for(const [u,v,r] of [[5,22,.8],[22,16,.7],[36,20,.87],[47,51,.87],[82,19,.66],[12,54,.81],[6,77,.82],[29,86,.66],[72,39,.74],[15,32,.56]])grove(u,v,r,v>60);
  temple(9,43,1.06,3);temple(31,56,.76,1);temple(34,76,.68,2);temple(88,17,.55,2);
  mesh('peaks')
 }
 function tea(){
   const blue='24589a',jade='97d8d7',ivory='fff8eb';
   lathe(0,0,[[0,.025],[.54,.025],[1.08,.14],[1.13,.21],[1.06,.24],[.52,.15],[0,.15]],ivory,.33,48);
   lathe(0,0,[[1.115,.176],[1.137,.21],[1.104,.235]],blue);
   lathe(0,0,[[.42,.14],[.435,.31],[.61,.405],[.85,.91],[.995,1.13],[.982,1.19],[.92,1.19],[.79,.905],[0,.67]],ivory,.3,48);
   lathe(0,0,[[.438,.19],[.44,.27]],blue);
   lathe(0,0,[[.966,1.08],[1.004,1.135],[.986,1.19],[.942,1.19]],blue);
   for(let j=0;j<10;j++)part(0,0,0,0,j*PI/5,0,()=>{
    for(let i=0;i<5;i++){
     const a=i*PI*2/5;
     oval(.10*cos(a),.744+.102*sin(a),.782+.05*sin(a),.075,.075,.038,blue,.14,8)
    }
    dot(0,.744,.795,.045,gold)
   });
   part(.055,1.15,.045,0,0,-.066,()=>{
    lathe(0,0,[[0,-.052],[.864,-.052],[.902,.045],[.71,.123],[.505,.225],[.246,.26],[0,.26]],jade,.32);
    lathe(0,0,[[.885,.014],[.905,.047],[.816,.086]],blue);
    lathe(0,0,[[.215,.245],[.159,.356],[.292,.515],[.28,.569],[.212,.569],[.126,.42],[0,.411]],ivory);
    lathe(0,0,[[.277,.498],[.299,.537],[.289,.569],[.213,.57]],blue)
   })
 }
 function study(){
  const X=W/2+6.6,Z=D/2+6.6,wood='632938',rim='b95634';
  // Folding landscape screen with lacquered frames.
  for(let j=-3;j<=3;j++){
   const a=(j%2?.24:-.24),w=4.15;
   part(j*4.03,-3.84,-Z-1.6,0,a,0,()=>{
    box(0,3.79,0,w,7.58,.21,wood);
    box(0,4.13,0,w-.33,6.25,.27,'ffe2a2');
    for(let k of [-1,1]){
     box(k*1.865,4.1,0,.04,6.29,.32,gold);
     box(k*1.65,.13,0,.56,.27,1.38,rim)
    }
    if(j===0)oval(.38,5.56,.159,.91,.91,.048,'f15b35');
    for(let k=0;k<3;k++){
     const x=k*1.15-1.2,h=2.4+1.32*cos(j*2+k*.73);
     oval(x,1.2+h*.49,.18+k*.05,.717,h*.5,.047,k===1?'519488':'86bba0',.05,16)
    }
    box(0,1.04,.35,3.87,.16,.09,wood);
    box(0,6.99,.18,3.76,.043,.04,rim)
   })
  }
  mesh('screen');
  for(const k of [-1,1]){
   part(k*X,-3.84,-Z+3,0,.12*k,0,()=>{
    slab(0,0,0,2.13,.4,2.13,.23,wood,.09);
    box(0,1.32,0,.35,2.37,.35,wood);
    lathe(0,0,[[.72,2.35],[1.01,2.59],[1.18,3.31],[1.18,4.43],[.94,5.07],[.68,5.26]],'ff6135',-.5,16);
    for(const y of [2.33,5.15])lathe(0,0,[[.91,y],[.91,y+.19],[0,y+.19]],wood,.1,16);
    for(let n=0;n<8;n++)part(0,0,0,0,n*PI/4,0,()=>stroke([[0,2.52,.94],[0,3.31,1.18],[0,4.43,1.18],[0,5.14,.87]],.037,'ffb739',false));
    dot(0,5.46,0,.23,gold)
   });
   part(k*(X-1),-3.84,Z-6,0,k*.24,0,()=>{
    slab(0,0,0,4.65,.46,4.33,.8,'923443',.18);
    slab(0,.35,0,4.57,.14,4.28,.8,'ffbf60',.04);
    slab(0,.45,0,4.55,.43,4.22,.79,'df5138',.22);
    for(let n=0;n<6;n++)part(0,.89,0,0,n*PI/3,0,()=>oval(.61,0,0,.48,.035,.204,'ffb250',0,10));
    dot(0,.89,0,.17,gold)
   })
  }
  mesh('furnishing');
  for(let k of [-1,1]){
   part(k*(X+1.6),-3.84,-1,0,0,0,()=>{
    lathe(0,0,[[1,0],[1.47,1.75],[1.58,1.87],[1.53,2.12],[0,2.12]],'79c8bc',.25,18);
    lathe(0,0,[[1.56,1.86],[1.59,1.99]],'235364');
    for(let j=-1;j<=1;j++){
     let a=[j*.42,2,.2*j],b=[j*1.18,7.4-j*j*1.48,.47*j];
     beam(a,b,.109,'426538');
     for(let n=0;n<5;n++){
      let u=.26+.177*n;
      part(a[0]+(b[0]-a[0])*u,2+(b[1]-2)*u,b[2]*u,0,(j*2+n)*1.936,.38,()=>oval(.89,0,0,1.19,.122,.381,n%2?'4d9760':'9ac857',.09,10))
     }
    }
   })
  }
  mesh('plants')
 }
 function censer(){
  for(const side of [-1,1])for(const j of [-1,1]){
   beam([side*.53,.115,j*.39],[side*.398,.54,j*.34],.136,'cf651a',.113,12);
   dot(side*.53,.13,j*.39,.137,'ed9320')
  }
  lathe(0,0,[[0,.2],[.55,.25],[.88,.42],[1,.73],[.958,1.05],[.865,1.2],[.85,1.31],[0,1.33]],'ffbc0e',.42);
  lathe(0,0,[[.857,1.13],[.982,1.18],[1,1.238],[.937,1.323],[.87,1.33]],'ed7912');
  lathe(0,0,[[.865,1.31],[.826,1.428],[.703,1.611],[.46,1.737],[.197,1.784],[0,1.784]],gold,.4);
  for(let i=0;i<9;i++)part(0,0,0,0,i*PI*2/9,0,()=>{
   oval(0,1.667,.59,.09,.048,.115,ink,.08,10);
   let line=Array.from({length:18},(_,j)=>{let a=j*.305,l=.02+j*.009;return [l*cos(a),.716+l*sin(a),.994-.127*(l*sin(a))**2]});
   stroke(line,.029,'9d4c1b',false)
  });
  lathe(0,0,[[.206,1.74],[.144,1.91],[.217,1.96],[.18,2.04],[0,2.04]],'f68416');
  eyes(0,1.22,.904,.264,.56,.09,-.22);
  const plume=[[0,2,0],[.086,2.19,.01],[.32,2.32,0],[.36,2.54,0],[.21,2.71,-.01],[-.046,2.79,0],[-.19,2.916,0],[-.22,3.07,0],[-.089,3.212,0],[.128,3.245,0],[.275,3.32,0]];
  for(let k=1;k<plume.length;k++){
   const r=k*.012+.048;
   beam(plume[k-1],plume[k],r,white,r+.013,10);dot(...plume[k],r+.012,white)
  }
  oval(.33,3.393,0,.28,.194,.209,white)
 }
 function seal(){
  slab(-.24,.01,0,1.29,.741,1.22,.18,'b5e751',.069);
  slab(-.24,.02,0,1.293,.105,1.224,.15,'c4331b',.032);
  part(-.24,.765,0,0,.09,0,()=>{
   oval(0,.35,-.067,.56,.435,.46,'8cc636');
   oval(0,.448,.097,.59,.353,.413,'9cdc42');
   for(let i of [-1,1]){oval(i*.408,.159,.31,.187,.172,.25,'a4dd48');oval(i*.265,.08,.471,.131,.125,.152,'a4dd48')}
   oval(0,.454,.466,.347,.194,.048,'e4f798');
   eyes(0,.761,.225,.222,.53,-.13,.25);
   stroke([[-.4,.581,.348],[-.231,.536,.467],[0,.516,.515],[.228,.54,.466],[.385,.594,.356]],.042,black)
  });
  const ring=Array.from({length:21},(_,i)=>[-.24+.231*cos(i*.28),.424+.19*sin(i*.28),.611]);
  stroke(ring,.037,'5f9232');stroke([[-.328,.43,.616],[-.216,.326,.62],[-.024,.56,.62]],.033,'5f9232');
  lathe(.938,.383,[[0,.01],[.44,.01],[.51,.191],[.478,.271],[.39,.294],[.347,.246],[0,.246]],milk,.18);
  lathe(.938,.383,[[0,.241],[.371,.266],[0,.277]],'ed2b21',.43);
  oval(1.088,.282,.522,.086,.013,.022,white)
 }
 function scrolls(){
  for(let i=0;i<2;i++){
   const x=(i-.5)*.766,c=i?milk:'ffbc33',length=1.86-i*.18;
   part(x,.432,0,PI*.5,0,0,()=>{
    lathe(0,0,[[0,-length],[.295,-length],[.384,.07-length],[.385,length-.038],[.34,length],[0,length]],c,.23,30);
    for(let s of [-1,1]){
     lathe(0,0,[[.39,s*(length-.205)],[.39,s*(length-.122)]],'d68023');
     const spiral=Array.from({length:31},(_,j)=>[sin(j*.422)*(.312-j*.009),s*(length+.008),cos(j*.422)*(.312-j*.009)]);
     stroke(spiral,.027,'b66023',false)
    }
    lathe(0,0,[[.397,-.184],[.405,-.12],[.405,.133],[.39,.197]],red,.2)
   })
  }
  for(const side of [-1,1]){
   stroke([[0,.77,0],[side*.335,.91,-.11],[side*.598,.84,-.018],[side*.686,.84,.179],[side*.516,.877,.294],[0,.803,.01]],.084,red);
   stroke([[0,.837,.06],[side*.192,.838,.384],[side*.25,.82,.712],[side*.415,.866,.917]],.079,'f33923')
  }
  dot(0,.866,0,.182,red)
 }
 function brushset(){
  slab(0,.017,-1.43,1.997,.374,2.475,.33,'453f4a',.065);
  slab(0,.391,-1.43,1.829,.075,2.357,.311,'72656b',.045);
  slab(0,.465,-1.235,1.616,.073,1.699,.518,'201d25',.043);
  oval(.365,.535,-1.41,.225,.012,.103,'504a5a');
  for(let i of [-1,1]){
   const x=i*.303;
   part(x,.486,.846,-1.498,i*.047,0,()=>{
    lathe(0,0,[[0,-2.07],[.112,-2.05],[.126,-1.982],[.126,1.634],[.09,1.689],[0,1.689]],i<0?'ffc72c':'f09024',.33,20);
    lathe(0,0,[[0,1.716],[.125,1.83],[.159,2.068],[.111,2.28],[.066,2.424],[0,2.662]],milk,.2,22);
    lathe(0,0,[[.084,2.37],[.059,2.51],[0,2.678]],black,.2,18);
    for(let k of [-1.998,1.59])lathe(0,0,[[.14,k-.06],[.141,k+.235]],'342522');
    for(let k of [-1.66,1.435,1.546])lathe(0,0,[[.13,k],[.13,k+.051]],gold);
    let loop=Array.from({length:15},(_,j)=>[.086*sin(j*PI/7),-2.027-.4*sin(j*PI/14),0]);
    stroke(loop,.036,'f23222',false)
   })
  }
  for(const side of [-1,1])stroke(Array.from({length:10},(_,j)=>[side*(.411+.154*cos(j*.525)),.479,-2.359+.11*sin(j*.525)]),.03,'29222b',false)
 }
 function flowers(){
  stroke([[-1.05,.062,.281],[-.652,.124,.125],[.113,.181,.034],[.616,.215,-.218],[1.018,.218,-.261]],.064,'6b311e');
  stroke([[-.209,.173,.106],[-.195,.204,-.203],[-.539,.23,-.537]],.042,'652c20');
  for(const [x,z,r] of [[-.627,.103,.426],[-.56,-.541,.275],[.311,-.12,.344],[.981,-.272,.191]]) {
   for(let i=0;i<5;i++)part(x,.281,z,0,i*1.2566,0,()=>{
    oval(r*.582,.04,0,r*.486,.113,r*.417,i%2?'ffcfaf':'ff968a',.15,11)
   });
   dot(x,.411,z,.106,gold)
  }
  for(const [x,z] of [[.404,.59],[.768,.526],[-.123,.778]])oval(x,.049,z,.168,.035,.11,'ffad98')
 }
 function ship(){
  lathe(0,0,[[.31,.02],[.58,.28],[.663,.349],[.6,.386],[0,.386]],'e93824');
  lathe(0,0,[[.632,.31],[.67,.342],[.664,.389],[.59,.40]],'412333');
  // A curved cloth sail and bowed battens remain visible from above.
  lathe(0,0,[[.623,.378],[.621,.412],[.52,.415]],'eb9b30',.15,32);
  beam([0,.391,0],[0,1.481,0],.041,ink);
  const sail=(u,j)=>[u*(.516-j*.053),.491+.164*j+u*.054,.061+.307*(1-u*u)+.019*j];
  for(let i=0;i<5;i++){
   for(let k=0;k<8;k++){
    const a=k/4-1,b=a+.25;
    material(k<2?'ffd078':'ffedad',-1);face(sail(a,i),sail(b,i),sail(b,i+1),sail(a,i+1));
   }
   if(i===0||i===2||i===4)stroke(Array.from({length:9},(_,k)=>sail(k/4-1,i)),.021,'a85f30',false)
  }
  stroke(Array.from({length:9},(_,k)=>sail(k/4-1,5)),.018,'713d2b',false);
  for(const x of [-1,1])stroke([sail(x,0),sail(x,5)],.019,'713d2b',false);
  material(red);face([0,1.482,0],[.283,1.511,.126],[.542,1.432,.05],[.016,1.312,0]);
  for(let i=0;i<V.length;i+=10){V[i+2]*=.54;V[i+1]*=1.11}
 }
 function put(id,fn,wide,portrait){
   let [x,z,yaw,size,mid]=tall?portrait:wide;
   fn();const ob=mesh(id,x,id==='ship'?.26:0,z,yaw,size);ob.mid=mid;props.push(ob);
 }
 table();mat();terrain();landmarks();
 put('tea',tea,[-8.287,-4.964,.327,1.155,.84],[-3.864,-9.27,.244,1.135,.84]);
 put('censer',censer,[8.227,-4.87,-.25,1.028,1.12],[3.908,-9.076,-.288,1,1.12]);
 put('seal',seal,[-8.767,4.65,.18,.956,.728],[-4.10,9.214,.095,1.018,.728]);
 put('projects',scrolls,[-8.977,-.37,-.177,1.044,.397],[0,-9.199,PI/2+.05,.94,.397]);
 put('bloom',flowers,[-5.925,-6.251,.296,1,.289],[-2.213,-8.811,.744,.66,.289]);
 put('ink',brushset,[8.815,1.693,.155,1.078,.382],[1.55,9.356,1.558,1.055,.379]);
 put('ship',ship,[3.62,1.624,-.175,.913,.763],[2.809,2.861,-.288,1.04,.763]);
 function token(){
   base('blue');
   oval(0,1.03,-.01,.75,.82,.415,gold,.32,28);
   eyes(0,1.21,.31,.247,.33,-.1,.15);
   stroke([[-.26,.9,.39],[-.09,.84,.406],[.126,.84,.409],[.22,.884,.395]],.037,ink)
 }
 const builders=[dog,()=>sculpture(0),()=>sculpture(1),token];
 ATLAS.forEach((p,i)=>{
   const make=builders[p.model]||token;make();
   const ob=mesh('piece'+i,0,.4,0,p.angle||0,(tall?1.077:.935)*(p.model===2?1.1:1));ob.mid=.855;pieces.push(ob)
 });
 study();
 return {batches,props,pieces,W,D,U,L,at,landHeight}
}
