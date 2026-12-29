{
// BREAKTHROUGH, the front page. Two things, one button. Mix them into something new.
//  1. A Guesser says what most people would expect, and never sees the mix. 2. A Mixer makes something new, and never sees the guess.
//  3. A Watcher scores how surprising it is and if it works. 4. A big surprise that works is looked up on the web.
// Surprising, works, and not out there as far as the search can tell: that is an unknown unknown. It is cheered for and saved.
// Every pair is remembered, so the same two are never mixed twice. Kinds of things that paid off before show up a bit more often.
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),pick=a=>a[Math.floor(Math.random()*a.length)],WOW=7,WORKS=6;
// kind|name|a few words about it. The bag starts with these, and every mix brings back four more from anywhere.
const START=`object|TVs|everybody sees the same thing at once
object|Shoes|they take the shape of whoever wears them
object|Umbrellas|only wanted when it is too late
object|Mirrors|they show you what you already have
object|Zippers|two sides that lock tooth by tooth
object|Vending machines|a shop with nobody in it
object|Candles|light that measures time
object|Keys|small shapes that open one thing
object|Pillows|soft things that remember your head
object|Elevators|strangers sharing a trip
idea|Borrowing|using it without owning it
idea|Second chances|starting again, but knowing more
idea|Trust|believing before you have proof
idea|Secrets|worth more when fewer know
idea|Being early|having time that nobody else has
concept|Gravity|everything pulls on everything
concept|Zero|a number for nothing
concept|Infinity|there is always one more
concept|Luck|a win you did not plan
concept|Silence|the part between the sounds
concept|Compound interest|growth that grows
concept|Friction|what slows things down, and lets you walk
word|Tsundoku|Japanese: buying books and not reading them
word|Saudade|Portuguese: missing something you may never have again
word|Hygge|Danish: cozy time with people you like
word|Schadenfreude|German: being happy at somebody’s bad luck
word|Sobremesa|Spanish: staying at the table to talk after eating
word|Komorebi|Japanese: sunlight coming through leaves
word|Ubuntu|Zulu: I am because we are
language|Question marks|one small sign that changes your voice
language|Nicknames|a name that somebody else gives you
language|Puns|one word doing two jobs
language|Sign language|talking with hands and face
language|Whispering|loud enough for only one person
feeling|Boredom|your brain asking for something new
feeling|Déjà vu|a new moment that feels old
feeling|Stage fright|being scared of being seen
feeling|Relief|the good part after the bad part
feeling|Jealousy|wanting what somebody else has
animal|Octopuses|they think with their arms
animal|Fireflies|they talk with light
animal|Crows|they remember faces
animal|Hermit crabs|they move into empty homes
animal|Ants|no boss, and it still works
animal|African wild dogs|they sneeze to vote
plant|Dandelions|they travel by falling apart
plant|Venus flytraps|they count touches before they close
plant|Bamboo|nothing for a long time, then fast
job|Waiters|they carry many orders in their head
job|Referees|they are noticed when they are wrong
job|Lifeguards|paid to watch for the rare moment
job|Night shifts|working while others sleep
job|Translators|the same meaning in new clothes
game|Chess|give something up now to win later
game|Hide and seek|not knowing is the fun part
game|Musical chairs|there is always one too few
game|Tag|one touch passes it on
sport|Relay races|the handoff decides it
sport|Boxing rounds|stop, rest one minute, go again
sport|Surfing|wait for it, then move with it
music|Jazz|a mistake becomes the next note
music|Drum beats|everybody can follow one rhythm
music|Lullabies|songs that work when you stop listening
music|Echoes|what you send comes back changed
food|Sourdough|alive, shared and handed on
food|Popcorn|small, small, small, then big
food|Leftovers|better on the second day
food|Hot sauce|a little pain on purpose
nature|Tides|they leave and come back on time
nature|Rainbows|you can only see them from the right spot
nature|Mushrooms|the big part is under the ground
nature|Lightning|it takes the easy path
nature|Snowflakes|the same rules, never the same shape
place|Libraries|borrow it, use it, bring it back
place|Waiting rooms|everybody is in between
place|Lighthouses|they stay still so others can move
place|Campfires|people come closer and stories start
place|Airports|nobody is there to stay
body|Goosebumps|old armor that we no longer need
body|Yawning|you catch it from others
body|Hiccups|your body doing what it wants
body|Scars|a repair that you can see
body|Dreams|mixing up the day while nobody is watching
custom|Birthday wishes|a secret that you must not tell
custom|Tipping|paying more than you must
custom|High fives|it takes two to make the sound
custom|Shaking hands|showing there is nothing in it
machine|Traffic lights|taking turns without talking
machine|Clocks|everybody agrees on something invisible
machine|Autocorrect|it changes what you meant to say
machine|Escalators|when one breaks, it is still stairs
math|Averages|a number that may fit nobody
math|Prime numbers|they cannot be split fairly
math|Maps|useful because they leave things out
space|Black holes|not even light gets out
space|Eclipses|three things in one line
space|Moon footprints|no wind to wipe them away
story|Plot twists|they change what you already read
story|Villains|sure that they are right
story|Ghosts|something old that will not leave
mistake|Typos|small slips that make new words
mistake|Burnt toast|a few seconds too long
mistake|Wrong numbers|a talk that nobody planned
material|Glass|hard, and you can look right through
material|Velcro|weak hooks, strong together
material|Rubber bands|they pull back to where they were
trick|Magic tricks|you look where they want
trick|Camouflage|hiding by looking like nothing
trick|Free samples|a small gift before the question`.split('\n').map(l=>{const[k,n,w]=l.split('|');return{k,n,w}});
const KINDS=['an object','an idea','a concept','a word that only one language has','a rule of some language','a feeling','an animal','a plant','a job','a game','a law of nature','a piece of math','an old custom','a sound','a smell','a dance move','a part of the body','a famous mistake','a myth','a material','a kind of weather','a tool nobody uses now','a food','a way to say goodbye','a machine','a place','a joke','a superstition','something tiny','something in space','a way animals fool each other','a kind of music','something people do when nobody is looking','a repair trick','a color','a rumor','a number with a story','a kind you invent yourself'];
const CORNERS=['from Africa','from South America','from East Asia','from the Arctic','from the Pacific islands','from the Middle East','from South Asia','from Europe','from North America','from under the sea','from the ancient world','from the Middle Ages','from the last ten years','from childhood','from a hospital','from a farm','from a kitchen','from a big city at night','from a factory','from a school','from a desert','from a ship','from a science lab','from anywhere'];
let S={bag:[],finds:[],done:{},pay:{},log:[]},pair=null,sample=null,web=false,db=null,path='',ready=false,phase='ask',out=null,ctl=null,saving=Promise.resolve(),lost=false,loud=true,ac=null;
try{loud=localStorage.getItem('cheer')!=='off'}catch{}
const save=()=>{if(db)saving=saving.then(()=>db.doc(path).set(JSON.parse(JSON.stringify(S)))).then(()=>{lost=false},()=>{lost=true})};
const key=(a,b)=>[a.n,b.n].map(x=>x.toLowerCase()).sort().join(' + '),worthOf=k=>{const p=S.pay[k];return p?(p.sum+25)/(p.n+1)/100:.25};
const all=()=>[...START,...S.bag,...S.finds.filter(f=>!f.maybe).map(f=>({k:'your find',n:f.name,w:f.short||f.idea}))];
// Forty random pairs are drawn, tried ones and two of a kind are skipped, and the pair whose kinds paid off most gets a small push.
const deal=()=>{const l=all(),old=pair&&key(...pair);let best=null,top=-1;for(let i=0;i<40;i++){const a=pick(l),b=pick(l);if(a.n===b.n||a.k===b.k)continue;const k=key(a,b);if(k in S.done||k===old)continue;const s=Math.random()+(worthOf(a.k)+worthOf(b.k))*.5;if(s>top){top=s;best=[a,b]}}pair=best||[pick(l),pick(l)];phase='ask';out=null;draw()};
const ask=async(task,shape,ok,tier)=>{const v=await sample.json(`${task}\n\nUse short sentences and everyday words that a child knows. Reply with only JSON in this shape: ${shape}`,{signal:ctl.signal,cache:false,modelTier:tier||'default'});if(ctl.signal.aborted)throw{code:'cancelled'};if(!v||!ok(v))throw{code:'bad_shape'};return v};
const lim=x=>Math.max(0,Math.min(10,Math.round(Number(x))));
const mix=async()=>{if(phase!=='ask'||!sample||!ready)return;const[a,b]=pair,two=[a,b].map((x,i)=>`${i+1}. ${x.n}${x.w?` (${x.w})`:''}`).join('\n');ctl=new AbortController();phase='mixing';out=null;draw();
 const dice=Array.from({length:4},()=>`${pick(KINDS)}, ${pick(CORNERS)}, starting with ${pick([...'ABCDEFGHIKLMNOPRSTUVW'])} if you can`);
 try{
  const guess=ask(`Somebody will mix these two things into one new idea:\n${two}\n\nWhat would most people expect them to come up with? Give the most obvious answer.`,'{"guess":"one sentence"}',v=>v.guess);guess.catch(()=>{});
  const m=await ask(`Mix these two things into one new thing that has never existed:\n${two}\n\nIt can be anything: an invention, a game, a custom, a word, a kind of place, a way of doing something, an idea. Use how both of them work, not only what they look like. Throw away your first three ideas, because everybody would think of those. It must make sense, and somebody must be able to use it, do it or make it.\n\nAlso bring back four real things for later mixing. Pick ones that few people would say, and only say what is true:\n${dice.map((d,i)=>`${i+1}. ${d}`).join('\n')}\nNot these: ${S.bag.slice(-60).map(x=>x.n).join(', ')||'nothing yet'}`,'{"name":"1 to 4 words","idea":"what it is and what it does, two short sentences","example":"one real moment when somebody uses it, one sentence","things":[{"kind":"one word","name":"1 to 3 words","about":"3 to 9 words"} 4 times]}',v=>v.name&&v.idea,'complex');
  const have=new Set(all().map(x=>x.n.toLowerCase())),add=(Array.isArray(m.things)?m.things:[]).filter(x=>x?.name&&x?.about&&!have.has(String(x.name).toLowerCase())).slice(0,4).map(x=>({k:String(x.kind||'thing').toLowerCase().slice(0,20),n:String(x.name).slice(0,32),w:String(x.about).slice(0,80)}));
  out={name:String(m.name).slice(0,50),idea:String(m.idea).slice(0,400),example:String(m.example||'').slice(0,240)};phase='checking';draw();
  const g=await guess,w=await ask(`You notice what does not fit. You are strict, and most things are not surprising.\n\nTwo things were mixed: ${a.n} and ${b.n}.\nWhat most people would expect: ${g.guess}\nWhat came out: ${out.name}. ${out.idea} ${out.example}\n\nScore from 0 to 10.\nsurprise: 0 means it is what was expected, 10 means nobody would have seen it coming. Strange words do not count, only a different way of thinking.\nworks: 0 means nonsense, 10 means that people would really want it.\nMost scores are 3 to 6.`,'{"surprise":0-10,"works":0-10,"why":"at most 14 words","short":"what it is, 3 to 9 words"}',v=>Number.isFinite(Number(v.surprise))&&Number.isFinite(Number(v.works)),'complex');
  Object.assign(out,{guess:String(g.guess).slice(0,240),s:lim(w.surprise),w:lim(w.works),why:String(w.why||'').slice(0,160),short:String(w.short||'').slice(0,80),end:'no'});
  if(out.s>=WOW&&out.w>=WORKS){out.end='maybe';if(web){phase='looking';draw();try{const v=await sample.json(`Search the web. Does something that works like this already exist?\n\n${out.name}: ${out.idea}\n\nCompare how it works, not the words. Reply with only JSON in this shape: {"known":true or false,"closest":"the closest thing you found, at most 14 words"}`,{signal:ctl.signal,cache:false,webSearch:true});if(typeof v?.known==='boolean'){out.end=v.known?'known':'yes';out.closest=String(v.closest||'').slice(0,200)}}catch(e){if(ctl.signal.aborted)throw e}}}
  const worth=out.end==='known'?0:out.s*out.w,pay={...S.pay};for(const x of[a.k,b.k]){const p=pay[x]||{n:0,sum:0};pay[x]={n:p.n+1,sum:p.sum+worth}}
  const rec={name:out.name,idea:out.idea,example:out.example,short:out.short,from:[a.n,b.n],s:out.s,w:out.w,closest:out.closest||'',at:Date.now()};
  S={...S,pay,done:{...S.done,[key(a,b)]:worth},bag:[...S.bag,...add].slice(-400),log:[{name:out.name,from:[a.n,b.n],end:out.end,c:close(out)},...S.log].slice(0,60),finds:out.end==='yes'||out.end==='maybe'?[{...rec,maybe:out.end==='maybe'},...S.finds]:S.finds};save();phase='done';draw();if(out.end==='yes')cheer();$('mixout').focus({preventScroll:true})
 }catch(e){const stop=ctl.signal.aborted;phase='ask';out=null;draw();$('mixsay').textContent=stop?'Stopped. Those two are still here.':e?.code==='not_granted'?'I need your OK before I can ask Claude. Press the button again.':e?.code==='rate_limited'?'That is all the mixing Claude can do for now. Everything is saved. Try again later.':'That one got stuck. Press the button to try again.'}};
