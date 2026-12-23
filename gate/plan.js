const learn={
MG:'Connectivity|Graph colouring|Matching and bipartite graphs|Degree and handshaking theorem',
MA:'Matrices and determinants|Rank and linear systems|Eigenvalues and eigenvectors',
ML:'Propositional and predicate logic|Sets and functions|Equivalence relations|Partial orders and lattices',
MP:'Conditional probability|Bayes’ theorem|Random variables|Probability distributions|Mean, variance and standard deviation',
MC:'Permutations and combinations|Counting and recurrences|Generating functions',
MD:'Limits and continuity|Differentiability and extrema|Mean value theorem|Integration',
PC:'Pointers and pointer arithmetic|Arrays and pointers|Strings|Functions and parameter passing|Recursive output tracing|Static and global variables|Structures',
PT:'Binary trees|Traversals|Binary search trees|Height and node counts|Min and max heaps|Heapify',
PL:'Linked lists|Stacks|Queues|Circular queues|Graph representation|Expression conversion and evaluation',
OM:'Paging|Multilevel paging|Page table size|TLB and effective access time|Virtual memory|Demand paging|FIFO, LRU and optimal replacement|Allocation and fragmentation',
OP:'FCFS, SJF, SRTF and round robin|Turnaround and waiting time|Fork system calls|Processes and threads',
OS:'Semaphores|Critical section|Deadlock conditions|Banker’s algorithm|Resource allocation graphs',
OF:'Inodes|File allocation methods|Free-space management|SCAN, C-SCAN, LOOK and C-LOOK',
NI:'IPv4 addressing|Subnetting|CIDR|IP fragmentation|NAT|Distance vector routing|Link state routing',
NL:'Transmission and propagation delay|Throughput and bandwidth|CRC|Error detection|MAC protocols|Ethernet|Sliding windows',
NT:'TCP flow control|TCP congestion control|Sequence and acknowledgement numbers|Socket API',
NA:'DNS|HTTP|Layering principles|Circuit, packet and virtual circuit switching',
CH:'Direct mapping|Fully associative mapping|Set-associative mapping|Tag, index and offset|Hit and miss ratios|Average memory access time|Replacement policies|Memory chip interfacing',
CI:'Instruction formats|Addressing modes|Opcode calculation|Interrupts|DMA|ALU design|Hardwired control|Microprogrammed control',
CP:'Pipeline speedup|CPI|Data hazards|Structural hazards|Control hazards|Forwarding|Stalling',
TR:'DFA|NFA|NFA to DFA conversion|DFA minimisation|Regular expressions|Minimum states|Closure properties|Pumping lemma for regular languages',
TF:'Context-free grammar|Grammar ambiguity|Context-free languages|Pushdown automata|CFL closure and pumping lemma|Identifying language classes',
TU:'Turing machines|Recursive languages|Recursively enumerable languages|Decidability|Undecidability|Halting problem|Standard reductions',
DB:'Boolean algebra|SOP and POS|Minterms and maxterms|K-maps|Don’t-care conditions|Prime implicants|Essential prime implicants|Quine–McCluskey tabular method|NAND and NOR implementation|Multiplexers|Decoders and encoders|Adders and subtractors',
DN:'Signed and unsigned numbers|One’s and two’s complement|Overflow|IEEE 754 and fixed point',
DS:'Flip-flops|Counters|Registers|State diagrams|Sequential circuit design',
BN:'Functional dependencies|Attribute closure|Candidate keys|Superkeys|Minimal cover|1NF, 2NF, 3NF and BCNF|Lossless decomposition|Dependency preservation|ER diagrams',
BQ:'SQL joins|Nested queries|GROUP BY and HAVING|NULL handling|Relational algebra|Tuple relational calculus',
BT:'Conflict serialisability|View serialisability|Recoverability|Two-phase locking',
BI:'B trees|B+ trees|Dense and sparse indexes|Multilevel indexing|Blocking factor|File organisation',
KO:'Syntax-directed translation|Synthesised and inherited attributes|Three-address code|Basic blocks|Control flow graphs|Live variable analysis|Constant propagation|Common subexpression elimination|Runtime environments',
KL:'FIRST and FOLLOW|LL(1)|LR(0)|SLR(1)|CLR(1)|LALR(1)|Shift-reduce conflicts|Reduce-reduce conflicts|Lexical analysis and token counting',
AG:'BFS and DFS|Topological sorting|Prim’s algorithm|Kruskal’s algorithm|Dijkstra’s algorithm|Bellman–Ford|Floyd–Warshall|MST properties',
AA:'Asymptotic notation|Growth rates|Loop and space complexity|Recurrences|Master theorem|Recursion trees',
AS:'Binary search|Merge sort|Quick sort|Heap sort|Stable sorting|Hashing and collisions',
AD:'Greedy algorithms|Dynamic programming|Divide and conquer|Matrix chain multiplication|Knapsack|Longest common subsequence',
GQ:'Percentages|Ratio and proportion|Averages|Profit and loss|Time and work|Speed, time and distance|Permutations and combinations|Probability|Geometry and mensuration|Logarithms|Data interpretation',
GV:'Reading comprehension|Grammar|Vocabulary|Analogies',
GR:'Logical deduction|Numerical reasoning',
GS:'Paper folding|Mirror images|Rotation|Shape assembly|3D visualisation|Pattern recognition',
MX:'Groups and monoids|LU decomposition',OX:'Inter-process communication',KX:'Complex parsing tables|Activation records|Difficult syntax-directed definitions|Complex data-flow problems'
}
const later='GS PL CP MD DS AS MC OF BI NA TU AD'.split(' '),why=['Appeared in all eight recent papers','Rising recent weight','Repeatable numerical methods','Appeared in all 15 papers','Circuit design is explicit in 2027','Standard traces and hashing drills','Variable yearly weight','Procedural questions','Practise B+ tree capacity','DNS and HTTP remain explicit','Start with standard language classes','Review DP states and greedy counterexamples']
const tips={M:'Calculus appeared in every paper. Include short drills early. Use 13 marks for the official 2027 maths allocation.',G:'Spatial questions appeared in all eight recent papers. Include them in daily practice.',P:'Finish stacks, queues and lists early. Their recent combined family averaged 2.6 marks.',O:'Memory management rose from 1.7 to 3.4 marks. Trace page tables and TLB accesses by hand.',N:'Prioritise performance metrics and the socket API. Keep basic UDP, DHCP, ARP and ICMP context. Detailed SMTP and FTP questions can wait.',C:'Cover ALU design, memory interfacing and both control-unit designs under the revised syllabus.',T:'Test closure claims with small languages before moving on to reductions.',D:'Practise tabular minimisation and sequential circuit design under the revised syllabus.',B:'Compute attribute closures before attempting normalisation. Draw the precedence graph for each schedule.',K:'Both broad families are in Phase 1. The advanced drills below revisit them and carry no separate mark estimate.',A:'Greedy and DP also appear in graph and complexity problems. Retain their basics even with limited time.'}
let current='M',view=0,done=new Set(),storageOK=true
const key='gate27.checks.v1'
try{done=new Set(JSON.parse(localStorage.getItem(key)||'[]'))}catch(e){storageOK=false}
const ids=k=>learn[k].split('|').map((_,i)=>k+i),allIDs=Object.keys(learn).flatMap(ids),count=a=>a.filter(id=>done.has(id)).length
function updateChecks(){
 document.querySelectorAll('[data-track]').forEach(el=>{let a=el.dataset.track.split(' '),n=count(a);el.innerText=n+' / '+a.length;el.nextElementSibling.value=n/a.length})
 document.getElementById('saveNote').innerText=storageOK?'Saved on this browser only.':'Storage unavailable. Progress lasts for this page session.'
}
function tick(box){if(box.checked)done.add(box.id);else done.delete(box.id);try{localStorage.setItem(key,JSON.stringify([...done]));storageOK=true}catch(e){storageOK=false}updateChecks()}
function meter(a){return '<b data-track="'+a.join(' ')+'"></b><progress max="1" value="0"></progress>'}
function family(k){
 let t=topics.find(x=>x.k===k)
 return `<details class=group open><summary>${T[k]||'Additional practice'}<span>${meter(ids(k))}</span></summary>
 ${t?`<div class=detailsLine><small>5 yr <b>${fix(t.r)}</b> · 10 yr <b>${fix(t.m)}</b> marks · ${t.v.slice(-8).filter(Boolean).length}/8 recent papers · ${t.f}/15 overall</small><button class=link onclick="paper='';filter='${k}';go(6)">View PYQs ↗</button></div>`:''}
 <div class=checks>${learn[k].split('|').map((s,i)=>`<label><input type=checkbox id="${k+i}" onchange="tick(this)" ${done.has(k+i)?'checked':''}><span>${s}</span></label>`).join('')}</div></details>`
}
function jump(k){current=k;view=0;pareto();document.querySelector('#switcher').scrollIntoView({block:'start'})}
function pareto(){
 const first=topics.filter(t=>!later.includes(t.k)),by=k=>first.filter(t=>t.k[0]==k),total=(ts,m)=>sum(ts.map(t=>t[m])),pct=x=>(100*total(by(x.k),'r')/x.r).toFixed(1)+'%',x=sub.find(t=>t.k===current)
 const per=papers.map(p=>sum(first.map(t=>p.m[t.k]||0)))
 const second=topics.filter(t=>later.includes(t.k)&&t.k[0]===current)
 out.innerHTML=`<section class=ptop><div class=top><div><div class=ey>GATE CS 2027 &nbsp; / &nbsp; PRIORITY CHECKLIST</div><h2>The 80/20 study plan</h2></div><div class=tracker>Completed steps &nbsp; ${meter(allIDs)}<small id=saveNote></small></div></div>
 <p>The top 8 of 40 topic groups covered ${total(topics.slice(0,8),'r').toFixed(1)} marks in 2022–26. To reach roughly 80 marks while covering every subject, start with these ${first.length} groups.</p>
 <div class=summaryline><div><strong>${total(first,'r').toFixed(1)}</strong> recent 5-year mean</div><div><strong>${total(first,'m').toFixed(1)}</strong> 10-year mean</div><div><strong>${range(per)}</strong> individual paper range</div></div>
 <small>Historical marks out of 100. Completing a checklist does not guarantee a score. Each year has equal weight.</small></section>
 <div id=switcher>${['Subject checklists','Coverage by paper','What to finish next','41-day schedule'].map((s,i)=>`<button class="${i===view?'active':''}" onclick="view=${i};pareto()">${s}</button>`).join('')}</div>
 ${view===0?`<section><div class=top><div><small>Choose a subject</small><div>${select(Object.fromEntries(sub.map(s=>[s.k,s.name])),current,'current=this.value;pareto()')}</div></div><div class=tracker>Subject progress &nbsp; ${meter(Object.keys(learn).filter(k=>k[0]===current).flatMap(ids))}</div></div>
 <h2>${x.name}</h2><b class=pos>Phase 1 · ${total(by(current),'r').toFixed(1)} of ${x.r.toFixed(1)} marks · ${pct(x)}</b>
 <div class=bar><div style="width:${pct(x)}"></div></div><div class=note>${tips[current]}</div>
 <p class=sub>Ranked by recent marks within each phase. Counts and marks describe the full group. The boxes are practice suggestions.</p>
 <h3>Phase 1 · Study first</h3>${by(current).map(t=>family(t.k)).join('')}
 <h3>Phase 2 · Finish the subject</h3>${second.map(t=>family(t.k)).join('')}${learn[current+'X']?family(current+'X'):''}
 <div class=top><button onclick="view=2;pareto();document.getElementById('switcher').scrollIntoView()">See remaining priorities</button><button class=active onclick="jump('${sub[(sub.indexOf(x)+1)%sub.length].k}')">Next subject →</button></div></section>`:view===1?`
 <section><h2>Phase 1 by subject</h2><p>These 28 groups were selected using the same historical papers. The selection is a study recommendation, separate from the threshold-based tiers in Topics.</p>
 ${table(['Subject','5 yr mean','Phase 1','Share','Coverage'],sub.map(s=>[`<button class=link onclick="jump('${s.k}')">${s.name}</button>`,s.r.toFixed(1),total(by(s.k),'r').toFixed(1),pct(s),`<div class=bar><div style="width:${pct(s)}"></div></div>`]))}
 <div class=note>Maths includes graph properties and discrete maths. Budget 13 marks for engineering maths under the official 2027 pattern.</div></section>
 <section><h2>Historical check · 15 papers</h2>${table(['Paper','Phase 1','Other groups','Coverage / 100'],papers.map((p,i)=>[`<button class=link onclick="filter='';paper='${i}';go(6)">${p.label}</button>`,per[i],100-per[i],`<div class=bar><div style="width:${per[i]}%"></div></div>`]))}<p class=sub>Annual means average both sessions where applicable. The historical check uses the original sample and cannot validate a 2027 prediction.</p></section>`:view===2?`
 <section><h2>Phase 2 · Remaining priorities</h2><p>These 12 groups account for ${(100-total(first,'r')).toFixed(1)} recent marks. This suggested order balances repetition, scoring opportunities and syllabus changes. Keep every subject in your plan.</p>
 ${table(['Order / topic','Subject','5 yr mean','Why'],later.map((k,i)=>[`<button class=link onclick="jump('${k[0]}')">${i+1}. ${T[k]}</button>`,S[k[0]],fix(topics.find(t=>t.k===k).r),why[i]]))}
 <div class=note>Also finish LU decomposition, groups and monoids, inter-process communication and advanced compiler drills. These revisit Phase 1 families and add no separate marks.</div><button onclick="go(4)">Check the revised 2027 syllabus →</button></section>
 <section><h2>Phase 3 · Improve accuracy</h2>Redo errors after 1, 7 and 21 days. Take the four 2025–26 papers as 180-minute mocks. Track net marks, avoidable mistakes and time spent per correct answer. Review each mock before taking the next.</section>`:schedulePlan()}`
 if(view===0)updateChecks();else document.querySelector('#saveNote').innerText=storageOK?'Saved on this browser only.':'Progress lasts for this page session.'
 if(view!==0){let b=document.querySelector('[data-track]');b.innerText=count(allIDs)+' / '+allIDs.length;b.nextElementSibling.value=count(allIDs)/allIDs.length}
}
function schedulePlan(){
let day=1
return `<section><h2>41-day first pass</h2><p>An intensive revision schedule for 6–8 hours a day. Start aptitude and maths on day one. The final six days are for focused maths revision. Adapt the pace to your exam date and leave time for mocks.</p>
${table(['Days','Subject','Duration'],['B','O','D','N','P','P','A','T','K','C','M'].map((k,i)=>{let n=[3,4,3,4,3,3,4,4,3,4,6][i],a=day;day+=n;return [a+'–'+(day-1),`<button class=link onclick="jump('${k}')">${i==4?'C programming':i==5?'Data structures':S[k]}</button>`,n+' days']}))}</section>
<section><h2>Daily routine · 8 hours</h2>${table(['Activity','Time'],[['Main subject','3 h'],['Topic-wise PYQs','2 h'],['Maths','1 h'],['General aptitude','45 min'],['Previous topics','45 min'],['Error analysis','30 min']])}
<div class=note>Learn the concept, write a short note and solve examples. Attempt 2017–24 PYQs without help, log wrong answers and guesses, then review on days 1, 7 and 21. Take a subject test before moving on. Save 2025–26 for full mocks.</div><button onclick="go(5)">Adjust your hours in Study plan →</button></section>`
}
