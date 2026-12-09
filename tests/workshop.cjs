const fs=require('node:fs'), path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const source=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8').split('<script>')[1].split('</script>')[0];
const ctx=vm.createContext({assert,document:{querySelector:()=>({})}, localStorage:{getItem:()=>null}});
vm.runInContext(source.replace(/;launch\(\);/,';'),ctx);
vm.runInContext(`
for(let i=0;i<1000;i++){
  for(const id of [7,8]){
    const q=puzzle(id,i%8,seeded(String(i)));
    assert(assemblyComplete(q,q.solution));
    assert(!assemblyComplete(q,q.solution.slice(1)));
    assert(!validMoves(q,[0,0]));
    assert.equal(JSON.stringify(q),JSON.stringify(puzzle(id,i%8,seeded(String(i)))));
    if(id===7)assert(!assemblyComplete(q,[...q.solution].reverse()));
  }
}
`,ctx);
console.log('Passed 2,000 workshop puzzle checks.');