// THE CHEER. A crowd made from noise, whoops and claps. No sound files.
const wake=()=>{if(!loud)return;try{ac??=new(window.AudioContext||window.webkitAudioContext)();if(ac.state!=='running')ac.resume()}catch{}};
const roar=()=>{if(!loud||!ac||ac.state!=='running')return;const t=ac.currentTime,n=ac.sampleRate*3.4,buf=ac.createBuffer(1,n,ac.sampleRate),d=buf.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;
 for(const[f,v]of[[700,.16],[1500,.1],[2600,.05]]){const s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain();s.buffer=buf;b.type='bandpass';b.frequency.setValueAtTime(f*.7,t);b.frequency.linearRampToValueAtTime(f*1.2,t+.6);b.Q.value=.9;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.25);g.gain.setValueAtTime(v,t+1.6);g.gain.exponentialRampToValueAtTime(.001,t+3.3);s.connect(b).connect(g).connect(ac.destination);s.start(t)}
 for(let i=0;i<9;i++){const o=ac.createOscillator(),g=ac.createGain(),a=t+.1+Math.random()*1.8,f=380+Math.random()*420;o.type='triangle';o.frequency.setValueAtTime(f,a);o.frequency.exponentialRampToValueAtTime(f*1.9,a+.22);o.frequency.exponentialRampToValueAtTime(f*1.2,a+.5);g.gain.setValueAtTime(0,a);g.gain.linearRampToValueAtTime(.05,a+.06);g.gain.exponentialRampToValueAtTime(.001,a+.52);o.connect(g).connect(ac.destination);o.start(a);o.stop(a+.55)}
 for(let i=0;i<46;i++){const s=ac.createBufferSource(),g=ac.createGain(),b=ac.createBiquadFilter(),a=t+.3+Math.random()*2.5;s.buffer=buf;b.type='highpass';b.frequency.value=1400;g.gain.setValueAtTime(.09,a);g.gain.exponentialRampToValueAtTime(.001,a+.04);s.connect(b).connect(g).connect(ac.destination);s.start(a,Math.random()*2,.05)}
 [523,659,784,1047].forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),a=t+i*.13;o.type='square';o.frequency.value=f;g.gain.setValueAtTime(.05,a);g.gain.exponentialRampToValueAtTime(.001,a+(i===3?.9:.2));o.connect(g).connect(ac.destination);o.start(a);o.stop(a+1)})};
