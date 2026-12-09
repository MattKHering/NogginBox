const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname,'..');
const read = name => fs.readFileSync(path.join(root,name),'utf8');
const src = read('index.html').split('<script>')[1].split('</script>')[0];
const data = new Map();
const storage = {
  getItem: k=>data.get(k)??null, setItem: (k,v)=>data.set(k,v), removeItem: k=>data.delete(k)
};
function boot(){
  const nodes=new Map();
  function node(key){
    if(!nodes.has(key))nodes.set(key,{innerHTML:'',focus(){},append(){},
      querySelector:name=>node(key+name),
      querySelectorAll:()=>Array.from({length:4},(_,i)=>node(key+i))
    });
    return nodes.get(key);
  }
  const context=vm.createContext({document:{querySelector:node,createElement:node},localStorage:storage});
  vm.runInContext(src,context);
  return {run:code=>vm.runInContext(code,context),node};
}
let app=boot();
app.run("begin([1,6],false)");
const first=app.run('JSON.stringify(questionAt(session,0))');
app.node('#boardbutton').onclick();
app=boot();
assert.equal(app.run('session.hidden'),true);
assert.equal(app.run('JSON.stringify(questionAt(session,0))'),first);
assert(!app.node('#board').innerHTML.includes('Hide signal'));
app.node('#board0').onclick();
app=boot();
assert.equal(app.run('session.answers.length'),1);
assert(app.node('#board0').disabled);
app.node('#next').onclick();
app=boot();
assert.equal(app.run('session.pos'),1);
assert.equal(app.run('session.hidden'),false);
assert(app.node('#board').innerHTML.includes('Delivery addresses'));
app.node('#board0').onclick();
const finalCheckpoint=storage.getItem('nogginbox-active-v1');
app=boot();
app.node('#next').onclick();
assert.equal(JSON.parse(storage.getItem('copper-circuit-v1')).length,1);
assert.equal(storage.getItem('nogginbox-active-v1'),null);
storage.setItem('nogginbox-active-v1',finalCheckpoint);
app=boot();
assert.equal(app.run('session'),null);
storage.setItem('nogginbox-active-v1','{');
assert.equal(boot().run('session'),null);

async function offline(){
  const scope='https://example.org/NogginBox/';
  const events={},files=new Map();
  const cache={
    async addAll(urls){for(const url of urls)files.set(url,fs.readFileSync(path.join(root,new URL(url).pathname.split('/').pop())))},
    async match(url){return files.get(url)}
  };
  vm.runInNewContext(read('sw.js'),{
    URL,self:{registration:{scope},clients:{claim(){}},addEventListener:(key,cb)=>events[key]=cb},
    caches:{open:async()=>cache,keys:async()=>[]},fetch:async()=>{throw Error('offline')}
  });
  let work;
  events.install({waitUntil:p=>work=p});await work;
  events.activate({waitUntil:p=>work=p});await work;
  for(const address of [scope,scope+'index.html?homescreen']){
    events.fetch({request:{url:address,method:'GET',mode:'navigate'},respondWith:p=>work=p});
    assert.equal((await work).toString(),read('index.html'));
  }
  for(const icon of JSON.parse(read('app.webmanifest')).icons){
    const png=files.get(new URL(icon.src,scope).href);
    assert.equal(png.readUInt32BE(16),Number(icon.sizes.split('x')[0]));
  }
}
offline().then(()=>console.log('Passed resume, locked answer, completion recovery, offline navigation and icon checks.')).catch(e=>{console.error(e);process.exitCode=1});
