const fs = require('fs');
const path = require('path');

function fail(msg){
  console.error('TEST-FAILED:', msg);
  process.exit(1);
}

const filePath = path.join(__dirname, '..', 'app', 'athlete', '[athleteId]', 'page.tsx');
if(!fs.existsSync(filePath)){
  fail('athlete page not found at ' + filePath);
}

const content = fs.readFileSync(filePath, 'utf8');
if(!/next\/image/.test(content)) fail('next/image import not found in athlete page');
if(!/className=["'][^"']*\bcard\b/.test(content)) fail('card className not found in athlete page');

console.log('All checks passed for athlete page.');
process.exit(0);
