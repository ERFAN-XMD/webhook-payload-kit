const crypto=require('node:crypto');
function createEvent(type,data={}){return{id:`evt_${crypto.randomUUID()}`,type,createdAt:new Date().toISOString(),data};}
function signPayload(payload,secret){const body=typeof payload==='string'?payload:JSON.stringify(payload);return crypto.createHmac('sha256',secret).update(body).digest('hex');}
function verifyPayload(payload,secret,signature){if(!secret||!signature)return false;const expected=Buffer.from(signPayload(payload,secret));const actual=Buffer.from(String(signature).replace(/^sha256=/,''));return expected.length===actual.length&&crypto.timingSafeEqual(expected,actual);}
module.exports={createEvent,signPayload,verifyPayload};
