// All calculations use the printed paper order. GATE sessions are averaged within year.
const el=id=>document.getElementById(id), sum=a=>a.reduce((s,x)=>s+x,0), mean=a=>sum(a)/a.length,
years=Array.from({length:10},(_,i)=>2017+i), fmt=x=>Number(x.toFixed(2)), pct=x=>fmt(x*100)+'%',
link=(url,name)=>`<a target="_blank" rel="noopener" href="${url}">${name} ↗</a>`,
button=(label,fn,cls='link')=>`<button class="${cls}" onclick="${fn}">${label}</button>`,
options=(label,items,v,fn)=>`<select aria-label="${label}" onchange="${fn}">${items.map(([k,t])=>`<option value="${k}" ${String(v)===String(k)?'selected':''}>${t}</option>`).join('')}</select>`,
table=(headers,rows,cls='')=>`<div class="scroll"><table class="${cls}"><thead><tr>${headers.map(s=>'<th>'+s+'</th>').join('')}</tr></thead><tbody>${rows.map(row=>'<tr>'+row.map(s=>'<td>'+s+'</td>').join('')+'</tr>').join('')}</tbody></table></div>`,
card=(label,value,desc,cls='')=>`<article class="${cls}"><small>${label}</small><div class="big">${value}</div>${desc}</article>`,
section=(title,content)=>`<section><h2>${title}</h2>${content}</section>`,
bar=(n,max)=>`<div class="bar"><i style="width:${pct(n/max)}"></i></div>`,
today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Kolkata'}).format(new Date()),
left=()=>Math.max(0,Math.round((Date.parse(p.date)-Date.parse(today()))/86400000))
const mta={MA:{2022:[15],2025:[57],2026:[10]},PH:{2017:[29],2022:[16,20,57],2024:[38,42]},CS:{2023:[2]}}
function records(code){
 const cs=code==='CS'
 return (cs?papers:JAM[code]).flatMap((paper,j)=>paper.q.map((tag,i)=>{
 let n=i+1,u=code==='PH'&&tag.startsWith('M')&&tag.length===2&&['MR','MQ','MT','MN'].includes(tag)?'R':tag[0]
 let num=cs?(i<10?'GA '+(paper.year===2017?56+i:n):'CS '+(paper.start+i-10)):'Q'+n
 let type=cs?({C:'MCQ',S:'MSQ',N:'NAT'})[paper.types?.[i]]||'Unmapped':n<=30?'MCQ':n<=40?'MSQ':'NAT'
 let marks=cs?(i<5||i>=10&&i<35?1:2):(n<=10||n>=41&&n<=50?1:2)
 return {id:code+'-'+j+'-'+n,j,y:paper.year,label:paper.label,tag,u,num,type,marks,url:paper.url,key:paper.key||'',mta:mta[code][paper.year]?.includes(n)||false}
 }))
}
let code,p,rows,exams,units,topics,screen,unit='',tag='',year='',format='',status='',trend='',by='r',period='5',profile=0,hours=4,notes={},canSave=true
const stateKey='study-trio-2027-v1'
try{notes=JSON.parse(localStorage.getItem(stateKey))||{}}catch{canSave=false}
const save=()=>{try{localStorage.setItem(stateKey,JSON.stringify(notes))}catch{canSave=false}if(!canSave)el('storage').innerText='Storage disabled. Session only.'}
function stat(k,label,isTopic){
 const q=rows.filter(x=>(isTopic?x.tag:x.u)===k)
 const values=exams.map((e,j)=>sum(q.filter(x=>x.j===j).map(x=>x.marks)))
 const annual=years.map(y=>mean(values.filter((v,i)=>exams[i].year===y)))
 const r=mean(annual.slice(5)),m=mean(annual),d=fmt(r-mean(annual.slice(0,5))),f=values.filter(Boolean).length,
 yr=annual.filter(Boolean).length,rf=annual.slice(5).filter(Boolean).length
 const split=['MCQ','MSQ','NAT'].map(type=>sum(q.filter(x=>x.type===type).map(x=>x.marks)))
 return {k,label,q,values,annual,r,m,d,f,yr,rf,split,u:isTopic?q[0]?.u||k[0]:k}
}
function choose(c){
 code=c;p=profiles[c];exams=c==='CS'?papers:JAM[c];rows=records(c)
 units=Object.entries(p.units).map(([k,v])=>stat(k,v,false))
 topics=Object.entries(p.topics).map(([k,v])=>stat(k,v,true))
 for(let u of units){
 let group=topics.filter(t=>t.u===u.k).sort(order),cumulative=0
 group.forEach((t,i)=>{t.rank=i+1;t.share=u.r?t.r/u.r:0
 t.phase=cumulative<.8*u.r-1e-8?1:2
 cumulative+=t.r;t.cum=u.r?cumulative/u.r:0
 t.tier=u.k==='X'?0:(t.rf>=4&&t.share>=.18)?1:t.rf>=3||t.yr>=6?2:3})
 }
 unit=tag=year=format=status=trend='';period='5';by='r';profile=notes[c+'profile']||0;hours=notes[c+'hours']||4
 document.documentElement.style.setProperty('--ink',p.ink);document.documentElement.style.setProperty('--tint',p.tint)
 el('people').innerHTML=Object.entries(profiles).map(([k,v])=>`<button class="person ${k===code?'active':''}" style="--ink:${v.ink};--tint:${v.tint}" onclick="choose('${k}')"><i>${k}</i><span>${v.name}<small>${v.exam} · ${k==='CS'?'CSE':v.label}</small></span></button>`).join('')
 el('counter').innerText=left()?left()+' days left':today()===p.date?'Exam day':'Exam date passed'
 el('dateLabel').innerText=p.time;el('kicker').innerText=p.exam+' 2027  /  '+code+'  /  '+p.name;el('title').innerText=p.label
 document.title=p.label+' · Study Trio';if(!canSave)el('storage').innerText='Storage disabled. Session only.'
 show('Overview')
}
function order(a,b){return b.r-a.r||b.rf-a.rf||b.m-a.m||a.k.localeCompare(b.k)}
function show(name){
 screen=name
 const tabs={'Overview':overview,'Yearly marks':yearly,'Topics':topicView,'PYQ finder':finder,'Checklist':checklist,'Study plan':strategy,'Difficulty':difficultyPage,'Practice':practice,'Syllabus':syllabus,'Sources':sources}
 if(code==='CS')tabs['Original GATE']=original
 el('tabs').innerHTML=Object.keys(tabs).map(t=>button(t,`show('${t}')`,name===t?'active':'')).join('')
 el('panel').innerHTML=tabs[name]()
 el('tabs').querySelector('.active').scrollIntoView({inline:'nearest',block:'nearest'})
 window.scrollTo(0,0);if(name==='Checklist')progress();clock()
}
function original(){return '<iframe title="Complete original GATE dashboard" src="gate/index.html"></iframe>'}
function openTopic(k){unit='';tag=k;year=format=status='';show('PYQ finder')}
function openUnit(k){unit=k;tag=trend='';show('Topics')}
const pick=t=>button(t.label,`openTopic('${t.k}')`),pickUnit=u=>button(u.label,`openUnit('${u.k}')`)
const sign=n=>`<span style="color:${n<0?'#a14a0b':'var(--ink)'}">${n>0?'+':''}${fmt(n)}</span>`
const range=v=>Math.min(...v)+'–'+Math.max(...v)
function overview(){
 const ranked=units.filter(x=>x.k!=='X').sort((a,b)=>b[by]-a[by]),top=ranked[0],best=topics.filter(t=>t.u!=='X').sort(order)
 let first=best.filter(t=>t.phase===1)
 return `<div class="grid">${card('Top unit · '+(by==='r'?'5':'10')+' years',fmt(top[by])+' marks',top.label,'spot')}

 ${card('Recent topic leader',fmt(best[0].r)+' marks',best[0].label)}
 ${card('Phase 1 · recent mean',fmt(sum(first.map(t=>t.r)))+' / 100',first.length+' priority groups')}
 ${card('Papers checked',exams.length+' / '+exams.length,rows.length+' questions · '+sum(rows.map(x=>x.marks))+' marks')}</div>
 <section><div class="row"><h2>Where the marks come from</h2>${options('Rank units',[['r','Rank by 5 years'],['m','Rank by 10 years']],by,"by=this.value;show('Overview')")}</div>
 <p class="sub">Mean marks per paper. Δ compares 2022–26 with 2017–21. Select a unit to see its topics.</p>
 ${table(['Unit','Ranked mean','10 yr','5 yr','Δ','Min–max','Papers','Questions'],[...ranked,...units.filter(x=>x.k==='X')].map((u,i)=>[(u.k==='X'?'':(i+1)+'. ')+pickUnit(u),bar(u[by],top[by]),fmt(u.m),fmt(u.r),sign(u.d),range(u.values),u.f+'/'+exams.length,u.q.length]))}
 <div class="note">${code==='CS'?'The official split is 15 aptitude, 13 maths and 72 core marks. Historical maths tags include graph theory. '+button('Open the original dashboard and 249-step plan →',"show('Original GATE')"):p.time+' · 3 hours · 60 questions · 100 marks. '+(code==='MA'?'Legacy questions are counted for reconciliation and excluded from priorities.':'Seven syllabus units. Use the same afternoon slot for mock practice.')}</div></section>
 <div class="grid wide"><article><h2>Start with these topics</h2>${table(['Topic','5 yr','Years'],best.slice(0,5).map(t=>[pick(t),fmt(t.r),t.yr+'/10']))}</article>
 <article><h2>Build your revision queue</h2><p>Open a topic, find the question in the linked paper, and mark the result. Flag mistakes for a fresh attempt without notes.</p><p><b>${rows.filter(q=>notes[q.id]==='Solved').length}</b> solved · <b>${rows.filter(q=>notes[q.id]==='Review').length}</b> to retry</p>${button('Browse questions →',"show('PYQ finder')",'btn')} ${button('Study plan',"show('Study plan')",'')}</article></div>
 <small>Independent classification, not official chapter weights. Phase 1 uses a cumulative 80% target within each active unit and can overshoot it. Historical coverage does not predict a score.</small>`
}
function yearly(){
 let ranked=[...units].sort(order)
 let max=Math.max(...ranked.flatMap(u=>u.annual))
 const vals=a=>a.map(n=>`<span class="heat" style="background:color-mix(in srgb,var(--ink) ${4+32*n/max}%,white)">${fmt(n)}</span>`)
 return section('Unit marks by year',`<p class="sub">Darker cells indicate more marks. GATE sessions are averaged within each year.</p>${table(['Unit',...years],[...ranked.map(u=>[pickUnit(u),...vals(u.annual)]),['Total',...years.map((_,i)=>sum(units.map(u=>u.annual[i]))) ]])}`)+
 section('Format split',`<div class="row">${options('Format window',[['5','2022–26'],['10','2017–26'],...years.map(y=>[y,y])],period,"period=this.value;show('Yearly marks')")}<small>Printed marks summed over the selected papers</small></div>
 <p><b style="color:var(--ink)">■ MCQ</b> &nbsp; <b style="color:#9a5900">■ MSQ</b> &nbsp; <b style="color:#465fa0">■ NAT</b></p>${splitTable(ranked)}`)+
 section('Every paper · marks audit',`<p class="sub">${ranked.map(u=>u.k+' = '+u.label).join(' · ')}</p>${table(['Paper',...ranked.map(u=>u.k),'Total'],exams.map((e,i)=>[button(e.label,`year='${e.year}';tag=unit=status=format='';show('PYQ finder')`),...vals(ranked.map(u=>u.values[i])),sum(ranked.map(u=>u.values[i]))]))}`)
}
function splitTable(ranked){
 const scope=q=>+period>10?q.y===+period:q.y>=2027-period
 function line(label,qs){
 let a=qs.filter(scope),n=sum(a.map(q=>q.marks)),v=['MCQ','MSQ','NAT','Unmapped'].map(t=>sum(a.filter(q=>q.type===t).map(q=>q.marks))),w=v.map(x=>n?pct(x/n):'0%')
 return [label,`<div class="bar"><i style="width:${w[0]}"></i><b style="width:${w[1]}"></b><em style="width:${w[2]}"></em></div>`,...v.slice(0,code==='CS'?4:3),n]
 }
 return table(['Unit','Mix','MCQ','MSQ','NAT',...(code==='CS'?['Unmapped']:[]),'Total'],[...ranked.map(u=>line(u.label,u.q)),line('Total',rows)])+(code==='CS'?'<p class="sub">GATE format tags are verified for 2023–26 only. Earlier marks are shown in grey.</p>':'')
}
const unitSelect=(fn,all=true)=>options('Unit',[...(all?[['','All units']]:[]),...Object.entries(p.units).filter(([k])=>all||k!=='X')],unit,'unit=this.value;tag="";'+fn)
function tier(t){return `<span class="pill t${t.tier}">${['Legacy','1 · High','2 · Medium','3 · Low'][t.tier]}</span>`}
function topicView(){
 let list=topics.filter(t=>(!unit||t.u===unit)&&(!trend||({rise:t.d>=1,fall:t.d<=-1,repeat:t.yr>=8,new:t.rf>=2&&t.yr===t.rf})[trend]||String(t.tier)===trend)).sort(order)
 return section('Topic priorities for 2027',`<div class="filters">${unitSelect("show('Topics')")}${options('Signal',[['','All signals'],['repeat','Recurring · ≥8 years'],['new','New in recent five years'],['rise','Rising · Δ ≥1'],['fall','Falling · Δ ≤−1'],['1','Tier 1 · High'],['2','Tier 2 · Medium'],['3','Tier 3 · Low']],trend,"trend=this.value;show('Topics')")}</div>
 <p class="sub">Sorted by 2022–26 mean. Δ compares five-year windows. Select a topic for year-by-year PYQs. Share refers to that unit’s recent marks.</p>
 ${list.length?table(['Topic','Unit','Priority','10 yr','5 yr','Δ','Share','Years','Papers','Range'],list.map(t=>[pick(t),t.u,tier(t),fmt(t.m),fmt(t.r),sign(t.d),t.u==='X'?'—':pct(t.share),t.yr+'/10',t.f+'/'+exams.length,range(t.values)])):'<p>No matching topics in this selection.</p>'}
 <div class="note">High priority requires appearances in at least four recent years and at least 18% of the unit’s recent marks. Medium covers the remainder appearing in ≥3 recent or ≥6 total years. Low means later revision. New means ≥2 recent years and no earlier occurrence. These are planning rules, not predicted probabilities.</div>
 <small>${units.map(u=>u.k+' = '+u.label).join(' · ')}</small>`)+section('Yearly topic marks',table(['Topic',...years],list.map(t=>[pick(t),...t.annual.map(n=>`<span class="heat" style="background:color-mix(in srgb,var(--ink) ${4+32*n/Math.max(...t.annual,1)}%,white)">${n}</span>`)])))
}
function filtered(){
 return rows.filter(q=>(!unit||q.u===unit)&&(!tag||q.tag===tag)&&(!year||q.y==year)&&(!format||q.type===format)&&(!status||(notes[q.id]||'New')===status)).sort((a,b)=>b.y-a.y||a.j-b.j)
}
function finder(){
 let list=filtered(),fn="show('PYQ finder')"
 return section('Previous questions by topic',`<div class="filters">${unitSelect(fn)}
 ${options('Topic',[['','All topics'],...topics.filter(t=>!unit||t.u===unit).sort(order).map(t=>[t.k,t.label])],tag,'tag=this.value;'+fn)}
 ${options('Year',[['','All years'],...years.slice().reverse().map(y=>[y,y])],year,'year=this.value;'+fn)}
 ${options('Format',[['','All formats'],...[...new Set(rows.map(q=>q.type))].map(t=>[t,t])],format,'format=this.value;'+fn)}
 ${options('Result',[['','Any status'],...['New','Review','Solved'].map(t=>[t,t])],status,'status=this.value;'+fn)}
 ${button('Clear',`unit=year=tag=format=status='';${fn}`,'')}</div>
 <div class="row"><b>${list.length} questions · ${sum(list.map(q=>q.marks))} printed marks</b>${button('Export matches', 'exportCSV(true)','')}</div>
 <p class="sub">Open the official paper and find the printed number. For shared PDFs use the indicated session. MTA means marks to all. Records reference the original questions, including figures, rather than transcribed text.</p>
 ${list.length?exams.map((e,j)=>({e,l:list.filter(q=>q.j===j)})).filter(a=>a.l.length).sort((a,b)=>b.e.year-a.e.year).map(({e,l})=>`<div class="group"><div class="row"><h3>${e.label} · ${l.length} questions</h3><div>${link(e.url,'Paper')} &nbsp; ${e.key?link(e.key,'Answer key'):'<small>Key unverified</small>'}</div></div>
 ${table(['Question','Topic','Format','Marks','Practice'],l.map(q=>[q.num+(q.mta?' · MTA':''),pick(topics.find(t=>t.k===q.tag)),q.type,q.marks,options(e.label+' '+q.num,[['New','New'],['Review','Review'],['Solved','Solved']],notes[q.id]||'New',`notes['${q.id}']=this.value;save();if(status)show('PYQ finder')`)]))}</div>`).join(''):'<p class="blank">No questions match. Try a different year or clear the filters.</p>'}`)
}
function exportCSV(matches=false){
 const q=matches?filtered():rows
 let lines=[['Paper','Session','Number','Unit','Topic','Format','Marks','Known MTA or key status','Practice','Official paper','Key'],...q.map(x=>[code,x.label,x.num,p.units[x.u],p.topics[x.tag],x.type,x.marks,x.mta?'MTA':x.key?'See key':'Unverified',notes[x.id]||'New',x.url,x.key])]
 download(code+'-questions.csv','\ufeff'+lines.map(r=>r.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')).join('\r\n'),'text/csv')
}
function download(name,content,mime){
 let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([content],{type:mime}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
function steps(t){return (p.drills[t.k]||'').split('|').filter(Boolean)}
const stepId=(t,i)=>code+'-task-'+t.k+i
function progress(){
 let all=topics.flatMap(t=>steps(t).map((_,i)=>stepId(t,i))),a=all.filter(id=>notes[id]).length
 el('progress').innerText=a+' of '+all.length+' practice steps completed · '+pct(a/all.length)
 el('meter').value=a/all.length
}
function checklist(){
 if(!unit||unit==='X')unit=units.filter(u=>u.k!=='X').sort(order)[0].k
 let list=topics.filter(t=>t.u===unit).sort(order)
 let leading=list.filter(t=>t.phase===1),v=sum(leading.map(t=>t.share))
 function group(t){return `<div class="group"><div class="row"><h3>${t.rank}. ${t.label} &nbsp; ${tier(t)}</h3>${button('View '+t.q.length+' PYQs →',`openTopic('${t.k}')`)}</div><p class="sub">${fmt(t.r)} recent marks · ${fmt(t.m)} decade mean · ${t.yr}/10 years · cumulative share ${pct(t.cum)}</p>
 <div class="checks">${steps(t).map((s,i)=>`<label><input type="checkbox" ${notes[stepId(t,i)]?'checked':''} onchange="notes['${stepId(t,i)}']=this.checked;save();progress()">${s}</label>`).join('')}</div></div>`}
 return section('80/20 checklist',`<div class="row">${unitSelect("show('Checklist')",false)}<b id="progress"></b></div><progress id="meter" max="1"></progress>
 <div class="note">First pass · ${leading.length} of ${list.length} groups covered ${pct(v)} of this unit’s recent marks. We add groups in descending order until reaching 80%. Some units need every group. The individual drills are study suggestions, not individually measured weights.</div>
 <h3>Phase 1 · Start here</h3>${leading.map(group).join('')}
 <h3>Phase 2 · Complete the unit</h3>${list.filter(t=>t.phase===2).map(group).join('')||'<p>All groups are in Phase 1. Revisit the hardest variants and solve mixed problems.</p>'}
 <div class="note">Phase 3 · Retest mistakes after 1, 7 and 21 days. Defer rare variants until you can solve the standard questions in every unit.</div>
 ${code==='CS'?button('Open the original 249-step checklist',"show('Original GATE')",''):''}`)
}
function difficultyPage(){
 if(code==='CS')return section('GATE difficulty and timing','<p>Open the embedded dashboard and select Difficulty for all 11 subjects, timing estimates and seven format-verified papers.</p>')+original()
 return section('Difficulty and scoring potential','<p>Estimated time for a prepared student on a typical two-mark question. The ratings reflect the number of reasoning steps and calculation load. Official papers do not report solve times or success rates.</p>'+table(['Unit','Concepts','Calculation','Minutes','Scoring potential','Practice cue'],Object.entries(skillRows[code]).map(([k,[c,n,m,a,b]])=>[pickUnit(units.find(u=>u.k===k)),c,n,m,b,a]),'left'))+section('Where numerical entries appeared','<p>These totals cover all ten papers. NAT counts measure answer format. MCQs and MSQs can involve calculations too.</p>'+table(['Unit','NAT questions','NAT marks','Share of unit marks'],units.map(u=>[pickUnit(u),u.q.filter(q=>q.type==='NAT').length,u.split[2],pct(u.split[2]/sum(u.split))])))
}
function strategy(){
 const cs=code==='CS',n=left(),total=n*hours,labels=['Learn concepts','Timed PYQs','Spaced revision','Mocks + analysis'],v=[[45,30,15,10],[12,28,30,30],[24,40,20,16],[10,25,25,40]][profile],
 core=units.filter(u=>u.k!=='X'),pool=total*(100-v[3])/100
 const start=profile===0?.55:profile===2?.2:.35
 const amount=u=>pool*(start/core.length+(1-start)*u.r/sum(core.map(x=>x.r)))
 const easy=code==='MA'?'Rank and consistency, standard convergence tests and separable ODEs':code==='PH'?'Unit checks, radioactive decay, circuit reduction and truth tables':'Aptitude, number representation and key closures'
 return section('Budget your remaining time',`<p>${n} calendar days from ${today()} IST to ${p.date}, excluding exam day. ${p.time}.</p>
 <div class="row">${options('Preparation stage',['Beginner','Revision stage','Time limited','Top rank'].map((x,i)=>[i,x]),profile,"profile=+this.value;notes[code+'profile']=profile;save();show('Study plan')")}
 <label>Hours/day <input type="number" min=".5" max="16" step=".5" value="${hours}" onchange="hours=Math.min(16,Math.max(.5,Number(this.value)||4));notes[code+'hours']=hours;save();show('Study plan')"></label><b>${fmt(total)} available hours</b></div>
 <p>${['Start with fundamentals in every unit. Use untimed worked examples before a weekly sectional test.','Take a diagnostic and fix the two biggest sources of lost marks each week.','Prioritise repeated question types. Keep short sessions for every lower-ranked unit.','Run mixed, timed sets. Separate conceptual errors from avoidable errors and re-solve both.'][profile]}</p>
 ${table(['Activity','Share','','Hours'],labels.map((s,i)=>[s,v[i]+'%',bar(v[i],50),fmt(total*v[i]/100)]))}
 <div class="note">Budget for ${Math.floor(total*v[3]/600)} complete mock-and-review blocks of 6 hours. Use leftover time for sectionals. Reserve 2025 and 2026 as unseen mocks. Use earlier papers for drills, and new practice sets if you need more mocks.</div>
 <h3>Unit allocation excluding mocks</h3>${table(['Unit','Hours','Share'],core.sort(order).map(u=>[pickUnit(u),fmt(amount(u)),pct(start/core.length+(1-start)*u.r/sum(core.map(x=>x.r)))]))}
 <small>${pct(start)} is shared equally across units, the rest follows five-year weights. Rounding can affect totals.</small>`)+
 section('Exam technique',`<p><b>Scoring practice</b> · ${easy}. These are suggested starting points. Use mock accuracy to choose what to attempt first.</p>
 ${cs?'<p>Try 25 minutes for aptitude, 60 for short technical questions, 75 for longer problems and 20 for review.</p>':table(['Suggested order','Minutes','Approach'],[['A · MCQ','70','Bank direct answers, flag uncertain choices.'],['C · NAT','60','Estimate order of magnitude, then compute.'],['B · MSQ','35','Check every option independently.'],['Review','15','Check signs, units and entered values.']],'left')}
 <p>Wrong MCQ answers lose one third of the question value. An uninformed four-way guess has zero expected gain. MSQ has no partial credit. NAT and MSQ have no negative marking. Move on after 90 seconds without progress.</p>
 <p>Practise with the official on-screen calculator in a mock. Rehearse brackets, powers, logs and angle modes with the mouse. Keep extra digits until the end and check the requested rounding.</p>
 ${cs?link('https://gate2027.iitm.ac.in/','GATE mock links'):link('https://jam.iitkgp.ac.in/','JAM exam portal')}`)+
 (cs?button('Original schedule and difficulty guide',"show('Original GATE')",'btn'):section('Difficulty estimates',`<p class="sub">Coaching estimates for a prepared student per typical two-mark problem. No measured success rates or candidate timings.</p>${table(['Unit','Concepts','Calculation','Minutes','Potential','Practice cue'],Object.entries(skillRows[code]).map(([k,[c,n,m,a,b]])=>[p.units[k],c,n,m,b,a]),'left')}`))
}
const brochure='https://jam.iitkgp.ac.in/docs/Info_Brochure_v3.pdf'
function syllabus(){
 if(code==='CS')return section('GATE 2027 · syllabus changes',`<p>Update Digital Logic, COA and Networks. The original dashboard contains the section-by-section comparison, omissions and preparation checklist.</p>${button('Open full comparison →',"show('Original GATE')",'btn')} <p>Choose <b>2027 syllabus</b> inside the original dashboard.</p>${link('https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/CS_GATE2027_Syllabus.pdf','IIT Madras 2027')} · ${link('https://gate2026.iitg.ac.in/doc/GATE2026_Syllabus/CS_2026_Syllabus.pdf','IIT Guwahati 2026')}`)
 return section('2026 → 2027 · syllabus comparison',`<div class="note"><b>No substantive change identified.</b> No topic additions, deletions or changes in scope found across the ${code==='MA'?'three Mathematics':'seven Physics'} units. Formatting, spacing and hyphenation differ.</div>
 <p>${link('https://jam2026.iitb.ac.in/files/syllabus_'+code+'.pdf','IIT Bombay · 2026 '+code)} &nbsp; ${link('https://jam.iitkgp.ac.in/docs/'+code.toLowerCase()+'_2027_syllabus.pdf','IIT Kharagpur · 2027 '+code)}</p>
 ${table(['Official unit (shortened)','2027 status','Study groups'],units.filter(u=>u.k!=='X').map(u=>[pickUnit(u),'Unchanged',topics.filter(t=>t.u===u.k).map(t=>t.label).join(' · ')]),'left')}
 <p class="sub">Study groups are editorial. Use the PDFs for exact wording.</p>`)+
 section('14 February 2027 · '+p.time.split(' · ')[1],`<p>Three hours, computer based. All three sections are compulsory. Unattempted responses earn zero. Candidates may see a different question order.</p>
 ${table(['Section','Questions','Marks','Penalty for wrong answer'],[['A · MCQ','10 × 1 + 20 × 2',50,'−⅓ or −⅔'],['B · MSQ','10 × 2',20,'None · no partial credit'],['C · NAT','10 × 1 + 10 × 2',30,'None · virtual keyboard'],['Total',60,100,'']])}
 <p>${link(brochure+'#page=17','Official brochure ``2.5–2.6, Table 2.3')} · ${link('https://jam.iitkgp.ac.in/test-schedule.html','Test schedule')} · ${link('https://jam.iitkgp.ac.in/syllabus.html','Pattern & calculator')}</p>`)
}
function sources(){
 const cs=code==='CS'
 return section('Sources and paper checks',`<p>${cs?link('https://gate2027.iitm.ac.in/download','Official GATE archive')+' · '+link('https://gate2027.iitm.ac.in/examination_schedule','Tentative schedule')+' · '+link('https://gate2027.iitm.ac.in/question_paper_pattern','Pattern'):link('https://jam.iitkgp.ac.in/download.html','IIT Kharagpur archive')+' · '+link('https://jam2026.iitb.ac.in/oldQP.html','IIT Bombay archive')+' · '+link(brochure,'2027 brochure')}</p>
 <p>2017–26 · Open a paper to check its question numbers. MTA means marks to all. These questions stay in printed totals. A missing key means any cancellations or MTA are unverified.</p>
 ${table(['Year','Official paper','Official key',cs?'GA / CS':'A / B / C','Total','Exceptions'],exams.map((e,j)=>{
 let a=rows.filter(q=>q.j===j),v=(cs?['GA','CS']:['MCQ','MSQ','NAT']).map(t=>sum(a.filter(q=>cs?q.num.startsWith(t):q.type===t).map(q=>q.marks)))
 return [e.label,link(e.url,'PDF'),e.key?link(e.key,e.key===e.url?'Appended':'Key'):'Unverified',v.join(' / '),sum(v),cs?(e.year===2023?'GA Q2 · MTA':e.key?'No MTA flagged':'Not verified'):e.exceptions]}),'left')}
 ${!cs?'<div class="note">2019–2021 papers were available, but their official final keys could not be verified. The earlier 2017 and 2018 keys are appended. No separately cancelled item was identified in the verified keys.</div>':''}`)+
 section('How the analysis works',`<ul>
 <li>Every question has one primary tag based on the main skill needed. Question numbers, links and tags are available in the CSV. The organisers do not assign these topic labels.</li>
 <li>${cs?'Trees and heaps go to programming, graph properties to maths and traversals to algorithms. Cache is COA and translation is OS. Pre-2022 GA and CS numbers may repeat. Only 2023–26 formats were mapped.':code==='MA'?'One-variable integration goes to real analysis. Double and triple integrals go to calculus. Map and subspace questions go to vector spaces, and systems to matrices. Old standalone topology and vector-calculus items outside the current outline are separated. Some mixed questions could be reassigned.':'Mathematics used inside physics goes to the physical principle tested. Pure vector integrals go to methods. Semiconductor and op-amp circuits go to electronics. Passive networks go to circuits. X-ray diffraction goes to solids and atomic spectra to modern physics.'}</li>
 <li>${cs?'Each year has equal weight. First average the sessions in that year. Individual-paper extrema use all 15 papers.':'All ten papers have comparable 60-question structures. Q1–10 and Q41–50 carry one mark each, all others two. MCQ 1–30, MSQ 31–40 and NAT 41–60 give 50, 20 and 30 marks respectively. The table checks face values, not final candidate scores.'}</li>
 <li>Means cover 2017–26 and 2022–26. Ranges include zeros. Count a paper or year only once if a topic occurs. Priorities use the same sample, without independent forecast validation. Topic size, older syllabus scope and diagram or formula extraction can affect results. ${code==='PH'?'The 2025 classification used indexed official PDF extracts. 2026 Q11 and Q18 were checked visually for device content.':code==='MA'?'Some 2026 symbols extracted poorly. Selected formula-heavy questions were checked visually. The 10-year denominator includes legacy marks.':''}</li>
 <li>The checklist orders each unit by recent mean and includes the group crossing 80%. This is different from the separate frequency tiers. ${cs?'The original GATE plan uses a fixed selection of 28 groups and retains its own checklist.':''} Difficulty, timing, scoring advice and study shares are estimates.</li>
 <li>Data snapshot · 23 December 2026. PDFs and official portals require internet. Counts, timers and checklists run locally. Browser data is separate across devices and addresses.</li></ul>`)
}
let until=0,seconds=1500
function clock(){
 if(until){seconds=Math.max(0,Math.ceil((until-Date.now())/1000));if(!seconds)until=0}
 if(el('time'))el('time').innerText=String(Math.floor(seconds/60)).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0')
}
setInterval(clock,500)
function timer(minutes){until=0;seconds=60*minutes;clock()}
function addResult(e){
 e.preventDefault()
 let a=notes[code+'scores']||[]
 a.unshift({d:today(),score:Number(el('score').value),reason:el('reason').value})
 notes[code+'scores']=a;save();show('Practice')
}
function practice(){
 let a=notes[code+'scores']||[],retry=rows.filter(q=>notes[q.id]==='Review')
 let weak=topics.map(t=>[t,retry.filter(q=>q.tag===t.k).length]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1])
 return `<div class="grid wide"><article><h2>Practice timer</h2><div class="timer" id="time"></div><div class="filters">${button('25 min','timer(25)','')} ${button('60 min','timer(60)','')} ${button('180 min','timer(180)','')}</div>
 ${button('Start / resume','if(!until)until=Date.now()+seconds*1000','btn')} ${button('Pause','clock();until=0','')}<p class="sub">Runs across tabs inside this dashboard. Reloading resets it.</p></article>
 <article><h2>${p.name} · review queue</h2><p>${retry.length} questions flagged. Start with the topic with the most mistakes.</p>
 ${weak.length?table(['Topic','Retry'],weak.slice(0,4).map(([t,n])=>[button(t.label,`tag='${t.k}';year=format=unit='';status='Review';show('PYQ finder')`),n])):button('Mark questions for review',"tag=unit=year=format=status='';show('PYQ finder')",'btn')}</article></div>
 ${section('Mock score log',`<form onsubmit="addResult(event)" class="filters"><label>Net score / 100 <input id="score" type="number" min="-34" max="100" step="any" required></label>
 <select aria-label="Main issue" id="reason"><option>Concept gap</option><option>Calculation</option><option>Reading error</option><option>Time management</option><option>Guessing</option><option>No major issue</option></select>
 <button class="btn">Save result</button></form>${a.length?table(['Date','Score','Positive marks','Main issue',''],a.map((s,i)=>[s.d,fmt(s.score),bar(Math.max(0,s.score),100),s.reason,button('Remove',`notes[code+'scores'].splice(${i},1);save();show('Practice')`)])):'<small>Record one result after each timed paper. Results stay on this browser.</small>'}`)}
 ${section('Back up this browser',`<p>Export the trio’s local progress, including the original GATE checklist when available. Import merges checked boxes, PYQ statuses and mock logs. Keep the file private on shared computers.</p>
 ${button('Export progress','backup()','btn')} <label>Import JSON <input type="file" accept=".json" onchange="restore(this)"></label><p id="feedback" role="status"></p>`)}`
}
function backup(){
 let gate=[]
 try{gate=JSON.parse(localStorage.getItem('gate27.checks.v1')||'[]')}catch{}
 download('trio-progress.json',JSON.stringify({schema:1,notes,gate}),'application/json')
}
async function restore(input){
 if(!input.files[0])return
 try{
 const d=JSON.parse(await input.files[0].text())
 if(d.schema!==1||!d.notes||!Array.isArray(d.gate))throw Error()
 const merge={...notes}
 for(let [k,v] of Object.entries(d.notes)){
 if(!/^(CS|PH|MA)/.test(k))continue
 if(/^(CS|PH|MA)-task-[A-Z]{2}\d+$/.test(k)&&v===true)merge[k]=true
 if(/^(CS|PH|MA)-\d+-\d+$/.test(k)&&['Review','Solved'].includes(v))merge[k]=v
 if(/^(CS|PH|MA)scores$/.test(k)&&Array.isArray(v)){
 let combined=[...(merge[k]||[])]
 for(let s of v){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(s.d)||typeof s.d!=='string'||!Number.isFinite(s.score)||s.score< -34||s.score>100||typeof s.reason!=='string'||!/^[a-zA-Z ]{1,35}$/.test(s.reason))throw Error()
 if(!combined.some(x=>x.d===s.d&&x.reason===s.reason&&x.score===s.score))combined.push({d:s.d,score:s.score,reason:s.reason})
 }
 merge[k]=combined
 }
 }
 let gate=JSON.parse(localStorage.getItem('gate27.checks.v1')||'[]')
 localStorage.setItem('gate27.checks.v1',JSON.stringify([...new Set(gate.concat(d.gate.filter(x=>typeof x==='string'&&/^[A-Z]{2}\d+$/.test(x))))]))
 notes=merge;save();show('Practice');el('feedback').innerText='Imported progress.'
 }catch{el('feedback').innerText='Import failed. Use a Study Trio JSON backup and check browser storage.'}
}
choose('CS')
