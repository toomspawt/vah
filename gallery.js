'use strict';
const full=true;
const $=id=>document.getElementById(id),qa=q=>[...document.querySelectorAll(q)],plain=(e,t)=>e.textContent=t;
const media=matchMedia('(max-aspect-ratio:1/1)'),reduce=matchMedia('(prefers-reduced-motion:reduce)');
const symbols={
 book:'<path d="M5 5a3 3 0 0 1 3-3h11v16H8a3 3 0 0 0-3 3V5zm0 15q.5 2 3 2h11M10 2v9l2-1.7 2 1.7V2"/>',
 box:'<path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5"/>',
 globe:'<circle cx="12" cy="12" r="9.3"/><ellipse cx="12" cy="12" rx="4.3" ry="9.3"/><path d="M3 12h18"/>',
 down:'<path d="m5 9 7 7 7-7"/>',x:'<path d="m6 6 12 12M6 18 18 6"/>',
 arrow:'<path d="M3 12h17m-7-7 7 7-7 7"/>',back:'<path d="M21 12H4m7 7-7-7 7-7"/>',
 reset:'<path d="M3 4v6h6M3 10a9 9 0 1 1 1 7"/>',ext:'<path d="M9 15 21 3M12 3h9v9M7 5H3v16h16v-4"/>',
 check:'<path d="M4 13l5 5L20 6"/>',pen:'<path d="m3 16 13-13 5 5L8 21H3zm10-10 5 5"/>'
};
const ic=n=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+symbols[n]+'</svg>';
const translations={
 language:['Language','Ngôn ngữ','语言'],guide:['Show labels','Hiện nhãn','显示标签'],hide:['Hide labels','Ẩn nhãn','隐藏标签'],
 close:['Close','Đóng','关闭'],back:['Back','Trở lại','返回'],prev:['Previous','Trước','上一个'],next:['Next','Tiếp','下一个'],
 studio:['Sculptures you can turn, pat and play with.','Xoay, xoa đầu và chơi cùng các bạn nhỏ.','转一转，摸摸头，和小家伙们一起玩。'],
 math:['A puzzle in numbers','Bài toán nhỏ','数字谜题'],mathText:['A collection of original math puzzles you can solve with a pencil or a short program. Each problem will have its own page and a worked example.','Một bộ câu đố toán học có thể giải bằng giấy bút hoặc một đoạn chương trình ngắn. Mỗi bài sẽ có trang riêng và ví dụ minh họa.','一组可以用纸笔或几行代码解决的原创数学题。每道题都有单独的页面和示例。'],
 winter:['December coding','Lập trình tháng 12','十二月编程挑战'],winterText:['A winter story told through daily coding challenges. Each day will bring a new chapter and a puzzle to solve.','Một câu chuyện mùa đông qua các thử thách lập trình hằng ngày. Mỗi ngày mở ra một chương mới và một câu đố.','用每天一道编程题串起一个冬日故事。每天都会有一段新情节和一个新谜题。'],
 open:['Open 3D','Mở mô hình 3D','打开 3D 模型'],standalone:['Open separately','Mở riêng','单独打开'],loading:['Setting up the scene…','Đang mở mô hình…','正在加载场景…'],
 preview:['Drag the portrait to turn it. The full interactive viewer is in My-desk.zip.','Kéo để xoay ảnh. Mở My-desk.zip để xem mô hình 3D tương tác.','拖动可以切换角度。解压 My-desk.zip 即可体验完整的 3D 模型。'],
 original:['Size shown for the first load. Controls are in English.','Dung lượng hiển thị là của lần tải đầu tiên. Các nút điều khiển dùng tiếng Anh.','所示大小为首次加载量。操作界面为英文。'],
 morePoses:['Additional poses load when selected.','Các tư thế khác sẽ được tải khi bạn chọn.','其他姿势在选择时加载。'],
 front:['Front','Chính diện','正面'],quarter:['¾ view','Góc ¾','斜侧面'],side:['Side','Bên cạnh','侧面'],rear:['Back','Sau lưng','背面'],
 letter:['Field notes','Sổ tay','随笔'],note:['A private page for anything you want to remember when you next unfold the map.','Một trang riêng để ghi lại điều bạn muốn nhớ khi mở bản đồ lần sau.','在这里留句话，等下次展开地图时再读。'],
 placeholder:['A note to my future self…','Vài dòng gửi mình sau này…','写给未来的自己…'],local:['Private to this browser. Nothing is sent.','Chỉ lưu trong trình duyệt này. Không gửi đi đâu cả.','仅保存在本机浏览器中，不会发送。'],save:['Save note','Lưu lời nhắn','保存留言'],saved:['Note saved','Đã lưu lời nhắn','留言已保存'],temp:['Kept until you close this page','Chỉ giữ đến khi đóng trang','仅保留到页面关闭'],
 drawing:['Sketchbook','Sổ vẽ','涂鸦本'],canvas:['Draw here with a finger or mouse','Vẽ ở đây bằng tay hoặc chuột','用手指或鼠标在这里画画'],
 undo:['Undo','Hoàn tác','撤销'],clear:['Clear','Xóa hết','清空'],hang:['Save drawing','Lưu tranh','保存画作'],hung:['Drawing saved','Đã lưu tranh','已保存画作'],restore:['Erase drawing','Xóa tranh','清除画作'],edit:['Edit drawing','Sửa tranh','编辑画作'],
 done:['Return to map','Về bản đồ','返回地图'],nav:['Explore the desk','Khám phá góc bàn','探索书桌'],blank:['Draw a line first','Vẽ một nét trước nhé','先画一笔吧'],pick:['Pick a color','Chọn màu','选颜色'],
 c0:['Coral','Đỏ san hô','珊瑚红'],c1:['Gold','Vàng','金黄'],c2:['Blue','Xanh lam','蓝色'],c3:['Green','Xanh lá','绿色'],c4:['Brown','Nâu','棕色'],c5:['Pink','Hồng','粉红'],
 ins:['Drag to turn or use arrow keys','Kéo để xoay hoặc dùng phím mũi tên','拖动或用方向键旋转']
};
const langCodes=['en','vi','zh-Hans'],langNames=['English','Tiếng Việt','简体中文'];
const cached={};
function read(key,otherwise){if(Object.prototype.hasOwnProperty.call(cached,key))return cached[key];try{return JSON.parse(localStorage.getItem('littleDesk.v1.'+key)??'null')??otherwise}catch{return cached[key]??otherwise}}
function write(key,value){cached[key]=value;try{localStorage.setItem('littleDesk.v1.'+key,JSON.stringify(value));return true}catch{return false}}
let lang=read('lang',0);if(![0,1,2].includes(lang))lang=0;
const t=k=>translations[k]?.[lang]||k;
const nameOf=i=>pieces[i].names[lang];
const file=(i,j=0)=>'media/'+i+'-'+j+'.webp';
const panel=$('panel'),theater=$('theater'),scene=$('scene'),content=$('content');
let hints=false,noticeTimer,backStack=[],current='',item=0,view=0,prevFocus=null,colors=['#d85345','#f7ad35','#459cca','#328979','#633e33','#d983af'],sketch=read('art',null),strokes=[],ink=0;
function toast(s){clearTimeout(noticeTimer);plain($('notice'),s);$('notice').className='show';noticeTimer=setTimeout(()=>$('notice').className='',2600)}
function title(id,key){$(id).ariaLabel=t(key)}
function rotator(el,count,get,change,open){
 let start=null,did=false;
 el.onpointerdown=e=>{if(e.button!==0||start)return;start=[e.clientX,get(),e.pointerId];did=false;el.setPointerCapture(e.pointerId)};
 el.onpointermove=e=>{
  if(!start||e.pointerId!==start[2])return;
  const dx=start[0]-e.clientX;
  if(Math.abs(dx)>6)did=true;
  const step=Math.round(dx/(el.clientWidth/(count===16?10:4)));
  const v=((start[1]+step)%count+count)%count;if(v!==get())change(v)
 };
 el.onpointercancel=el.onpointerup=el.onlostpointercapture=e=>{if(e.pointerId===start?.[2])start=null};
 el.onclick=e=>{if(!did||e.detail===0)open();did=false};
 el.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();change((get()+(e.key==='ArrowRight'?1:-1)+count)%count)}};
}
function button(op,label,cls='',attributes=''){return '<button class="'+cls+'" data-do="'+op+'" '+attributes+'>'+label+'</button>'}
function iconAction(op,icon,key,cls=''){
 return button(op,ic(icon),'tool '+cls,'aria-label="'+escapeName(t(key))+'"')
}
function visit(page,save=true){
 if(typeof spot==="function")spot(null);
 if(!panel.open)prevFocus=document.activeElement;
 if(current&&save)backStack.push([current,item,view]);current=page;
 let html='',head=t(page);
 switch(page){
  case 'lang':
   head=t('language');html=langNames.map((l,i)=>'<div class="languageRow"><span lang="'+langCodes[i]+'">'+l+'</span>'+button('lang'+i,ic(lang===i?'check':'ring'),'languageChoice','lang="'+langCodes[i]+'" aria-label="'+l+'" aria-pressed="'+(lang===i)+'"')+'</div>').join('');break;
  case 'projects':
   html='<div class="register">'+ATLAS.map((p,i)=>button('entry'+i,miniImg(p)+'<span>'+escapeName(p.title[lang])+'<small>'+t(p.url?'visit':(p.action==='gallery'?'studio':'planned'))+'</small></span>'+ic('arrow'),'row')).join('')+'</div><div class="flex">'+iconAction('drawing','pen','drawing')+iconAction('letter','book','letter')+'</div>';break;
  case 'math':case 'winter':{
   const p=ATLAS.find(q=>q.action===page);head=p.title[lang];
   html='<div class="study">'+miniImg(p)+'<span class="pending">'+t('planned')+'</span></div><p>'+t(page+'Text')+'</p><div class="flex">'+iconAction('close','check','done','solid')+'</div>';
   break}
  case 'help':
   html='<p>'+t(renderer?'introMap':'flatInfo')+'</p><div class="keylist">'+[...(renderer?[['tilt','tiltInfo'],['keys','keysInfo']]:[]),['gallery','pet'],['projects','indexText'],['ink','inkText'],['seal','sealText'],['tea','teaText'],['censer','smokeText'],['ship','sail'],['bloom','petals'],['arrange','moveHelp']].map(([k,v])=>'<div><b>'+t(k)+'</b><span>'+t(v)+'</span></div>').join('')+'</div><div class="flex">'+iconAction('close','check','done','solid')+'</div>';break;
  case 'gallery':
   html='<div class="cards">'+pieces.map((p,i)=>button('piece'+i,'<img src="'+file(i)+'" alt=""><span>'+escapeName(nameOf(i))+'</span>','card')).join('')+'</div>';
   
   break;
  case 'detail':{
   const piece=pieces[item];head=nameOf(item);
   html='<div class="portrait" tabindex="0" role="group" aria-label="'+t('ins')+'" style="background:'+piece.shade+'"><img id="angleImage" src="'+file(item,view)+'" alt="'+escapeName(head)+'" draggable="false"></div><div class="flex">'+['front','quarter','side','rear'].map((k,j)=>button('angle'+j,t(k),'angle','aria-pressed="'+(piece.views[j]===view)+'"')).join('')+'</div><p>'+escapeName(piece.intro[lang])+'</p>';
   if(full)html+='<div class="flex">'+button('open',ic('box')+t('open')+' · '+piece.mb.toLocaleString(langCodes[lang])+' MB','solid')+'</div><p class="hint" style="margin-top:11px">'+t('original')+(piece.lazy?' '+t('morePoses'):'')+'</p>';
   else html+='<p class="hint">'+t('preview')+'</p>';
   if(!backStack.length)html+='<div class="flex">'+button('all',t('gallery')+ic('arrow'))+'</div>';
   break}
  case 'letter':
   html='<p>'+t('note')+'</p><textarea id="note" aria-label="'+t('placeholder')+'" maxlength="1200" placeholder="'+t('placeholder')+'"></textarea><p class="hint">'+t('local')+'</p><div class="flex">'+iconAction('save','save','save','solid')+iconAction('draw','pen','drawing')+'</div>';break;
  case 'drawing':
   html='<canvas id="paint" width="700" height="700" aria-label="'+t('canvas')+'"></canvas><div class="flex" role="group" aria-label="'+t('pick')+'">'+colors.map((color,i)=>button('col'+i,'','color','aria-pressed="'+(ink===i)+'" aria-label="'+t('c'+i)+'" style="--color:'+color+'"')).join('')+'</div><div class="flex">'+iconAction('undo','undo','undo')+iconAction('clear','erase','clear')+iconAction('hang','save','hang','solid')+'</div>';break
 }
 plain($('heading'),head);content.innerHTML=html;
 if(page==='lang')for(const row of content.querySelectorAll('.languageRow'))row.onclick=e=>{if(!e.target.closest('button'))row.querySelector('button').click()};
 if(page==='letter'){$('note').value=noteDraft;$('note').oninput=()=>noteDraft=$('note').value}
 if(page==='detail'){
  const count=pieces[item].count;rotator(content.querySelector('.portrait'),count,()=>view,showAngle,()=>showAngle((view+1)%count))
 }
 if(page==='drawing')initCanvas();
 $('back').hidden=!backStack.length;
 if(!panel.open){panel.showModal();document.body.style.overflow='hidden'}
 panel.scrollTop=0;$('close').focus({preventScroll:true})
}
let noteDraft=read('note','');
function showAngle(i){
 view=i;$('angleImage').src=file(item,view);
 qa('.angle').forEach((b,k)=>b.setAttribute('aria-pressed',String(view===pieces[item].views[k])));

}
function exitPanel(){
 if(theater.open)leave3d();
 current='';backStack=[];panel.close();document.body.style.overflow='';
 if(prevFocus?.isConnected)prevFocus.focus({preventScroll:true})
}
function initCanvas(){
 const c=$('paint'),ctx=c.getContext('2d');ctx.lineWidth=14;ctx.lineCap='round';ctx.lineJoin='round';
 strokes=[];let pid=null,prev,edited=false;const first=new Image();
 if(sketch){first.onload=()=>{if(!edited)ctx.drawImage(first,0,0,700,700)};first.src=sketch}
 function remember(){if(strokes.length>=14)strokes.shift();strokes.push(ctx.getImageData(0,0,700,700));edited=true}
 function coords(e){const r=c.getBoundingClientRect();return [(e.clientX-r.left)*700/r.width,(e.clientY-r.top)*700/r.height]}
 function draw(e){if(e.pointerId!==pid)return;const p=coords(e);ctx.strokeStyle=colors[ink];ctx.beginPath();ctx.moveTo(...prev);ctx.lineTo(...p);ctx.stroke();prev=p}
 c.onpointerdown=e=>{if(pid!==null||e.button!==0)return;c.setPointerCapture(e.pointerId);pid=e.pointerId;remember();prev=coords(e);prev[0]+=.01;draw(e)};
 c.onpointermove=draw;c.onpointerup=c.onpointercancel=c.onlostpointercapture=e=>{if(e.pointerId===pid)pid=null};
 c.undo=()=>{if(strokes.length)ctx.putImageData(strokes.pop(),0,0)};
 c.clear=()=>{remember();ctx.clearRect(0,0,700,700)};
}
function installArt(){
 const c=$('paint'),ctx=c.getContext('2d');
 if(!ctx.getImageData(0,0,700,700).data.some((v,i)=>i%4===3&&v)){
  if(sketch){sketch=null;write('art',null);exitPanel();toast(t('restore'));return}
  plain($('heading'),t('blank'));return
 }
 sketch=c.toDataURL('image/png');let ok=write('art',sketch);exitPanel();toast(t(ok?'hung':'temp'))
}
let longLoad,viewerHash=false;
function open3d(){
 if(!full||theater.open)return;
 const f=document.createElement('iframe'),p=pieces[item];
 f.src='viewers/'+p.file+'.html';f.title=nameOf(item);f.allowFullscreen=true;
 $('apart').href=f.src;plain($('stageTitle'),nameOf(item));plain($('wait'),t('loading'));$('wait').hidden=false;
 f.onload=()=>{
  clearTimeout(longLoad);$('wait').hidden=true;
  try{f.contentDocument.addEventListener('keydown',e=>{if(e.key==='Escape'&&!e.defaultPrevented)leave3d()})}catch{}
 };
 theater.showModal();$('screen').append(f);$('exit').focus();
 longLoad=setTimeout(()=>{$('wait').hidden=true},25000);
 try{history.pushState({viewer:true},'','#'+p.file);viewerHash=true}catch{}
}
function leave3d(pop=false){
 clearTimeout(longLoad);$('screen').querySelector('iframe')?.remove();theater.close();
 if(!pop&&viewerHash&&history.state?.viewer)history.back();
 viewerHash=false
}
window.addEventListener('popstate',()=>{if(theater.open)leave3d(true)});
theater.oncancel=e=>{e.preventDefault();leave3d()};
panel.oncancel=e=>{e.preventDefault();if(backStack.length)action('back');else exitPanel()};
panel.addEventListener('click',e=>{if(e.target===panel){const r=panel.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)exitPanel()}});

