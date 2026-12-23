// Dependency-free simulated DOM smoke test. This does not replace browser testing.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.resolve(__dirname,'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
class Element{
 constructor(tag='div'){this.tag=tag;this.children=[];this.textContent='';this.attrs={};this.style={};this.hidden=false;this.disabled=false;this.clientWidth=350}
 append(...items){this.children.push(...items)}
 replaceChildren(...items){this.children=items}
 setAttribute(k,v){this.attrs[k]=v}
 getAttribute(k){return k==='src'?this.src:this.attrs[k]}
 removeAttribute(k){delete this.attrs[k]}
 focus(){}
 addEventListener(){}
}
const storage=new Map();
async function run(){
 const els=new Map([...html.matchAll(/\bid="([^"]+)"/g)].map(m=>[m[1],new Element()]));
 els.get('routine-complete').textContent=html.match(/<div id="routine-complete"[^>]*>([\s\S]*?)<\/div>/)[1].replace(/<[^>]+>/g,'');
 const weather=new Element();
 const document={
  getElementById:id=>els.get(id)||null,
  querySelector:()=>weather,
  body:{dataset:{}},
  createElement:tag=>new Element(tag)
 };
 const context={
  console,document,window:{scrollTo(){},addEventListener(){}},navigator:{onLine:true},
  localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},
  location:{hostname:'test.github.io',pathname:'/morning-edition/',protocol:'https:'},
  fetch:async url=>({ok:true,json:async()=>url.startsWith('./')?JSON.parse(fs.readFileSync(path.join(root,url),'utf8')):{daily:{weather_code:[0],temperature_2m_max:[60],temperature_2m_min:[40],precipitation_probability_max:[10],wind_speed_10m_max:[2]}}}),
  setInterval(){},ResizeObserver:class{observe(){}},confirm:()=>true
 };
 vm.runInNewContext(script,context);
 await new Promise(resolve=>setImmediate(resolve));
 const el=id=>els.get(id);
 assert.ok(el('english-word').textContent);
 assert.equal(el('status').textContent,'');
 return {el,weather};
}
(async()=>{
 const historyKey='morning-edition-routine-v1';
 storage.set(historyKey,JSON.stringify(['2001-01-01']));
 let {el,weather}=await run();
 let testPage=0;
 const goPage=n=>{
  while(testPage<n){el('page-next').onclick();testPage++}
  while(testPage>n){el('page-back').onclick();testPage--}
 };
 const tech=()=>JSON.parse(storage.get('morning-edition-tech-v1'));
 const spanish=()=>JSON.parse(storage.get('morning-edition-spanish-v2'));
 goPage(4);
 assert.equal(weather.hidden,true);
 assert.equal(el('tech-title').textContent,'How AI helped build Morning Edition');
 assert.ok(el('tech-next').disabled);
 function techAnswer(i,j){el('tech-questions').children[i].children[1].children[j].onclick()}
 techAnswer(0,0);techAnswer(1,0);techAnswer(2,2);
 assert.match(el('tech-summary').textContent,/2 of 3 correct/);
 assert.equal(el('tech-review').hidden,false);
 el('tech-next').onclick();
 assert.match(el('tech-title').textContent,/Exploring/);
 ({el,weather}=await run());testPage=0;goPage(4);
 assert.match(el('tech-title').textContent,/Exploring/);
 assert.equal(el('page-next').disabled,true); // Tech alone
 el('tech-prev').onclick();el('tech-review').onclick();
 assert.match(el('tech-summary').textContent,/0 of 3/);
 techAnswer(0,1);techAnswer(1,0);techAnswer(2,2);
 assert.equal(el('tech-review').hidden,true);
 goPage(1);
 for(let i=0;i<10;i++){
  const q=spanish().quizzes[0].questions[i];
  el('choice-'+(i===0?(q.correct+1)%4:q.correct)).onclick();
  el('quiz-next').onclick();
 }
 assert.equal(el('final-score').textContent,'9 / 10');
 const first=spanish().quizzes[0].questions[0].id;
 el('spanish-next').onclick();
 assert.match(el('quiz-count').textContent,/Quiz 2/);
 assert.equal(spanish().quizzes[1].questions[0].id,first);
 el('choice-'+spanish().quizzes[1].questions[0].correct).onclick();el('quiz-next').onclick();
 assert.ok(!spanish().missed.includes(first));
 ({el,weather}=await run());testPage=0;goPage(1);
 assert.match(el('quiz-count').textContent,/2\/10/);
 el('next').onclick();testPage=0;goPage(1);
 assert.match(el('quiz-count').textContent,/2\/10/);
 el('spanish-prev').onclick();
 assert.equal(el('final-score').textContent,'9 / 10');
 el('spanish-next').onclick();
 assert.match(el('quiz-count').textContent,/2\/10/);
 goPage(0);assert.equal(weather.hidden,false);
 goPage(4);assert.equal(el('routine-complete').hidden,true);
 assert.equal(el('page-next').disabled,true);
 el('prev').onclick();testPage=0;goPage(4);
 assert.equal(el('routine-complete').hidden,false);
 assert.match(el('routine-complete').textContent,/You're all caught up\. Enjoy your day!/);
 const label='Would you like to move on to the next day?';
 assert.equal(el('page-next').textContent,label);
 const date=()=>Date.parse(el('date').textContent+' UTC');
 const before=date(),saved=spanish();
 el('page-next').onclick();testPage=0;
 assert.equal(date(),before+86400000);assert.equal(weather.hidden,false);
 assert.deepEqual(spanish(),saved);
 // Finish the second quiz on the new edition and resume it after reload.
 goPage(1);
 for(const q of saved.quizzes[1].questions.slice(1)){
  el('choice-'+((q.correct+1)%4)).onclick();el('quiz-next').onclick();
 }
 ({el,weather}=await run());el('next').onclick();testPage=0;goPage(4);
 assert.equal(el('page-next').disabled,true); // Spanish alone
 el('tech-next').onclick();
 assert.match(el('tech-title').textContent,/Exploring/);
 const lesson=JSON.parse(fs.readFileSync(path.join(root,'content/tech_talk_lessons.json'),'utf8'))[1];
 lesson.questions.forEach((q,i)=>techAnswer(i,(q.correct+1)%q.choices.length));
 assert.equal(el('routine-complete').hidden,false);
 assert.equal(el('page-next').disabled,false);
 assert.equal(el('page-next').textContent,label);
 el('tech-review').onclick();
 assert.equal(el('page-next').disabled,false);
 ({el,weather}=await run());el('next').onclick();testPage=0;goPage(4);
 assert.equal(el('page-next').textContent,label);
 const dates=JSON.parse(storage.get(historyKey));
 assert.equal(dates[0],'2001-01-01');
 assert.equal(dates.length,3);
 // Restore a pre-upgrade browser with today's activity but no recorded completion yet.
 const snapshot=new Map(storage);
 storage.delete('morning-edition-routine-partial-v1');
 storage.set(historyKey,JSON.stringify([dates[0]]));
 ({el,weather}=await run());testPage=0;goPage(4);
 assert.equal(el('page-next').textContent,label);
 assert.deepEqual(JSON.parse(storage.get(historyKey)),dates.slice(0,2));
 assert.deepEqual(spanish(),JSON.parse(snapshot.get('morning-edition-spanish-v2')));
 assert.deepEqual(tech(),JSON.parse(snapshot.get('morning-edition-tech-v1')));
 storage.clear();snapshot.forEach((value,key)=>storage.set(key,value));
 // Simulate the following day with persistent progress.
 let sp=spanish();sp.quizzes[1].completedOn='2000-01-01';sp.quizzes[1].position=10;storage.set('morning-edition-spanish-v2',JSON.stringify(sp));
 let t=tech();t.completed['under-hood-01']='2000-01-01';storage.set('morning-edition-tech-v1',JSON.stringify(t));
 ({el,weather}=await run());testPage=0;goPage(1);assert.match(el('quiz-count').textContent,/Quiz 3/);
 goPage(4);assert.match(el('tech-title').textContent,/Exploring/);
 console.log('PASS: simulated boot, weather visibility, Tech Talk feedback/review/sequence/resume, Spanish review/sequence/resume, calendar independence, next-day resume.');
})().catch(e=>{console.error(e);process.exitCode=1});
