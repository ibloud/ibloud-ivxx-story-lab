const assert = require('node:assert/strict');
const {empty,change,checkpoint,restore,receipt,key}=require('../gerryland-event-comparison.js');
let s=empty();
assert.deepEqual(receipt(s),{pkg:null,fare:null,saving:null,total:null});
assert.equal(change(s,'photo').photo,false);
s=change(s,'package','access');
for (const [fare,saving] of [['regular',4],['reduced',2],['covered',0],['unknown',null]]) {
  assert.deepEqual(receipt(change(s,'fare',fare)),{pkg:200,fare:saving===null?null:0,saving,total:saving===null?null:200});
}
assert.equal(change(s,'package','general').pkg,'general');
assert.equal(receipt(change(s,'package','birthday')).pkg,300);
assert.equal(change(s,'package','__proto__'),s);
s=change(change(change(s,'intro','accepted'),'photo'),'concierge');
assert.equal(s.photo,true);
assert.equal(s.concierge,true);
assert.equal(change(s,'intro','skipped').photo,false);
assert.equal(change(s,'photo-cancel').photo,false);
assert.equal(change(s,'concierge-cancel').concierge,false);
s=change(s,'fare','regular');
assert.deepEqual(checkpoint(s),{pkg:'access',fare:'regular'});
assert.deepEqual(restore({...s,watch:true}),{...empty(),pkg:'access',fare:'regular'});
assert.deepEqual(restore({pkg:'constructor',fare:'__proto__'}),empty());
assert.equal(key,'gerryland-event-comparison-v1');
console.log('Event comparison: source-backed sample receipts, consent, storage isolation, invalid input checks passed.');
const {modeFor} = require('../gerryland-experience-selector.js');
for(const hash of ['#birthday-bash','#tryp-before-title','#tryp-memory-title']) assert.equal(modeFor(hash),'event');
for(const hash of ['','#route','#options','#original-game','#experience-title']) assert.equal(modeFor(hash),'original');
console.log('Experience selection and deep link routing passed.');