const cheer=()=>{roar();if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const c=document.createElement('div');c.className='conf';c.setAttribute('aria-hidden','true');c.innerHTML=Array.from({length:90},()=>`<i style="left:${Math.random()*100}%;background:${pick(['#ffd23f','#ff6a4d','#6fe3a8','#fff','#ff9ecb','#7cc4ff'])};animation-delay:${(Math.random()*1.4).toFixed(2)}s;animation-duration:${(2.2+Math.random()*2).toFixed(2)}s;--r:${Math.round(Math.random()*900-450)}deg;--d:${Math.round(Math.random()*160-80)}px"></i>`).join('');document.body.append(c);setTimeout(()=>c.remove(),6000)};
const O='stroke="#111a45" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"',FAN=(c,i)=>`<svg class="fan" style="animation-delay:${-i*.13}s" viewBox="0 0 80 100" aria-hidden="true"><path d="M16 52L5 22M64 52L75 22" ${O} style="stroke-width:13"/><path d="M16 52L5 22M64 52L75 22" stroke="${c}" stroke-width="6" stroke-linecap="round"/>${[`<circle cx="40" cy="58" r="28" fill="${c}" ${O}/>`,`<rect x="13" y="32" width="54" height="54" rx="15" fill="${c}" ${O}/>`,`<path d="M40 26L69 42V68L40 86L11 68V42Z" fill="${c}" ${O}/>`][i%3]}<circle cx="31" cy="52" r="6" fill="#fff"/><circle cx="49" cy="52" r="6" fill="#fff"/><circle cx="31" cy="51" r="3" fill="#111a45"/><circle cx="49" cy="51" r="3" fill="#111a45"/><path d="M27 64H53Q52 78 40 78Q28 78 27 64Z" fill="#111a45"/></svg>`;
// HOW CLOSE. Three checks on one trail: surprise is worth 40 steps, works 30, and not being out there yet the last 30. 100 is an unknown unknown.
const part=(x,need)=>Math.min(1,x/need),close=o=>o.end==='yes'?100:Math.round(40*part(o.s,WOW)+30*part(o.w,WORKS));
const missing=o=>o.end==='yes'?'All the way there!':o.end==='known'?'Only the last check stopped it. Somebody already did it.':o.end==='maybe'?'It passed the first two checks. The web check didn’t run.':[o.s<WOW?`It needs ${WOW-o.s} more surprise`:'',o.w<WORKS?`it needs to work better by ${WORKS-o.w}`:''].filter(Boolean).join(', and ').replace(/^i/,'I')+'.';
const trail=()=>{const l=S.log.filter(x=>Number.isFinite(x.c)),now=phase==='done'&&out?close(out):null;$('trail').hidden=!l.length||phase==='mixing'||phase==='checking'||phase==='looking';if(!l.length)return;const best=l.reduce((a,b)=>b.c>a.c?b:a),at=now??best.c;
 $('pct').textContent=at+'%';$('trailsay').textContent=now===null?'is your closest so far':'of the way to an unknown unknown';$('trailwhy').textContent=now===null?best.name:missing(out);
 $('road').innerHTML=`<i class="fill" style="width:${at}%"></i>${l.slice(0,30).map(x=>`<i class="dot" style="left:${x.c}%"></i>`).join('')}<i class="gate" style="left:40%"></i><i class="gate" style="left:70%"></i><div class="me" style="left:${at}%">${FAN('#ff6a4d',0).replace('class="fan"','')}</div><svg class="goal" viewBox="-20 -20 40 40" aria-hidden="true"><path d="M0-17L5-6 17-5 8 3 11 15 0 9-11 15-8 3-17-5-5-6Z" fill="#ffd23f" ${O}/></svg>`;$('road').setAttribute('aria-label',`${at}% of the way to an unknown unknown`);
 $('trailbest').textContent=now===null?`Each dot is one of your mixes.`:`Your closest so far: ${best.c}%, “${best.name}”.`};
