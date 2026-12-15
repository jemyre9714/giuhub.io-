import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {portrait81,ensembleCover81,caseProsecutor81} from '../assets/js/views/Cast81.js';
import {cast76} from '../assets/js/views/Prosecution76.js';
test('V82 image preserves source pixels and four independent prosecutor portraits',()=>{
 const bytes=readFileSync(new URL('../assets/prosecutors82.webp',import.meta.url));
 assert.equal(bytes.length,652500);
 assert.equal(createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex'),'a02a8bc4450cf8b5c7672e5ae1e588301903dd60');
 assert.equal(bytes.toString('ascii',0,4),'RIFF');assert.equal(bytes.toString('ascii',8,12),'WEBP');
 assert.equal(bytes.readUIntLE(24,3)+1,1644);assert.equal(bytes.readUIntLE(27,3)+1,1550);
 for(const [i,c] of cast76.slice(0,4).entries()){const h=portrait81(c.id);assert(h.includes('prosecutors82.webp?v=82'));assert(h.includes(c.name));assert(h.includes(i*100/3+'% 0%'));}
 for(const p of [true,false])assert(ensembleCover81(p).includes('prosecutors82.webp?v=82'));
 const ids=new Set([1,2,3,4].map(chapter=>caseProsecutor81({group:'g',chapter})));assert.equal(ids.size,4);
 const view=readFileSync(new URL('../assets/js/views/CourtView.js',import.meta.url),'utf8');assert(view.includes('prosecutorIndex*w,h,w,sourceHeight'));assert(!view.includes("img.src='assets/cast76.webp'"));
});
