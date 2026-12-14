import fs from 'node:fs';
const chunks=JSON.parse(fs.readFileSync('src/game/runner/chunks.json','utf8'));
const captions=JSON.parse(fs.readFileSync('src/game/runner/captions.json','utf8')).captions;
const sounds=JSON.parse(fs.readFileSync('public/sounds/sounds.json','utf8'));
const failures=[];
if(chunks.length<10||chunks.length>15)failures.push('Expected 10–15 obstacle chunks.');
for(const chunk of chunks){const blocked=new Set(chunk.objects.filter(o=>!['coin','magnet','multiplier','shield','jetpack'].includes(o.type)).map(o=>o.lane));if(blocked.size===3)failures.push('Chunk has no lane without an obstacle: '+chunk.name);}
if(captions.length<50)failures.push('Expected at least 50 roast captions.');
for(const spice of ['mild','medium','full'])if(!captions.some(c=>c.spice===spice))failures.push('Missing spice tier: '+spice);
const required=['jump','slide','lane-change','coin-pickup','coin-10th','near-miss','crash','game-over','new-high-score','combo-5','combo-10','combo-25','chaos','magnet','shield','jetpack','revive'];
for(const category of required){const count=sounds.filter(s=>s.category===category).length;if(count<5)failures.push(category+' needs five sound variants; found '+count+'.');}
if(failures.length){console.error(failures.join('\n'));process.exit(1);}
console.log('Runner data OK:',chunks.length,'chunks,',captions.length,'captions,',required.length,'sound categories with five variants each.');