const SAY={yes:['That’s an unknown unknown!!','Surprising, it works, and a web search didn’t find it anywhere. It’s saved.'],maybe:['Could be one!','It’s surprising and it works, but I couldn’t check the web. I saved it as a maybe.'],known:['So close!','It’s surprising and it works, but it’s already out there.'],no:['Not this time.','']};
// The person's own two things go through the same mix, the same judges and the same trail.
let typing=false;const own=()=>{const v=['own1','own2'].map(i=>$(i).value.trim().replace(/\s+/g,' ').slice(0,60));if(v.some(x=>!x)){$('ownsay').textContent='Put something in both spots.';$(v[0]?'own2':'own1').focus();return}
 if(v[0].toLowerCase()===v[1].toLowerCase()){$('ownsay').textContent='Those are the same. Pick two different things.';$('own2').focus();return}
 const p=v.map(n=>all().find(x=>x.n.toLowerCase()===n.toLowerCase())||{k:'yours',n,w:''}),old=S.log.find(l=>key({n:l.from[0]},{n:l.from[1]})===key(...p));if(key(...p)in S.done){$('ownsay').textContent=`You mixed those already${old?`. It made “${old.name}”${Number.isFinite(old.c)?`, ${old.c}% of the way`:''}`:''}. Try another two.`;return}
 if(!sample||!ready){$('ownsay').textContent='Not ready yet. Try again in a moment.';return}pair=p;typing=false;$('own1').value=$('own2').value='';$('ownsay').textContent='';phase='ask';out=null;wake();mix()};
