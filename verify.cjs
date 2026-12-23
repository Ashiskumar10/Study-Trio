// Optional diagnostics. Run with Node.js from the project root.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const dom={},mock=id=>dom[id]??={style:{setProperty(){}},querySelector:()=>({scrollIntoView(){}})}
const context={document:{documentElement:mock('page'),getElementById:mock},window:{scrollTo(){}},setInterval(){},localStorage:{getItem(){return null},setItem(){}},console,assert}
for (const file of ['gate/data.js','catalog.js','questions.js','app.js'])vm.runInNewContext(fs.readFileSync(file,'utf8'),context,{filename:file})
vm.runInNewContext(`
for(let c of ['CS','MA','PH']){
 choose(c)
 assert.equal(rows.length,c==='CS'?975:600)
 assert.equal(new Set(rows.map(q=>q.id)).size,rows.length)
 assert.equal(sum(units.map(u=>u.q.length)),rows.length)
 assert.equal(sum(topics.map(t=>t.q.length)),rows.length)
 console.log(c, left(),rows.length,topics.filter(t=>t.u!=='X').sort(order).slice(0,4).map(t=>[t.label,t.r]),topics.filter(t=>!t.f).map(t=>t.k))
 for(let j in exams){
 let rr=rows.filter(q=>q.j==j)
 assert.equal(sum(rr.map(q=>q.marks)),100)
 assert.equal(rr.length,c==='CS'?65:60)
 if(c!=='CS')for(let [t,m] of Object.entries({MCQ:50,MSQ:20,NAT:30}))assert.equal(sum(rr.filter(q=>q.type===t).map(q=>q.marks)),m)
 console.log(exams[j].label,units.map(u=>u.values[j]).join(' '),rr.filter(q=>q.mta).map(q=>q.num))
 }
 for(let func of [overview,yearly,topicView,finder,checklist,strategy,difficultyPage,practice,syllabus,sources]){
 let page=func()
 assert(!/undefined|NaN/.test(page),func.name)
 }
 for(let t of topics){openTopic(t.k);assert.equal(filtered().length,t.q.length)}
 for(let u of units.filter(u=>u.k!=='X')){unit=u.k;assert(!/undefined|NaN/.test(checklist()))}
 for(profile=0;profile<4;profile++)assert(!/undefined|NaN/.test(strategy()))
}
`,context)
