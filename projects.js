// Coordinates are [x,z] in percent of the table layout, measured at the
// centre of the miniature's foot. The two positions describe wide and tall.
// To link another project, copy a record, give it a new id, and add a url.
// Use model 0, 1, 2 or 3. An optional image overrides the index and fallback icon.
const ATLAS=[
 {id:'sculptures',title:['3D Characters','Nhân vật 3D','立体角色'],model:0,
  at:[[42.8,44],[32.6,45.5]],angle:-.24,action:'gallery'},
 {id:'numbers',title:['Number Puzzles','Đố vui toán học','数字谜题'],model:1,
  at:[[28.3,66.5],[27,66]],angle:.32,action:'math'},
 {id:'december',title:['Winter Code','Mật mã mùa đông','冬日编程'],model:2,
  at:[[64.4,36.5],[69,34.3]],angle:-.42,action:'winter'}
];

// Gallery order determines the preview prefix (media/0-0.webp etc.).
// file is the viewer filename under viewers/ without .html. mb estimates the first load with a cold cache.
const pieces=[
 {file:'binggou',names:['Pánh Ú','Pánh Ú','Pánh Ú'],intro:['A red scarf for the snow. Turn Pánh Ú around to find the tiny tail.','Khăn đỏ ấm áp cho ngày tuyết rơi. Xoay Pánh Ú để tìm chiếc đuôi bé xíu nhé.','系上红围巾去看雪。转到背面，找找Pánh Ú的小尾巴。'],mb:3.3,views:[0,2,4,8],count:16,shade:'#cae7df'},
 {file:'tieu-tru',names:['Tiểu Trư','Tiểu Trư','小猪'],intro:['Tiểu Trư has a little beach companion. Look closely at the crab’s face.','Tiểu Trư có bạn đồng hành ở bãi biển. Nhìn kỹ khuôn mặt của bạn cua nhé.','小猪在海边交到了新朋友。仔细看看小螃蟹的表情。'],mb:9.5,lazy:true,views:[0,1,2,3],count:4,shade:'#ffe1cb'},
 {file:'numi',names:['Numi','Numi','Numi'],intro:['A white dog with a tiny guitar and a soft spot for campfires.','Một bạn cún trắng mê đàn ghi-ta và những đêm lửa trại.','一只抱着小吉他、喜欢围着篝火取暖的白色小狗。'],mb:4.6,lazy:true,views:[0,1,2,3],count:4,shade:'#d7e5f9'}
];