$('own').onsubmit=e=>{e.preventDefault();own()};$('own').oninput=()=>$('ownsay').textContent='';$('ownback').onclick=()=>{typing=false;$('ownsay').textContent='';deal()};
const card=(x,c)=>`<div class="thing ${c}"><small>${esc(x.k)}</small><b>${esc(x.n)}</b>${x.w?`<span>${esc(x.w)}</span>`:''}</div>`;
const draw=()=>{const[a,b]=pair,off=!sample||!ready,on=phase!=='ask';$('two').className=phase;const type=typing&&(phase==='ask'||phase==='done');$('own').hidden=!type;$('two').innerHTML=type||phase==='done'||phase==='checking'||phase==='looking'?'':`${card(a,'l')}<i class="plus" aria-hidden="true">+</i>${card(b,'r')}`;
 $('q').textContent={ask:type?'What are your two things?':'Want to mix these?',mixing:'Mixing…',checking:'Is that a surprise? Checking…',looking:'Ooh. Checking if it’s already out there…',done:SAY[out?.end]?.[0]||''}[phase];
 $('mixout').hidden=!out;$('mixout').className=out?.end==='yes'&&phase==='done'?'win':'';if(out)$('mixout').innerHTML=`<p class="eqn">${esc(a.n)} + ${esc(b.n)}</p><h2>${esc(out.name)}</h2><p>${esc(out.idea)}</p>${out.example?`<p>${esc(out.example)}</p>`:''}${phase==='done'?`<p class="sc2"><b>Surprise ${out.s}</b><b>Works ${out.w}</b></p><p class="sm">${out.end==='no'?`Most people would guess: ${esc(out.guess)}`:SAY[out.end][1]}${out.closest?` Closest: ${esc(out.closest)}`:''}</p>`:''}`;
 trail();
 $('crowd').innerHTML=out?.end==='yes'&&phase==='done'?['#ffd23f','#ff6a4d','#6fe3a8','#ff9ecb','#7cc4ff','#b79bff','#ffd23f'].map(FAN).join(''):'';
 $('mixbtns').innerHTML=type?'':phase==='ask'?`<button class="go" data-x="mix" ${off?'disabled':''}>Mix them</button><button data-x="other">Show me two others</button><button data-x="own">Use my own two</button>`:phase==='done'?'<button class="go" data-x="next">Show me two more</button><button data-x="own">Use my own two</button>':'<button data-x="stop">Stop</button>';
 $('mixsay').textContent=phase==='ask'&&ready&&!sample?'Sign in to Claude to mix.':lost?'This is not being saved right now.':'';
 const n=Object.keys(S.done).length;$('saved').hidden=!S.finds.length;$('savedn').textContent=`Your unknown unknowns: ${S.finds.length}`;$('savedl').innerHTML=S.finds.map(f=>`<li><h3>${esc(f.name)}${f.maybe?' (maybe)':''}</h3><p>${esc(f.idea)}</p><p class="sm">${f.from.map(esc).join(' + ')}</p></li>`).join('');
 $('hist').hidden=!n;$('histn').textContent=`${n} ${n===1?'mix':'mixes'} tried so far`;$('histl').innerHTML=S.log.map(l=>`<li>${l.end==='yes'?'★ ':''}<b>${esc(l.name)}</b> ${l.from.map(esc).join(' + ')}</li>`).join('');$('snd').textContent=loud?'Cheering: on':'Cheering: off';$('snd').setAttribute('aria-pressed',loud)};
