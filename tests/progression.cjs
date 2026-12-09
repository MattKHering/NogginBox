// Run with node tests/progression.cjs from any directory.
const { readFileSync } = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const html = readFileSync(path.join(__dirname, '../index.html'), 'utf8');
const script = html.split('<script>')[1].split('</script>')[0];
const context = vm.createContext({
  document: {querySelector: () => ({})},
  localStorage: {getItem: () => null},
  assert
});
vm.runInContext(script.replace(/;launch\(\);/, ';'), context);
vm.runInContext(`
history = [{name:'Relay Trace',score:2,total:5},{name:'Daily circuit',score:8,total:9},
  {name:'Training day 1',games:roundBreakdown([0,0,1],[true,true,false])}];
assert.equal(recentScores()[1].correct,2);
assert.equal(recentScores()[1].total,6);
assert.equal(recentScores()[0].total,2);
assert.equal(practicePick().id,1);
history.push(...Array(5).fill({name:'Relay Trace',score:5,total:5}),{name:'Gauge Check',score:1,total:5});
assert.equal(practicePick().id,0);
assert.equal(recentScores()[1].total,25);
assert.equal(planIds(1)[1],0);
for(let seed=0;seed<2000;seed++){
  const level=seed%5;
  const q=puzzle(6,level,seeded(String(seed)));
  assert.equal(q.directions.length,Math.min(6,3+level));
  const unique=new Set(q.choices);
  assert.equal(unique.size,16);
  let x='ABCD'.indexOf(q.start[0]),y=Number(q.start[1])-1;
  for(const step of q.directions){
    if(step.startsWith('North'))y--;
    if(step.startsWith('South'))y++;
    if(step.startsWith('East'))x++;
    if(step.startsWith('West'))x--;
    assert(x>=0 && x<4 && y>=0 && y<4);
  }
  assert.equal(q.answer,'ABCD'[x]+(y+1));
  assert.equal(JSON.stringify(q),JSON.stringify(puzzle(6,level,seeded(String(seed)))));
  assert.equal((puzzleBoard(q).match(/<button/g)||[]).length,16);
}
`, context);
console.log('Passed practice history, recommendations, and 2,000 seeded delivery routes.');
