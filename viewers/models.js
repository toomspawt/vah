// Lossless GLB storage. Each pose is a classic script so it can load from
// file:// as well as a static host. The archive never changes float precision.
const DeskModels=(()=>{
 const incoming=new Map(), jobs=new Map();
 function put(id,str){incoming.set(id,str)}
 function take(id){
  const str=incoming.get(id);
  incoming.delete(id);
  if(!str)throw Error('Missing pose: '+id);
  if(Uint8Array.fromBase64)return Uint8Array.fromBase64(str);
  const raw=atob(str),out=new Uint8Array(raw.length);
  for(let i=0;i<raw.length;i++)out[i]=raw.charCodeAt(i);
  return out
 }
 // Each record holds either raw bytes, a reference to an earlier span, or
 // transposed byte planes predicted from the previous vector of the same type.
 function restore(packed){
  const h=new DataView(packed.buffer,packed.byteOffset,packed.length);
  const out=new Uint8Array(h.getUint32(0,true)),count=h.getUint32(4,true);
  let dest=0,src=8+count*11;
  for(let j=0,r=8;j<count;j++,r+=11){
   const bytes=h.getUint32(r,true),w=packed[r+8],cols=packed[r+9],op=packed[r+10];
   if(!w){
    const prev=h.getUint32(r+4,true);
    out.copyWithin(dest,prev,prev+bytes)
   }else if(!op){
    out.set(packed.subarray(src,src+bytes),dest);src+=bytes
   }else{
    const stride=w*cols,end=dest+bytes;
    for(let lane=0;lane<stride;lane++){
     for(let p=dest+lane;p<end;p+=stride)out[p]=packed[src++]
    }
    if(op>1){
     const Type=w===4?Uint32Array:w===2?Uint16Array:Uint8Array;
     const a=new Type(out.buffer,dest,bytes/w);
     if(op===3)for(let k=0;k<a.length;k++){let z=a[k];a[k]=(z>>>1)^-(z&1)}
     if(op===4){for(let k=cols;k<a.length;k++)a[k]^=a[k-cols]}
     else for(let k=cols;k<a.length;k++)a[k]+=a[k-cols]
    }
   }
   dest+=bytes
  }
  if(src!==packed.length||dest!==out.length||out[0]!==103||out[1]!==108)throw Error('Incomplete pose');
  return out
 }
 const unpack=z=>restore(fflate.gunzipSync(z));
 function initial(id){return unpack(take(id))}
 async function background(z){
  if(!window.Worker||!window.DecompressionStream)return unpack(z);
  // Transfer only the reconstructed model back to the renderer.
  const source=restore.toString()+`
  onmessage=async({data})=>{
   try{
    const stream=new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip'));
    const b=restore(new Uint8Array(await new Response(stream).arrayBuffer()));
    postMessage(b,[b.buffer])
   }catch(e){postMessage(null)}
  }`;
  const url=URL.createObjectURL(new Blob([source],{type:'text/javascript'}));
  let worker;
  try{
   worker=new Worker(url);
   const result=await new Promise(resolve=>{
    worker.onmessage=e=>resolve(e.data);
    worker.onerror=e=>{e.preventDefault();resolve(null)};
    worker.postMessage(z)
   });
   if(result)return result
  }catch(e){/* Some local browser policies disable blob workers. */}
  finally{worker?.terminate();URL.revokeObjectURL(url)}
  return unpack(z)
 }
 function load(id){
  if(jobs.has(id))return jobs.get(id);
  const task=new Promise((resolve,reject)=>{
   const script=document.createElement('script');
   script.src='poses/'+id+'.js';
   script.onload=()=>{
    script.remove();
    try{resolve(background(take(id)))}catch(e){reject(e)}
   };
   script.onerror=()=>{script.remove();reject(Error('Could not load '+id))};
   document.head.append(script)
  }).finally(()=>jobs.delete(id));
  jobs.set(id,task);return task
 }
 // Only the most recently selected pose can replace the current scene.
 function selector(prefix,store,change,fail){
  let ticket=0;
  return function request(k,first){
   const token=++ticket;
   const stage=document.getElementById('stage');
   stage.removeAttribute('aria-busy');
   if(store[k])return change(k,first);
   stage.setAttribute('aria-busy','true');
   load(prefix+k).then(bytes=>{
    if(ticket!==token)return;
    stage.removeAttribute('aria-busy');store[k]=bytes;
    change(k,first)
   }).catch(error=>{
    if(ticket!==token)return;
    stage.removeAttribute('aria-busy');console.error(error);
    fail('Pose unavailable. Check the viewers/poses folder and try again.')
   })
  }
 }
 return {put,initial,load,selector}
})();
