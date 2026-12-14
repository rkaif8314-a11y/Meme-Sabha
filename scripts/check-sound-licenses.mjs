import fs from 'node:fs';
const sounds=JSON.parse(fs.readFileSync('public/sounds/sounds.json','utf8'));
const allowed=new Set(['CC0','Pixabay Content License','Mixkit Free License','Original procedural synthesis','Owned / permission verified']);
let failed=false;
for(const s of sounds){if(!s.id||!s.title||!s.category||!s.license||!allowed.has(s.license)){console.error('Missing or unapproved license:',s.id);failed=true;}if(s.file && (!fs.existsSync('public/sounds/'+s.file)||s.file.includes('..'))){console.error('Missing or unsafe sound path:',s.id);failed=true;}}
if(failed)process.exit(1);console.log('Sound manifest validated:',sounds.length,'entries. Note: metadata validation does not independently verify license claims.');