$('mixbtns').onclick=e=>{const x=e.target.closest('[data-x]')?.dataset.x;wake();if(x==='mix')mix();else if(x==='stop')ctl?.abort();else if(x==='own'){typing=true;phase='ask';out=null;draw();$('own1').focus()}else if(x)deal();if(x==='next'||x==='other')$('mixbtns').querySelector('button:not(:disabled)')?.focus({preventScroll:true})};
$('snd').onclick=()=>{loud=!loud;try{localStorage.setItem('cheer',loud?'on':'off')}catch{}wake();draw()};
$('openb').onclick=()=>{const b=$('builder'),o=b.hidden;b.hidden=!o;$('openb').textContent=o?'Hide the app builder':'Open the app builder';$('openb').setAttribute('aria-expanded',o);if(o)b.scrollIntoView({behavior:'smooth'})};
deal();
(async()=>{const use=n=>window.claude?.use?window.claude.use(n).catch(()=>null):Promise.resolve(null);
 const load=(async()=>{const[b,u]=await Promise.all([use('db'),use('user')]),id=await u?.id?.();if(!b||!id)return;const p='data/users/'+id+'/mix',d=await b.doc(p).get();if(d.exists){const o=d.data();S={...S,...o,done:{...o.done,...S.done}}}path=p;db=b})().catch(()=>{});
 use('sample').then(async s=>{sample=s;draw();try{web=!!(await s?.limits?.())?.webSearch}catch{}});await Promise.race([load,new Promise(r=>setTimeout(r,10000))]);ready=true;if(!db)lost=true;if(phase==='ask'&&!typing&&key(...pair)in S.done)deal();draw()})();
}
