const{createEvent,signPayload}=require('../src');const event=createEvent('user.created',{id:1});console.log(event,signPayload(event,process.env.WEBHOOK_SECRET||'demo-secret'));
