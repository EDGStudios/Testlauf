/* Werwolf: Verbindung zwischen den Handys ohne Konto.
   Nachrichten laufen verschlüsselt (AES-GCM, Schlüssel aus dem Lobby-Code)
   über öffentliche MQTT-Vermittler. Bildet claude.use('room') nach. */
(()=>{
const BROKERS=window.WW_BROKERS||['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt'];
const hex=b=>Array.from(b,x=>x.toString(16).padStart(2,'0')).join('');
const rnd=n=>hex(crypto.getRandomValues(new Uint8Array(n)));
const te=new TextEncoder(),td=new TextDecoder();
const BEAT=2500,GONE=11000;

async function derive(name){
 const base=await crypto.subtle.importKey('raw',te.encode(name),'PBKDF2',false,['deriveBits']);
 const bits=new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:te.encode('werwolf-web-1'),iterations:100000},base,384));
 const key=await crypto.subtle.importKey('raw',bits.slice(16),'AES-GCM',false,['encrypt','decrypt']);
 return {topic:'wwgame/'+hex(bits.slice(0,16)),key};
}

async function join(name){
 const {topic,key}=await derive(name);
 const me=rnd(8),others=new Map(),handlers={},peerHandlers=[],seen=new Set();
 let mine={},n=0,left=false,outQ=Promise.resolve(),inQ=Promise.resolve();

 const clients=BROKERS.map(u=>window.mqtt.connect(u,{clientId:'ww'+rnd(8),clean:true,reconnectPeriod:2000,connectTimeout:8000,keepalive:20}));

 const send=o=>{
  o.f=me;o.i=me+'.'+(++n);
  outQ=outQ.then(async()=>{
   const iv=crypto.getRandomValues(new Uint8Array(12));
   const ct=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,te.encode(JSON.stringify(o))));
   const all=new Uint8Array(12+ct.length);all.set(iv);all.set(ct,12);
   clients.forEach(c=>{if(c.connected)c.publish(topic,window.mqtt.Buffer?window.mqtt.Buffer.from(all):all,{qos:0});});
  }).catch(()=>{});
  return outQ;
 };
 const sender=(id,self)=>({peer:id,by:null,isMe:self,sameTab:self,kind:'viewer',guest:false});
 const snapshot=()=>[Object.assign(sender(me,true),{presence:mine,updatedAt:Date.now()})]
  .concat([...others].map(([id,p])=>Object.assign(sender(id,false),{presence:p.presence,updatedAt:p.changed})));
 const changed=(joined,gone,updated)=>{
  const peers=snapshot(),find=id=>peers.find(p=>p.peer===id);
  const ch={peers,joined:joined.map(find).filter(Boolean),left:gone,updated:updated.map(find).filter(Boolean)};
  peerHandlers.forEach(h=>{try{h(ch);}catch(e){console.error(e);}});
 };
 const beat=hello=>send({t:'p',p:mine,h:hello?1:0});
 const deliver=(topicName,data,from,self)=>(handlers[topicName]||[]).forEach(h=>{try{h(Object.assign(sender(from,self),{topic:topicName,data}));}catch(e){console.error(e);}});
 const drop=id=>{const p=others.get(id);if(!p)return;others.delete(id);changed([],[Object.assign(sender(id,false),{presence:p.presence})],[]);};

 const receive=async buf=>{
  let o;
  try{
   const u=new Uint8Array(buf);
   const pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:u.slice(0,12)},key,u.slice(12));
   o=JSON.parse(td.decode(pt));
  }catch(e){return;}
  if(left||!o||o.f===me||seen.has(o.i))return;
  seen.add(o.i);if(seen.size>600)seen.delete(seen.values().next().value);
  if(o.t==='bye'){drop(o.f);return;}
  const old=others.get(o.f),now=Date.now();
  if(o.t==='p'){
   const js=JSON.stringify(o.p||{}),diff=!old||old.js!==js;
   others.set(o.f,{presence:o.p||{},js,seen:now,changed:diff?now:old.changed});
   if(o.h)beat(false);
   if(!old)changed([o.f],[],[]);else if(diff)changed([],[],[o.f]);
  }else if(o.t==='m'){
   if(old)old.seen=now;
   deliver(o.n,o.d,o.f,false);
  }
 };

 await new Promise((ok,no)=>{
  let done=false;
  const to=setTimeout(()=>{if(done)return;done=true;left=true;clients.forEach(c=>c.end(true));no(new Error('offline'));},10000);
  clients.forEach(c=>{
   c.on('error',()=>{});
   c.on('message',(tp,payload)=>{if(tp===topic)inQ=inQ.then(()=>receive(payload));});
   c.on('connect',()=>c.subscribe(topic,{qos:0},err=>{
    if(err||left)return;
    beat(true);
    if(!done){done=true;clearTimeout(to);ok();}
   }));
  });
 });

 const timer=setInterval(()=>{
  beat(false);
  const now=Date.now();
  [...others].forEach(([id,p])=>{if(now-p.seen>GONE)drop(id);});
 },BEAT);
 /* iPhone friert Seiten im Hintergrund ein: beim Zurückkommen niemanden sofort rauswerfen */
 let ab=0,letzt=Date.now();
 const zurueck=weg=>{if(left)return;const now=Date.now();others.forEach(p=>{p.seen=now;});beat(true);
  /* nach einer Pause ist die Leitung oft tot, ohne dass der Browser es meldet: sofort neu verbinden */
  if(weg>4000)clients.forEach(c=>{try{if(c.connected&&c.stream)c.stream.destroy();c.reconnect();}catch(e){}});};
 const wake=()=>{if(document.hidden){ab=ab||Date.now();return;}const w=Math.max(ab?Date.now()-ab:0,Date.now()-letzt-1500);ab=0;letzt=Date.now();zurueck(w);};
 const netz=()=>zurueck(9999);
 const uhr=setInterval(()=>{const j=Date.now();if(j-letzt>6000&&!document.hidden)wake();letzt=j;},1000);
 document.addEventListener('visibilitychange',wake);window.addEventListener('online',netz);

 return {
  name,
  async emit(t,data){if(left)return;deliver(t,data,me,true);await send({t:'m',n:t,d:data});},
  on(t,h){(handlers[t]=handlers[t]||[]).push(h);return()=>{handlers[t]=handlers[t].filter(x=>x!==h);};},
  async presence(patch){
   if(left)return;
   const next=Object.assign({},mine);
   Object.keys(patch).forEach(k=>{if(patch[k]===null)delete next[k];else next[k]=patch[k];});
   mine=next;await beat(false);
  },
  peers:snapshot,
  onPeers(h){peerHandlers.push(h);setTimeout(()=>{const p=snapshot();h({peers:p,joined:p,left:[],updated:[]});},0);return()=>{const i=peerHandlers.indexOf(h);if(i>=0)peerHandlers.splice(i,1);};},
  connected(){return clients.some(c=>c.connected);},
  onConnection(h){setTimeout(()=>h(clients.some(c=>c.connected)),0);return()=>{};},
  async leave(){
   if(left)return;
   await send({t:'bye'});left=true;
   clearInterval(timer);clearInterval(uhr);window.removeEventListener('online',netz);document.removeEventListener('visibilitychange',wake);
   setTimeout(()=>clients.forEach(c=>c.end(true)),200);
  }
 };
}

const room={join};
window.claude={use:async n=>n==='room'?room:null};
})();