function escapeName(s){return String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')}
function miniImg(p){return '<img alt="" src="'+escapeName(p.image||'media/piece'+p.model+'.webp')+'">'}
function openProject(p){
 if(p.url){location.href=p.url;return}
 visit(p.action)
}
function action(op,e){
 
 if(/^piece[0-9]+$/.test(op)){item=+op.slice(5);view=0;visit('detail');return}
 if(/^entry[0-9]+$/.test(op)){openProject(ATLAS[+op.slice(5)]);return}
 if(op.startsWith('angle')){showAngle(pieces[item].views[+op.slice(-1)]);return}
 if(/^lang[0-2]$/.test(op)){lang=+op.slice(-1);write('lang',lang);exitPanel();setText();return}
 if(op.startsWith('col')&&op.length===4){ink=+op.slice(-1);qa('.color').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===ink)));plain($('heading'),t('drawing'));return}
 switch(op){
 case 'lang':case 'gallery':case 'projects':case 'help':case 'letter':case 'drawing':visit(op);break;
 case 'all':visit('gallery',false);break;
 case 'draw':visit('drawing');break;
 case 'clear':$('paint').clear();break;
 case 'undo':$('paint').undo();break;
 case 'hang':installArt();break;
 case 'save':{let ok=write('note',noteDraft);exitPanel();toast(t(ok?'saved':'temp'));break}
 case 'open':open3d();break;
 case 'exit':leave3d();break;
 case 'close':exitPanel();break;
 case 'back':{const b=backStack.pop();if(!b)return exitPanel();item=b[1];view=b[2];visit(b[0],false);break}
 default:mapAction(op,e)
 }
}
window.addEventListener('pagehide',()=>{if(theater.open)leave3d(true)});
