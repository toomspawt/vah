'use strict';
Object.assign(translations,{
 site:['Project Atlas','Bản đồ dự án','作品舆图'],projects:['Project index','Mục lục dự án','项目目录'],gallery:['3D Characters','Nhân vật 3D','立体角色'],
 index:['Index','Mục lục','目录'],planned:['Coming later','Đang lên ý tưởng','筹备中'],visit:['Visit project','Xem dự án','查看项目'],
 plus:['Zoom in','Phóng to','放大'],minus:['Zoom out','Thu nhỏ','缩小'],reset:['Recenter map','Về toàn cảnh','地图复位'],
 expand:['Full screen','Toàn màn hình','全屏'],collapse:['Exit full screen','Thoát toàn màn hình','退出全屏'],help:['Exploring the atlas','Khám phá bản đồ','舆图指南'],
 arrange:['Arrange miniatures','Sắp xếp tượng','摆放模型'],defaults:['Reset','Mặc định','复位'],cancel:['Cancel','Hủy','取消'],apply:['Save','Lưu','保存'],
 move:['Drag a miniature to move it.','Kéo tượng đến vị trí mới.','拖动模型调整位置。'],
 export:['Download both layouts','Tải hai bố cục','下载两种版式'],
 moveHelp:['Drag a piece or use the arrow keys. Save remembers this layout in your browser. Download exports both layouts in layout.js.','Kéo tượng hoặc dùng phím mũi tên. Lưu để ghi nhớ bố cục này. Nút tải xuống xuất cả hai bố cục vào layout.js.','拖动模型或使用方向键。保存可记住当前版式，下载可将两种版式导出到 layout.js。'],
 moved:['Positions saved in this browser','Đã lưu vị trí trên trình duyệt này','位置已保存在本机浏览器'],
 overlap:['Leave space between miniatures and the ship.','Hãy chừa chỗ giữa các tượng và thuyền.','请在模型和帆船之间留些空隙。'],
 instruction:['Pick a miniature to explore','Chọn một bức tượng để khám phá','点选模型，探索项目'],
 introMap:['Select a miniature or its name. Scroll or pinch to zoom, then drag to travel across the map.','Chọn một bức tượng hoặc tên dự án. Cuộn hoặc chụm hai ngón để thu phóng rồi kéo bản đồ.','点选模型或名称。滚动或双指缩放，再拖动地图。'],
 pet:['Pánh Ú opens the collection of three sculptures. Choose a portrait to see more.','Chọn Pánh Ú để mở bộ sưu tập ba nhân vật. Chọn chân dung để xem chi tiết.','点击Pánh Ú进入三个角色的作品集，再选择一个角色。'],
 indexText:['The scrolls at the edge of the table and the scroll icon both open the project index.','Các cuộn lụa liệt kê dự án và hai ý tưởng thử thách.','锦缎卷轴中列出了所有项目和两个挑战构想。'],
 ink:['Brushes','Bút lông','笔墨'],inkText:['Draw and save a sketch here.','Vẽ và lưu tranh trên máy này.','在这里画画并保存。'],
 seal:['Frog seal','Ấn hình ếch','青蛙印章'],sealText:['Save a note in this browser.','Lưu lời nhắn trong trình duyệt.','在本机浏览器中保存随笔。'],
 tea:['Gaiwan','Chén khải','盖碗'],teaText:['Return to this guide.','Mở lại hướng dẫn này.','再次打开本指南。'],
 censer:['Incense','Lư hương','香炉'],smokeText:['Switch between daylight and dusk.','Đổi ánh sáng ban ngày và chiều tối.','切换白天与黄昏。'],
 night:['Dusk','Hoàng hôn','黄昏'],day:['Daylight','Ban ngày','白昼'],map:['Project map','Bản đồ dự án','项目地图'],
 navigate:['Zoom to this area','Xem gần khu vực này','放大此处'],hide:['Hide object icons','Ẩn biểu tượng đồ vật','隐藏物品图标'],guide:['Show object icons','Hiện biểu tượng đồ vật','显示物品图标']
});
Object.assign(symbols,{
 export:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',
 index:'<path d="M5 5h15a2 2 0 0 1 2 2v3h-4m0-5v13a2.8 2.8 0 0 1-3 3H5a3 3 0 0 1-3-3v-2h10v2c0 2 2 3 3 3M5 16V5m4 4h5m-5 3h5"/>',
 minus:'<path d="M5 12h14"/>',plus:'<path d="M5 12h14M12 5v14"/>',
 fit:'<circle cx="12" cy="12" r="8"/><path d="m16 7-2 7-6 3 2-7zM12 1v3m0 16v3M1 12h3m16 0h3"/>',
 arrange:'<path d="M12 3v18M3 12h18M9 6l3-3 3 3M6 9l-3 3 3 3m12-6 3 3-3 3m-9 3 3 3 3-3"/>',
 expand:'<path d="M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6"/>',
 help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4 2.9c-1 .4-1 1-1 2m0 3v.1"/>',
 eye:'<path d="M1.5 12q4-7 10.5-7t10.5 7q-4 7-10.5 7T1.5 12Z"/><circle cx="12" cy="12" r="3"/>'
});
Object.assign(translations,{
 ship:['Surprise me','Gặp ngẫu nhiên','随机相遇'],
 sail:['Pick a character at random.','Gặp ngẫu nhiên một nhân vật.','随机遇见一位角色。'],
 bloom:['Blossoms','Hoa nở','花开'],
 petals:['Scatter a handful of petals.','Để những cánh hoa bay trong gió.','让花瓣随风飘落。']
});
const props=[
 ['ship','surprise',[63,56,6.4,11.4],[71.4,58.3,13,8.6]],
 ['bloom','bloom',[16,5.8,13.5,11.5],[23,9,10,9]],
 ['projects','projects',[.5,31,12.5,37],[33,8,37,10]],
 ['tea','help',[4.8,6.5,12,21],[1.5,6.2,23,11.4]],
 ['censer','light',[82,8.1,13,20.5],[72.3,6.5,23,11.7]],
 ['ink','drawing',[85,31,14,58.3],[40,82.8,56,12.5]],
 ['seal','letter',[.5,74.1,14,20.1],[2,82.3,32,12.6]]
];
const stage=$('stage'),bound=(v,a,b)=>Math.min(b,Math.max(a,v));
let tall=+media.matches,arranging=false,positions=[],before=[],renderer=null;
const buttons=[];
const storeName=(mode=tall)=>mode?'vertical.v1':'horizontal.v1';
function coordsFor(mode){
 const prefs=read(storeName(mode),{});
 return ATLAS.map(p=>{
  const a=prefs?.[p.id];
  return (Array.isArray(a)&&a.length===2&&a.every(Number.isFinite)?a:p.at[mode]).slice()
 });
}
function restore(){positions=coordsFor(tall)}
function exportLayout(){
 if(collides()){toast(t('overlap'));return}
 const both=[tall?coordsFor(0):positions,tall?positions:coordsFor(1)];
 const layout=Object.fromEntries(ATLAS.map((p,i)=>[p.id,both.map(group=>group[i])]));
 const data='// Positions in wide and portrait layouts, by project ID.\nconst TABLE_LAYOUT='+JSON.stringify(layout,null,2)+';\n';
 const a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob([data],{type:'text/javascript'}));a.download='layout.js';
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),20000)
}
function positionPieces(){
 if(renderer){renderer.movePieces(positions);syncUI();redraw();return}
 buttons.forEach((b,i)=>{b.style.left=positions[i][0]+'%';b.style.top=positions[i][1]+'%'})
}
const deg=Math.PI/180;
const home=()=>({x:0,z:tall?.48:-.025,zoom:1,pitch:(tall?55:47)*deg,turn:0});
const cam=home(),goal=home();
let orbiting=false,req=0,previous=0,hovered=null;
const closeEnough=(a,b)=>Math.abs(a-b)<.00012;
Object.assign(translations,{
 introMap:['Tap a miniature once for its name and again to open it. Tap elsewhere to dismiss. Drag to pan. Scroll or pinch to zoom. The closer you get, the lower the camera tilts. Zoom all the way out for a view from above. The compass resets the camera. The eye reveals the objects’ icons.','Chạm một lần vào tượng để xem tên, chạm lần nữa để mở. Chạm nơi khác để ẩn tên. Kéo để di chuyển. Cuộn hoặc chụm hai ngón để thu phóng. Khi phóng to, góc nhìn hạ thấp dần. Thu nhỏ hết cỡ để nhìn thẳng từ trên xuống. Nhấn la bàn để về góc nhìn ban đầu. Nhấn hình con mắt để xem biểu tượng của các đồ vật.','轻触模型显示项目名称，再次轻触打开项目。轻触其他位置隐藏名称。拖动平移，滚动或双指捏合缩放。放大时视角逐渐降低，缩到最小时可垂直俯视。点指南针恢复初始视角，点眼睛显示物品图标。'],
 instruction:['Drag to pan · Right-drag to tilt and turn','Kéo để di chuyển · Kéo chuột phải để xoay và nghiêng','拖动平移 · 按住右键拖动可倾斜和旋转'],
 tilt:['Tilt','Độ nghiêng','倾角'],up:['Look down from above','Nhìn từ trên cao','抬高视角'],down:['Lower the camera','Hạ góc nhìn','降低视角'],
 orbit:['Drag to tilt and rotate','Kéo để nghiêng và xoay','拖动以调整角度和旋转'],pan:['Return to panning','Trở về chế độ di chuyển','返回平移模式'],
 tiltInfo:['Right-drag, middle-drag or Shift-drag to tilt and turn. Use the slider for tilt. On a phone, slide two fingers together or twist them. The orbit icon switches one-finger dragging between turning and panning. Your tilt is remembered at this zoom until you reset.','Điều chỉnh thanh trượt hoặc kéo chuột phải, chuột giữa hay giữ Shift và kéo. Góc nghiêng ở mức thu phóng này sẽ được ghi nhớ đến khi đặt lại. Vuốt hai ngón cùng chiều lên xuống để nghiêng, xoay hai ngón để quay. Nhấn nút xoay để đổi giữa xoay và di chuyển bằng một ngón.','使用滑块，或按住右键、中键或 Shift 拖动。当前缩放倍率的倾角会保留到重置为止。双指同时上下滑动以倾斜，双指扭转以旋转。点旋转按钮可在单指旋转和平移之间切换。'],
 keys:['Keyboard','Bàn phím','键盘'],keysInfo:['W A S D or arrows to pan. Q / E turn, R / F tilt, + / − zoom, Home resets.','W A S D hoặc phím mũi tên để di chuyển. Q / E xoay, R / F nghiêng, + / − thu phóng, Home đặt lại.','W A S D 或方向键平移，Q / E 旋转，R / F 倾斜，+ / − 缩放，Home 复位。'],
 flat:['3D is unavailable. Showing the illustrated map.','Không thể mở 3D. Đang dùng bản đồ minh họa.','无法启用 3D，已切换至插画地图。'],
 flatInfo:['Pan after zooming. The 3D camera needs WebGL.','Phóng to rồi kéo để di chuyển. Camera 3D cần WebGL.','放大后可拖动。3D 相机需要 WebGL。']
});
Object.assign(symbols,{
 up:'<path d="m5 15 7-7 7 7"/>',downCam:'<path d="m5 9 7 7 7-7"/>',
 orbit:'<ellipse cx="12" cy="12" rx="10" ry="5" transform="rotate(-30 12 12)"/><path d="M6 4v5h5M18 20v-5h-5"/><circle cx="12" cy="12" r="1.5"/>'
});
// Both curves meet at the original composition with a matching slope.
// Zoom spans 0.57–4.6. Logarithmic distance keeps wheel and pinch steps even.
const MIN_Z=.57,MAX_Z=4.6,LOW=21*deg,HIGH=90*deg;
let tiltOverride=null,zoomAnchor=null;
function naturalPitch(z){
 const initial=(tall?55:47)*deg;
 if(z>=1){
  const u=bound(Math.log(z)/Math.log(MAX_Z),0,1);
  return LOW+(initial-LOW)*(1-u)*(1-u)
 }
 const u=bound(Math.log(z)/Math.log(MIN_Z),0,1);
 const slope=2*(initial-LOW)*Math.log(1/MIN_Z)/Math.log(MAX_Z);
 return initial+(HIGH-initial)*u*u*(3-2*u)+slope*u*(1-u)*(1-u)
}
function angleAt(z,manual=tiltOverride){
 const base=naturalPitch(z);
 if(!manual)return base;
 // A manual tilt pins this point of the curve. Pass through that angle
 // on the way back without losing either end of the zoom range.
 const diff=base-manual.base;
 if(Math.abs(diff)<1e-9)return manual.angle;
 const end=diff>0?HIGH:LOW;
 return manual.angle+(end-manual.angle)*diff/(end-manual.base)
}
function setManual(angle){
 zoomAnchor=null;
 goal.pitch=bound(angle,LOW,HIGH);
 tiltOverride={angle:goal.pitch,base:naturalPitch(goal.zoom)}
}
function setDistance(z){
 goal.zoom=bound(z,MIN_Z,MAX_Z);goal.pitch=angleAt(goal.zoom)
}
function lockPoint(c,anchor){
 renderer.update(c);
 const v=renderer.unproject(anchor.x,anchor.y,anchor.height);
 c.x+=anchor.pos[0]-v[0];c.z+=anchor.pos[1]-v[1];
 clampCam(c)
}
function cameraText(){
 for(const [id,k,icon] of [['up','up','up'],['down','down','downCam'],['orbit',orbiting?'pan':'orbit','orbit']]){
  $(id).innerHTML=ic(icon);title(id,k)
 }
 $('pitch').ariaLabel=t('tilt');
 $('orbit').setAttribute('aria-pressed',String(orbiting))
}
function bootWorld(){
 const canvas=$('world');
 try{renderer=atlasWorld(canvas,tall)}catch(e){console.warn('3D initialization',e)}
 if(!renderer){flatView();return}
 scene.querySelector('picture')?.remove();
 for(const b of buttons)b.querySelector('.mini').replaceChildren();
 scene.classList.remove('flat');scene.classList.add('solidWorld');scene.style.transform='';
 canvas.hidden=false;$('lens').hidden=false;
 renderer.update(cam);renderer.movePieces(positions);cameraText();syncUI();redraw()
}
function flatView(){
 renderer=null;tiltOverride=zoomAnchor=null;spinMode(false);scene.classList.remove('solidWorld');scene.classList.add('flat');
 $('world').hidden=true;$('lens').hidden=true;
 if(!scene.querySelector('picture'))scene.prepend($('flat').content.cloneNode(true));
 buttons.forEach((b,i)=>{b.removeAttribute('style');b.querySelector('.mini').innerHTML=miniImg(ATLAS[i]);b.querySelector('.plaque').removeAttribute('style')});
 positionProps();positionPieces();Object.assign(goal,home());Object.assign(cam,goal);cameraText();syncUI();toast(t('flat'))
}
function spinMode(on){
 orbiting=on&&!!renderer;stage.classList.toggle('orbiting',orbiting);cameraText();spot(null)
}
function bringIntoView(b){
 if(!renderer)return;
 const r=b.getBoundingClientRect(),o=b._obj;
 if(!o||!(r.left<0||r.top<42||r.bottom>innerHeight-36||r.right>innerWidth))return;
 zoomAnchor=null;goal.x=o.x;goal.z=o.z;setDistance(bound(cam.zoom,1,2));redraw()
}
// Hover lives entirely in the HTML overlay. No canvas draw, layout read,
// light-map invalidation or camera animation is needed for a pointer crossing.
let tapped=null;
function spot(b){
 if(tapped&&tapped!==b){tapped.classList.remove('tapped');tapped=null}
 if(hovered===b)return;
 hovered?.classList.remove('lit');b?.classList.add('lit');
 hovered=b;stage.classList.toggle('pointing',!!b)
}
function clampCam(c){
 c.pitch=bound(c.pitch,LOW,HIGH);c.zoom=bound(c.zoom,renderer?MIN_Z:1,renderer?MAX_Z:2.8);
 if(renderer){
  const {W,D}=renderer.data;
  c.x=bound(c.x,-W*.49,W*.49);c.z=bound(c.z,-D*.49,D*.49)
 }else{
  c.x=bound(c.x,-scene.clientWidth*(c.zoom-1)/2,scene.clientWidth*(c.zoom-1)/2);
  c.z=bound(c.z,-scene.clientHeight*(c.zoom-1)/2,scene.clientHeight*(c.zoom-1)/2)
 }
 return c
}
// One animation clock for full camera frames and small stationary updates.
let frameTime=0,idleTimer=0,idleReq=0,interval=66;
function playingTable(){
 return renderer&&!document.hidden&&!reduce.matches&&!panel.open&&!theater.open&&!arranging
}
function advance(now){
 if(!playingTable()){frameTime=0;return 0}
 const delta=frameTime?bound(now-frameTime,0,180):0;
 frameTime=now;
 return delta*.001
}
function redraw(){
 if(req)return;
 clearTimeout(idleTimer);cancelAnimationFrame(idleReq);
 req=requestAnimationFrame(tick)
}
function tick(time){
 req=0;
 const speed=reduce.matches?1:1-Math.exp(-bound(time-previous,13,40)*.022);previous=time;
 clampCam(goal);let more=false;
 for(const k in cam){
  if(zoomAnchor&&k!=='zoom')continue;
  const delta=goal[k]-cam[k];
  if(reduce.matches||closeEnough(cam[k],goal[k]))cam[k]=goal[k];
  else{cam[k]+=delta*speed;more=true}
 }
 if(renderer){
  if(zoomAnchor){
   cam.pitch=angleAt(cam.zoom);
   if(more)lockPoint(cam,zoomAnchor);
   else{Object.assign(cam,goal);zoomAnchor=null}
  }
  renderer.update(cam);
  renderer.render(document.body.classList.contains('night'),advance(time),false)
 }
 syncUI();if(more)redraw();else scheduleIdle()
}
function scheduleIdle(){
 clearTimeout(idleTimer);
 if(!req&&renderer&&!document.hidden)idleTimer=setTimeout(idle,interval)
}
function idle(){
 if(req||document.hidden)return;
 if(!playingTable()){
  frameTime=0;idleTimer=setTimeout(idle,240);return
 }
 idleReq=requestAnimationFrame(now=>{
  idleReq=0;
  if(req)return;
  const dt=advance(now);
  if(dt>0){
   renderer.render(document.body.classList.contains('night'),dt,true);
   interval=bound(dt*1000>interval+42?interval+18:interval-2,66,155)
  }
  scheduleIdle()
 })
}
document.addEventListener('visibilitychange',()=>{
 frameTime=0;
 if(!document.hidden)redraw()
});
function syncUI(){
 scene.classList.toggle('distant',cam.zoom<.84);
 $('minus').disabled=goal.zoom<=(renderer ? .571 : 1);$('plus').disabled=goal.zoom>=(renderer?4.599:2.799);
 if(!renderer){
  scene.style.transform='translate('+cam.x+'px,'+cam.z+'px) scale('+cam.zoom+')';return
 }
 const value=String(Math.round(cam.pitch/deg));
 if($('pitch').value!==value)$('pitch').value=value;
 $('pitch').setAttribute('aria-valuetext',value+'°');
 $('down').disabled=goal.pitch<=21.001*deg;$('up').disabled=goal.pitch>=89.999*deg;
 const nodes=renderer.data.targets;

 for(const o of nodes){
  const piece=o.id.startsWith('piece'),b=piece?buttons[+o.id.slice(5)]:$('prop-'+o.id);
  b._obj=o;o.control=b;
  const center=renderer.project(o.x,o.y+o.mid*o.scale+o.yoffset,o.z),bounds=renderer.projectBox(o),px=renderer.scaleAt(center)*o.scale;
  o.bounds=bounds;
  b.style.visibility=center[2]<=.1?'hidden':'';
  const r=piece?px*1.04:Math.max(15,(bounds.x2-bounds.x1)*.41);
  const bottom=piece?renderer.project(o.x+Math.sin(cam.turn)*o.scale,o.y,o.z+Math.cos(cam.turn)*o.scale)[1]:bounds.y2;
  const top=piece?Math.min(center[1]-px*.71,bounds.y1+px*.18):bounds.y1;
  const h=Math.max(26,bottom-top);
  const x=piece?center[0]:(bounds.x1+bounds.x2)/2;
  b.style.left=(x-r)+'px';b.style.top=top+'px';b.style.width=2*r+'px';b.style.height=h+'px';
  b.style.zIndex=Math.max(1,Math.round(120-center[2]));
  if(piece){
    const label=b.querySelector('.plaque');
    label.style.top=(h+4)+'px';
  }
 }
}
function zoomTo(q,x=innerWidth/2,y=innerHeight/2){
 const z=bound(q,renderer?MIN_Z:1,renderer?MAX_Z:2.8);
 if(Math.abs(goal.zoom-z)<1e-8)return;
 spot(null);
 if(renderer){
  // Pin the cursor to the same point on the map throughout the motion.
  // Finish simultaneous manual rotation or tilt without resetting it.
  const simultaneous=Math.abs(cam.turn-goal.turn)>.0001||
     (!zoomAnchor&&Math.abs(cam.pitch-angleAt(cam.zoom))>.0001);
  renderer.update(cam);
  const height=zoomAnchor?.x===x&&zoomAnchor.y===y?zoomAnchor.height:renderer.pick(x,y,true);
  const anchor={x,y,height,pos:renderer.unproject(x,y,height)};
  setDistance(z);lockPoint(goal,anchor);renderer.update(cam);
  zoomAnchor=simultaneous?null:anchor
 }else{
  const k=z/goal.zoom;
  goal.x=(goal.x-x+innerWidth/2)*k+x-innerWidth/2;
  goal.z=(goal.z-y+innerHeight/2)*k+y-innerHeight/2;
  goal.zoom=z
 }
 clampCam(goal);redraw()
}
function changeAngle(n){if(renderer){setManual(goal.pitch+n*deg);spot(null);redraw()}}
function resetCamera(instant=false){
 spinMode(false);tiltOverride=zoomAnchor=null;
 cam.turn=Math.atan2(Math.sin(cam.turn),Math.cos(cam.turn));
 Object.assign(goal,home());if(instant){Object.assign(cam,goal);renderer?.update(cam);syncUI()}redraw()
}
$('world').addEventListener('webglcontextlost',e=>{e.preventDefault();flatView()});
$('world').addEventListener('webglcontextrestored',bootWorld);
$('pitch').oninput=e=>{if(renderer){setManual(Number(e.target.value)*deg);cam.pitch=goal.pitch;redraw()}};
function mount(){
 for(const p of ATLAS){
  const coords=TABLE_LAYOUT[p.id];
  if(Array.isArray(coords)&&coords.length===2&&coords.every(a=>Array.isArray(a)&&a.length===2&&a.every(Number.isFinite)))p.at=coords
 }
 restore();
 ATLAS.forEach((p,i)=>{
  const b=document.createElement('button');
  b.className='project';b.dataset.id=p.id;b.dataset.do='entry'+i;b.dataset.figure=i;
  b.innerHTML='<span aria-hidden="true" class="mini"></span><span class="plaque"></span>';
  $('figures').append(b);buttons.push(b);
  b.onfocus=()=>{if(b.matches(':focus-visible')){bringIntoView(b)}};
  b.onblur=()=>{if(!tapped)spot(null)};
  b.onkeydown=e=>{
   if(!arranging||!e.key.startsWith('Arrow'))return;
   e.preventDefault();e.stopPropagation();
   const [x,y]=positions[i],step=e.shiftKey?3:1;
   move(i,x+(e.key==='ArrowLeft'?-step:e.key==='ArrowRight'?step:0),y+(e.key==='ArrowUp'?-step:e.key==='ArrowDown'?step:0))
  }
 });
 setText();bootWorld()
}
Object.assign(symbols,{
 save:'<path d="M4 3h12l5 5v12H4zM8 3v6h8V3M8 20v-7h9v7"/>',
 undo:'<path d="m9 5-6 6 6 6M4 11h9q8 0 8 8"/>',
 erase:'<path d="m3 14 10-11 8 7-9 10H9zM7 10l8 7M10 20h11"/>',
 moon:'<path d="M19 16A9 9 0 0 1 8 4a9.2 9.2 0 1 0 11 12Z"/><path d="M17 3v7m-3.5-3.5h7"/>',
 sun:'<circle cx="12" cy="12" r="5"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2m0-16-2 2M6 18l-2 2"/>',
 random:'<path d="M3 6h3c5 0 7 12 12 12h3m-3-3 3 3-3 3M3 18h3q2 0 4-3m4-6q2-3 4-3h3m-3-3 3 3-3 3"/>',
 blossom:'<path d="M8 8c-3-8 11-8 8 0 8-3 8 9 1 7 5 8-8 10-6 3-5 6-11-4-4-5C0 13 2 5 8 8Z"/><circle cx="12" cy="12" r="2"/>',
 ring:'<circle cx="12" cy="12" r="8"/>'
});
const objectSymbols={tea:'help',ink:'pen',seal:'book',projects:'index',ship:'random',bloom:'blossom',censer:'moon'};
function positionProps(){
 $('objects').replaceChildren();
 for(const [key,op,...boxes] of [...props].sort((a,b)=>(a[1]==='surprise'||a[1]==='bloom')-(b[1]==='surprise'||b[1]==='bloom'))){
  const b=document.createElement('button'),[x,y,w,h]=boxes[tall];
  b.dataset.do=op;b.id='prop-'+key;b.ariaLabel=t(key);
  b.style.cssText='left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%';
  const icon=key==='censer'&&document.body.classList.contains('night')?'sun':objectSymbols[key];
  b.innerHTML='<span class="propicon" aria-hidden="true">'+ic(icon)+'</span>';
  b.onfocus=()=>{if(b.matches(':focus-visible')){bringIntoView(b);spot(b)}};
  b.onblur=()=>{if(!tapped)spot(null)};
  $('objects').append(b)
 }
}
function setText(){
 document.documentElement.lang=langCodes[lang];document.title=t('site');title('brand','reset');
 for(const [id,k,icon] of [['projects','projects','index'],['instruction','help','help'],['language','language','globe'],['defaults','defaults','reset'],['cancel','cancel','x'],['apply','apply','check'],['export','export','export'],['guide',hints?'hide':'guide','eye'],['place','arrange','arrange'],['expand',document.fullscreenElement?'collapse':'expand','expand'],['close','close','x'],['back','back','back'],['minus','minus','minus'],['plus','plus','plus'],['reset','reset','fit']]){
   $(id).innerHTML=ic(icon);title(id,k)
 }
 $('expand').hidden=!document.fullscreenEnabled;
 $('language').ariaLabel=t('language')+' · '+langNames[lang];
 $('exit').innerHTML=ic('back')+t('back');$('apart').innerHTML='<span>'+t('standalone')+'</span>'+ic('ext');title('apart','standalone');
 $('editor').ariaLabel=t('move');stage.ariaLabel=t('map');
 buttons.forEach((b,i)=>{const name=ATLAS[i].title[lang];plain(b.querySelector('.plaque'),name);b.ariaLabel=name+(ATLAS[i].action==='gallery'?' · '+nameOf(0):ATLAS[i].url?'':' · '+t('planned'))});
 positionProps();cameraText();if(renderer)syncUI()
}
function edit(on){
 if(on===arranging)return;
 arranging=on;
 $('editor').hidden=!on;document.body.classList.toggle('placeMode',on);$('place').setAttribute('aria-pressed',String(on));
 for(const el of [$('projects'),$('language'),$('instruction'),$('guide'),$('objects')])el.inert=on;
 if(on){before=positions.map(p=>p.slice());resetCamera(true);buttons[0].focus({preventScroll:true})}
 else $('place').focus({preventScroll:true})
}
function move(i,x,y){
 const a=tall?[19,81,27,74]:[21,79,26,74];
 positions[i]=[+bound(x,a[0],a[1]).toFixed(2),+bound(y,a[2],a[3]).toFixed(2)];positionPieces()
}
function collides(){
 if(renderer){
  const all=renderer.data.pieces;
  const ship=renderer.data.props.find(o=>o.id==='ship');
  return all.some((a,i)=>Math.hypot(a.x-ship.x,a.z-ship.z)<a.scale+.53*ship.scale||
    all.slice(i+1).some(b=>Math.hypot(a.x-b.x,a.z-b.z)<(a.scale+b.scale)*1.07))
 }
 const rects=buttons.flatMap((b,i)=>{
  const r=b.getBoundingClientRect(),p=b.querySelector('.plaque').getBoundingClientRect();
  return [{i,left:p.left,right:p.right,top:p.top,bottom:p.bottom},
          {i,left:r.left+.10*r.width,right:r.right-.10*r.width,top:r.top+.104*r.height,bottom:r.bottom-.075*r.height}]
 });
 return rects.some(a=>rects.some(b=>a.i!==b.i&&a.left<b.right&&b.left<a.right&&a.top<b.bottom&&b.top<a.bottom))
}
function mapAction(op,e){
 switch(op){
 case 'surprise':
  item=Math.floor(Math.random()*pieces.length);view=0;visit('detail');break;
 case 'bloom':{
  const r=$('prop-bloom').getBoundingClientRect();
  if(reduce.matches)toast('✿');
  else for(let i=0;i<3;i++)petals(r.left+r.width*(i+1)/4,r.top+.55*r.height);
  break}
 case 'minus':zoomTo(goal.zoom/1.25);break;
 case 'up':changeAngle(9);break;
 case 'down':changeAngle(-9);break;
 case 'orbit':spinMode(!orbiting);break;
 case 'plus':zoomTo(goal.zoom*1.25);break;
 case 'reset':case 'home':resetCamera();break;
 case 'light':{
   const dark=document.body.classList.toggle('night');
   $('prop-censer').querySelector('.propicon').innerHTML=ic(dark?'sun':'moon');
   $('prop-censer').setAttribute('aria-pressed',String(dark));redraw();break
 }
 case 'guide':
   hints=!hints;scene.classList.toggle('showIcons',hints);$('guide').setAttribute('aria-pressed',String(hints));title('guide',hints?'hide':'guide');break;
 case 'arrange':if(arranging)mapAction('cancel');else edit(true);break;
 case 'defaults':positions=ATLAS.map(p=>p.at[tall].slice());positionPieces();resetCamera();break;
 case 'export':exportLayout();break;
 case 'cancel':positions=before.map(p=>p.slice());positionPieces();edit(false);break;
 case 'apply':
   if(collides()){toast(t('overlap'));return}
   {let ok=write(storeName(),Object.fromEntries(ATLAS.map((p,i)=>[p.id,positions[i]])));edit(false);toast(t(ok?'moved':'temp'))}break;
 case 'expand':if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen().catch(()=>{});break
 }
}
function petals(x,y){
 if(reduce.matches)return;
 const r=scene.getBoundingClientRect();
 for(let i=0;i<5;i++){
  const petal=document.createElement('i');petal.style.left=(x-r.left)/(renderer?1:cam.zoom)+'px';petal.style.top=(y-r.top)/(renderer?1:cam.zoom)+'px';
  $('mapFX').append(petal);
  const X=-34+Math.random()*100,Y=18+Math.random()*43;
  petal.animate([{transform:'scale(.4)',opacity:.5},{transform:'translate('+X*.47+'px,-21px) rotate(36deg)',opacity:.9,offset:.42},{transform:'translate('+X+'px,'+Y+'px) rotate(136deg)',opacity:0}],{duration:900+Math.random()*580,easing:'ease-out'}).onfinish=()=>petal.remove()
 }
}
const touch=new Map();
let drag=null,pinch=null,suppress=false;
// A touch release may open a dialog before the browser generates its click.
// Consume only the click from this gesture, including one retargeted to the dialog.
let pressedOnMap=false;
document.addEventListener('pointerdown',e=>{pressedOnMap=stage.contains(e.target)},true);
document.addEventListener('click',e=>{
 if(pressedOnMap&&e.detail>0){e.stopImmediatePropagation();e.preventDefault()}
 pressedOnMap=false
},true);
function pinchData(){
 const [a,b]=touch.values(),x=(a.x+b.x)/2,y=(a.y+b.y)/2;
 return {dist:Math.hypot(b.x-a.x,b.y-a.y)||1,x,y,a:Math.atan2(b.y-a.y,b.x-a.x)}
}
function pick(e){
 let button=e.target.closest('button');
 if(button||!renderer)return button;
 let ob=renderer.pick(e.clientX,e.clientY);
 if(ob)return ob.control;
 // Make small details and distant pieces touchable.
 if(e.pointerType==='touch'||e.pointerType==='pen'){
  for(const o of renderer.data.pieces.concat(renderer.data.props)){
   const r=o.control.getBoundingClientRect();
   if(e.clientX>r.left-4&&e.clientX<r.right+4&&e.clientY>r.top-5&&e.clientY<r.bottom+5)return o.control
  }
 }
 return null
}
function freeze(){
 zoomAnchor=null;Object.assign(goal,cam);if(renderer&&Math.abs(angleAt(cam.zoom)-cam.pitch)>.001)setManual(cam.pitch);renderer?.update(cam)
}
function commit(){
 clampCam(goal);Object.assign(cam,goal);renderer?.update(cam);redraw()
}
let tracking=null,trackFrame=0;
function hover(e){
 tracking=e;
 if(trackFrame)return;
 trackFrame=requestAnimationFrame(()=>{
   trackFrame=0;if(!tracking||drag||pinch||panel.open||theater.open||orbiting||zoomAnchor)return;
   spot(pick(tracking))
 })
}
stage.oncontextmenu=e=>e.preventDefault();
stage.onpointerleave=e=>{tracking=null;if(e.pointerType!=='touch')spot(null)};
document.addEventListener('pointerdown',e=>{
 if(tapped&&(!stage.contains(e.target)||e.pointerType!=='touch'))spot(null)
},true);
stage.addEventListener('pointerdown',e=>{
 if(e.button>2||(!renderer&&e.button!==0))return;
 if(e.button!==0)e.preventDefault();
 tracking=null;const hit=pick(e);
 const dismiss=!!tapped&&hit!==tapped;
 if(dismiss)spot(null);
 touch.set(e.pointerId,{x:e.clientX,y:e.clientY});
 stage.setPointerCapture(e.pointerId);
 freeze();
 if(touch.size===2){pinch={...pinchData(),from:{...cam},manual:tiltOverride};
   if(renderer)pinch.height=renderer.pick(pinch.x,pinch.y,true);
   drag=null;suppress=true;spot(null);return}
 if(touch.size>2)return;
 suppress=false;
 let k=hit?.dataset.figure,orbit=renderer&&(orbiting||e.button===1||e.button===2||e.shiftKey);
 const x=e.clientX,y=e.clientY;
 drag={x,y,dismiss,from:{...cam},manual:tiltOverride,k:k===undefined?null:+k,origin:k===undefined?null:positions[k].slice(),id:e.pointerId,hit,orbit,at:renderer?.unproject(x,y),btn:e.button};
});
stage.addEventListener('pointermove',e=>{
 if(!touch.has(e.pointerId)){if((e.pointerType==='mouse'||e.pointerType==='pen')&&!e.buttons)hover(e);return}
 touch.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(touch.size===2&&pinch){
  const p=pinchData(),f=pinch.from,s=p.dist/pinch.dist;
  if(renderer){
    renderer.update(f);let a=renderer.unproject(pinch.x,pinch.y,pinch.height);
    tiltOverride=pinch.manual;setDistance(f.zoom*s);goal.turn=f.turn+Math.atan2(Math.sin(p.a-pinch.a),Math.cos(p.a-pinch.a));
    // Pinching often introduces a small vertical drift. Only a
    // deliberate two-finger slide adds a manual tilt.
    const dy=pinch.y-p.y;
    if(Math.abs(dy)>5)setManual(goal.pitch+Math.sign(dy)*(Math.abs(dy)-5)*.005);
    goal.x=f.x;goal.z=f.z;clampCam(goal);renderer.update(goal);
    let b=renderer.unproject(p.x,pinch.y,pinch.height);goal.x+=a[0]-b[0];goal.z+=a[1]-b[1];commit()
  }else zoomTo(f.zoom*s,p.x,p.y);
  return
 }
 if(!drag||e.pointerId!==drag.id)return;
 const x=e.clientX-drag.x,y=e.clientY-drag.y;
 if(!suppress&&Math.hypot(x,y)<5)return;
 stage.classList.add('grabbing');suppress=true;spot(null);
 const a=drag.from;
 if(drag.orbit){
   goal.turn=a.turn-x*.006;if(Math.abs(y)>1)setManual(a.pitch+(drag.btn===2?y:-y)*.0055);else{goal.pitch=a.pitch;tiltOverride=drag.manual}commit()
 }else if(renderer){
   renderer.update(a);
   const b=renderer.unproject(e.clientX,e.clientY),dx=drag.at[0]-b[0],dz=drag.at[1]-b[1];
   if(arranging&&drag.k!==null){
    move(drag.k,drag.origin[0]-100*dx/renderer.data.W,drag.origin[1]-100*dz/renderer.data.D)
   }else{goal.x=a.x+dx;goal.z=a.z+dz;commit()}
 }else if(arranging&&drag.k!==null){
   move(drag.k,drag.origin[0]+100*x/(scene.clientWidth*cam.zoom),drag.origin[1]+100*y/(scene.clientHeight*cam.zoom))
 }else{goal.x=a.x+x;goal.z=a.z+y;commit()}
});
function finishPointer(e){
 if(!touch.has(e.pointerId))return;
 touch.delete(e.pointerId);
 if(touch.size<2)pinch=null;
 const pending=drag;
 if(drag?.id===e.pointerId)drag=null;
 stage.classList.remove('grabbing');
 if(!pending||pending.id!==e.pointerId||suppress||e.type!=='pointerup'||pending.btn!==0||arranging)return;
 if(pending.orbit&&!orbiting)return;
 const b=pending.hit;
 if(e.pointerType==='touch'&&b?.dataset.figure!==undefined){
   if(tapped!==b){
    spot(b);tapped=b;b.classList.add('tapped');return
   }
   spot(null)
 }
 if(pending.dismiss&&!b)return;
 if(b){
   if(b.dataset.figure!==undefined)b.focus({preventScroll:true});action(b.dataset.do,e);return
 }
 if(orbiting||pending.orbit)return;
 if(renderer){
  const [x,z]=renderer.unproject(e.clientX,e.clientY);
  if(Math.abs(x)<renderer.data.U+.4&&Math.abs(z)<renderer.data.L+.4){
   if(cam.zoom>1.08){setDistance(1);goal.x=0;goal.z=home().z}
   else{goal.x=x;goal.z=z;setDistance(1.86)}
   redraw();return
  }
 }else{zoomTo(cam.zoom>1?1:1.72,e.clientX,e.clientY);return}
 petals(e.clientX,e.clientY)
}
for(const name of ['pointerup','pointercancel','lostpointercapture'])stage.addEventListener(name,finishPointer);
stage.addEventListener('wheel',e=>{
 if(e.metaKey)return;e.preventDefault();
 const dy=(e.deltaY||e.deltaX)*(e.deltaMode===1?15:e.deltaMode===2?innerHeight:1);
 if(e.shiftKey&&renderer){changeAngle(-dy*.073);return}
 zoomTo(goal.zoom*Math.exp(bound(-dy*(e.ctrlKey?.006:.00185),-.47,.47)),e.clientX,e.clientY)
},{passive:false});
document.addEventListener('click',e=>{
 if(e.detail>0&&stage.contains(e.target))return;
 const b=e.target.closest('button[data-do]');
 if(b&&(!arranging||!stage.contains(b)))action(b.dataset.do,e)
});
window.addEventListener('keydown',e=>{
 if(panel.open||theater.open||e.metaKey||e.ctrlKey||e.altKey)return;
 if(e.target.id==='pitch'&&['Home','End','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key))return;
 const k=e.key.toLowerCase();
 if(k==='escape'){if(arranging)mapAction('cancel');else if(orbiting)spinMode(false);else if(hints)mapAction('guide');else resetCamera()}
 if(k==='+'||k==='=')mapAction('plus');
 if(k==='-')mapAction('minus');
 if(k==='home')resetCamera();
 if(k==='?'&&!arranging)visit('help');
 if(renderer&&['r','f','q','e'].includes(k)){
  if(k==='r'||k==='f')changeAngle(k==='r'?5:-5);else{zoomAnchor=null;goal.turn+=(k==='q'?-1:1)*.126;spot(null);redraw()}
 }
 const dir={arrowleft:[-1,0],arrowright:[1,0],arrowup:[0,-1],arrowdown:[0,1],w:[0,-1],a:[-1,0],s:[0,1],d:[1,0]};
 if(dir[k]){
  zoomAnchor=null;spot(null);e.preventDefault();let [x,z]=dir[k];
  if(renderer){
    const r=(e.shiftKey?1.28:.59)/goal.zoom,c=Math.cos(goal.turn),s=Math.sin(goal.turn);
    goal.x+=r*(x*c+z*s);goal.z+=r*(z*c-x*s)
  }else{goal.x-=54*x;goal.z-=54*z}
  redraw()
 }
});
window.addEventListener('resize',()=>{
 zoomAnchor=null;
 if(tall!==+media.matches){
  if(arranging)mapAction('cancel');tall=+media.matches;restore();
  if(renderer)renderer.rebuild(tall);spot(null);positionProps();positionPieces();resetCamera(true)
 }else{renderer?.update(cam);syncUI();redraw()}
});
document.addEventListener('fullscreenchange',()=>title('expand',document.fullscreenElement?'collapse':'expand'));
mount();

window.addEventListener('pointermove',e=>{
 if(reduce.matches||e.pointerType!=='mouse'||panel.open||theater.open)return;
 const x=(e.clientX/innerWidth-.46)*15,y=(e.clientY/innerHeight)*7-1;
 $('gaze').setAttribute('transform','translate('+x.toFixed(1)+' '+y.toFixed(1)+')')
},{passive:true});
