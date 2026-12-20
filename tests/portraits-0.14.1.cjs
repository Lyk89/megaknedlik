const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const heroes = JSON.parse(fs.readFileSync(path.join(root, 'audit/0.14.1/catalog.json'), 'utf8')).heroes.concat([{id:'jezisek'}]); // sezónní Ježíšek
const dir = path.join(root, 'assets/portraits-v0141');
assert.equal(heroes.length,22);
assert.deepEqual(fs.readdirSync(dir).sort(), heroes.map(h=>h.id+'.webp').sort());
assert.ok(html.includes("const PORT=Object.fromEntries(HEROES.map(h=>[h.id,'assets/portraits-v0141/'+h.id+'.webp'+(h.id==='jezisek'?'?v=22':'')]));"));
assert.ok(!html.includes('src="assets/portraits.js"'));
const hashes = new Set();
for (const h of heroes) {
  const b = fs.readFileSync(path.join(dir,h.id+'.webp'));
  assert.equal(b.toString('ascii',0,4),'RIFF',h.id);
  assert.equal(b.toString('ascii',8,12),'WEBP',h.id);
  assert.equal(b.readUInt32LE(4)+8,b.length,h.id);
  let w,hgt;
  for(let i=12;i+8<=b.length;){
    const type=b.toString('ascii',i,i+4),n=b.readUInt32LE(i+4),s=i+8;
    if(type==='VP8X'){w=b.readUIntLE(s+4,3)+1;hgt=b.readUIntLE(s+7,3)+1;}
    else if(type==='VP8 '){assert.deepEqual([...b.subarray(s+3,s+6)],[0x9d,1,0x2a]);w=b.readUInt16LE(s+6)&0x3fff;hgt=b.readUInt16LE(s+8)&0x3fff;}
    else if(type==='VP8L'){assert.equal(b[s],0x2f);const bits=b.readUInt32LE(s+1);w=(bits&0x3fff)+1;hgt=((bits>>14)&0x3fff)+1;}
    i=s+n+(n%2);
  }
  assert.equal(w,384,h.id+' width');assert.equal(hgt,384,h.id+' height');
  hashes.add(crypto.createHash('sha256').update(b).digest('hex'));
}
assert.equal(hashes.size,22);
console.log('22 unique 384×384 WebP portraits, exact roster mapping: OK');
