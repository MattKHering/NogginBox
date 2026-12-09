const fs=require('node:fs'), path=require('node:path'), vm=require('node:vm'), assert=require('node:assert/strict');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
const nodes=new Map(),saved=new Map();
function node(key){
  if(!nodes.has(key))nodes.set(key,{
    focus(){},classList:{add(){}},insertAdjacentHTML(where,value){this.innerHTML+=value},
    querySelector(selector){return node(key+selector)},
    querySelectorAll(selector){
      const matches=[...this.innerHTML.matchAll(/<button\b([^>]*)>/g)];
      return matches.flatMap(([_,attrs],i)=>{
        const part=attrs.match(/data-part="(\d+)"/);
        if(selector==='[data-part]'&&!part)return [];
        const b=node(key+':'+i);
        b.dataset={part:part?.[1]};
        return [b];
      });
    }
  });
  return nodes.get(key);
}
const ctx=vm.createContext({document:{querySelector:node},localStorage:{getItem:k=>saved.get(k),setItem:(k,v)=>saved.set(k,v)}});
const run=code=>vm.runInContext(code,ctx);
run(html.split('<script>')[1].split('</script>')[0].replace(/;launch\(\);/,';'));
for(let id=0;id<9;id++){
  run('begin(['+id+'],false)');
  const checkpoint=saved.get('nogginbox-active-v1');
  node('#how').onclick();
  const q=run('exampleFor('+id+')'),board=node('#demo');
  if(q.kind){
    const parts=()=>board.querySelectorAll('[data-part]');
    parts()[q.solution[0]].onclick();node('#undo').onclick();
    for(const i of q.solution)parts()[i].onclick();
    node('#check').onclick();
  }else{
    if(q.signal)node('#hide-example').onclick();
    for(const goal of q.path||[q.answer]){
      const buttons=board.querySelectorAll('button');
      buttons[q.choices.findIndex(v=>v!==goal)].onclick();
      buttons[q.choices.indexOf(goal)].onclick();
    }
  }
  assert.equal(node('#coach').textContent,'Example complete.');
  node('#again').onclick();node('#leave').onclick();
  assert.equal(run('page'),'play');
  assert.equal(saved.get('nogginbox-active-v1'),checkpoint);
  assert.equal(run('history.length'),0);
}
console.log('Passed all nine tutorial completions, replay and return without changing the saved round.');
