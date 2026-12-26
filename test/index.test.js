const test=require('node:test');const assert=require('node:assert/strict');const{createEvent,signPayload,verifyPayload}=require('../src');
test('signs and verifies',()=>{const e=createEvent('order.paid',{id:1});const sig=signPayload(e,'secret');assert.equal(verifyPayload(e,'secret',sig),true);assert.equal(verifyPayload(e,'secret','bad'),false);});
