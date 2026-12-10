// Pure crossword-network builder. Horizontal answers read right-to-left; vertical answers read down.
export const clean=s=>s.normalize('NFC').replace(/[\u064B-\u065F\u0670\u0640\s]/g,'');
const key=(x,y)=>`${x},${y}`;
function placement(word,dir,x,y){const cells=[];for(let i=0;i<word.answer.length;i++)cells.push({x:dir==='H'?x-i:x,y:dir==='V'?y+i:y,ch:word.answer[i]});return {word,dir,x,y,cells,clue:dir==='H'?{x:x+1,y}:{x,y:y-1}}}
function fits(p,letters,clues){let overlap=0;for(const c of p.cells){const k=key(c.x,c.y);if(clues.has(k)||letters.has(k)&&letters.get(k)!==c.ch)return false;if(letters.has(k))overlap++}const ck=key(p.clue.x,p.clue.y);if(letters.has(ck)||clues.has(ck))return false;return overlap}
export function buildPuzzle(options,dict){for(let attempt=0;attempt<500;attempt++){
 const letters=new Map(),clues=new Map(),placed=[];const shuffled=[...dict].sort(()=>Math.random()-.5);const seed=shuffled.find(w=>w.answer.length>=options.min&&w.answer.length<=options.max);if(!seed)continue;
 const axis=Math.random()<.5?'H':'V',origin=axis==='H'?{x:12,y:10}:{x:10,y:7};let p=placement(seed,axis,origin.x,origin.y);placed.push(p);p.cells.forEach(c=>letters.set(key(c.x,c.y),c.ch));clues.set(key(p.clue.x,p.clue.y),p);
 for(let n=1;n<options.slots;n++){let choices=[];
  for(const w of shuffled){if(w.answer.length<options.min||w.answer.length>options.max||placed.some(a=>a.word.answer===w.answer))continue;
   for(let i=0;i<w.answer.length;i++)for(const [k,ch] of letters){if(ch!==w.answer[i])continue;const [cx,cy]=k.split(',').map(Number);for(const dir of ['H','V']){if(placed.some(a=>a.dir===dir&&a.cells.some(c=>c.x===cx&&c.y===cy)))continue;let np=placement(w,dir,dir==='H'?cx+i:cx,dir==='V'?cy-i:cy);const overlap=fits(np,letters,clues);if(overlap>0)choices.push({p:np,score:overlap+Math.random()*.8})}}
  }
  choices.sort((a,b)=>b.score-a.score);let chosen=null;for(const c of choices.slice(0,40)){if(fits(c.p,letters,clues)>0){chosen=c.p;break}}if(!chosen)break;placed.push(chosen);chosen.cells.forEach(c=>letters.set(key(c.x,c.y),c.ch));clues.set(key(chosen.clue.x,chosen.clue.y),chosen)
 }
 if(placed.length!==options.slots)continue;
 const check=new Map();let ok=true;for(const a of placed){if(!a.word.clue||a.cells.length!==a.word.answer.length){ok=false;break}for(let i=0;i<a.cells.length;i++){const c=a.cells[i],k=key(c.x,c.y);if(check.has(k)&&check.get(k)!==a.word.answer[i])ok=false;check.set(k,a.word.answer[i])}if(letters.has(key(a.clue.x,a.clue.y)))ok=false}
 if(!ok||check.size!==letters.size)continue;
 // Reject accidental extra horizontal or vertical answer runs with no matching clue.
 for(const dir of ['H','V']){const groups=new Map();for(const k of letters.keys()){const [x,y]=k.split(',').map(Number),axis=dir==='H'?y:x,step=dir==='H'?x:y;if(!groups.has(axis))groups.set(axis,[]);groups.get(axis).push({x,y,step,k})}
  for(const row of groups.values()){row.sort((a,b)=>dir==='H'?b.step-a.step:a.step-b.step);let run=[];const checkRun=()=>{if(run.length<2)return;const keys=run.map(c=>c.k).sort().join('|');if(!placed.some(a=>a.dir===dir&&a.cells.map(c=>key(c.x,c.y)).sort().join('|')===keys))ok=false};for(const c of row){if(run.length&&Math.abs(c.step-run.at(-1).step)!==1){checkRun();run=[]}run.push(c)}checkRun()}}
 if(!ok)continue;
 const all=[...letters.keys(),...clues.keys()].map(k=>k.split(',').map(Number));const minX=Math.min(...all.map(c=>c[0])),maxX=Math.max(...all.map(c=>c[0])),minY=Math.min(...all.map(c=>c[1])),maxY=Math.max(...all.map(c=>c[1]));return {placed,letters,clues,minX,maxX,minY,maxY,rows:maxY-minY+1,cols:maxX-minX+1}}
 return null}
