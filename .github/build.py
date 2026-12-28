"""Build Project Atlas into a new directory outside the checkout. Python 3.10+."""
import hashlib, json, re, shutil, sys, time
from pathlib import Path

root = Path(__file__).resolve().parents[1]
out = Path(sys.argv[1]).resolve()
if out.is_relative_to(root):
    raise SystemExit('Choose an empty output folder outside the website.')
out.mkdir(parents=True, exist_ok=True)
if any(out.iterdir()):
    raise SystemExit('Output folder must be empty.')
# Only publish website assets. Extend for additional public project folders.
folders = {'media', 'viewers', 'projects', 'assets'}
for p in root.iterdir():
    if p.is_symlink():
        continue
    if p.is_dir() and p.name in folders:
        if any(f.is_symlink() for f in p.rglob('*')):
            raise SystemExit('Unexpected symlink in '+p.name)
        shutil.copytree(p, out/p.name, ignore=shutil.ignore_patterns('.*'))
    elif p.is_file() and (p.name in {'CNAME','robots.txt','sitemap.xml'} or
        (not p.name.startswith('.') and p.suffix in {'.js','.css','.html','.ico','.svg','.webmanifest'})):
        shutil.copyfile(p, out/p.name)

versions = {}
def version(p):
    if p not in versions:
        versions[p] = hashlib.sha256(p.read_bytes()).hexdigest()[:16]
    return versions[p]

def url(folder, name):
    target = folder/name
    if not target.resolve().is_relative_to(out) or not target.is_file():
        raise SystemExit('Missing site asset: '+name)
    return name+'?v='+version(target)

def rewrite(p, transform):
    content = transform(p.read_text(encoding='utf-8'))
    p.write_text(content, encoding='utf-8')
    versions.pop(p, None)

def refs(p):
    def sub(m):
        name=m[2]
        if name.startswith(('/', '#', 'data:', 'blob:')) or ':' in name or '?' in name:
            return m[0]
        return m[1]+url(p.parent,name)
    rewrite(p,lambda s:re.sub(r'((?:src|srcset|href)=["\x27])([^"\x27\s]+)',sub,s))

def dynamic(p, folder, pattern, expressions):
    # Create the lookup in the file that uses it. Version changes propagate
    # to that file, then to the referencing HTML, with no separate manifest fetch.
    table={f.relative_to(p.parent).as_posix():version(f) for f in sorted(folder.glob(pattern))
           if f.is_file() and (folder!=out or f.parent==out/'media' or (f.parent==v and f.suffix=='.html'))}
    def patch(s):
        for expr in expressions:
            if s.count(expr)!=1:
                raise SystemExit('Review dynamic asset path in '+str(p)+': '+expr)
            s=s.replace(expr,'atlasAsset('+expr+')')
        return s+'\nfunction atlasAsset(path){const v='+json.dumps(table,ensure_ascii=True,separators=(',',':'))+'[path];return v?path+"?v="+v:path}\n'
    rewrite(p,patch)

# Work from leaves to parents so a changed pose updates the whole URL chain.
v=out/'viewers'
dynamic(v/'models.js',v/'poses','*.js',["'poses/'+id+'.js'"])
rewrite(v/'numi.html',lambda s:s.replace("song.src='song.mp3'", "song.src='"+url(v,'song.mp3')+"'"))
for html in v.glob('*.html'):
    if html.stem in {'numi','binggou','tieu-tru'}:
        refs(html)
dynamic(out/'gallery.js',out,'**/*',[
    "'media/'+i+'-'+j+'.webp'", "'viewers/'+p.file+'.html'", "p.image||'media/piece'+p.model+'.webp'"])
rewrite(out/'table.css',lambda s:re.sub(r'url\((media/[^)]+)\)',lambda m:'url('+url(out,m[1])+')',s))
refs(out/'index.html')

# Check a tiny build stamp once per navigation. An older cached HTML page
# may still reference the previous assets. Never interrupt an active session.
stamp=str(time.time_ns()//1000000)
(out/'atlas-version.txt').write_text(stamp)
guard="""<script>
(()=>{
 const u=new URL(location.href),key='atlas_build';
 if(u.searchParams.has(key)){
   u.searchParams.delete(key);history.replaceState(history.state,'',u);return
 }
 if(!/^https?:$/.test(location.protocol))return;
 let used=false;
 for(const event of ['pointerdown','keydown','wheel'])addEventListener(event,()=>used=true,{once:true,passive:true});
 fetch('atlas-version.txt?check='+Date.now(),{cache:'no-store'}).then(r=>r.ok?r.text():'').then(t=>{
   if(!used&&/^\\d{13}$/.test(t)&&Number(t)>STAMP){
     u.searchParams.set(key,t);location.replace(u.href)
   }
 }).catch(()=>{})
})();
</script>""".replace('STAMP',stamp)
rewrite(out/'index.html',lambda s:s.replace('</head>',guard+'\n</head>',1))
print('Built Project Atlas',stamp,'in',out)
