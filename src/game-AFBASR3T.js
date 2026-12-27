var ss=i=>(i-1)*2.4;var pm={bramble:{len:.5,hits:i=>i.y<.7},ink:{len:1.7,hits:i=>i.y<.12},beam:{len:.45,hits:i=>i.rolling<=0&&i.y<3.1},totem:{len:.8,hits:i=>i.y<3},wisp:{len:.6,hits:i=>i.y<2.2}},mm={pull:0,mend:50,sparks:72,comet:4.5,power:{lodestone:9,twin:10,kite:5},luck:1,bell:!1,jar:!1,wind:!1,start:!1};function un(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Ps=class{constructor({seed:t=Date.now(),warmup:e=!1,gear:n={}}={}){this.gear={...mm,...n},this.random=un(t),this.time=0,this.s=0,this.speed=13,this.hero={lane:1,x:0,y:0,vy:0,rolling:0,grounded:!0,lean:0,from:1,moved:-9,late:0},this.floor=0,this.unhurt=0,this.health=3,this.invuln=0,this.stagger=0,this.charge=0,this.comet=0,this.sparks=0,this.sinceHeal=0,this.streak=0,this.points=0,this.power={lodestone:0,twin:0,bell:0,kite:0},this.over=!1,this.warmup=e,this.obstacles=[],this.items=[],this.decks=[],this.rows=[],this.events=[],this.nextId=1,this.safe=1,this.nextRow=46,this.nextPower=150,this.buffered=null,this.bufferTime=0,e||this.outfit()}outfit(){this.charge=this.gear.jar?1:0,this.power.bell=this.gear.bell?1:0,this.gear.start&&this.fly()}get multiplier(){return Math.min(6,1+Math.floor(this.streak/10))*(this.power.twin>0?2:1)}get score(){return Math.floor(this.points)}emit(t,e={}){this.events.push({type:t,...e})}drain(){let t=this.events;return this.events=[],t}endWarmup(){this.warmup&&(this.warmup=!1,this.nextRow=this.s+62,this.nextPower=this.s+170,this.outfit())}setLane(t){if(t=Math.max(0,Math.min(2,t)),this.over||t===this.hero.lane)return;let e=this.hero;this.emit("lane",{dir:Math.sign(t-e.lane)}),e.from=e.lane,e.moved=this.time,e.lane=t}left(){this.setLane(this.hero.lane-1)}right(){this.setLane(this.hero.lane+1)}jump(){let t=this.hero;if(!(this.over||this.power.kite>0)){if(!t.grounded&&t.late<=0){this.buffered="jump",this.bufferTime=.18;return}t.late=0,t.vy=13.4,t.grounded=!1,t.rolling=0,this.emit("jump")}}roll(){let t=this.hero;if(!(this.over||this.power.kite>0)){if(!t.grounded){t.vy=Math.min(t.vy,-26),this.buffered="roll",this.bufferTime=1;return}t.rolling=.72,this.emit("roll")}}flare(){return this.over||this.comet>0?!1:this.charge<1&&!this.warmup?(this.emit("notready"),!1):(this.charge=0,this.comet=this.warmup?1.6:this.gear.comet,this.emit("comet"),!0)}fly(){let t=this.hero,e=this.gear.power.kite,n=Math.max(this.speed,15),s=this.power.kite>0;if(this.power.kite=e,this.invuln=Math.max(this.invuln,.9),t.grounded=!1,t.rolling=0,t.vy=0,t.late=0,this.buffered=null,s)return;let r=t.lane,o=this.s+n*.8,a=this.s+n*(e-.15);for(let l=o,c=1;l<a;l+=3.4,c++)this.item("spark",r,l,6.4+.8),c%8===0&&(r=r===1?this.random()<.5?0:2:1)}ground(t,e){let n=0;for(let s of this.decks)Math.abs(e-s.x)<1.2&&(n=Math.max(n,this.rise(s,t)));return n}rise(t,e){return e<t.from||e>=t.to?0:1.7*Math.min(1,(e-t.from)/6)}reach(){let t=this.hero,e=ss(t.lane);for(let n of this.decks){let s=Math.sign(e-t.x);!s||Math.abs(t.x-n.x)<1.2||(n.x-t.x)*s<0||(e-n.x)*s<-.1||this.rise(n,this.s)<=t.y+.45||(e=n.x-s*(2.4-.3),n.bumped||(n.bumped=!0,this.emit("bump",{dir:s})))}return e}update(t){if(this.over)return;this.time+=t;let e=this.hero,s=this.warmup?13:15+17*(1-Math.exp(-this.s/2400));this.stagger>0&&(s*=.62),this.comet>0&&(s*=1.65),this.speed+=(s-this.speed)*(1-Math.exp(-t*5));let r=this.s;this.s+=this.speed*t;let o=this.comet>0;this.comet=Math.max(0,this.comet-t),o&&this.comet===0&&(this.invuln=Math.max(this.invuln,1.1),this.emit("cometend")),this.invuln=Math.max(0,this.invuln-t),this.stagger=Math.max(0,this.stagger-t),this.power.lodestone=Math.max(0,this.power.lodestone-t),this.power.twin=Math.max(0,this.power.twin-t);let a=this.power.kite>0;this.power.kite=Math.max(0,this.power.kite-t),a&&!this.power.kite&&(this.invuln=Math.max(this.invuln,1.5),this.emit("kiteend"));let l=this.reach(),c=e.x;e.x+=(l-e.x)*(1-Math.exp(-t*23)),e.lean=(e.x-c)/Math.max(t,1e-4);let h=this.floor=this.ground(this.s,e.x);if(e.late=Math.max(0,e.late-t),this.power.kite>0?(e.y+=(6.4-e.y)*(1-Math.exp(-t*5)),e.vy=0):e.grounded?e.y-h>.3?(e.grounded=!1,e.vy=0,e.late=.12):e.y=h:(e.vy-=42*t,e.y+=e.vy*t,e.y<=h&&e.vy<=0&&(e.y=h,e.vy=0,e.grounded=!0,this.emit("land"))),e.grounded&&h>=1.7){let d=this.decks.find(u=>!u.used&&Math.abs(e.x-u.x)<1.2&&this.rise(u,this.s)>=1.7);d&&(d.used=!0,this.emit("deck"))}if(e.rolling=Math.max(0,e.rolling-t),this.buffered)if(this.bufferTime-=t,e.grounded){let d=this.buffered;this.buffered=null,d==="jump"?this.jump():this.roll()}else this.bufferTime<=0&&(this.buffered=null);if(!this.warmup)for(this.points+=(this.s-r)*this.multiplier,this.unhurt+=this.s-r;this.nextRow<this.s+230;)this.spawnRow();this.collide(r,t),this.obstacles=this.obstacles.filter(d=>d.s>this.s-12&&!d.gone),this.items=this.items.filter(d=>d.s>this.s-6&&!d.gone),this.decks=this.decks.filter(d=>d.to>this.s-12),this.rows=this.rows.filter(d=>d.s>this.s-6)}collide(t,e){let n=this.hero;for(let r of this.rows)!r.passed&&r.s<this.s&&(r.passed=!0,this.streak++,this.streak%10===0&&this.streak<=50&&this.emit("multiplier",{value:this.multiplier}));for(let r of this.obstacles){if(r.kind==="wisp"&&(r.x=ss(r.a)+(ss(r.b)-ss(r.a))*(.5-.5*Math.cos(this.time*2.6+r.phase))),r.broken)continue;let o=pm[r.kind],a=n.y-(r.y??0);if(r.s<this.s&&!r.past&&(r.past=!0,r.lane===n.from&&r.lane!==n.lane&&this.time-n.moved<.34&&Math.abs(n.x-r.x)>1.2&&this.invuln<=0&&this.comet<=0&&o.hits({y:a,rolling:0})&&(this.points+=40*this.multiplier,this.emit("close",{o:r}))),!(r.s-o.len>this.s+.3||r.s+(r.kind==="ink"?o.len:0)<t)&&!(Math.abs(n.x-r.x)>1.2||!o.hits({y:a,rolling:n.rolling}))){if(this.comet>0){if(r.kind==="ink")continue;r.broken=!0,this.points+=50*this.multiplier,this.emit("smash",{o:r})}else if(this.invuln<=0&&(r.broken=!0,this.hurt(r),this.over))return}}let s=this.power.lodestone>0||this.comet>0;for(let r of this.items){if(r.gone)continue;let o=s?r.s-this.s<15:this.gear.pull&&r.s-this.s<6&&Math.abs(r.x-n.x)<this.gear.pull;if(r.kind==="spark"&&o&&r.s>this.s-2){let a=1-Math.exp(-e*11);r.x+=(n.x-r.x)*a,r.y+=(n.y+.8-r.y)*a,r.s+=(this.s+.4-r.s)*a}if(!(r.s>this.s+.8||r.s<t-.8||Math.abs(r.x-n.x)>1.2)){if(r.kind==="bloom"){n.y<.9&&!r.used&&(r.used=!0,n.vy=21,n.grounded=!1,n.rolling=0,this.buffered=null,this.emit("bloom",{it:r}));continue}if(!(Math.abs(r.y-(n.y+.8))>1.35))if(r.gone=!0,r.kind==="spark"){if(this.sparks++,this.points+=10*this.multiplier,this.comet<=0){let a=this.charge;this.charge=Math.min(1,this.charge+1/this.gear.sparks),a<1&&this.charge>=1&&this.emit("charged")}this.health<3&&++this.sinceHeal>=this.gear.mend&&this.heal(),this.emit("spark",{it:r})}else r.kind==="kindling"?this.heal():r.kind==="kite"?this.fly():this.power[r.kind]=this.gear.power[r.kind]??1,this.emit("power",{kind:r.kind,it:r})}}}heal(){this.sinceHeal=0,this.health<3&&(this.health++,this.emit("heal"))}hurt(t){if(this.streak=0,this.unhurt=0,this.invuln=1.7,this.stagger=.7,this.power.bell){this.power.bell=0,this.emit("bellbreak",{o:t});return}this.health--,this.sinceHeal=0,this.emit("hurt",{o:t}),!(this.health>0)&&(this.gear.wind?(this.gear.wind=!1,this.health=2,this.invuln=2.6,this.emit("wind")):(this.over=!0,this.emit("over")))}pick(t){let e=0;for(let[,s]of t)e+=s;let n=this.random()*e;for(let[s,r]of t)if((n-=r)<=0)return s;return t[0][0]}put(t,e,n,s={}){this.obstacles.push({id:this.nextId++,kind:t,lane:e,x:ss(e),s:n,...s})}item(t,e,n,s=.8,r={}){this.items.push({id:this.nextId++,kind:t,x:ss(e),y:s,s:n,...r})}spawnRow(){let t=this.random,e=this.nextRow,n=Math.min(1,e/2600),s=15+17*(1-Math.exp(-e/2400)),r=s*(1.3-.42*n)+3,o=this.safe;if(t()<.62){let f=[o-1,o+1].filter(x=>x>=0&&x<=2);this.safe=f[Math.floor(t()*f.length)]}let a=this.safe,l=[0,1,2].filter(f=>f!==a),c=this.pick([["scatter",5],["wall",1.5+3*n],["bramble",2],["beam",2],["wisp",e>500?1.6:0],["bloom",e>250?1.1:0],["deck",e>160?1.7:0]]),h=null,d=0;if(c==="deck")return this.spawnDecks(e,a,r,s,n);if(c==="bloom"){let x=e+s*1*.5;this.item("bloom",a,e,0),l.forEach(_=>this.put("totem",_,x)),this.put("bramble",a,x);for(let _=1;_<9;_++){let g=1*_/9;this.item("spark",a,e+s*g,.8+21*g-42*g*g/2)}this.rows.push({s:e,safe:a,action:null},{s:x,safe:a,action:"jump"}),this.nextRow=e+s*1+r;return}if(c==="wisp")this.put("wisp",l[0],e,{a:l[0],b:l[1],phase:t()*6.28}),l[1]-l[0]===2&&(h="jump-or-clear");else if(c==="bramble"||c==="beam")[0,1,2].forEach(f=>this.put(c,f,e)),h=c==="bramble"?"jump":"roll";else{let f=c==="wall"?1:.68;for(let x of l)t()<f&&this.put(this.pick([["totem",4],["bramble",1.4],["beam",1.4],["ink",1.6]]),x,e);if(t()<.16+.34*n){let x=this.pick([["bramble",2],["beam",2],["ink",1.6]]);this.put(x,a,e),h=x==="beam"?"roll":"jump"}}h==="jump-or-clear"&&(this.obstacles.pop(),l.forEach(f=>this.put("totem",f,e)),h=null),this.rows.push({s:e,safe:a,action:h});let u=e>this.nextPower&&!h;if(!u&&t()<.85){let x=h==="jump",_=x?s*.62:r*.5;for(let g=0;g<7;g++){let m=g/6;d=x?.8+4*1.9*m*(1-m):h==="roll"?.55:.8,this.item("spark",a,e+(m-.5)*_,d)}}else if(u){let f=this.health<3&&t()<.6?"kindling":this.pick([["lodestone",3],["twin",3],["bell",2.4],["kite",e>350?3:0]]);this.item(f,a,e,1),this.nextPower=e+(270+t()*160)*this.gear.luck}this.nextRow=e+r*(.95+t()*.35)}spawnDecks(t,e,n,s,r){let o=this.random,a=0;for(let l=o()<.45?1:0;;l--){let c=t+6+4*Math.round(s*(2.3+o()*1.3)/4),h={id:this.nextId++,lane:e,x:ss(e),from:t,to:c};this.decks.push(h),this.rows.push({s:t,safe:e,action:null});let d=[];for(let f=Math.max(t+6+n*.75,a);f<c-(l>0?28:9);f+=n){let x=[0,1,2].filter(m=>m!==e&&!this.decks.some(v=>v!==h&&v.lane===m&&f>v.from-6&&f<v.to+6)),_=e===1?0:1;for(let m of x){if(o()>.55+.25*r)continue;let v=this.pick([["totem",_*4],["bramble",2],["beam",2],["ink",1.6]]);v==="totem"&&(_=0),this.put(v,m,f)}let g=o()<.3+.3*r;g&&(this.put("bramble",e,f,{y:1.7}),d.push(f)),this.rows.push({s:f,safe:e,action:g?"jump":null})}let u=s*.31;for(let f=t+6;f<c-2;f+=3){let x=d.find(g=>Math.abs(g-f)<u),_=x===void 0?0:1-((f-x)/u)**2;this.item("spark",e,f,1.7+.8+1.9*_)}if(this.safe=e,l<=0){this.nextRow=c+n*1.05;return}e=e===1?o()<.5?0:2:1,t=c-16,a=c+n*.8}}};var Er=class i{constructor(t=2.4,e=14){this.minCut=t,this.beta=e,this.x=null,this.v=0}static k(t,e){return 1/(1+1/(2*Math.PI*t*e))}next(t,e){if(this.x===null)return this.x=t,t;let n=(t-this.x)/e;return this.v+=(n-this.v)*i.k(9,e),this.x+=(t-this.x)*i.k(this.minCut+this.beta*Math.abs(this.v),e),this.x}},zc=(i,t,e)=>Math.max(t,Math.min(e,i)),gm=[0,5,9,13,17];function Hc(i,t){let e=l=>[(1-i[l].x)*t,i[l].y],n=(l,c)=>Math.hypot(e(l)[0]-e(c)[0],e(l)[1]-e(c)[1]),s=0,r=0;for(let l of gm)s+=e(l)[0]/5,r+=e(l)[1]/5;let o=Math.max(n(0,9),n(5,17)*1.35),a=0;for(let[l,c]of[[8,6],[12,10],[16,14],[20,18]])n(0,l)<n(0,c)*1.02&&a++;return{x:s,y:r,size:o,curled:a}}var Xo=class{constructor({sensitivity:t=1}={}){this.sensitivity=t,this.centre=null,this.lead=.07,this.reset()}reset(){this.fx=new Er,this.fy=new Er,this.fs=new Er(.8,.3),this.t=null,this.lane=1,this.vert="rest",this.lockUntil=0,this.lastVert=null,this.shut=!1,this.shiftUntil=0,this.fist=!1,this.fistFrames=0,this.openFrames=0,this.restY=null,this.hand=null}calibrate(t){this.centre=t}update(t,e,n){if(!t)return null;let s=Hc(t,e);this.t!==null&&n-this.t>.5&&this.reset();let r=this.t===null?1/30:Math.max(.004,n-this.t);this.t=n;let o=this.fx.next(s.x,r),a=this.fy.next(s.y,r),l=this.fs.next(s.size,r),c=[],h=this.centre??e/2,d=1/this.sensitivity,u=s.curled>=3||this.shut&&s.curled>=2;u!==this.shut&&(this.shut=u,this.shiftUntil=n+.16);let f=n<this.shiftUntil,x=zc(l*.52*d,.075,e*.17),_=o+this.fx.v*this.lead-h,g=x*.62,m=this.lane,v=(o-h)/x;f||(_<-x&&v<-.4?m=0:_>x&&v>.4?m=2:(this.lane===0&&_>-g||this.lane===2&&_<g)&&(m=1)),m!==this.lane&&(this.lane=m,c.push("lane")),m===1&&this.centre!==null&&!f&&Math.abs(this.fx.v)<l*.6&&Math.abs(o-h)<x*.6&&(this.centre=zc(h+(o-h)*(1-Math.exp(-r/5)),e*.3,e*.7)),(this.restY===null||f&&this.vert==="rest")&&(this.restY=a);let E=zc(l*.56*d,.065,.2),S=this.restY-a,A=S-this.fy.v*this.lead;if(this.vert==="rest")for(let[p,y]of[["up",1],["down",-1]]){let P=this.lastVert&&this.lastVert!==p&&n<this.lockUntil?1.7:1;if(y*A>E*P&&y*S>E*.25*P){this.vert=p,c.push(p);break}}else Math.abs(S)<E*.5&&(this.lastVert=this.vert,this.vert="rest",this.lockUntil=n+.28);let w=this.vert==="rest"?.7:1.1;return this.restY+=(a-this.restY)*(1-Math.exp(-r/w)),s.curled>=4?(this.fistFrames++,this.openFrames=0):s.curled<=2&&(this.openFrames++,this.fistFrames=0),!this.fist&&this.fistFrames>=2&&(this.fist=!0,c.push("fist")),this.fist&&this.openFrames>=2&&(this.fist=!1),this.hand={x:o,y:a,vx:this.fx.v,vy:this.fy.v,size:l,centre:h,edge:x,reach:E,restY:this.restY},{lane:this.lane,fist:this.fist,vert:this.vert,moves:c,...this.hand}}};var qo=i=>new URL(i,import.meta.url).href,Gc="../vendor/mediapipe/",Qu={wasm:9574032,model:7819105},Is=class{constructor(){this.video=document.createElement("video"),this.video.muted=!0,this.video.playsInline=!0,this.view=this.video,this.onhand=()=>{},this.live=!1}async start(t){if(!navigator.mediaDevices?.getUserMedia)throw Object.assign(new Error("no camera api"),{name:"Unsupported"});let e=await navigator.mediaDevices.getUserMedia({audio:!1,video:{facingMode:"user",width:{ideal:640},height:{ideal:480},frameRate:{ideal:60}}}).catch(n=>{if(n.name!=="OverconstrainedError")throw n;return navigator.mediaDevices.getUserMedia({audio:!1,video:!0})});try{this.stream=e,this.video.srcObject=e,await this.video.play(),this.worker||await this.load(t)}catch(n){throw this.stop(),n}this.live=!0,this.busy=!1,this.lag=.07,this.pump()}async load(t){let e={wasm:0,model:0},n=async(l,c)=>{let h=await fetch(qo(Gc+c));if(!h.ok)throw new Error(`${c}: ${h.status}`);let d=h.body.getReader(),u=[];for(;;){let{done:f,value:x}=await d.read();if(f)break;u.push(x),e[l]+=x.length,t?.(Math.min(1,(e.wasm+e.model)/(Qu.wasm+Qu.model)))}return new Blob(u,{type:l==="wasm"?"application/wasm":""})},[s,r]=await Promise.all([n("wasm","vision_wasm_internal.wasm"),n("model","hand_landmarker.task")]);t?.(1);let o=await r.arrayBuffer(),a=new Worker(qo("./hand-worker.js"));await new Promise((l,c)=>{a.onmessage=({data:h})=>h.type==="ready"?l():c(new Error(h.message)),a.onerror=h=>c(new Error(h.message||"worker failed")),a.postMessage({type:"load",model:o,wasm:URL.createObjectURL(s),bundle:qo(`${Gc}vision_bundle.js`),loader:qo(`${Gc}vision_wasm_internal.js`)},[o])}),a.onmessage=({data:l})=>{this.busy=!1;let c=(l.t-performance.timeOrigin)/1e3,h=performance.now()/1e3-c;this.lag+=(h-this.lag)*.1,this.ms=l.ms,this.on=l.on,this.live&&this.onhand(l.landmarks,this.video.videoWidth/this.video.videoHeight,c),this.grab?.()},this.worker=a}pump(){if(typeof MediaStreamTrackProcessor=="function")try{this.track=this.stream.getVideoTracks()[0].clone();let{readable:r}=new MediaStreamTrackProcessor({track:this.track,maxBufferSize:1});this.worker.postMessage({type:"stream",stream:r},[r]);return}catch{this.track?.stop()}let t=this.video,e=!1;this.grab=async()=>{if(!this.live||this.busy||!e||t.readyState<2)return;e=!1,this.busy=!0;let r=performance.timeOrigin+performance.now();try{let o=await createImageBitmap(t,{resizeWidth:320,resizeHeight:Math.round(320*t.videoHeight/t.videoWidth),resizeQuality:"low"});this.worker.postMessage({type:"frame",frame:o,t:r},[o])}catch{this.busy=!1}};let n=-1,s=()=>{this.live&&(t.currentTime!==n&&(n=t.currentTime,e=!0,this.grab()),t.requestVideoFrameCallback?t.requestVideoFrameCallback(s):requestAnimationFrame(s))};s()}stop(){this.live=!1,this.grab=null,this.track?.stop(),this.track=null,this.stream?.getTracks().forEach(t=>t.stop()),this.stream=null,this.video.srcObject=null}};var Ls=window.EmberCam,Vc=!!Ls,Yo=class{constructor(){this.view=document.createElement("div"),this.view.className="live",this.onhand=()=>{},this.lag=.07,this.native=!0,window.emberCam={ready:()=>this.settle?.ok(),failed:t=>this.settle?this.settle.no(Object.assign(new Error(t),{name:t})):this.onlost?.(),hand:(t,e,n)=>{if(!this.live)return;this.lag+=(n/1e3-this.lag)*.1;let s=t&&Array.from({length:21},(r,o)=>({x:t[o*2],y:t[o*2+1]}));this.onhand(s,e,(performance.now()-n)/1e3)}}}async start(t){if(this.spare)return this.spare.start(t);t?.(1);try{await new Promise((e,n)=>{this.settle={ok:e,no:n},setTimeout(()=>n(Object.assign(new Error("slow"),{name:"Native"})),6e4),Ls.start()}),this.live=!0,this.timer=setInterval(()=>this.place(),100)}catch(e){if(Ls.stop(),e.name!=="Native")throw e;this.spare=new Is,this.spare.onhand=(...n)=>{this.lag=this.spare.lag,this.onhand(...n)},this.view.replaceWith(this.spare.view),this.view=this.spare.view,this.native=!1,await this.spare.start(t)}finally{this.settle=null}}place(){let t=this.view.getBoundingClientRect(),e=[t.x,t.y,t.width,t.height,innerWidth].join();e!==this.key&&(this.key=e,Ls.place(t.x,t.y,t.width,t.height,innerWidth,t.width>0))}draw(t){Ls.draw(JSON.stringify(t))}stop(){this.live=!1,this.key=null,clearInterval(this.timer),this.spare?this.spare.stop():Ls.stop()}};var rs=i=>440*2**((i-69)/12),$o=[0,2,4,7,9],td=[0,3,5,7,10],Wc=[{roots:[50,47,43,45],scale:$o,wave:"sine",ring:3.01,bpm:0},{roots:[48,53,50,43],scale:$o,wave:"triangle",ring:2,bpm:4},{roots:[45,41,48,43],scale:td,wave:"sine",ring:2.76,bpm:-4},{roots:[52,48,55,50],scale:td,wave:"sine",ring:5.4,bpm:2},{roots:[53,50,46,48],scale:$o,wave:"triangle",ring:4,bpm:8}],Zo=class{constructor(){this.muted=!1,this.loud={music:.8,effects:.8},this.tune=this.nextTune=Wc[0],this.level=0,this.step=0,this.pitch=0,this.pitchAt=0}start(){if(this.ctx){this.ctx.resume?.();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;this.out=e.createGain(),this.out.gain.value=this.muted?0:.8;let n=e.createDynamicsCompressor();this.out.connect(n).connect(e.destination),this.music=e.createGain(),this.music.gain.value=this.bed,this.filter=e.createBiquadFilter(),this.filter.type="lowpass",this.filter.frequency.value=1400,this.music.connect(this.filter).connect(this.out);let s=e.createDelay(1),r=e.createGain(),o=e.createGain();s.delayTime.value=.33,r.gain.value=.36,o.gain.value=.28,this.send=e.createGain(),this.send.connect(s).connect(r).connect(s),s.connect(o).connect(this.out);let a=e.createBuffer(1,e.sampleRate,e.sampleRate),l=a.getChannelData(0);for(let c=0;c<l.length;c++)l[c]=Math.random()*2-1;this.noiseBuf=a,this.nextTime=e.currentTime+.1,this.motif=this.compose(),this.timer=setInterval(()=>this.schedule(),60)}mute(t){this.muted=t,this.ctx&&this.out.gain.setTargetAtTime(t?0:.8,this.ctx.currentTime,.03)}get bed(){return .62*this.loud.music*(this.ducked?.32:1)}volume(t,e){this.loud[t]=e,this.ctx&&this.music.gain.setTargetAtTime(this.bed,this.ctx.currentTime,.05)}land(t){this.nextTune=Wc[t%Wc.length]}mood(t){!this.ctx||t===this.level||(this.level=t,this.filter.frequency.setTargetAtTime([1400,4200,7500,14e3][t],this.ctx.currentTime,.4))}duck(t){this.ducked=t,this.ctx&&this.music.gain.setTargetAtTime(this.bed,this.ctx.currentTime,.12)}share(t){return t===this.out?this.loud.effects*1.25:1}tone(t,e,n,{type:s="sine",gain:r=.2,to:o,attack:a=.004,dest:l=this.music,send:c=0}={}){let h=this.ctx,d=h.createOscillator(),u=h.createGain();if(r*=this.share(l),l===this.music&&(c*=this.loud.music*1.25),!(r<.001)){if(d.type=s,d.frequency.setValueAtTime(t,e),o&&d.frequency.exponentialRampToValueAtTime(o,e+n),u.gain.setValueAtTime(0,e),u.gain.linearRampToValueAtTime(r,e+a),u.gain.exponentialRampToValueAtTime(8e-4,e+n),d.connect(u).connect(l),c){let f=h.createGain();f.gain.value=c,u.connect(f).connect(this.send)}d.start(e),d.stop(e+n+.02)}}noise(t,e,{gain:n=.2,from:s=4e3,to:r=800,type:o="bandpass",q:a=.8,dest:l=this.music}={}){let c=this.ctx,h=c.createBufferSource(),d=c.createBiquadFilter(),u=c.createGain();n*=this.share(l),!(n<.001)&&(h.buffer=this.noiseBuf,h.loop=!0,d.type=o,d.Q.value=a,d.frequency.setValueAtTime(s,t),d.frequency.exponentialRampToValueAtTime(r,t+e),u.gain.setValueAtTime(n,t),u.gain.exponentialRampToValueAtTime(8e-4,t+e),h.connect(d).connect(u).connect(l),h.start(t,Math.random()*.5),h.stop(t+e+.02))}compose(){let t=5+Math.floor(Math.random()*3);return Array.from({length:32},(e,n)=>(t=Math.max(2,Math.min(12,t+[-2,-1,-1,0,1,1,2][Math.floor(Math.random()*7)])),Math.random()<(n%4===0?.9:n%2?.34:.6)?t:null))}schedule(){let t=this.ctx;if(t.state==="running")for(this.nextTime<t.currentTime-.3&&(this.nextTime=t.currentTime+.05);this.nextTime<t.currentTime+.18;)this.play(this.step,this.nextTime),this.nextTime+=60/(this.level?116+this.level*6+this.tune.bpm:92)/4,++this.step%128===0&&(this.motif=this.compose())}play(t,e){let n=t%16,s=Math.floor(t/16)%4,r=this.level;n||(this.tune=this.nextTune);let{roots:o,scale:a,wave:l,ring:c}=this.tune,h=o[s],d=f=>rs(h+12+12*Math.floor(f/5)+a[f%5]),u=this.motif[t%32];if(u!==null){let f=d(u);this.tone(f,e,.55,{gain:.15,send:.5,type:l}),this.tone(f*c,e,.12,{gain:.045,type:"triangle"})}if(n===0)for(let f of[12,19,26])this.tone(rs(h+f),e,2.2,{gain:.035,type:"triangle",attack:.5,send:.3});r&&([0,3,6,10,12].includes(n)&&this.tone(rs(h-12+(n===10?7:0)),e,.24,{gain:.26,type:"triangle"}),(n%8===0||r>1&&n===10)&&this.tone(130,e,.2,{to:42,gain:.5}),n%8===4&&this.noise(e,.13,{gain:.16,from:2400,to:1100}),(n%2===0||r>1)&&this.noise(e,.035,{gain:n%4===2?.075:.035,from:9e3,to:7e3,type:"highpass"}),r>1&&n%4===2&&this.tone(d(7+t%5),e,.16,{gain:.05,type:"square",send:.4}))}fx(t,e){if(!this.ctx)return;let n=this.ctx.currentTime,s=this.out,r=(o,a,l,c)=>o.forEach((h,d)=>this.tone(rs(h),n+d*a,l,{dest:s,...c}));switch(t){case"spark":this.pitch=n-this.pitchAt<.6?Math.min(this.pitch+1,14):0,this.pitchAt=n,this.tone(rs(74+12*Math.floor(this.pitch/5)+$o[this.pitch%5]),n,.2,{gain:.11,dest:s,send:.25});break;case"jump":this.tone(260,n,.2,{to:640,gain:.13,type:"triangle",dest:s});break;case"roll":this.noise(n,.3,{gain:.2,from:900,to:260,dest:s});break;case"lane":this.noise(n,.12,{gain:.1,from:1500,to:3200,dest:s});break;case"land":this.tone(120,n,.1,{to:60,gain:.2,dest:s});break;case"bloom":this.tone(220,n,.45,{to:1180,gain:.16,type:"triangle",dest:s,send:.4});break;case"hurt":this.tone(210,n,.42,{to:52,gain:.3,type:"sawtooth",dest:s}),this.noise(n,.3,{gain:.35,from:1800,to:160,dest:s});break;case"smash":this.noise(n,.35,{gain:.4,from:3200,to:200,dest:s}),this.tone(150,n,.25,{to:48,gain:.4,dest:s});break;case"comet":this.noise(n,.9,{gain:.3,from:400,to:7e3,dest:s}),r([62,69,74,81],.05,.4,{gain:.12,type:"triangle",send:.5});break;case"charged":r([74,78,81],.07,.35,{gain:.12,send:.5});break;case"power":r([69,74,81],.06,.3,{gain:.13,type:"triangle",send:.4});break;case"good":r([74,81],.08,.35,{gain:.14,send:.4});break;case"tick":this.tone(rs(e?81:69),n,.14,{gain:.14,dest:s});break;case"over":r([69,66,62,57],.17,.6,{gain:.15,type:"triangle",send:.6});break;case"best":r([74,78,81,86,90],.09,.5,{gain:.13,type:"triangle",send:.5});break;case"deck":this.tone(330,n,.12,{to:495,gain:.1,type:"triangle",dest:s}),this.noise(n,.08,{gain:.14,from:1400,to:500,dest:s});break;case"bump":this.tone(105,n,.13,{to:58,gain:.26,dest:s}),this.noise(n,.09,{gain:.16,from:700,to:240,dest:s});break;case"close":this.noise(n,.22,{gain:.2,from:5200,to:900,dest:s}),this.tone(rs(86),n+.03,.22,{gain:.09,dest:s,send:.4});break;case"kite":this.noise(n,.7,{gain:.2,from:500,to:4200,dest:s}),r([69,74,78,81],.08,.4,{gain:.12,send:.5});break;case"kiteend":this.noise(n,.45,{gain:.16,from:3600,to:420,dest:s});break;case"goal":r([78,81,86],.09,.4,{gain:.13,type:"triangle",send:.5});break;case"pass":r([81,86],.07,.3,{gain:.11,send:.4});break;case"no":this.tone(150,n,.12,{gain:.1,type:"triangle",dest:s});break}}};var Y=i=>document.getElementById(i),Tr="M34 92c-9-8-16-20-20-29-3-7 5-11 10-6l9 10V27c0-8 11-8 11 0v24-32c0-8 12-8 12 0v32-28c0-8 11-8 11 0v30-19c0-8 11-8 11 0v32c0 14-4 20-9 26z",xm="M30 88c-8-8-12-18-12-28 0-7 3-11 8-12-1-9 10-12 14-5 3-7 13-6 15 1 4-5 13-3 13 4 6-1 10 3 10 9v11c0 9-4 15-9 20z M27 50l1 13 M41 44v17 M55 45v16 M68 49v13",_m={right:[Tr,"M66 14h24m-9-9 9 9-9 9","translate(13px,0)"],left:[Tr,"M34 14H10m9-9-9 9 9 9","translate(-9px,0)"],up:[Tr,"M90 40V14m-8 9 8-9 8 9","translate(0,-14px)"],down:[Tr,"M90 56v26m-8-9 8 9 8-9","translate(0,12px)"],side:[Tr,"M10 12h80M19 4l-9 8 9 8M81 4l9 8-9 8","translate(9px,0)"],fist:[xm,"M8 34l7 6M48 14v13M90 32l-8 6","scale(1.06)"]},Xc=i=>{let[t,e,n]=_m[i];return`<svg class="hand" viewBox="-4 -4 108 104" aria-hidden="true"><path class="a" d="${e}"/><g class="go" style="--to:${n};transform-origin:50px 60px"><path class="h" d="${t}"/></g></svg>`},vm='<svg viewBox="0 0 27 33" aria-hidden="true"><path d="M14 1c1 7 11 10 11 20a11 11 0 0 1-23 0c0-6 5-8 5-13 3 1 4 3 5 5 2-3 3-7 2-12z" fill="#ff5a2a"/><path d="M14 15c0 4 5 5 5 10a5 5 0 0 1-11 0c0-4 5-5 6-10z" fill="#ffe08a"/></svg>',ym={lodestone:"Lodestone",twin:"Twin flame, double points",bell:"Glass bell, blocks one hit",kite:"Kite"},Mm=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]],Ci=matchMedia("(pointer: coarse)").matches,Ar={hand:"By hand",keys:Ci?"By swiping":"With keys"},Ko=i=>Object.entries(Ar).map(([t,e])=>{let n=document.createElement("span"),s=document.createElement("b");return s.textContent=i.tops[t]?i.tops[t].toLocaleString("en"):"no run yet",n.append(`${e} `,s),n}),Jo=class{constructor(){this.cache={},Y("health").innerHTML=vm.repeat(3),Y("moves").innerHTML=[["side","Slide to change lane"],["up","Lift to jump"],["down","Drop to roll"],["fist","Fist for comet"]].map(([t,e])=>`<li>${Xc(t)}${e}</li>`).join(""),this.cam=Y("camview").getContext("2d")}screen(t){document.body.dataset.screen=t}set(t,e){this.cache[t]!==e&&(this.cache[t]=e,Y(t).textContent=e)}toast(t){let e=Y("toast");e.textContent=t,e.classList.remove("show"),e.offsetWidth,e.classList.add("show")}goals(t){let e=t.map(()=>'<li><p></p><span class="sparks"><i></i><b></b></span><div><i></i><em></em></div></li>').join("");for(let n of document.querySelectorAll(".goals"))n.children.length!==t.length&&(n.innerHTML=e),t.forEach((s,r)=>{let o=n.children[r],a=l=>l.toLocaleString("en");o.querySelector("p").textContent=s.text,o.querySelector("b").textContent=s.reward,o.querySelector("div i").style.width=`${100*s.have/s.n}%`,o.querySelector("em").textContent=`${a(s.have)} of ${a(s.n)}`})}met(t){let e=Y("goalcard"),n=document.createElement("p"),s=document.createElement("span");n.textContent=t.text,s.className="sparks",s.innerHTML="<i></i>",s.append(`+${t.reward}`),e.replaceChildren(n,s),e.classList.remove("show"),e.offsetWidth,e.classList.add("show")}rival(t,e=!1){this.set("rival",t),Y("rival").classList.toggle("won",e)}hud(t){this.set("score",t.score.toLocaleString("en")),this.set("dist",`${Math.floor(t.s)} m`),this.set("sparks",String(t.sparks));let e=`\xD7${t.multiplier}`;this.cache.mult!==e&&(this.set("mult",e),Y("mult").classList.remove("pop"),Y("mult").offsetWidth,Y("mult").classList.add("pop")),this.cache.health!==t.health&&(this.cache.health=t.health,[...Y("health").children].forEach((o,a)=>o.classList.toggle("out",a>=t.health)),Y("health").setAttribute("aria-label",`${t.health} of 3 flames`),Y("ink").style.opacity=[1,.75,.32,0][t.health]);let n=t.comet>0;Y("ring").style.strokeDasharray=`${Math.round((n?t.comet/t.gear.comet:t.charge)*100)} 100`,Y("flare").classList.toggle("ready",t.charge>=1),Y("speed").style.opacity=n?.9:0;let s=Object.entries(t.power).filter(([,o])=>o>0),r=s.map(([o])=>o).join();this.cache.powers!==r&&(this.cache.powers=r,Y("powers").innerHTML=s.map(([o])=>`<span>${ym[o]}<i id="p-${o}"></i></span>`).join(""));for(let[o,a]of s)Y(`p-${o}`).style.width=o==="bell"?"100%":`${a/t.gear.power[o]*100}%`}camera(t,e,n,{progress:s=0,calibrating:r=!1,lead:o=0,draw:a}={}){let h=Math.max(320,240*t),d=h/t,u=(320-h)/2,f=(240-d)/2,x=m=>u+m/t*h,_=m=>f+m*d,g={};if(n&&!r&&Object.assign(g,{lane:n.lane,l:x(n.centre-n.edge),r:x(n.centre+n.edge),up:_(n.restY-n.reach),down:_(n.restY+n.reach)}),e){let[m,v]=n?[n.vx*o,n.vy*o]:[0,0];g.p=e.flatMap(E=>[Math.round(x((1-E.x)*t+m)),Math.round(_(E.y+v))]),g.fist=!!n?.fist,r&&(g.ring=s)}a?a(g):this.paint(g,320,240)}paint(t,e,n){let s=this.cam;if(s.clearRect(0,0,e,n),"l"in t){let[c,h]=[[0,t.l],[t.l,t.r],[t.r,e]][t.lane];s.fillStyle="#4df0d04d",s.fillRect(c,0,h-c,n),s.strokeStyle="#fff6e6b0",s.lineWidth=2,s.beginPath(),s.moveTo(t.l,0),s.lineTo(t.l,n),s.moveTo(t.r,0),s.lineTo(t.r,n),s.stroke(),s.setLineDash([5,6]),s.beginPath(),s.moveTo(0,t.up),s.lineTo(e,t.up),s.moveTo(0,t.down),s.lineTo(e,t.down),s.stroke(),s.setLineDash([])}if(!t.p)return;let r=c=>[t.p[c*2],t.p[c*2+1]];s.lineCap="round",s.lineWidth=5,s.strokeStyle=t.fist?"#ff4d7d":"#ffb52e",s.beginPath();for(let[c,h]of Mm)s.moveTo(...r(c)),s.lineTo(...r(h));s.stroke(),s.fillStyle="#fff6e6";for(let c=0;c<21;c++)s.beginPath(),s.arc(...r(c),3.4,0,7),s.fill();if(!("ring"in t))return;let o=(r(0)[0]+r(9)[0])/2,a=(r(0)[1]+r(9)[1])/2,l=62;s.lineWidth=9,s.strokeStyle="#fff6e660",s.beginPath(),s.arc(o,a,l,0,7),s.stroke(),s.strokeStyle="#4df0d0",s.beginPath(),s.arc(o,a,l,-1.571,-1.571+t.ring*6.284),s.stroke()}};var Bd=0,Ch=1,kd=2;var go=1,zd=2,ar=3,zi=0,We=1,sn=2,ys=0,lr=1,_i=2,Ph=3,Ih=4,Hd=5;var Ms=100,Gd=101,Vd=102,Wd=103,Xd=104,qd=200,Yd=201,$d=202,Zd=203,Lh=204,Dh=205,Jd=206,Kd=207,jd=208,Qd=209,tf=210,ef=211,nf=212,sf=213,rf=214,Pa=0,Ia=1,La=2,$s=3,Da=4,Na=5,Ua=6,Fa=7,ul=0,of=1,af=2,Zn=0,Nh=1,Uh=2,Fh=3,Oh=4,Bh=5,kh=6,xo=7;var zh=300,vi=301,Hi=302,_o=303,vo=304,Zs=1e3,Wn=1001,Oa=1002,Ce=1003,dl=1004;var Hh=1005;var Ve=1006,lf=1007;var yi=1008;var an=1009,Gh=1010,Vh=1011,cr=1012,fl=1013,Bn=1014,xn=1015,_n=1016,pl=1017,ml=1018,bs=1020,Wh=35902,Xh=35899,qh=1021,Yh=1022,kn=1023,qn=1026,Jn=1027,gl=1028,xl=1029,Gi=1030,_l=1031;var vl=1033,yo=33776,Mo=33777,bo=33778,So=33779,yl=35840,Ml=35841,bl=35842,Sl=35843,wl=36196,El=37492,Tl=37496,Al=37488,Rl=37489,wo=37490,Cl=37491,Pl=37808,Il=37809,Ll=37810,Dl=37811,Nl=37812,Ul=37813,Fl=37814,Ol=37815,Bl=37816,kl=37817,zl=37818,Hl=37819,Gl=37820,Vl=37821,Wl=36492,Xl=36494,ql=36495,Yl=36283,$l=36284,Eo=36285,Zl=36286;var kr=2300,Ba=2301,Ra=2302,xh=2303,_h=2400,vh=2401,yh=2402;var cf=3200;var Jl=0,hf=1,Mi="",pn="srgb",zr="srgb-linear",Hr="linear",me="srgb";var Ca=7680;var uf=519,df=512,ff=513,pf=514,$h=515,mf=516,gf=517,Zh=518,Jh=519,xf=35044,To=35048;var Kh="300 es",wn=2e3,Js=2001;function bm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Sm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Sm.Float16Array=Float16Array);function wm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Gr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function _f(){let i=Gr("canvas");return i.style.display="block",i}var ed={},Ks=null;function jh(...i){let t="THREE."+i.shift();Ks?Ks("log",t,...i):console.log(t,...i)}function vf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ht(...i){i=vf(i);let t="THREE."+i.shift();if(Ks)Ks("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function zt(...i){i=vf(i);let t="THREE."+i.shift();if(Ks)Ks("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Xn(...i){let t=i.join(" ");t in ed||(ed[t]=!0,Ht(...i))}function yf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Mf={[Pa]:Pa,[La]:Ua,[Da]:Da,[$s]:Na,[Ia]:Ia,[Ua]:La,[Fa]:Fa,[Na]:$s},Yn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nd=1234567,Ur=Math.PI/180,js=180/Math.PI;function Ss(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ze[i&255]+Ze[i>>8&255]+Ze[i>>16&255]+Ze[i>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]).toLowerCase()}function Kt(i,t,e){return Math.max(t,Math.min(e,i))}function Qh(i,t){return(i%t+t)%t}function Em(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Tm(i,t,e){return i!==t?(e-i)/(t-i):0}function Fr(i,t,e){return(1-e)*i+e*t}function Am(i,t,e,n){return Fr(i,t,1-Math.exp(-e*n))}function Rm(i,t=1){return t-Math.abs(Qh(i,t*2)-t)}function Cm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Pm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Im(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Lm(i,t){return i+Math.random()*(t-i)}function Dm(i){return i*(.5-Math.random())}function Nm(i){i!==void 0&&(nd=i);let t=nd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Um(i){return i*Ur}function Fm(i){return i*js}function Om(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Bm(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ao(i){return Math.pow(2,Math.floor(Math.log2(i)))}function km(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),u=o((t-n)/2),f=r((n-t)/2),x=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*d,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*x,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*x,a*c);break;case"ZYZ":i.set(l*x,l*f,a*h,a*c);break;default:Ht("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function tu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function bf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=tu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Sf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=tu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Tn={DEG2RAD:Ur,RAD2DEG:js,generateUUID:Ss,clamp:Kt,euclideanModulo:Qh,mapLinear:Em,inverseLerp:Tm,lerp:Fr,damp:Am,pingpong:Rm,smoothstep:Cm,smootherstep:Pm,randInt:Im,randFloat:Lm,randFloatSpread:Dm,seededRandom:Nm,degToRad:Um,radToDeg:Fm,isPowerOfTwo:Om,ceilPowerOfTwo:Bm,floorPowerOfTwo:Ao,setQuaternionFromProperEuler:km,normalize:Sf,denormalize:bf},rt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},En=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],f=r[o+1],x=r[o+2],_=r[o+3];if(d!==_||l!==u||c!==f||h!==x){let g=l*u+c*f+h*x+d*_;g<0&&(u=-u,f=-f,x=-x,_=-_,g=-g);let m=1-a;if(g<.9995){let v=Math.acos(g),E=Math.sin(v);m=Math.sin(m*v)/E,a=Math.sin(a*v)/E,l=l*m+u*a,c=c*m+f*a,h=h*m+x*a,d=d*m+_*a}else{l=l*m+u*a,c=c*m+f*a,h=h*m+x*a,d=d*m+_*a;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],x=r[o+3];return t[e]=a*x+h*d+l*f-c*u,t[e+1]=l*x+h*u+c*d-a*f,t[e+2]=c*x+h*f+a*u-l*d,t[e+3]=h*x-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),f=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*x,this._y=c*f*d-u*h*x,this._z=c*h*x+u*f*d,this._w=c*h*d-u*f*x;break;case"YXZ":this._x=u*h*d+c*f*x,this._y=c*f*d-u*h*x,this._z=c*h*x-u*f*d,this._w=c*h*d+u*f*x;break;case"ZXY":this._x=u*h*d-c*f*x,this._y=c*f*d+u*h*x,this._z=c*h*x+u*f*d,this._w=c*h*d-u*f*x;break;case"ZYX":this._x=u*h*d-c*f*x,this._y=c*f*d+u*h*x,this._z=c*h*x-u*f*d,this._w=c*h*d+u*f*x;break;case"YZX":this._x=u*h*d+c*f*x,this._y=c*f*d+u*h*x,this._z=c*h*x-u*f*d,this._w=c*h*d-u*f*x;break;case"XZY":this._x=u*h*d-c*f*x,this._y=c*f*d-u*h*x,this._z=c*h*x+u*f*d,this._w=c*h*d+u*f*x;break;default:Ht("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(id.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(id.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return qc.copy(this).projectOnVector(t),this.sub(qc)}reflect(t){return this.sub(qc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qc=new L,id=new En,Xt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],x=n[8],_=s[0],g=s[3],m=s[6],v=s[1],E=s[4],S=s[7],A=s[2],w=s[5],p=s[8];return r[0]=o*_+a*v+l*A,r[3]=o*g+a*E+l*w,r[6]=o*m+a*S+l*p,r[1]=c*_+h*v+d*A,r[4]=c*g+h*E+d*w,r[7]=c*m+h*S+d*p,r[2]=u*_+f*v+x*A,r[5]=u*g+f*E+x*w,r[8]=u*m+f*S+x*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,x=e*d+n*u+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return t[0]=d*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Xn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Yc.makeScale(t,e)),this}rotate(t){return Xn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Yc.makeRotation(-t)),this}translate(t,e){return Xn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Yc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Yc=new Xt,sd=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rd=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zm(){let i={enabled:!0,workingColorSpace:zr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===me&&(s.r=ci(s.r),s.g=ci(s.g),s.b=ci(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===me&&(s.r=Ys(s.r),s.g=Ys(s.g),s.b=Ys(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Mi?Hr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[zr]:{primaries:t,whitePoint:n,transfer:Hr,toXYZ:sd,fromXYZ:rd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:pn},outputColorSpaceConfig:{drawingBufferColorSpace:pn}},[pn]:{primaries:t,whitePoint:n,transfer:me,toXYZ:sd,fromXYZ:rd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:pn}}}),i}var oe=zm();function ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ys(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ds,ka=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ds===void 0&&(Ds=Gr("canvas")),Ds.width=t.width,Ds.height=t.height;let s=Ds.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ds}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Gr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ci(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ci(e[n]/255)*255):e[n]=ci(e[n]);return{data:e,width:t.width,height:t.height}}else return Ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Hm=0,Qs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=Ss(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push($c(s[o].image)):r.push($c(s[o]))}else r=$c(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function $c(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ka.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ht("Texture: Unable to serialize Texture."),{})}var Gm=0,Zc=new L,on=class i extends Yn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Wn,s=Wn,r=Ve,o=yi,a=kn,l=an,c=i.DEFAULT_ANISOTROPY,h=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=Ss(),this.name="",this.source=new Qs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zc).x}get height(){return this.source.getSize(Zc).y}get depth(){return this.source.getSize(Zc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ht(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ht(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Zs:t.x=t.x-Math.floor(t.x);break;case Wn:t.x=t.x<0?0:1;break;case Oa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Zs:t.y=t.y-Math.floor(t.y);break;case Wn:t.y=t.y<0?0:1;break;case Oa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=zh;on.DEFAULT_ANISOTROPY=1;var xe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Kt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],x=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(x-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(x+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,S=(f+1)/2,A=(m+1)/2,w=(h+u)/4,p=(d+_)/4,y=(x+g)/4;return E>S&&E>A?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=w/n,r=p/n):S>A?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=w/s,r=y/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=p/r,s=y/r),this.set(n,s,r,e),this}let v=Math.sqrt((g-x)*(g-x)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(g-x)/v,this.y=(d-_)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},za=class extends Yn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ve,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new on({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ve,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Qs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},en=class extends za{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Vr=class extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ce,this.minFilter=Ce,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ha=class extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ce,this.minFilter=Ce,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var le=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,d,u,f,x,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,u,f,x,_,g)}set(t,e,n,s,r,o,a,l,c,h,d,u,f,x,_,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=x,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ns.setFromMatrixColumn(t,0).length(),r=1/Ns.setFromMatrixColumn(t,1).length(),o=1/Ns.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,x=a*h,_=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+x*c,e[5]=u-_*c,e[9]=-a*l,e[2]=_-u*c,e[6]=x+f*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,x=c*h,_=c*d;e[0]=u+_*a,e[4]=x*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-x,e[6]=_+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,x=c*h,_=c*d;e[0]=u-_*a,e[4]=-o*d,e[8]=x+f*a,e[1]=f+x*a,e[5]=o*h,e[9]=_-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,f=o*d,x=a*h,_=a*d;e[0]=l*h,e[4]=x*c-f,e[8]=u*c+_,e[1]=l*d,e[5]=_*c+u,e[9]=f*c-x,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,f=o*c,x=a*l,_=a*c;e[0]=l*h,e[4]=_-u*d,e[8]=x*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+x,e[10]=u-_*d}else if(t.order==="XZY"){let u=o*l,f=o*c,x=a*l,_=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+_,e[5]=o*h,e[9]=f*d-x,e[2]=x*d-f,e[6]=a*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Vm,t,Wm)}lookAt(t,e,n){let s=this.elements;return dn.subVectors(t,e),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),Pi.crossVectors(n,dn),Pi.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),Pi.crossVectors(n,dn)),Pi.normalize(),jo.crossVectors(dn,Pi),s[0]=Pi.x,s[4]=jo.x,s[8]=dn.x,s[1]=Pi.y,s[5]=jo.y,s[9]=dn.y,s[2]=Pi.z,s[6]=jo.z,s[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],x=n[2],_=n[6],g=n[10],m=n[14],v=n[3],E=n[7],S=n[11],A=n[15],w=s[0],p=s[4],y=s[8],P=s[12],R=s[1],N=s[5],F=s[9],U=s[13],k=s[2],G=s[6],$=s[10],H=s[14],tt=s[3],X=s[7],et=s[11],dt=s[15];return r[0]=o*w+a*R+l*k+c*tt,r[4]=o*p+a*N+l*G+c*X,r[8]=o*y+a*F+l*$+c*et,r[12]=o*P+a*U+l*H+c*dt,r[1]=h*w+d*R+u*k+f*tt,r[5]=h*p+d*N+u*G+f*X,r[9]=h*y+d*F+u*$+f*et,r[13]=h*P+d*U+u*H+f*dt,r[2]=x*w+_*R+g*k+m*tt,r[6]=x*p+_*N+g*G+m*X,r[10]=x*y+_*F+g*$+m*et,r[14]=x*P+_*U+g*H+m*dt,r[3]=v*w+E*R+S*k+A*tt,r[7]=v*p+E*N+S*G+A*X,r[11]=v*y+E*F+S*$+A*et,r[15]=v*P+E*U+S*H+A*dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],x=t[3],_=t[7],g=t[11],m=t[15],v=l*f-c*u,E=a*f-c*d,S=a*u-l*d,A=o*f-c*h,w=o*u-l*h,p=o*d-a*h;return e*(_*v-g*E+m*S)-n*(x*v-g*A+m*w)+s*(x*E-_*A+m*p)-r*(x*S-_*w+g*p)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],x=t[12],_=t[13],g=t[14],m=t[15],v=e*a-n*o,E=e*l-s*o,S=e*c-r*o,A=n*l-s*a,w=n*c-r*a,p=s*c-r*l,y=h*_-d*x,P=h*g-u*x,R=h*m-f*x,N=d*g-u*_,F=d*m-f*_,U=u*m-f*g,k=v*U-E*F+S*N+A*R-w*P+p*y;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/k;return t[0]=(a*U-l*F+c*N)*G,t[1]=(s*F-n*U-r*N)*G,t[2]=(_*p-g*w+m*A)*G,t[3]=(u*w-d*p-f*A)*G,t[4]=(l*R-o*U-c*P)*G,t[5]=(e*U-s*R+r*P)*G,t[6]=(g*S-x*p-m*E)*G,t[7]=(h*p-u*S+f*E)*G,t[8]=(o*F-a*R+c*y)*G,t[9]=(n*R-e*F-r*y)*G,t[10]=(x*w-_*S+m*v)*G,t[11]=(d*S-h*w-f*v)*G,t[12]=(a*P-o*N-l*y)*G,t[13]=(e*N-n*P+s*y)*G,t[14]=(_*E-x*A-g*v)*G,t[15]=(h*A-d*E+u*v)*G,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,x=r*d,_=o*h,g=o*d,m=a*d,v=l*c,E=l*h,S=l*d,A=n.x,w=n.y,p=n.z;return s[0]=(1-(_+m))*A,s[1]=(f+S)*A,s[2]=(x-E)*A,s[3]=0,s[4]=(f-S)*w,s[5]=(1-(u+m))*w,s[6]=(g+v)*w,s[7]=0,s[8]=(x+E)*p,s[9]=(g-v)*p,s[10]=(1-(u+_))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Ns.set(s[0],s[1],s[2]).length(),a=Ns.set(s[4],s[5],s[6]).length(),l=Ns.set(s[8],s[9],s[10]).length();r<0&&(o=-o),In.copy(this);let c=1/o,h=1/a,d=1/l;return In.elements[0]*=c,In.elements[1]*=c,In.elements[2]*=c,In.elements[4]*=h,In.elements[5]*=h,In.elements[6]*=h,In.elements[8]*=d,In.elements[9]*=d,In.elements[10]*=d,e.setFromRotationMatrix(In),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=wn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),x,_;if(l)x=r/(o-r),_=o*r/(o-r);else if(a===wn)x=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Js)x=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=wn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),x,_;if(l)x=1/(o-r),_=o/(o-r);else if(a===wn)x=-2/(o-r),_=-(o+r)/(o-r);else if(a===Js)x=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ns=new L,In=new le,Vm=new L(0,0,0),Wm=new L(1,1,1),Pi=new L,jo=new L,dn=new L,od=new le,ad=new En,Fn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Kt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return od.makeRotationFromQuaternion(t),this.setFromRotationMatrix(od,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ad.setFromEuler(this),this.setFromQuaternion(ad,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fn.DEFAULT_ORDER="XYZ";var Wr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Xm=0,ld=new L,Us=new En,si=new le,Qo=new L,Rr=new L,qm=new L,Ym=new En,cd=new L(1,0,0),hd=new L(0,1,0),ud=new L(0,0,1),dd={type:"added"},$m={type:"removed"},Fs={type:"childadded",child:null},Jc={type:"childremoved",child:null},Kc=!0,jc=!0,nn=class i extends Yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=Ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new Fn,n=new En,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new Xt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=Kc,this.matrixWorldAutoUpdate=jc,this.matrixWorldNeedsUpdate=!1,this.layers=new Wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.multiply(Us),this}rotateOnWorldAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.premultiply(Us),this}rotateX(t){return this.rotateOnAxis(cd,t)}rotateY(t){return this.rotateOnAxis(hd,t)}rotateZ(t){return this.rotateOnAxis(ud,t)}translateOnAxis(t,e){return ld.copy(t).applyQuaternion(this.quaternion),this.position.add(ld.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(cd,t)}translateY(t){return this.translateOnAxis(hd,t)}translateZ(t){return this.translateOnAxis(ud,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Qo.copy(t):Qo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(Rr,Qo,this.up):si.lookAt(Qo,Rr,this.up),this.quaternion.setFromRotationMatrix(si),s&&(si.extractRotation(s.matrixWorld),Us.setFromRotationMatrix(si),this.quaternion.premultiply(Us.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(dd),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null):zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($m),Jc.child=t,this.dispatchEvent(Jc),Jc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),si.multiply(t.parent.matrixWorld)),t.applyMatrix4(si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(dd),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,t,qm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,Ym,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Kc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Kc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),jc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),jc=t}};nn.DEFAULT_UP=new L(0,1,0);var je=class extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zm={type:"move"},tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,x=.005;c.inputState.pinching&&u>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Zm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new je;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},wf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ln={h:0,s:0,l:0},os={h:0,s:0,l:0};function Qc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var It=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=oe.workingColorSpace){if(t=Qh(t,1),e=Kt(e,0,1),n=Kt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Qc(o,r,t+1/3),this.g=Qc(o,r,t),this.b=Qc(o,r,t-1/3)}return oe.colorSpaceToWorking(this,s),this}setStyle(t,e=pn){function n(r){r!==void 0&&parseFloat(r)<1&&Ht("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ht("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ht("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pn){let n=wf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ht("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ci(t.r),this.g=ci(t.g),this.b=ci(t.b),this}copyLinearToSRGB(t){return this.r=Ys(t.r),this.g=Ys(t.g),this.b=Ys(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pn){return oe.workingToColorSpace(Je.copy(this),t),Math.round(Kt(Je.r*255,0,255))*65536+Math.round(Kt(Je.g*255,0,255))*256+Math.round(Kt(Je.b*255,0,255))}getHexString(t=pn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(Je.copy(this),e);let n=Je.r,s=Je.g,r=Je.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=pn){oe.workingToColorSpace(Je.copy(this),t);let e=Je.r,n=Je.g,s=Je.b;return t!==pn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ln),this.setHSL(Ln.h+t,Ln.s+e,Ln.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ln),t.getHSL(os),Ln.s===0&&(Ln.h=os.h),os.s===0&&(os.h=Ln.h);let n=Fr(Ln.h,os.h,e),s=Fr(Ln.s,os.s,e),r=Fr(Ln.l,os.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Je=new It;It.NAMES=wf;var Xr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new It(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ni=class extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Dn=new L,ri=new L,th=new L,oi=new L,Os=new L,Bs=new L,fd=new L,eh=new L,nh=new L,ih=new L,sh=new xe,rh=new xe,oh=new xe,qr=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Dn.subVectors(t,e),s.cross(Dn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Dn.subVectors(s,e),ri.subVectors(n,e),th.subVectors(t,e);let o=Dn.dot(Dn),a=Dn.dot(ri),l=Dn.dot(th),c=ri.dot(ri),h=ri.dot(th),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,x=(o*h-a*l)*u;return r.set(1-f-x,x,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,oi.x),l.addScaledVector(o,oi.y),l.addScaledVector(a,oi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return sh.setScalar(0),rh.setScalar(0),oh.setScalar(0),sh.fromBufferAttribute(t,e),rh.fromBufferAttribute(t,n),oh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(sh,r.x),o.addScaledVector(rh,r.y),o.addScaledVector(oh,r.z),o}static isFrontFacing(t,e,n,s){return Dn.subVectors(n,e),ri.subVectors(t,e),Dn.cross(ri).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Dn.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),Dn.cross(ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Os.subVectors(s,n),Bs.subVectors(r,n),eh.subVectors(t,n);let l=Os.dot(eh),c=Bs.dot(eh);if(l<=0&&c<=0)return e.copy(n);nh.subVectors(t,s);let h=Os.dot(nh),d=Bs.dot(nh);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Os,o);ih.subVectors(t,r);let f=Os.dot(ih),x=Bs.dot(ih);if(x>=0&&f<=x)return e.copy(r);let _=f*c-l*x;if(_<=0&&c>=0&&x<=0)return a=c/(c-x),e.copy(n).addScaledVector(Bs,a);let g=h*x-f*d;if(g<=0&&d-h>=0&&f-x>=0)return fd.subVectors(r,s),a=(d-h)/(d-h+(f-x)),e.copy(s).addScaledVector(fd,a);let m=1/(g+_+u);return o=_*m,a=u*m,e.copy(n).addScaledVector(Os,o).addScaledVector(Bs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},$n=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Nn):Nn.fromBufferAttribute(r,o),Nn.applyMatrix4(t.matrixWorld),this.expandByPoint(Nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ta.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ta.copy(n.boundingBox)),ta.applyMatrix4(t.matrixWorld),this.union(ta)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Nn),Nn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Cr),ea.subVectors(this.max,Cr),ks.subVectors(t.a,Cr),zs.subVectors(t.b,Cr),Hs.subVectors(t.c,Cr),!ah(Jm,ks,zs,Hs,ea)))return!1;Ii.subVectors(zs,ks),Li.subVectors(Hs,zs),as.subVectors(ks,Hs);let e=[0,-Ii.z,Ii.y,0,-Li.z,Li.y,0,-as.z,as.y,Ii.z,0,-Ii.x,Li.z,0,-Li.x,as.z,0,-as.x,-Ii.y,Ii.x,0,-Li.y,Li.x,0,-as.y,as.x,0];return ah(e,ks,zs,Hs,ea)?(na.crossVectors(Ii,Li),e=[na.x,na.y,na.z],ah(e,ks,zs,Hs,ea)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ai=[new L,new L,new L,new L,new L,new L,new L,new L],Nn=new L,ta=new $n,ks=new L,zs=new L,Hs=new L,Ii=new L,Li=new L,as=new L,Cr=new L,ea=new L,na=new L,ls=new L,Jm=[1,0,0,0,1,0,0,0,1];function ah(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ls.fromArray(i,r);let a=s.x*Math.abs(ls.x)+s.y*Math.abs(ls.y)+s.z*Math.abs(ls.z),l=t.dot(ls),c=e.dot(ls),h=n.dot(ls);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Fe=new L,ia=new rt,Km=0,Te=class extends Yn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Km++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xf,this.updateRanges=[],this.gpuType=xn,this.version=0,this._normalizationScale=t!==void 0?tu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ia.fromBufferAttribute(this,e),ia.applyMatrix3(t),this.setXY(e,ia.x,ia.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):bf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Sf(t,this.array)}};var Yr=class extends Te{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var $r=class extends Te{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ae=class extends Te{constructor(t,e,n){super(new Float32Array(t),e,n)}},jm=new $n,Pr=new L,lh=new L,hi=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):jm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Pr.subVectors(t,this.center);let e=Pr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Pr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(lh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Pr.copy(t.center).add(lh)),this.expandByPoint(Pr.copy(t.center).sub(lh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Qm=0,Sn=new le,ch=new nn,Gs=new L,fn=new $n,Ir=new $n,Gn=new L,sa=new L,ra=new L,be=class i extends Yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=Ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bm(t)?$r:Yr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Sn.makeRotationFromQuaternion(t),this.applyMatrix4(Sn),this}rotateX(t){return Sn.makeRotationX(t),this.applyMatrix4(Sn),this}rotateY(t){return Sn.makeRotationY(t),this.applyMatrix4(Sn),this}rotateZ(t){return Sn.makeRotationZ(t),this.applyMatrix4(Sn),this}translate(t,e,n){return Sn.makeTranslation(t,e,n),this.applyMatrix4(Sn),this}scale(t,e,n){return Sn.makeScale(t,e,n),this.applyMatrix4(Sn),this}lookAt(t){return ch.lookAt(t),ch.updateMatrix(),this.applyMatrix4(ch.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ae(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $n);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(sa.addVectors(this.boundingBox.min,fn.min),ra.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(sa),this.boundingBox.expandByPoint(ra)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(fn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ir.setFromBufferAttribute(a),this.morphTargetsRelative?(sa.addVectors(fn.min,Ir.min),ra.addVectors(fn.max,Ir.max),fn.expandByPoint(sa),fn.expandByPoint(ra)):(fn.expandByPoint(Ir.min),fn.expandByPoint(Ir.max))}fn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Gn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Gn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Gn.fromBufferAttribute(a,c),l&&(Gs.fromBufferAttribute(t,c),Gn.add(Gs)),s=Math.max(s,n.distanceToSquared(Gn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Te(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new L,l[P]=new L;let h=new L,d=new L,u=new L,f=new rt,x=new rt,_=new rt,g=new L,m=new L;function v(P,R,N){c[P]=c[R]=c[N]=1,h.fromBufferAttribute(n,P),d.fromBufferAttribute(n,R),u.fromBufferAttribute(n,N),f.fromBufferAttribute(r,P),x.fromBufferAttribute(r,R),_.fromBufferAttribute(r,N),d.sub(h),u.sub(h),x.sub(f),_.sub(f);let F=1/(x.x*_.y-_.x*x.y);isFinite(F)&&(g.copy(d).multiplyScalar(_.y).addScaledVector(u,-x.y).multiplyScalar(F),m.copy(u).multiplyScalar(x.x).addScaledVector(d,-_.x).multiplyScalar(F),a[P].add(g),a[R].add(g),a[N].add(g),l[P].add(m),l[R].add(m),l[N].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let P=0,R=E.length;P<R;++P){let N=E[P],F=N.start,U=N.count;for(let k=F,G=Math.min(t.count,F+U);k<G;k+=3)v(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let S=new L,A=new L,w=new L,p=new L;function y(P){w.fromBufferAttribute(s,P),p.copy(w);let R=a[P];S.copy(R),S.sub(w.multiplyScalar(w.dot(R))).normalize(),S.lengthSq()===0&&(Math.abs(p.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(p,S).normalize()),A.crossVectors(p,R);let F=A.dot(l[P])<0?-1:1;o.setXYZW(P,S.x,S.y,S.z,F)}for(let P=0,R=n.count;P<R;++P)c[P]&&y(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Te(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,d=new L;if(t)for(let u=0,f=t.count;u<f;u+=3){let x=t.getX(u+0),_=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Gn.fromBufferAttribute(t,e),Gn.normalize(),t.setXYZ(e,Gn.x,Gn.y,Gn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,x=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let m=0;m<h;m++)u[x++]=c[f++]}return new Te(u,h,d)}if(this.index===null)return Ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var hh=new L,t0=new L,e0=new Xt,Un=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=hh.subVectors(n,e).cross(t0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(hh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||e0.getNormalMatrix(t),s=this.coplanarPoint(hh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},n0=0,ui=class extends Yn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=Ss(),this.name="",this.type="Material",this.blending=lr,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lh,this.blendDst=Dh,this.blendEquation=Ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=$s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ca,this.stencilZFail=Ca,this.stencilZPass=Ca,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ht(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ht(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new It().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Un().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new rt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var li=new L,uh=new L,oa=new L,aa=new L,Zr=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(li.copy(this.origin).addScaledVector(this.direction,e),li.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){uh.copy(t).add(e).multiplyScalar(.5),oa.copy(e).sub(t).normalize(),aa.copy(this.origin).sub(uh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(oa),a=aa.dot(this.direction),l=-aa.dot(oa),c=aa.lengthSq(),h=Math.abs(1-o*o),d,u,f,x;if(h>0)if(d=o*l-a,u=o*a-l,x=r*h,d>=0)if(u>=-x)if(u<=x){let _=1/h;d*=_,u*=_,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-x?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=x?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(uh).addScaledVector(oa,u),f}intersectSphere(t,e){if(t.radius<0)return null;li.subVectors(t.center,this.origin);let n=li.dot(this.direction),s=li.dot(li)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,li)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,u=t.y-o.y,f=t.z-o.z,x=e.x-o.x,_=e.y-o.y,g=e.z-o.z,m=n.x-o.x,v=n.y-o.y,E=n.z-o.z,S=Math.abs(l),A=Math.abs(c),w=Math.abs(h),p,y,P,R,N,F,U,k,G,$,H,tt;if(S>=A&&S>=w?(P=l,F=d,G=x,tt=m,l>=0?(p=c,y=h,R=u,N=f,U=_,k=g,$=v,H=E):(p=h,y=c,R=f,N=u,U=g,k=_,$=E,H=v)):A>=w?(P=c,F=u,G=_,tt=v,c>=0?(p=h,y=l,R=f,N=d,U=g,k=x,$=E,H=m):(p=l,y=h,R=d,N=f,U=x,k=g,$=m,H=E)):(P=h,F=f,G=g,tt=E,h>=0?(p=l,y=c,R=d,N=u,U=x,k=_,$=m,H=v):(p=c,y=l,R=u,N=d,U=_,k=x,$=v,H=m)),P===0)return null;let X=p/P,et=y/P,dt=1/P,wt=R-X*F,qt=N-et*F,Z=U-X*G,_t=k-et*G,Tt=$-X*tt,Ut=H-et*tt,vt=Tt*_t-Ut*Z,Ft=wt*Ut-qt*Tt,Se=Z*qt-_t*wt;if(s){if(vt<0||Ft<0||Se<0)return null}else if((vt<0||Ft<0||Se<0)&&(vt>0||Ft>0||Se>0))return null;let Ot=vt+Ft+Se;if(Ot===0)return null;let Qt=dt*(vt*F+Ft*G+Se*tt);return(Ot>0?Qt<0:Qt>0)?null:this.at(Qt/Ot,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},On=class extends ui{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},pd=new le,cs=new Zr,la=new hi,md=new L,ca=new L,ha=new L,ua=new L,gd=new L,xd=new L,_d=new L,da=new rt,fa=new rt,pa=new rt,dh=new xe,ma=new xe,vd=new L,ga=new L,ce=class extends nn{constructor(t=new be,e=new On){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){ma.setScalar(0);for(let c=0,h=o.length;c<h;c++){let d=l[c];d!==0&&(dh.fromBufferAttribute(o[c],e),a?ma.addScaledVector(dh,d):ma.addScaledVector(dh.sub(n),d))}n.add(ma)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),la.copy(n.boundingSphere),la.applyMatrix4(r),cs.copy(t.ray).recast(t.near),!(la.containsPoint(cs.origin)===!1&&(cs.intersectSphere(la,md)===null||cs.origin.distanceToSquared(md)>(t.far-t.near)**2))&&(pd.copy(r).invert(),cs.copy(t.ray).applyMatrix4(pd),!(n.boundingBox!==null&&cs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,cs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,_=u.length;x<_;x++){let g=u[x],m=o[g.materialIndex],v=Math.max(g.start,f.start),E=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let S=v,A=E;S<A;S+=3){let w=a.getX(S),p=a.getX(S+1),y=a.getX(S+2);s=xa(this,m,t,n,c,h,d,w,p,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=x,m=_;g<m;g+=3){let v=a.getX(g),E=a.getX(g+1),S=a.getX(g+2);s=xa(this,o,t,n,c,h,d,v,E,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,_=u.length;x<_;x++){let g=u[x],m=o[g.materialIndex],v=Math.max(g.start,f.start),E=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let S=v,A=E;S<A;S+=3){let w=S,p=S+1,y=S+2;s=xa(this,m,t,n,c,h,d,w,p,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=x,m=_;g<m;g+=3){let v=g,E=g+1,S=g+2;s=xa(this,o,t,n,c,h,d,v,E,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function i0(i,t,e,n,s,r,o,a){let l;if(t.side===We?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===zi,a),l===null)return null;ga.copy(a),ga.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ga);return c<e.near||c>e.far?null:{distance:c,point:ga.clone(),object:i}}function xa(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,ca),i.getVertexAttribute("position",l,ha),i.getVertexAttribute("position",c,ua);let h=i0(i,t,e,n,ca,ha,ua,vd);if(h){let d=new L;qr.getBarycoord(vd,ca,ha,ua,d),s&&(i.getVertexAttribute("uv",a,da),i.getVertexAttribute("uv",l,fa),i.getVertexAttribute("uv",c,pa),h.uv=new rt().addScaledVector(da,d.x).addScaledVector(fa,d.y).addScaledVector(pa,d.z)),r&&(i.getVertexAttribute("uv1",a,da),i.getVertexAttribute("uv1",l,fa),i.getVertexAttribute("uv1",c,pa),h.uv1=new rt().addScaledVector(da,d.x).addScaledVector(fa,d.y).addScaledVector(pa,d.z)),o&&(i.getVertexAttribute("normal",a,gd),i.getVertexAttribute("normal",l,xd),i.getVertexAttribute("normal",c,_d),h.normal=new L().addScaledVector(gd,d.x).addScaledVector(xd,d.y).addScaledVector(_d,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new L,materialIndex:0};qr.getNormal(ca,ha,ua,u.normal),h.face=u,h.barycoord=d}return h}var ds=class extends on{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Ce,h=Ce,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Jr=class extends Te{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Vs=new le,yd=new le,_a=[],Md=new $n,s0=new le,Lr=new ce,Dr=new hi,di=class extends ce{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Jr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,s0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new $n),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vs),Md.copy(t.boundingBox).applyMatrix4(Vs),this.boundingBox.union(Md)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vs),Dr.copy(t.boundingSphere).applyMatrix4(Vs),this.boundingSphere.union(Dr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Lr.geometry=this.geometry,Lr.material=this.material,Lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Dr.copy(this.boundingSphere),Dr.applyMatrix4(n),t.ray.intersectsSphere(Dr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vs),yd.multiplyMatrices(n,Vs),Lr.matrixWorld=yd,Lr.raycast(t,_a);for(let o=0,a=_a.length;o<a;o++){let l=_a[o];l.instanceId=r,l.object=this,e.push(l)}_a.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Jr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ds(new Float32Array(s*this.count),s,this.count,gl,xn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},hs=new hi,r0=new rt(.5,.5),va=new L,Ui=class{constructor(t=new Un,e=new Un,n=new Un,s=new Un,r=new Un,o=new Un){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=wn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],x=r[8],_=r[9],g=r[10],m=r[11],v=r[12],E=r[13],S=r[14],A=r[15];if(s[0].setComponents(c-o,f-h,m-x,A-v).normalize(),s[1].setComponents(c+o,f+h,m+x,A+v).normalize(),s[2].setComponents(c+a,f+d,m+_,A+E).normalize(),s[3].setComponents(c-a,f-d,m-_,A-E).normalize(),n)s[4].setComponents(l,u,g,S).normalize(),s[5].setComponents(c-l,f-u,m-g,A-S).normalize();else if(s[4].setComponents(c-l,f-u,m-g,A-S).normalize(),e===wn)s[5].setComponents(c+l,f+u,m+g,A+S).normalize();else if(e===Js)s[5].setComponents(l,u,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hs)}intersectsSprite(t){hs.center.set(0,0,0);let e=r0.distanceTo(t.center);return hs.radius=.7071067811865476+e,hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(va.x=s.normal.x>0?t.max.x:t.min.x,va.y=s.normal.y>0?t.max.y:t.min.y,va.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(va)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bd=new le,Ga=class i{constructor(){this.coordinateSystem=wn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];bd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ui),n[s].setFromProjectionMatrix(bd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ui),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Va=class extends ui{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Sd=new le,Mh=new Zr,ya=new hi,Ma=new L,fi=class extends nn{constructor(t=new be,e=new Va){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ya.copy(n.boundingSphere),ya.applyMatrix4(s),ya.radius+=r,t.ray.intersectsSphere(ya)===!1)return;Sd.copy(s).invert(),Mh.copy(t.ray).applyMatrix4(Sd);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let x=u,_=f;x<_;x++){let g=c.getX(x);Ma.fromBufferAttribute(d,g),wd(Ma,g,l,s,t,e,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let x=u,_=f;x<_;x++)Ma.fromBufferAttribute(d,x),wd(Ma,x,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function wd(i,t,e,n,s,r,o){let a=Mh.distanceSqToPoint(i);if(a<e){let l=new L;Mh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Kr=class extends on{constructor(t=[],e=vi,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var pi=class extends on{constructor(t,e,n=Bn,s,r,o,a=Ce,l=Ce,c,h=qn,d=1){if(h!==qn&&h!==Jn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Qs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},jr=class extends pi{constructor(t,e=Bn,n=vi,s,r,o=Ce,a=Ce,l,c=qn){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Qr=class extends on{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},mi=class i extends be{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(d,2));function x(_,g,m,v,E,S,A,w,p,y,P){let R=S/p,N=A/y,F=S/2,U=A/2,k=w/2,G=p+1,$=y+1,H=0,tt=0,X=new L;for(let et=0;et<$;et++){let dt=et*N-U;for(let wt=0;wt<G;wt++){let qt=wt*R-F;X[_]=qt*v,X[g]=dt*E,X[m]=k,c.push(X.x,X.y,X.z),X[_]=0,X[g]=0,X[m]=w>0?1:-1,h.push(X.x,X.y,X.z),d.push(wt/p),d.push(1-et/y),H+=1}}for(let et=0;et<y;et++)for(let dt=0;dt<p;dt++){let wt=u+dt+G*et,qt=u+dt+G*(et+1),Z=u+(dt+1)+G*(et+1),_t=u+(dt+1)+G*et;l.push(wt,qt,_t),l.push(qt,Z,_t),tt+=6}a.addGroup(f,tt,P),f+=tt,u+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var gi=class i extends be{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new L,h=new rt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ae(o,3)),this.setAttribute("normal",new ae(a,3)),this.setAttribute("uv",new ae(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Fi=class i extends be{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],x=0,_=[],g=n/2,m=0;v(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new ae(d,3)),this.setAttribute("normal",new ae(u,3)),this.setAttribute("uv",new ae(f,2));function v(){let S=new L,A=new L,w=0,p=(e-t)/n;for(let y=0;y<=r;y++){let P=[],R=y/r,N=R*(e-t)+t;for(let F=0;F<=s;F++){let U=F/s,k=U*l+a,G=Math.sin(k),$=Math.cos(k);A.x=N*G,A.y=-R*n+g,A.z=N*$,d.push(A.x,A.y,A.z),S.set(G,p,$).normalize(),u.push(S.x,S.y,S.z),f.push(U,1-R),P.push(x++)}_.push(P)}for(let y=0;y<s;y++)for(let P=0;P<r;P++){let R=_[P][y],N=_[P+1][y],F=_[P+1][y+1],U=_[P][y+1];(t>0||P!==0)&&(h.push(R,N,U),w+=3),(e>0||P!==r-1)&&(h.push(N,F,U),w+=3)}c.addGroup(m,w,0),m+=w}function E(S){let A=x,w=new rt,p=new L,y=0,P=S===!0?t:e,R=S===!0?1:-1;for(let F=1;F<=s;F++)d.push(0,g*R,0),u.push(0,R,0),f.push(.5,.5),x++;let N=x;for(let F=0;F<=s;F++){let k=F/s*l+a,G=Math.cos(k),$=Math.sin(k);p.x=P*$,p.y=g*R,p.z=P*G,d.push(p.x,p.y,p.z),u.push(0,R,0),w.x=G*.5+.5,w.y=$*.5*R+.5,f.push(w.x,w.y),x++}for(let F=0;F<s;F++){let U=A+F,k=N+F;S===!0?h.push(k,k+1,U):h.push(k+1,k,U),y+=3}c.addGroup(m,y,S===!0?1:2),m+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},er=class i extends Fi{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},to=class i extends be{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new ae(r,3)),this.setAttribute("normal",new ae(r.slice(),3)),this.setAttribute("uv",new ae(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let E=new L,S=new L,A=new L;for(let w=0;w<e.length;w+=3)f(e[w+0],E),f(e[w+1],S),f(e[w+2],A),l(E,S,A,v)}function l(v,E,S,A){let w=A+1,p=[];for(let y=0;y<=w;y++){p[y]=[];let P=v.clone().lerp(S,y/w),R=E.clone().lerp(S,y/w),N=w-y;for(let F=0;F<=N;F++)F===0&&y===w?p[y][F]=P:p[y][F]=P.clone().lerp(R,F/N)}for(let y=0;y<w;y++)for(let P=0;P<2*(w-y)-1;P++){let R=Math.floor(P/2);P%2===0?(u(p[y][R+1]),u(p[y+1][R]),u(p[y][R])):(u(p[y][R+1]),u(p[y+1][R+1]),u(p[y+1][R]))}}function c(v){let E=new L;for(let S=0;S<r.length;S+=3)E.x=r[S+0],E.y=r[S+1],E.z=r[S+2],E.normalize().multiplyScalar(v),r[S+0]=E.x,r[S+1]=E.y,r[S+2]=E.z}function h(){let v=new L;for(let E=0;E<r.length;E+=3){v.x=r[E+0],v.y=r[E+1],v.z=r[E+2];let S=g(v)/2/Math.PI+.5,A=m(v)/Math.PI+.5;o.push(S,1-A)}x(),d()}function d(){for(let v=0;v<o.length;v+=6){let E=o[v+0],S=o[v+2],A=o[v+4],w=Math.max(E,S,A),p=Math.min(E,S,A);w>.9&&p<.1&&(E<.2&&(o[v+0]+=1),S<.2&&(o[v+2]+=1),A<.2&&(o[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function f(v,E){let S=v*3;E.x=t[S+0],E.y=t[S+1],E.z=t[S+2]}function x(){let v=new L,E=new L,S=new L,A=new L,w=new rt,p=new rt,y=new rt;for(let P=0,R=0;P<r.length;P+=9,R+=6){v.set(r[P+0],r[P+1],r[P+2]),E.set(r[P+3],r[P+4],r[P+5]),S.set(r[P+6],r[P+7],r[P+8]),w.set(o[R+0],o[R+1]),p.set(o[R+2],o[R+3]),y.set(o[R+4],o[R+5]),A.copy(v).add(E).add(S).divideScalar(3);let N=g(A);_(w,R+0,v,N),_(p,R+2,E,N),_(y,R+4,S,N)}}function _(v,E,S,A){A<0&&v.x===1&&(o[E]=v.x-1),S.x===0&&S.z===0&&(o[E]=A/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ht("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new rt:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,s=[],r=[],o=[],a=new L,l=new le;for(let f=0;f<=t;f++){let x=f/t;s[f]=this.getTangentAt(x,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(Kt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,x))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Kt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],f*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},nr=class extends mn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new rt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Wa=class extends nr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function eu(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Ed=new L,Td=new L,fh=new eu,ph=new eu,mh=new eu,Xa=class extends mn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Td.subVectors(s[0],s[1]).add(s[0]),c=Td);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ed.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ed),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);_<1e-4&&(_=1),x<1e-4&&(x=_),g<1e-4&&(g=_),fh.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,x,_,g),ph.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,x,_,g),mh.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,x,_,g)}else this.curveType==="catmullrom"&&(fh.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),ph.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),mh.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(fh.calc(l),ph.calc(l),mh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ad(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function o0(i,t){let e=1-i;return e*e*t}function a0(i,t){return 2*(1-i)*i*t}function l0(i,t){return i*i*t}function Or(i,t,e,n){return o0(i,t)+a0(i,e)+l0(i,n)}function c0(i,t){let e=1-i;return e*e*e*t}function h0(i,t){let e=1-i;return 3*e*e*i*t}function u0(i,t){return 3*(1-i)*i*i*t}function d0(i,t){return i*i*i*t}function Br(i,t,e,n,s){return c0(i,t)+h0(i,e)+u0(i,n)+d0(i,s)}var eo=class extends mn{constructor(t=new rt,e=new rt,n=new rt,s=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Br(t,s.x,r.x,o.x,a.x),Br(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},qa=class extends mn{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Br(t,s.x,r.x,o.x,a.x),Br(t,s.y,r.y,o.y,a.y),Br(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},no=class extends mn{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ya=class extends mn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},io=class extends mn{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Or(t,s.x,r.x,o.x),Or(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$a=class extends mn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Or(t,s.x,r.x,o.x),Or(t,s.y,r.y,o.y),Or(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},so=class extends mn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Ad(a,l.x,c.x,h.x,d.x),Ad(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new rt().fromArray(s))}return this}},bh=Object.freeze({__proto__:null,ArcCurve:Wa,CatmullRomCurve3:Xa,CubicBezierCurve:eo,CubicBezierCurve3:qa,EllipseCurve:nr,LineCurve:no,LineCurve3:Ya,QuadraticBezierCurve:io,QuadraticBezierCurve3:$a,SplineCurve:so}),Za=class extends mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new bh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new bh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ro=class extends Za{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new no(this.currentPoint.clone(),new rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new io(this.currentPoint.clone(),new rt(t,e),new rt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new eo(this.currentPoint.clone(),new rt(t,e),new rt(n,s),new rt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new so(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new nr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ir=class extends ro{constructor(t){super(t),this.uuid=Ss(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ro().fromJSON(s))}return this}};function f0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Ef(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=_0(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,d=l;for(let u=e;u<s;u+=e){let f=i[u],x=i[u+1];f<a&&(a=f),x<l&&(l=x),f>h&&(h=f),x>d&&(d=x)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return oo(r,o,e,a,l,c,0),o}function Ef(i,t,e,n,s){let r;if(s===C0(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Rd(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Rd(o/n|0,i[o],i[o+1],r);return r&&sr(r,r.next)&&(lo(r),r=r.next),r}function fs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(sr(e,e.next)||Re(e.prev,e,e.next)===0)){if(lo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function oo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&S0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?m0(i,n,s,r):p0(i)){t.push(l.i,i.i,c.i),lo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=g0(fs(i),t),oo(i,t,e,n,s,r,2)):o===2&&x0(i,t,e,n,s,r):oo(fs(i),t,e,n,s,r,1);break}}}function p0(i){let t=i.prev,e=i,n=i.next;if(Re(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),d=Math.min(a,l,c),u=Math.max(s,r,o),f=Math.max(a,l,c),x=n.next;for(;x!==t;){if(x.x>=h&&x.x<=u&&x.y>=d&&x.y<=f&&Nr(s,a,r,l,o,c,x.x,x.y)&&Re(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function m0(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Re(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,f=Math.min(a,l,c),x=Math.min(h,d,u),_=Math.max(a,l,c),g=Math.max(h,d,u),m=Sh(f,x,t,e,n),v=Sh(_,g,t,e,n),E=i.prevZ,S=i.nextZ;for(;E&&E.z>=m&&S&&S.z<=v;){if(E.x>=f&&E.x<=_&&E.y>=x&&E.y<=g&&E!==s&&E!==o&&Nr(a,h,l,d,c,u,E.x,E.y)&&Re(E.prev,E,E.next)>=0||(E=E.prevZ,S.x>=f&&S.x<=_&&S.y>=x&&S.y<=g&&S!==s&&S!==o&&Nr(a,h,l,d,c,u,S.x,S.y)&&Re(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;E&&E.z>=m;){if(E.x>=f&&E.x<=_&&E.y>=x&&E.y<=g&&E!==s&&E!==o&&Nr(a,h,l,d,c,u,E.x,E.y)&&Re(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;S&&S.z<=v;){if(S.x>=f&&S.x<=_&&S.y>=x&&S.y<=g&&S!==s&&S!==o&&Nr(a,h,l,d,c,u,S.x,S.y)&&Re(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function g0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!sr(n,s)&&Af(n,e,e.next,s)&&ao(n,s)&&ao(s,n)&&(t.push(n.i,e.i,s.i),lo(e),lo(e.next),e=i=s),e=e.next}while(e!==i);return fs(e)}function x0(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&T0(o,a)){let l=Rf(o,a);o=fs(o,o.next),l=fs(l,l.next),oo(o,t,e,n,s,r,0),oo(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function _0(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Ef(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(E0(c))}s.sort(v0);for(let r=0;r<s.length;r++)e=y0(s[r],e);return e}function v0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function y0(i,t){let e=M0(i,t);if(!e)return t;let n=Rf(e,i);return fs(n,n.next),fs(e,e.next)}function M0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(sr(i,e))return e;do{if(sr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Tf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);ao(e,i)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&b0(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function b0(i,t){return Re(i.prev,i,t.prev)<0&&Re(t.next,i,i.next)<0}function S0(i,t,e,n){let s=i;do s.z===0&&(s.z=Sh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,w0(s)}function w0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Sh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function E0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Tf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Nr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Tf(i,t,e,n,s,r,o,a)}function T0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!A0(i,t)&&(ao(i,t)&&ao(t,i)&&R0(i,t)&&(Re(i.prev,i,t.prev)||Re(i,t.prev,t))||sr(i,t)&&Re(i.prev,i,i.next)>0&&Re(t.prev,t,t.next)>0)}function Re(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function sr(i,t){return i.x===t.x&&i.y===t.y}function Af(i,t,e,n){let s=Sa(Re(i,t,e)),r=Sa(Re(i,t,n)),o=Sa(Re(e,n,i)),a=Sa(Re(e,n,t));return!!(s!==r&&o!==a||s===0&&ba(i,e,t)||r===0&&ba(i,n,t)||o===0&&ba(e,i,n)||a===0&&ba(e,t,n))}function ba(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Sa(i){return i>0?1:i<0?-1:0}function A0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Af(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ao(i,t){return Re(i.prev,i,i.next)<0?Re(i,t,i.next)>=0&&Re(i,i.prev,t)>=0:Re(i,t,i.prev)<0||Re(i,i.next,t)<0}function R0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Rf(i,t){let e=wh(i.i,i.x,i.y),n=wh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Rd(i,t,e,n){let s=wh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function lo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function wh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function C0(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Eh=class{static triangulate(t,e,n=2){return f0(t,e,n)}},us=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Cd(t),Pd(n,t);let o=t.length;e.forEach(Cd);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Pd(n,e[l]);let a=Eh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Cd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Pd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var co=class i extends be{constructor(t=new ir([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ae(s,3)),this.setAttribute("uv",new ae(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:P0,E,S=!1,A,w,p,y;if(m){E=m.getSpacedPoints(h),S=!0,u=!1;let Q=m.isCatmullRomCurve3?m.closed:!1;A=m.computeFrenetFrames(h,Q),w=new L,p=new L,y=new L}u||(g=0,f=0,x=0,_=0);let P=a.extractPoints(c),R=P.shape,N=P.holes;!us.isClockWise(R)&&(R=R.reverse());for(let Q=0,ht=N.length;Q<ht;Q++){let at=N[Q];us.isClockWise(at)&&(N[Q]=at.reverse())}function U(Q){let at=10000000000000001e-36,Et=Q[0];for(let gt=1;gt<=Q.length;gt++){let Yt=gt%Q.length,Dt=Q[Yt],ee=Dt.x-Et.x,se=Dt.y-Et.y,fe=ee*ee+se*se,D=Math.max(Math.abs(Dt.x),Math.abs(Dt.y),Math.abs(Et.x),Math.abs(Et.y)),Ne=at*D*D;if(fe<=Ne){Q.splice(Yt,1),gt--;continue}Et=Dt}}U(R),N.forEach(U);let k=N.length,G=R;for(let Q=0;Q<k;Q++){let ht=N[Q];R=R.concat(ht)}function $(Q,ht,at){return ht||zt("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(ht,at)}let H=R.length;function tt(Q,ht,at){let Et,gt,Yt,Dt=Q.x-ht.x,ee=Q.y-ht.y,se=at.x-Q.x,fe=at.y-Q.y,D=Dt*Dt+ee*ee,Ne=Dt*fe-ee*se;if(Math.abs(Ne)>Number.EPSILON){let ne=Math.sqrt(D),ve=Math.sqrt(se*se+fe*fe),lt=ht.x-ee/ne,Le=ht.y+Dt/ne,Bt=at.x-fe/ve,Wt=at.y+se/ve,T=((Bt-lt)*fe-(Wt-Le)*se)/(Dt*fe-ee*se);Et=lt+Dt*T-Q.x,gt=Le+ee*T-Q.y;let M=Et*Et+gt*gt;if(M<=2)return new rt(Et,gt);Yt=Math.sqrt(M/2)}else{let ne=!1;Dt>Number.EPSILON?se>Number.EPSILON&&(ne=!0):Dt<-Number.EPSILON?se<-Number.EPSILON&&(ne=!0):Math.sign(ee)===Math.sign(fe)&&(ne=!0),ne?(Et=-ee,gt=Dt,Yt=Math.sqrt(D)):(Et=Dt,gt=ee,Yt=Math.sqrt(D/2))}return new rt(Et/Yt,gt/Yt)}let X=[];for(let Q=0,ht=G.length,at=ht-1,Et=Q+1;Q<ht;Q++,at++,Et++)at===ht&&(at=0),Et===ht&&(Et=0),X[Q]=tt(G[Q],G[at],G[Et]);let et=[],dt,wt=X.concat();for(let Q=0,ht=k;Q<ht;Q++){let at=N[Q];dt=[];for(let Et=0,gt=at.length,Yt=gt-1,Dt=Et+1;Et<gt;Et++,Yt++,Dt++)Yt===gt&&(Yt=0),Dt===gt&&(Dt=0),dt[Et]=tt(at[Et],at[Yt],at[Dt]);et.push(dt),wt=wt.concat(dt)}let qt;if(g===0)qt=us.triangulateShape(G,N);else{let Q=[],ht=[];for(let at=0;at<g;at++){let Et=at/g,gt=f*Math.cos(Et*Math.PI/2),Yt=x*Math.sin(Et*Math.PI/2)+_;for(let Dt=0,ee=G.length;Dt<ee;Dt++){let se=$(G[Dt],X[Dt],Yt);Ft(se.x,se.y,-gt),Et===0&&Q.push(se)}for(let Dt=0,ee=k;Dt<ee;Dt++){let se=N[Dt];dt=et[Dt];let fe=[];for(let D=0,Ne=se.length;D<Ne;D++){let ne=$(se[D],dt[D],Yt);Ft(ne.x,ne.y,-gt),Et===0&&fe.push(ne)}Et===0&&ht.push(fe)}}qt=us.triangulateShape(Q,ht)}let Z=qt.length,_t=x+_;for(let Q=0;Q<H;Q++){let ht=u?$(R[Q],wt[Q],_t):R[Q];S?(p.copy(A.normals[0]).multiplyScalar(ht.x),w.copy(A.binormals[0]).multiplyScalar(ht.y),y.copy(E[0]).add(p).add(w),Ft(y.x,y.y,y.z)):Ft(ht.x,ht.y,0)}for(let Q=1;Q<=h;Q++)for(let ht=0;ht<H;ht++){let at=u?$(R[ht],wt[ht],_t):R[ht];S?(p.copy(A.normals[Q]).multiplyScalar(at.x),w.copy(A.binormals[Q]).multiplyScalar(at.y),y.copy(E[Q]).add(p).add(w),Ft(y.x,y.y,y.z)):Ft(at.x,at.y,d/h*Q)}for(let Q=g-1;Q>=0;Q--){let ht=Q/g,at=f*Math.cos(ht*Math.PI/2),Et=x*Math.sin(ht*Math.PI/2)+_;for(let gt=0,Yt=G.length;gt<Yt;gt++){let Dt=$(G[gt],X[gt],Et);Ft(Dt.x,Dt.y,d+at)}for(let gt=0,Yt=N.length;gt<Yt;gt++){let Dt=N[gt];dt=et[gt];for(let ee=0,se=Dt.length;ee<se;ee++){let fe=$(Dt[ee],dt[ee],Et);S?Ft(fe.x,fe.y+E[h-1].y,E[h-1].x+at):Ft(fe.x,fe.y,d+at)}}}Tt(),Ut();function Tt(){let Q=s.length/3;if(u){let ht=0,at=H*ht;for(let Et=0;Et<Z;Et++){let gt=qt[Et];Se(gt[2]+at,gt[1]+at,gt[0]+at)}ht=h+g*2,at=H*ht;for(let Et=0;Et<Z;Et++){let gt=qt[Et];Se(gt[0]+at,gt[1]+at,gt[2]+at)}}else{for(let ht=0;ht<Z;ht++){let at=qt[ht];Se(at[2],at[1],at[0])}for(let ht=0;ht<Z;ht++){let at=qt[ht];Se(at[0]+H*h,at[1]+H*h,at[2]+H*h)}}n.addGroup(Q,s.length/3-Q,0)}function Ut(){let Q=s.length/3,ht=0;vt(G,ht),ht+=G.length;for(let at=0,Et=N.length;at<Et;at++){let gt=N[at];vt(gt,ht),ht+=gt.length}n.addGroup(Q,s.length/3-Q,1)}function vt(Q,ht){let at=Q.length;for(;--at>=0;){let Et=at,gt=at-1;gt<0&&(gt=Q.length-1);for(let Yt=0,Dt=h+g*2;Yt<Dt;Yt++){let ee=H*Yt,se=H*(Yt+1),fe=ht+Et+ee,D=ht+gt+ee,Ne=ht+gt+se,ne=ht+Et+se;Ot(fe,D,Ne,ne)}}}function Ft(Q,ht,at){l.push(Q),l.push(ht),l.push(at)}function Se(Q,ht,at){Qt(Q),Qt(ht),Qt(at);let Et=s.length/3,gt=v.generateTopUV(n,s,Et-3,Et-2,Et-1);he(gt[0]),he(gt[1]),he(gt[2])}function Ot(Q,ht,at,Et){Qt(Q),Qt(ht),Qt(Et),Qt(ht),Qt(at),Qt(Et);let gt=s.length/3,Yt=v.generateSideWallUV(n,s,gt-6,gt-3,gt-2,gt-1);he(Yt[0]),he(Yt[1]),he(Yt[3]),he(Yt[1]),he(Yt[2]),he(Yt[3])}function Qt(Q){s.push(l[Q*3+0]),s.push(l[Q*3+1]),s.push(l[Q*3+2])}function he(Q){r.push(Q.x),r.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return I0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new bh[s.type]().fromJSON(s)),new i(n,t.options)}},P0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new rt(r,o),new rt(a,l),new rt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],x=t[s*3+2],_=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new rt(o,1-l),new rt(c,1-d),new rt(u,1-x),new rt(_,1-m)]:[new rt(a,1-l),new rt(h,1-d),new rt(f,1-x),new rt(g,1-m)]}};function I0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ps=class i extends to{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},ho=class i extends be{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Kt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,d=new L,u=new rt,f=new L,x=new L,_=new L,g=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-g,f.z=m*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-g,f.z=m*0,x.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(x)}for(let v=0;v<=e;v++){let E=n+v*h*s,S=Math.sin(E),A=Math.cos(E);for(let w=0;w<=t.length-1;w++){d.x=t[w].x*S,d.y=t[w].y,d.z=t[w].x*A,o.push(d.x,d.y,d.z),u.x=v/e,u.y=w/(t.length-1),a.push(u.x,u.y);let p=l[3*w+0]*S,y=l[3*w+1],P=l[3*w+0]*A;c.push(p,y,P)}}for(let v=0;v<e;v++)for(let E=0;E<t.length-1;E++){let S=E+v*t.length,A=S,w=S+t.length,p=S+t.length+1,y=S+1;r.push(A,w,y),r.push(p,y,w)}this.setIndex(r),this.setAttribute("position",new ae(o,3)),this.setAttribute("uv",new ae(a,2)),this.setAttribute("normal",new ae(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},uo=class i extends to{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},xi=class i extends be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,f=[],x=[],_=[],g=[];for(let m=0;m<h;m++){let v=m*u-o;for(let E=0;E<c;E++){let S=E*d-r;x.push(S,-v,0),_.push(0,0,1),g.push(E/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){let E=v+c*m,S=v+c*(m+1),A=v+1+c*(m+1),w=v+1+c*m;f.push(E,S,w),f.push(S,A,w)}this.setIndex(f),this.setAttribute("position",new ae(x,3)),this.setAttribute("normal",new ae(_,3)),this.setAttribute("uv",new ae(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ms=class i extends be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new L,u=new L,f=[],x=[],_=[],g=[];for(let m=0;m<=n;m++){let v=[],E=m/n,S=o+E*a,A=t*Math.cos(S),w=Math.sqrt(t*t-A*A),p=0;m===0&&o===0?p=.5/e:m===n&&l===Math.PI&&(p=-.5/e);for(let y=0;y<=e;y++){let P=y/e,R=s+P*r;d.x=-w*Math.cos(R),d.y=A,d.z=w*Math.sin(R),x.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),g.push(P+p,1-E),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let E=h[m][v+1],S=h[m][v],A=h[m+1][v],w=h[m+1][v+1];(m!==0||o>0)&&f.push(E,S,w),(m!==n-1||l<Math.PI)&&f.push(S,A,w)}this.setIndex(f),this.setAttribute("position",new ae(x,3)),this.setAttribute("normal",new ae(_,3)),this.setAttribute("uv",new ae(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var rr=class i extends be{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new L,f=new L,x=new L;for(let _=0;_<=n;_++){let g=o+_/n*a;for(let m=0;m<=s;m++){let v=m/s*r;f.x=(t+e*Math.cos(g))*Math.cos(v),f.y=(t+e*Math.cos(g))*Math.sin(v),f.z=e*Math.sin(g),c.push(f.x,f.y,f.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),x.subVectors(f,u).normalize(),h.push(x.x,x.y,x.z),d.push(m/s),d.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=s;g++){let m=(s+1)*_+g-1,v=(s+1)*(_-1)+g-1,E=(s+1)*(_-1)+g,S=(s+1)*_+g;l.push(m,v,S),l.push(v,E,S)}this.setIndex(l),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ws(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Id(s))s.isRenderTargetTexture?(Ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Id(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Qe(i){let t={};for(let e=0;e<i.length;e++){let n=ws(i[e]);for(let s in n)t[s]=n[s]}return t}function Id(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function L0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function nu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var Cf={clone:ws,merge:Qe},D0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,N0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pe=class extends ui{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=D0,this.fragmentShader=N0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ws(t.uniforms),this.uniformsGroups=L0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new It().setHex(s.value);break;case"v2":this.uniforms[n].value=new rt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new xe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Xt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new le().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ja=class extends Pe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var gs=class extends ui{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jl,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=ul,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ka=class extends ui{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ja=class extends ui{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ws(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function wa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Oi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Qa=class extends Oi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_h,endingEnd:_h}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case vh:r=t,a=2*e-n;break;case yh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case vh:o=t,l=2*n-e;break;case yh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,x=(n-e)/(s-e),_=x*x,g=_*x,m=-u*g+2*u*_-u*x,v=(1+u)*g+(-1.5-2*u)*_+(-.5+u)*x+1,E=(-1-f)*g+(1.5+f)*_+.5*x,S=f*g-f*_;for(let A=0;A!==a;++A)r[A]=m*o[h+A]+v*o[c+A]+E*o[l+A]+S*o[d+A];return r}},tl=class extends Oi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},el=class extends Oi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},nl=class extends Oi{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let x=(n-e)/(s-e),_=1-x;for(let g=0;g!==a;++g)r[g]=o[c+g]*_+o[l+g]*x;return r}let u=a*2,f=t-1;for(let x=0;x!==a;++x){let _=o[c+x],g=o[l+x],m=f*u+x*2,v=d[m],E=d[m+1],S=t*u+x*2,A=h[S],w=h[S+1],p=F0(n,e,v,A,s);r[x]=Pf(p,_,E,w,g)}return r}};function Pf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function U0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function F0(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Pf(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=U0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var gn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ws(e,this.TimeBufferType),this.values=Ws(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ws(t.times,Array),values:Ws(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),wa(t.settings)&&(n.settings={inTangents:Ws(t.settings.inTangents,Array),outTangents:Ws(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new el(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new nl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case kr:e=this.InterpolantFactoryMethodDiscrete;break;case Ba:e=this.InterpolantFactoryMethodLinear;break;case Ra:e=this.InterpolantFactoryMethodSmooth;break;case xh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ht("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return kr;case this.InterpolantFactoryMethodLinear:return Ba;case this.InterpolantFactoryMethodSmooth:return Ra;case this.InterpolantFactoryMethodBezier:return xh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;wa(this.settings)&&(Ld(this.settings.inTangents,t),Ld(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;wa(this.settings)&&(Dd(this.settings.inTangents,t),Dd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(zt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){zt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){zt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&wm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){zt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ra,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,u=d-n,f=d+n;for(let x=0;x!==n;++x){let _=e[d+x];if(_!==e[u+x]||_!==e[f+x]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,wa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ld(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Dd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}gn.prototype.ValueTypeName="";gn.prototype.TimeBufferType=Float32Array;gn.prototype.ValueBufferType=Float32Array;gn.prototype.DefaultInterpolation=Ba;var Bi=class extends gn{constructor(t,e,n){super(t,e,n)}};Bi.prototype.ValueTypeName="bool";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=kr;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var il=class extends gn{constructor(t,e,n,s){super(t,e,n,s)}};il.prototype.ValueTypeName="color";var sl=class extends gn{constructor(t,e,n,s){super(t,e,n,s)}};sl.prototype.ValueTypeName="number";var rl=class extends Oi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)En.slerpFlat(r,0,o,c-a,o,c,l);return r}},fo=class extends gn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new rl(this.times,this.values,this.getValueSize(),t)}};fo.prototype.ValueTypeName="quaternion";fo.prototype.InterpolantFactoryMethodSmooth=void 0;var ki=class extends gn{constructor(t,e,n){super(t,e,n)}};ki.prototype.ValueTypeName="string";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=kr;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var ol=class extends gn{constructor(t,e,n,s){super(t,e,n,s)}};ol.prototype.ValueTypeName="vector";var al=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],x=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},If=new al,ll=class{constructor(t){this.manager=t!==void 0?t:If,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ll.DEFAULT_MATERIAL_NAME="__DEFAULT";var po=class extends nn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},xs=class extends po{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},gh=new le,Nd=new L,Ud=new L,cl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=an,this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ui,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Nd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Nd),Ud.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ud),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){gh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(gh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Js||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(gh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ea=new L,Ta=new En,Vn=new L,_s=class extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ea,Ta,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ea,Ta,Vn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ea,Ta,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ea,Ta,Vn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Di=new L,Fd=new rt,Od=new rt,Ke=class extends _s{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=js*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ur*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return js*2*Math.atan(Math.tan(Ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Di.x,Di.y).multiplyScalar(-t/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Di.x,Di.y).multiplyScalar(-t/Di.z)}getViewSize(t,e){return this.getViewBounds(t,Fd,Od),e.subVectors(Od,Fd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ur*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var mo=class extends _s{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Th=class extends cl{constructor(){super(new mo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vs=class extends po{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new Th}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Xs=-90,qs=1,or=class extends nn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ke(Xs,qs,t,e);s.layers=this.layers,this.add(s);let r=new Ke(Xs,qs,t,e);r.layers=this.layers,this.add(r);let o=new Ke(Xs,qs,t,e);o.layers=this.layers,this.add(o);let a=new Ke(Xs,qs,t,e);a.layers=this.layers,this.add(a);let l=new Ke(Xs,qs,t,e);l.layers=this.layers,this.add(l);let c=new Ke(Xs,qs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Js)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},hl=class extends Ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var iu="\\[\\]\\.:\\/",O0=new RegExp("["+iu+"]","g"),su="[^"+iu+"]",B0="[^"+iu.replace("\\.","")+"]",k0=/((?:WC+[\/:])*)/.source.replace("WC",su),z0=/(WCOD+)?/.source.replace("WCOD",B0),H0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",su),G0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",su),V0=new RegExp("^"+k0+z0+H0+G0+"$"),W0=["material","materials","bones","map"],Aa=["__proto__","constructor","prototype"],Ah=class{constructor(t,e,n){let s=n||Ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ee=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(O0,"")}static parseTrackName(t){let e=V0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);W0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ht("PropertyBinding: No target node found for track: "+this.path+".");return}if(Aa.includes(n)||Aa.includes(e.objectIndex)||Aa.includes(s)||Aa.includes(r)){zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;zt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ee.Composite=Ah;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var BM=new Float32Array(1);var Rh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function ru(i,t,e,n){let s=X0(n);switch(e){case qh:return i*t;case gl:return i*t/s.components*s.byteLength;case xl:return i*t/s.components*s.byteLength;case Gi:return i*t*2/s.components*s.byteLength;case _l:return i*t*2/s.components*s.byteLength;case Yh:return i*t*3/s.components*s.byteLength;case kn:return i*t*4/s.components*s.byteLength;case vl:return i*t*4/s.components*s.byteLength;case yo:case Mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case bo:case So:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ml:case Sl:return Math.max(i,16)*Math.max(t,8)/4;case yl:case bl:return Math.max(i,8)*Math.max(t,8)/2;case wl:case El:case Al:case Rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Tl:case wo:case Cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Il:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ll:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case kl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case zl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Gl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Vl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Wl:case Xl:case ql:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Yl:case $l:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Eo:case Zl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function X0(i){switch(i){case an:case Gh:return{byteLength:1,components:1};case cr:case Vh:case _n:return{byteLength:2,components:1};case pl:case ml:return{byteLength:2,components:4};case Bn:case fl:case xn:return{byteLength:4,components:1};case Wh:case Xh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Qf(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Y0(i){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let x;if(h instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=i.HALF_FLOAT;else if(h instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=i.SHORT;else if(h instanceof Uint32Array)x=i.UNSIGNED_INT;else if(h instanceof Int32Array)x=i.INT;else if(h instanceof Int8Array)x=i.BYTE;else if(h instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let x=1;x<u.length;x++){let _=u[f],g=u[x];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++f,u[f]=g)}u.length=f+1;for(let x=0,_=u.length;x<_;x++){let g=u[x];i.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var $0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Z0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,J0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,K0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,j0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Q0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,eg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ng=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,ig=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,og=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,ag=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,lg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,hg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,pg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,xg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,_g=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,vg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sg="gl_FragColor = linearToOutputTexel( gl_FragColor );",wg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Eg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Tg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ag=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Rg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Pg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ig=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ng=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ug=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Og=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,kg=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,zg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Xg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,qg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Yg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,$g=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Jg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ex=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,ix=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ox=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ax=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,lx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,hx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ux=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,dx=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,fx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,px=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,gx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,xx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_x=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Sx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ex=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ax=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Px=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Ix=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Lx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Dx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Ux=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Ox=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Gx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,qx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Yx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$x=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jx=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,t_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,e_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,n_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,i_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,s_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,o_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,a_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,l_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,c_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,h_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,u_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,d_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,f_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,p_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,m_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,g_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,x_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,__=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,v_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,y_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,M_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,b_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,S_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,w_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,E_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,T_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,jt={alphahash_fragment:$0,alphahash_pars_fragment:Z0,alphamap_fragment:J0,alphamap_pars_fragment:K0,alphatest_fragment:j0,alphatest_pars_fragment:Q0,aomap_fragment:tg,aomap_pars_fragment:eg,batching_pars_vertex:ng,batching_vertex:ig,begin_vertex:sg,beginnormal_vertex:rg,bsdfs:og,iridescence_fragment:ag,bumpmap_pars_fragment:lg,clipping_planes_fragment:cg,clipping_planes_pars_fragment:hg,clipping_planes_pars_vertex:ug,clipping_planes_vertex:dg,color_fragment:fg,color_pars_fragment:pg,color_pars_vertex:mg,color_vertex:gg,common:xg,defaultnormal_vertex:_g,displacementmap_pars_vertex:vg,displacementmap_vertex:yg,emissivemap_fragment:Mg,emissivemap_pars_fragment:bg,colorspace_fragment:Sg,colorspace_pars_fragment:wg,envmap_fragment:Eg,envmap_common_pars_fragment:Tg,envmap_pars_fragment:Ag,envmap_pars_vertex:Rg,envmap_physical_pars_fragment:kg,envmap_vertex:Cg,fog_vertex:Pg,fog_pars_vertex:Ig,fog_fragment:Lg,fog_pars_fragment:Dg,gradientmap_pars_fragment:Ng,lightmap_pars_fragment:Ug,lights_lambert_fragment:Fg,lights_lambert_pars_fragment:Og,lights_pars_begin:Bg,lights_toon_fragment:zg,lights_toon_pars_fragment:Hg,lights_phong_fragment:Gg,lights_phong_pars_fragment:Vg,lights_physical_fragment:Wg,lights_physical_pars_fragment:Xg,lights_fragment_begin:qg,lights_fragment_maps:Yg,lights_fragment_end:$g,lightprobes_pars_fragment:Zg,logdepthbuf_fragment:Jg,logdepthbuf_pars_fragment:Kg,logdepthbuf_pars_vertex:jg,logdepthbuf_vertex:Qg,map_fragment:tx,map_pars_fragment:ex,map_particle_fragment:nx,map_particle_pars_fragment:ix,metalnessmap_fragment:sx,metalnessmap_pars_fragment:rx,morphinstance_vertex:ox,morphcolor_vertex:ax,morphnormal_vertex:lx,morphtarget_pars_vertex:cx,morphtarget_vertex:hx,normal_fragment_begin:ux,normal_fragment_maps:dx,normal_pars_fragment:fx,normal_pars_vertex:px,normal_vertex:mx,normalmap_pars_fragment:gx,clearcoat_normal_fragment_begin:xx,clearcoat_normal_fragment_maps:_x,clearcoat_pars_fragment:vx,iridescence_pars_fragment:yx,opaque_fragment:Mx,packing:bx,premultiplied_alpha_fragment:Sx,project_vertex:wx,dithering_fragment:Ex,dithering_pars_fragment:Tx,roughnessmap_fragment:Ax,roughnessmap_pars_fragment:Rx,shadowmap_pars_fragment:Cx,shadowmap_pars_vertex:Px,shadowmap_vertex:Ix,shadowmask_pars_fragment:Lx,skinbase_vertex:Dx,skinning_pars_vertex:Nx,skinning_vertex:Ux,skinnormal_vertex:Fx,specularmap_fragment:Ox,specularmap_pars_fragment:Bx,tonemapping_fragment:kx,tonemapping_pars_fragment:zx,transmission_fragment:Hx,transmission_pars_fragment:Gx,uv_pars_fragment:Vx,uv_pars_vertex:Wx,uv_vertex:Xx,worldpos_vertex:qx,background_vert:Yx,background_frag:$x,backgroundCube_vert:Zx,backgroundCube_frag:Jx,cube_vert:Kx,cube_frag:jx,depth_vert:Qx,depth_frag:t_,distance_vert:e_,distance_frag:n_,equirect_vert:i_,equirect_frag:s_,linedashed_vert:r_,linedashed_frag:o_,meshbasic_vert:a_,meshbasic_frag:l_,meshlambert_vert:c_,meshlambert_frag:h_,meshmatcap_vert:u_,meshmatcap_frag:d_,meshnormal_vert:f_,meshnormal_frag:p_,meshphong_vert:m_,meshphong_frag:g_,meshphysical_vert:x_,meshphysical_frag:__,meshtoon_vert:v_,meshtoon_frag:y_,points_vert:M_,points_frag:b_,shadow_vert:S_,shadow_frag:w_,sprite_vert:E_,sprite_frag:T_},Po=class extends en{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Kr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new mi(5,5,5),r=new Pe({name:"CubemapFromEquirect",uniforms:ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:We,blending:ys});r.uniforms.tEquirect.value=e;let o=new ce(s,r),a=e.minFilter;return e.minFilter===yi&&(e.minFilter=Ve),new or(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Ql=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new or(1,10,null),this._boxMesh=new ce(new mi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===vi||t.mapping===Hi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Df(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Lf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Df(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function tc(i,t,e){return new Po(i,{minFilter:yi,generateMipmaps:t,type:_n,colorSpace:zr,depthBuffer:e})}function ur(i,t,e){return new Pe({name:i,uniforms:t,vertexShader:jt.cube_vert,fragmentShader:e,side:We,blending:ys,depthTest:!1,depthWrite:!1})}function Lf(i){return ur(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Df(i){return ur(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var A_=256,Nf=256,R_=512,lu=class{constructor(t){this._cubeMapGenerator=new Ql(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ao(6/r),16),A_),a=Math.min(2*o,Nf),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=tc(o,!1,!1),n.texture.minFilter=Ve);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=C_());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===vi||t.mapping===Hi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ao(s),Nf),R_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=tc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function C_(){return ur("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var bt={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},jn={basic:{uniforms:Qe([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:Qe([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new It(0)},envMapIntensity:{value:1}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:Qe([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:Qe([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:Qe([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new It(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:Qe([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:Qe([bt.points,bt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:Qe([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:Qe([bt.common,bt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:Qe([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:Qe([bt.sprite,bt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distance:{uniforms:Qe([bt.common,bt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distance_vert,fragmentShader:jt.distance_frag},shadow:{uniforms:Qe([bt.lights,bt.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};jn.physical={uniforms:Qe([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var Kl={r:0,b:0,g:0},P_=new le,tp=new Xt;tp.set(-1,0,0,0,1,0,0,0,1);function I_(i,t,e,n,s,r){let o=new It(0),a=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,x=null;function _(A){let w=A.isScene===!0?A.background:null;if(w&&w.isTexture){let p=w.mapping;(p===vi||p===Hi||p===_o||p===vo)&&A.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=g(A):w=t.get(w)}return w}function g(A){let w=A.background,p=f.get(A);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},f.set(A,p));let y=A.backgroundBlurriness;if(p.texture!==w||p.version!==w.pmremVersion||p.blurriness!==y){let P=w.image;if(!(P&&(w.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;x===null&&(x=new lu(i)),p.renderTarget=x.fromTexture(w,y,p.renderTarget),p.texture!==w&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),w.addEventListener("dispose",p.onTextureDispose),p.texture=w),p.version=w.pmremVersion,p.blurriness=y}return p.renderTarget.texture}function m(A){let w=!1,p=_(A);p===null?E(o,a):p&&p.isColor&&(E(p,1),w=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(A,w){let p=_(w);p&&p.isCubeTexture?(c===void 0&&(c=new ce(new mi(1,1,1),new Pe({name:"BackgroundCubeMaterial",uniforms:ws(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(P_.makeRotationFromEuler(w.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(tp),c.material.toneMapped=oe.getTransfer(p.colorSpace)!==me,(h!==p||d!==p.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=p,d=p.version,u=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new ce(new xi(2,2),new Pe({name:"BackgroundMaterial",uniforms:ws(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=oe.getTransfer(p.colorSpace)!==me,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||d!==p.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=p,d=p.version,u=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function E(A,w){A.getRGB(Kl,nu(i)),e.buffers.color.setClear(Kl.r,Kl.g,Kl.b,w,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return o},setClearColor:function(A,w=1){o.set(A),a=w,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(A){a=A,E(o,a)},render:m,addToRenderList:v,dispose:S}}function L_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(N,F,U,k,G){let $=!1,H=d(N,k,U,F);r!==H&&(r=H,c(r.object)),$=f(N,k,U,G),$&&x(N,k,U,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,S(N,F,U,k),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function d(N,F,U,k){let G=k.wireframe===!0,$=n[F.id];$===void 0&&($={},n[F.id]=$);let H=N.isInstancedMesh===!0?N.id:0,tt=$[H];tt===void 0&&(tt={},$[H]=tt);let X=tt[U.id];X===void 0&&(X={},tt[U.id]=X);let et=X[G];return et===void 0&&(et=u(l()),X[G]=et),et}function u(N){let F=[],U=[],k=[];for(let G=0;G<e;G++)F[G]=0,U[G]=0,k[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:U,attributeDivisors:k,object:N,attributes:{},index:null}}function f(N,F,U,k){let G=r.attributes,$=F.attributes,H=0,tt=U.getAttributes();for(let X in tt)if(tt[X].location>=0){let dt=G[X],wt=$[X];if(wt===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(wt=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(wt=N.instanceColor)),dt===void 0||dt.attribute!==wt||wt&&dt.data!==wt.data)return!0;H++}return r.attributesNum!==H||r.index!==k}function x(N,F,U,k){let G={},$=F.attributes,H=0,tt=U.getAttributes();for(let X in tt)if(tt[X].location>=0){let dt=$[X];dt===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(dt=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(dt=N.instanceColor));let wt={};wt.attribute=dt,dt&&dt.data&&(wt.data=dt.data),G[X]=wt,H++}r.attributes=G,r.attributesNum=H,r.index=k}function _(){let N=r.newAttributes;for(let F=0,U=N.length;F<U;F++)N[F]=0}function g(N){m(N,0)}function m(N,F){let U=r.newAttributes,k=r.enabledAttributes,G=r.attributeDivisors;U[N]=1,k[N]===0&&(i.enableVertexAttribArray(N),k[N]=1),G[N]!==F&&(i.vertexAttribDivisor(N,F),G[N]=F)}function v(){let N=r.newAttributes,F=r.enabledAttributes;for(let U=0,k=F.length;U<k;U++)F[U]!==N[U]&&(i.disableVertexAttribArray(U),F[U]=0)}function E(N,F,U,k,G,$,H){H===!0?i.vertexAttribIPointer(N,F,U,G,$):i.vertexAttribPointer(N,F,U,k,G,$)}function S(N,F,U,k){_();let G=k.attributes,$=U.getAttributes(),H=F.defaultAttributeValues;for(let tt in $){let X=$[tt];if(X.location>=0){let et=G[tt];if(et===void 0&&(tt==="instanceMatrix"&&N.instanceMatrix&&(et=N.instanceMatrix),tt==="instanceColor"&&N.instanceColor&&(et=N.instanceColor)),et!==void 0){let dt=et.normalized,wt=et.itemSize,qt=t.get(et);if(qt===void 0)continue;let Z=qt.buffer,_t=qt.type,Tt=qt.bytesPerElement,Ut=_t===i.INT||_t===i.UNSIGNED_INT||et.gpuType===fl;if(et.isInterleavedBufferAttribute){let vt=et.data,Ft=vt.isInterleavedBuffer===!0?vt.stride:vt.itemSize,Se=et.offset;if(vt.isInstancedInterleavedBuffer||vt.isInstancedBufferAttribute){for(let Ot=0;Ot<X.locationSize;Ot++)m(X.location+Ot,vt.meshPerAttribute);N.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let Ot=0;Ot<X.locationSize;Ot++)g(X.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Ot=0;Ot<X.locationSize;Ot++)E(X.location+Ot,wt/X.locationSize,_t,dt,Ft*Tt,(Se+wt/X.locationSize*Ot)*Tt,Ut)}else{if(et.isInstancedBufferAttribute){for(let vt=0;vt<X.locationSize;vt++)m(X.location+vt,et.meshPerAttribute);N.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let vt=0;vt<X.locationSize;vt++)g(X.location+vt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let vt=0;vt<X.locationSize;vt++)E(X.location+vt,wt/X.locationSize,_t,dt,wt*Tt,wt/X.locationSize*vt*Tt,Ut)}}else if(H!==void 0){let dt=H[tt];if(dt!==void 0)switch(dt.length){case 2:i.vertexAttrib2fv(X.location,dt);break;case 3:i.vertexAttrib3fv(X.location,dt);break;case 4:i.vertexAttrib4fv(X.location,dt);break;default:i.vertexAttrib1fv(X.location,dt)}}}}v()}function A(){P();for(let N in n){let F=n[N];for(let U in F){let k=F[U];for(let G in k){let $=k[G];for(let H in $)h($[H].object),delete $[H];delete k[G]}}delete n[N]}}function w(N){if(n[N.id]===void 0)return;let F=n[N.id];for(let U in F){let k=F[U];for(let G in k){let $=k[G];for(let H in $)h($[H].object),delete $[H];delete k[G]}}delete n[N.id]}function p(N){for(let F in n){let U=n[F];for(let k in U){let G=U[k];if(G[N.id]===void 0)continue;let $=G[N.id];for(let H in $)h($[H].object),delete $[H];delete G[N.id]}}}function y(N){for(let F in n){let U=n[F],k=N.isInstancedMesh===!0?N.id:0,G=U[k];if(G!==void 0){for(let $ in G){let H=G[$];for(let tt in H)h(H[tt].object),delete H[tt];delete G[$]}delete U[k],Object.keys(U).length===0&&delete n[F]}}}function P(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:p,initAttributes:_,enableAttribute:g,disableUnusedAttributes:v}}function D_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function N_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(p){return!(p!==kn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(p){let y=p===_n&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==an&&p!==xn&&!y&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ht("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:S,maxSamples:A,samples:w}}function U_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Un,a=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let x=d.clippingPlanes,_=d.clipIntersection,g=d.clipShadows,m=i.get(d);if(!s||x===null||x.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,E=v*4,S=m.clippingState||null;l.value=S,S=h(x,u,E,f);for(let A=0;A!==E;++A)S[A]=e[A];m.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,x){let _=d!==null?d.length:0,g=null;if(_!==0){if(g=l.value,x!==!0||g===null){let m=f+_*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let E=0,S=f;E!==_;++E,S+=4)o.copy(d[E]).applyMatrix4(v,a),o.normal.toArray(g,S),g[S+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var Uf=256,F_=3,O_=20,ep=256,np=16,B_=3,k_=new L,z_=new It,ec=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ql(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=k_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,x=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(z_));let g=new or(n,s,h);return g.position.copy(a),g.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=x,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Uf,Ao(t))}_fromTexture(t,e){t.mapping===vi||t.mapping===Hi?this._setSize(t.image.length===0?Uf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=tc(t,!1,!1),n=Math.log2(t)-F_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=tc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=H_(),this._integrationMaterial=G_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/np);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-B_)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(ep*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=V_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function H_(){return ur("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ep}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function G_(){return ur("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:np}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function V_(){return ur("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${O_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function W_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===_o||f===vo)if(t.has(u)){let x=t.get(u).texture;return a(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let _=new Po(x.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",c),a(_.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,x=f===_o||f===vo,_=f===vi||f===Hi;if(x||_){let g=e.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new ec(i)),g=x?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let v=u.image;return x&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new ec(i)),g=x?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function a(u,f){return f===_o?u.mapping=vi:f===vo&&(u.mapping=Hi),u}function l(u){let f=0,x=6;for(let _=0;_<x;_++)u[_]!==void 0&&f++;return f===x}function c(u){let f=u.target;f.removeEventListener("dispose",c);let x=t.get(f);x!==void 0&&(t.delete(f),x.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let x=e.get(f);x!==void 0&&(e.delete(f),x.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function X_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Xn("WebGLRenderer: "+n+" extension not supported."),s}}}function q_(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function a(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let g in x.attributes)t.remove(x.attributes[g]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);let _=r.get(x);_&&(t.remove(_),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(x){let _=x.attributes;for(let g in _)t.update(_[g],i.ARRAY_BUFFER)}function d(x){let _=x.index,g=x.attributes.position,m=0;if(g===void 0)return;let v=_!==null?_.count:g.count-1,E=g.count>=65535?$r:Yr,S=new E(Math.ceil(v/3)*6,1),A=S.array;if(_!==null){let p=_.array;m=_.version;for(let y=0,P=0;y<v;y+=3){let R=p[y+0],N=p[y+1],F=p[y+2];A[P++]=R,A[P++]=N,A[P++]=N,A[P++]=F,A[P++]=F,A[P++]=R}}else{m=g.version;for(let p=0,y=0;p<v;p+=3){let P=p+0,R=p+1,N=p+2;A[y++]=P,A[y++]=R,A[y++]=R,A[y++]=N,A[y++]=N,A[y++]=P}}S.version=m;let w=r.get(x);w&&t.remove(w),r.set(x,S)}function u(x){let _=r.get(x);if(_){let g=x.index;g!==null&&_.version<g.version&&d(x)}else d(x);return r.get(x)}function f(){for(let x in s){let _=s[x].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Y_(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*o),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*o,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let _=0;for(let g=0;g<f;g++)_+=u[g];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function $_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:zt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Z_(i,t,e){let n=new WeakMap,s=new xe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let P=function(){p.dispose(),n.delete(a),a.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],E=0;f===!0&&(E=1),x===!0&&(E=2),_===!0&&(E=3);let S=a.attributes.position.count*E,A=1;S>t.maxTextureSize&&(A=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let w=new Float32Array(S*A*4*d),p=new Vr(w,S,A,d);p.type=xn,p.needsUpdate=!0;let y=E*4;for(let R=0;R<d;R++){let N=g[R],F=m[R],U=v[R],k=S*A*4*R;for(let G=0;G<N.count;G++){let $=G*y;f===!0&&(s.fromBufferAttribute(N,G),w[k+$+0]=s.x,w[k+$+1]=s.y,w[k+$+2]=s.z,w[k+$+3]=0),x===!0&&(s.fromBufferAttribute(F,G),w[k+$+4]=s.x,w[k+$+5]=s.y,w[k+$+6]=s.z,w[k+$+7]=0),_===!0&&(s.fromBufferAttribute(U,G),w[k+$+8]=s.x,w[k+$+9]=s.y,w[k+$+10]=s.z,w[k+$+11]=U.itemSize===4?s.w:1)}}u={count:d,texture:p,size:new rt(S,A)},n.set(a,u),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let x=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function J_(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var K_={[Nh]:"LINEAR_TONE_MAPPING",[Uh]:"REINHARD_TONE_MAPPING",[Fh]:"CINEON_TONE_MAPPING",[Oh]:"ACES_FILMIC_TONE_MAPPING",[kh]:"AGX_TONE_MAPPING",[xo]:"NEUTRAL_TONE_MAPPING",[Bh]:"CUSTOM_TONE_MAPPING"};function j_(i,t,e,n,s,r){let o=new en(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new be;h.setAttribute("position",new ae([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ae([0,2,0,0,2,0],2));let d=new Ja({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new ce(h,d),f=new mo(-1,1,1,-1,0,1),x=null,_=null,g=!1,m,v=null,E=[],S=!1,A=performance.now();this.setSize=function(w,p){o.setSize(w,p),a!==null&&a.setSize(w,p),l!==null&&l.setSize(w,p);for(let y=0;y<E.length;y++){let P=E[y];P.setSize&&P.setSize(w,p)}},this.setEffects=function(w){E=w,S=E.length>0&&E[0].isRenderPass===!0;let p=o.width,y=o.height;E.length>0&&a===null&&(a=new en(p,y,{type:_n,depthBuffer:!1,stencilBuffer:!1}),l=new en(p,y,{type:_n,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&E.some(R=>R.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&c===null&&(c=new pi(p,y),r===!0&&(c.format=Jn,c.type=bs)),o.dispose(),o.depthTexture=P?c:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let R=0;R<E.length;R++){let N=E[R];N.setSize&&N.setSize(p,y),P&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(w,p){if(g||w.toneMapping===Zn&&E.length===0)return!1;if(v=p,p!==null){let y=p.width,P=p.height;(o.width!==y||o.height!==P)&&this.setSize(y,P)}return S===!1&&w.setRenderTarget(o),m=w.toneMapping,w.toneMapping=Zn,!0},this.hasRenderPass=function(){return S},this.end=function(w){w.toneMapping=m,g=!0;let p=performance.now(),y=(p-A)/1e3;A=p;let P=o,R=a;for(let N=0;N<E.length;N++){let F=E[N];F.enabled!==!1&&(F.render(w,R,P,y),F.needsSwap!==!1&&(P=R,R=R===a?l:a))}if(x!==w.outputColorSpace||_!==w.toneMapping){x=w.outputColorSpace,_=w.toneMapping,d.defines={},oe.getTransfer(x)===me&&(d.defines.SRGB_TRANSFER="");let N=K_[_];N&&(d.defines[N]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=P.texture,w.setRenderTarget(v),w.render(u,f),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var ip=new on,sp=new pi(1,1),rp=new jr(1),op=new Vr,ap=new Ha,lp=new Kr,Ff=[],Of=[],Bf=new Float32Array(16),kf=new Float32Array(9),zf=new Float32Array(4);function dr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ff[s];if(r===void 0&&(r=new Float32Array(s),Ff[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Be(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ic(i,t){let e=Of[t];e===void 0&&(e=new Int32Array(t),Of[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Q_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function tv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2fv(this.addr,t),ke(e,t)}}function ev(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Be(e,t))return;i.uniform3fv(this.addr,t),ke(e,t)}}function nv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4fv(this.addr,t),ke(e,t)}}function iv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(Be(e,n))return;zf.set(n),i.uniformMatrix2fv(this.addr,!1,zf),ke(e,n)}}function sv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(Be(e,n))return;kf.set(n),i.uniformMatrix3fv(this.addr,!1,kf),ke(e,n)}}function rv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(Be(e,n))return;Bf.set(n),i.uniformMatrix4fv(this.addr,!1,Bf),ke(e,n)}}function ov(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function av(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2iv(this.addr,t),ke(e,t)}}function lv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;i.uniform3iv(this.addr,t),ke(e,t)}}function cv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4iv(this.addr,t),ke(e,t)}}function hv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function uv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2uiv(this.addr,t),ke(e,t)}}function dv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;i.uniform3uiv(this.addr,t),ke(e,t)}}function fv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4uiv(this.addr,t),ke(e,t)}}function sc(i){return i.version===0&&(i.compareFunction=Jh,i.needsUpdate=!0),i}function pv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=sc(sp):r=ip,e.setTexture2D(t||r,s)}function mv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ap,s)}function gv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=sc(rp):r=lp,e.setTextureCube(t||r,s)}function xv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||op,s)}function _v(i){switch(i){case 5126:return Q_;case 35664:return tv;case 35665:return ev;case 35666:return nv;case 35674:return iv;case 35675:return sv;case 35676:return rv;case 5124:case 35670:return ov;case 35667:case 35671:return av;case 35668:case 35672:return lv;case 35669:case 35673:return cv;case 5125:return hv;case 36294:return uv;case 36295:return dv;case 36296:return fv;case 35678:case 36198:case 36298:case 36306:case 35682:return pv;case 35679:case 36299:case 36307:return mv;case 35680:case 36300:case 36308:case 36293:return gv;case 36289:case 36303:case 36311:case 36292:return xv}}function vv(i,t){i.uniform1fv(this.addr,t)}function yv(i,t){let e=dr(t,this.size,2);i.uniform2fv(this.addr,e)}function Mv(i,t){let e=dr(t,this.size,3);i.uniform3fv(this.addr,e)}function bv(i,t){let e=dr(t,this.size,4);i.uniform4fv(this.addr,e)}function Sv(i,t){let e=dr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function wv(i,t){let e=dr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ev(i,t){let e=dr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Tv(i,t){i.uniform1iv(this.addr,t)}function Av(i,t){i.uniform2iv(this.addr,t)}function Rv(i,t){i.uniform3iv(this.addr,t)}function Cv(i,t){i.uniform4iv(this.addr,t)}function Pv(i,t){i.uniform1uiv(this.addr,t)}function Iv(i,t){i.uniform2uiv(this.addr,t)}function Lv(i,t){i.uniform3uiv(this.addr,t)}function Dv(i,t){i.uniform4uiv(this.addr,t)}function Nv(i,t,e){let n=this.cache,s=t.length,r=ic(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=sc(sp):o=ip;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Uv(i,t,e){let n=this.cache,s=t.length,r=ic(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ap,r[o])}function Fv(i,t,e){let n=this.cache,s=t.length,r=ic(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=sc(rp):o=lp;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Ov(i,t,e){let n=this.cache,s=t.length,r=ic(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||op,r[o])}function Bv(i){switch(i){case 5126:return vv;case 35664:return yv;case 35665:return Mv;case 35666:return bv;case 35674:return Sv;case 35675:return wv;case 35676:return Ev;case 5124:case 35670:return Tv;case 35667:case 35671:return Av;case 35668:case 35672:return Rv;case 35669:case 35673:return Cv;case 5125:return Pv;case 36294:return Iv;case 36295:return Lv;case 36296:return Dv;case 35678:case 36198:case 36298:case 36306:case 35682:return Nv;case 35679:case 36299:case 36307:return Uv;case 35680:case 36300:case 36308:case 36293:return Fv;case 36289:case 36303:case 36311:case 36292:return Ov}}var cu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=_v(e.type)}},hu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Bv(e.type)}},uu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},ou=/(\w+)(\])?(\[|\.)?/g;function Hf(i,t){i.seq.push(t),i.map[t.id]=t}function kv(i,t,e){let n=i.name,s=n.length;for(ou.lastIndex=0;;){let r=ou.exec(n),o=ou.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Hf(e,c===void 0?new cu(a,i,t):new hu(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new uu(a),Hf(e,d)),e=d}}}var hr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);kv(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Gf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var zv=37297,Hv=0;function Gv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Vf=new Xt;function Vv(i){oe._getMatrix(Vf,oe.workingColorSpace,i);let t=`mat3( ${Vf.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(i)){case Hr:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return Ht("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Wf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Gv(i.getShaderSource(t),a)}else return r}function Wv(i,t){let e=Vv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Xv={[Nh]:"Linear",[Uh]:"Reinhard",[Fh]:"Cineon",[Oh]:"ACESFilmic",[kh]:"AgX",[xo]:"Neutral",[Bh]:"Custom"};function qv(i,t){let e=Xv[t];return e===void 0?(Ht("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var jl=new L;function Yv(){oe.getLuminanceCoefficients(jl);let i=jl.x.toFixed(4),t=jl.y.toFixed(4),e=jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $v(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Co).join(`
`)}function Zv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Jv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Co(i){return i!==""}function Xf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function qf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Kv=/^[ \t]*#include +<([\w\d./]+)>/gm;function du(i){return i.replace(Kv,jv)}function jv(i,t){let e=jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return du(e)}var Qv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yf(i){return i.replace(Qv,ty)}function ty(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $f(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var ey={[go]:"SHADOWMAP_TYPE_PCF",[ar]:"SHADOWMAP_TYPE_VSM"};function ny(i){return ey[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var iy={[Hi]:"ENVMAP_MODE_REFRACTION"};function sy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":iy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ry={[ul]:"ENVMAP_BLENDING_MULTIPLY",[of]:"ENVMAP_BLENDING_MIX",[af]:"ENVMAP_BLENDING_ADD"};function oy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ry[i.combine]||"ENVMAP_BLENDING_NONE"}function ay(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=ny(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=sy(e),d=oy(e),u=$v(e),f=Zv(r),x=s.createProgram(),_,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Co).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Co).join(`
`),g.length>0&&(g+=`
`)):(_=[$f(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Co).join(`
`),g=[$f(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zn?"#define TONE_MAPPING":"",e.toneMapping!==Zn?jt.tonemapping_pars_fragment:"",e.toneMapping!==Zn?qv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,Wv("linearToOutputTexel",e.outputColorSpace),Yv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Co).join(`
`)),o=du(o),o=Xf(o,e),o=qf(o,e),a=du(a),a=Xf(a,e),a=qf(a,e),o=Yf(o),a=Yf(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===Kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+_+o,E=m+g+a,S=Gf(s,s.VERTEX_SHADER,v),A=Gf(s,s.FRAGMENT_SHADER,E);s.attachShader(x,S),s.attachShader(x,A),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(R){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(x)||"",F=s.getShaderInfoLog(S)||"",U=s.getShaderInfoLog(A)||"",k=N.trim(),G=F.trim(),$=U.trim(),H=!0,tt=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,S,A);else{let X=Wf(s,S,"vertex"),et=Wf(s,A,"fragment");zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+X+`
`+et)}else k!==""?Ht("WebGLProgram: Program Info Log:",k):(G===""||$==="")&&(tt=!1);tt&&(R.diagnostics={runnable:H,programLog:k,vertexShader:{log:G,prefix:_},fragmentShader:{log:$,prefix:g}})}s.deleteShader(S),s.deleteShader(A),p=new hr(s,x),y=Jv(s,x)}let p;this.getUniforms=function(){return p===void 0&&w(this),p};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(x,zv)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Hv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=A,this}var ly=0,fu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new pu(t),e.set(t,n)),n}},pu=class{constructor(t){this.id=ly++,this.code=t,this.usedTimes=0}};function cy(i){return i===Gi||i===wo||i===Eo}function hy(i,t,e,n,s,r){let o=new Wr,a=new fu,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){return l.add(p),p===0?"uv":`uv${p}`}function x(p,y,P,R,N,F){let U=R.fog,k=N.geometry,G=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?R.environment:null,$=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,H=t.get(p.envMap||G,$),tt=u[p.type],X=n.precision;p.precision!==null&&(X=n.getMaxPrecision(p.precision),X!==p.precision&&Ht("WebGLProgram.getParameters:",p.precision,"not supported, using",X,"instead."));let et=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,dt=et!==void 0?et.length:0,wt=0;k.morphAttributes.position!==void 0&&(wt=1),k.morphAttributes.normal!==void 0&&(wt=2),k.morphAttributes.color!==void 0&&(wt=3);let qt,Z,_t,Tt;if(tt){let Mt=jn[tt];qt=Mt.vertexShader,Z=Mt.fragmentShader}else{qt=p.vertexShader,Z=p.fragmentShader;let Mt=a.getVertexShaderStage(p),Jt=a.getFragmentShaderStage(p);a.update(p,Mt,Jt),_t=Mt.id,Tt=Jt.id}let Ut=i.getRenderTarget(),vt=i.state.buffers.depth.getReversed(),Ft=N.isInstancedMesh===!0,Se=N.isBatchedMesh===!0,Ot=!!p.map,Qt=!!p.matcap,he=!!H,Q=he&&H.isPMREMTexture===!0,ht=!!p.aoMap,at=!!p.lightMap,Et=!!p.bumpMap&&p.wireframe===!1,gt=!!p.normalMap,Yt=!!p.displacementMap,Dt=!!p.emissiveMap,ee=!!p.metalnessMap,se=!!p.roughnessMap,fe=p.anisotropy>0,D=p.clearcoat>0,Ne=p.diffuseRoughness>0,ne=p.dispersion>0,ve=p.retroreflectivity>0,lt=p.iridescence>0,Le=p.sheen>0,Bt=p.transmission>0,Wt=fe&&!!p.anisotropyMap,T=D&&!!p.clearcoatMap,M=D&&!!p.clearcoatNormalMap,O=D&&!!p.clearcoatRoughnessMap,nt=Ne&&!!p.diffuseRoughnessMap,j=lt&&!!p.iridescenceMap,ct=lt&&!!p.iridescenceThicknessMap,ft=Le&&!!p.sheenColorMap,J=Le&&!!p.sheenRoughnessMap,K=!!p.specularMap,ut=!!p.specularColorMap,At=!!p.specularIntensityMap,C=Bt&&!!p.transmissionMap,q=Bt&&!!p.thicknessMap,it=!!p.gradientMap,ot=!!p.alphaMap,xt=p.alphaTest>0,yt=!!p.alphaHash,Gt=!!p.extensions,st=Zn;p.toneMapped&&(Ut===null||Ut.isXRRenderTarget===!0)&&(st=i.toneMapping);let Zt=Q?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Lt={shaderID:tt,shaderType:p.type,shaderName:p.name,vertexShader:qt,fragmentShader:Z,defines:p.defines,customVertexShaderID:_t,customFragmentShaderID:Tt,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:X,batching:Se,batchingColor:Se&&N._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&N.instanceColor!==null,instancingMorph:Ft&&N.morphTexture!==null,outputColorSpace:Ut===null?i.outputColorSpace:Ut.isXRRenderTarget===!0?Ut.texture.colorSpace:oe.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Ot,matcap:Qt,envMap:he,envMapMode:he&&H.mapping,envMapPMREM:Q,envMapMaxLod:Q?Zt.length-1:null,envMapSize:Q?Zt[0].width:null,aoMap:ht,lightMap:at,bumpMap:Et,normalMap:gt,displacementMap:Yt,emissiveMap:Dt,normalMapObjectSpace:gt&&p.normalMapType===hf,normalMapTangentSpace:gt&&p.normalMapType===Jl,packedNormalMap:gt&&p.normalMapType===Jl&&cy(p.normalMap.format),metalnessMap:ee,roughnessMap:se,anisotropy:fe,anisotropyMap:Wt,clearcoat:D,clearcoatMap:T,clearcoatNormalMap:M,clearcoatRoughnessMap:O,diffuseRoughness:Ne,diffuseRoughnessMap:nt,dispersion:ne,retroreflection:ve,iridescence:lt,iridescenceMap:j,iridescenceThicknessMap:ct,sheen:Le,sheenColorMap:ft,sheenRoughnessMap:J,specularMap:K,specularColorMap:ut,specularIntensityMap:At,transmission:Bt,transmissionMap:C,thicknessMap:q,gradientMap:it,opaque:p.transparent===!1&&p.blending===lr&&p.alphaToCoverage===!1,alphaMap:ot,alphaTest:xt,alphaHash:yt,combine:p.combine,mapUv:Ot&&f(p.map.channel),aoMapUv:ht&&f(p.aoMap.channel),lightMapUv:at&&f(p.lightMap.channel),bumpMapUv:Et&&f(p.bumpMap.channel),normalMapUv:gt&&f(p.normalMap.channel),displacementMapUv:Yt&&f(p.displacementMap.channel),emissiveMapUv:Dt&&f(p.emissiveMap.channel),metalnessMapUv:ee&&f(p.metalnessMap.channel),roughnessMapUv:se&&f(p.roughnessMap.channel),anisotropyMapUv:Wt&&f(p.anisotropyMap.channel),clearcoatMapUv:T&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(p.sheenRoughnessMap.channel),specularMapUv:K&&f(p.specularMap.channel),specularColorMapUv:ut&&f(p.specularColorMap.channel),specularIntensityMapUv:At&&f(p.specularIntensityMap.channel),transmissionMapUv:C&&f(p.transmissionMap.channel),thicknessMapUv:q&&f(p.thicknessMap.channel),alphaMapUv:ot&&f(p.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(gt||fe),vertexNormals:!!k.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!k.attributes.uv&&(Ot||ot),fog:!!U,useFog:p.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||k.attributes.normal===void 0&&gt===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:vt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:wt,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(Mt=>Mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:st,decodeVideoTexture:Ot&&p.map.isVideoTexture===!0&&oe.getTransfer(p.map.colorSpace)===me,decodeVideoTextureEmissive:Dt&&p.emissiveMap.isVideoTexture===!0&&oe.getTransfer(p.emissiveMap.colorSpace)===me,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===sn,flipSided:p.side===We,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Gt&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&p.extensions.multiDraw===!0||Se)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Lt.vertexUv1s=l.has(1),Lt.vertexUv2s=l.has(2),Lt.vertexUv3s=l.has(3),l.clear(),Lt}function _(p){let y=[];if(p.shaderID?y.push(p.shaderID):(y.push(p.customVertexShaderID),y.push(p.customFragmentShaderID)),p.defines!==void 0)for(let P in p.defines)y.push(P),y.push(p.defines[P]);return p.isRawShaderMaterial===!1&&(g(y,p),m(y,p)),y.push(p.customProgramCacheKey),y.join()}function g(p,y){p.push(y.precision),p.push(y.outputColorSpace),p.push(y.envMapMode),p.push(y.envMapPMREM),p.push(y.envMapMaxLod),p.push(y.envMapSize),p.push(y.mapUv),p.push(y.alphaMapUv),p.push(y.lightMapUv),p.push(y.aoMapUv),p.push(y.bumpMapUv),p.push(y.normalMapUv),p.push(y.displacementMapUv),p.push(y.emissiveMapUv),p.push(y.metalnessMapUv),p.push(y.roughnessMapUv),p.push(y.anisotropyMapUv),p.push(y.clearcoatMapUv),p.push(y.clearcoatNormalMapUv),p.push(y.clearcoatRoughnessMapUv),p.push(y.diffuseRoughnessMapUv),p.push(y.iridescenceMapUv),p.push(y.iridescenceThicknessMapUv),p.push(y.sheenColorMapUv),p.push(y.sheenRoughnessMapUv),p.push(y.specularMapUv),p.push(y.specularColorMapUv),p.push(y.specularIntensityMapUv),p.push(y.transmissionMapUv),p.push(y.thicknessMapUv),p.push(y.combine),p.push(y.fogExp2),p.push(y.sizeAttenuation),p.push(y.morphTargetsCount),p.push(y.numSunLights),p.push(y.numDirLights),p.push(y.numPointLights),p.push(y.numSpotLights),p.push(y.numSpotLightMaps),p.push(y.numHemiLights),p.push(y.numRectAreaLights),p.push(y.numSunLightShadows),p.push(y.numDirLightShadows),p.push(y.numPointLightShadows),p.push(y.numSpotLightShadows),p.push(y.numSpotLightShadowsWithMaps),p.push(y.numLightProbeGrids),p.push(y.shadowMapType),p.push(y.toneMapping),p.push(y.numClippingPlanes),p.push(y.numClipIntersection),p.push(y.depthPacking)}function m(p,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function v(p){let y=u[p.type],P;if(y){let R=jn[y];P=Cf.clone(R.uniforms)}else P=p.uniforms;return P}function E(p,y){let P=h.get(y);return P!==void 0?++P.usedTimes:(P=new ay(i,y,p,s),c.push(P),h.set(y,P)),P}function S(p){if(--p.usedTimes===0){let y=c.indexOf(p);c[y]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function A(p){a.remove(p)}function w(){a.dispose()}return{getParameters:x,getProgramCacheKey:_,getUniforms:v,acquireProgram:E,releaseProgram:S,releaseShaderCache:A,programs:c,dispose:w}}function uy(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function dy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Zf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Jf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,x,_,g,m){let v=i[t];return v===void 0?(v={id:u.id,object:u,geometry:f,material:x,materialVariant:o(u),groupOrder:_,renderOrder:u.renderOrder,z:g,group:m},i[t]=v):(v.id=u.id,v.object=u,v.geometry=f,v.material=x,v.materialVariant=o(u),v.groupOrder=_,v.renderOrder=u.renderOrder,v.z=g,v.group=m),t++,v}function l(u,f,x,_,g,m,v){v.reversedDepth===!0&&(g=-g);let E=a(u,f,x,_,g,m);x.transmission>0?n.push(E):x.transparent===!0?s.push(E):e.push(E)}function c(u,f,x,_,g,m){let v=a(u,f,x,_,g,m);x.transmission>0?n.unshift(v):x.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,f){e.length>1&&e.sort(u||dy),n.length>1&&n.sort(f||Zf),s.length>1&&s.sort(f||Zf)}function d(){for(let u=t,f=i.length;u<f;u++){let x=i[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function fy(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Jf,i.set(n,[o])):s>=r.length?(o=new Jf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function py(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new It};break;case"SpotLight":e={position:new L,direction:new L,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function my(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var gy=0;function xy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function _y(i){let t=new py,e=my(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new L,r=new le,o=new le;function a(c){let h=0,d=0,u=0,f=0,x=0,_=0,g=0,m=0,v=0,E=0,S=0,A=0,w=0,p=0,y=0,P=0;c.sort(xy);for(let N=0,F=c.length;N<F;N++){let U=c[N],k=U.color,G=U.intensity,$=U.distance,H=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Gi?H=U.shadow.map.texture:H=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=k.r*G,d+=k.g*G,u+=k.b*G;else if(U.isSunLight){let tt=t.get(U);if(tt.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let X=U.shadow,et=e.get(U);et.shadowIntensity=X.intensity,et.shadowBias=X.bias,et.shadowNormalBias=X.normalBias,et.shadowRadius=X.radius,et.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[x]=et,n.sunShadowMap[x]=H;let dt=X.getViewportCount();for(let wt=0;wt<dt;wt++)n.sunShadowMatrix[_+wt]=X.getMatrix(wt),n.sunShadowCascade[_+wt]=X._cascadeData[wt];_+=dt,x++}n.sun[f]=tt,f++}else if(U.isDirectionalLight){let tt=t.get(U);if(tt.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let X=U.shadow,et=e.get(U);et.shadowIntensity=X.intensity,et.shadowBias=X.bias,et.shadowNormalBias=X.normalBias,et.shadowRadius=X.radius,et.shadowMapSize=X.mapSize,n.directionalShadow[g]=et,n.directionalShadowMap[g]=H,n.directionalShadowMatrix[g]=U.shadow.matrix,A++}n.directional[g]=tt,g++}else if(U.isSpotLight){let tt=t.get(U);tt.position.setFromMatrixPosition(U.matrixWorld),tt.color.copy(k).multiplyScalar(G),tt.distance=$,tt.coneCos=Math.cos(U.angle),tt.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),tt.decay=U.decay,n.spot[v]=tt;let X=U.shadow;if(U.map&&(n.spotLightMap[y]=U.map,y++,X.updateMatrices(U),U.castShadow&&P++),n.spotLightMatrix[v]=X.matrix,U.castShadow){let et=e.get(U);et.shadowIntensity=X.intensity,et.shadowBias=X.bias,et.shadowNormalBias=X.normalBias,et.shadowRadius=X.radius,et.shadowMapSize=X.mapSize,n.spotShadow[v]=et,n.spotShadowMap[v]=H,p++}v++}else if(U.isRectAreaLight){let tt=t.get(U);tt.color.copy(k).multiplyScalar(G),tt.halfWidth.set(U.width*.5,0,0),tt.halfHeight.set(0,U.height*.5,0),n.rectArea[E]=tt,E++}else if(U.isPointLight){let tt=t.get(U);if(tt.color.copy(U.color).multiplyScalar(U.intensity),tt.distance=U.distance,tt.decay=U.decay,U.castShadow){let X=U.shadow,et=e.get(U);et.shadowIntensity=X.intensity,et.shadowBias=X.bias,et.shadowNormalBias=X.normalBias,et.shadowRadius=X.radius,et.shadowMapSize=X.mapSize,et.shadowCameraNear=X.camera.near,et.shadowCameraFar=X.camera.far,n.pointShadow[m]=et,n.pointShadowMap[m]=H,n.pointShadowMatrix[m]=U.shadow.matrix,w++}n.point[m]=tt,m++}else if(U.isHemisphereLight){let tt=t.get(U);tt.skyColor.copy(U.color).multiplyScalar(G),tt.groundColor.copy(U.groundColor).multiplyScalar(G),n.hemi[S]=tt,S++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let R=n.hash;(R.sunLength!==f||R.directionalLength!==g||R.pointLength!==m||R.spotLength!==v||R.rectAreaLength!==E||R.hemiLength!==S||R.numSunShadows!==x||R.numDirectionalShadows!==A||R.numPointShadows!==w||R.numSpotShadows!==p||R.numSpotMaps!==y)&&(n.sun.length=f,n.directional.length=g,n.spot.length=v,n.rectArea.length=E,n.point.length=m,n.hemi.length=S,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+y-P,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=P,R.sunLength=f,R.directionalLength=g,R.pointLength=m,R.spotLength=v,R.rectAreaLength=E,R.hemiLength=S,R.numSunShadows=x,R.numDirectionalShadows=A,R.numPointShadows=w,R.numSpotShadows=p,R.numSpotMaps=y,n.version=gy++)}function l(c,h){let d=0,u=0,f=0,x=0,_=0,g=0,m=h.matrixWorldInverse;for(let v=0,E=c.length;v<E;v++){let S=c[v];if(S.isSunLight){let A=n.sun[d];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(m),d++}else if(S.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),u++}else if(S.isSpotLight){let A=n.spot[x];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),x++}else if(S.isRectAreaLight){let A=n.rectArea[_];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),A.halfWidth.set(S.width*.5,0,0),A.halfHeight.set(0,S.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),_++}else if(S.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){let A=n.hemi[g];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function Kf(i){let t=new _y(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function vy(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Kf(i),t.set(s,[a])):r>=o.length?(a=new Kf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var yy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,My=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,by=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],Sy=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],jf=new le,Ro=new L,au=new L;function wy(i,t,e){let n=new Ui,s=new rt,r=new rt,o=new xe,a=new Ka,l=new ja,c={},h=e.maxTextureSize,d={[zi]:We,[We]:zi,[sn]:sn},u=new Pe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:yy,fragmentShader:My}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let x=new be;x.setAttribute("position",new Te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ce(x,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=go;let m=this.type;this.render=function(w,p,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===zd&&(Ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=go);let P=i.getRenderTarget(),R=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),F=i.state;F.setBlending(ys),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let U=m!==this.type;U&&p.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(G=>G.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,G=w.length;k<G;k++){let $=w[k],H=$.shadow;if(H===void 0){Ht("WebGLShadowMap:",$,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let tt=H.getFrameExtents();s.multiply(tt),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,H.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=X,H.map===null||U===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===ar){if($.isPointLight){Ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new en(s.x,s.y,{format:Gi,type:_n,minFilter:Ve,magFilter:Ve,generateMipmaps:!1}),H.map.texture.name=$.name+".shadowMap",H.map.depthTexture=new pi(s.x,s.y,xn),H.map.depthTexture.name=$.name+".shadowMapDepth",H.map.depthTexture.format=qn,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ce,H.map.depthTexture.magFilter=Ce}else $.isPointLight?(H.map=new Po(s.x),H.map.depthTexture=new jr(s.x,Bn)):(H.map=new en(s.x,s.y),H.map.depthTexture=new pi(s.x,s.y,Bn)),H.map.depthTexture.name=$.name+".shadowMap",H.map.depthTexture.format=qn,this.type===go?(H.map.depthTexture.compareFunction=X?Zh:$h,H.map.depthTexture.minFilter=Ve,H.map.depthTexture.magFilter=Ve):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ce,H.map.depthTexture.magFilter=Ce);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let et=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();$.isPointLight!==!0&&H.updateMatrices($,y);let dt=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:y.layers;for(let wt=0;wt<et;wt++){let qt=H.getCamera(wt);if($.isPointLight){let Z=H.camera,_t=H.matrix,Tt=$.distance||Z.far;Tt!==Z.far&&(Z.far=Tt,Z.updateProjectionMatrix()),Ro.setFromMatrixPosition($.matrixWorld),Z.position.copy(Ro),au.copy(Z.position),au.add(by[wt]),Z.up.copy(Sy[wt]),Z.lookAt(au),Z.updateMatrixWorld(),_t.makeTranslation(-Ro.x,-Ro.y,-Ro.z),jf.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),H._frustum.setFromProjectionMatrix(jf,Z.coordinateSystem,Z.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,wt),i.clear();else{wt===0&&(i.setRenderTarget(H.map),i.clear());let Z=H.getViewport(wt);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),F.viewport(o)}n=H.getFrustum(wt),S(p,y,qt,$,dt,this.type)}H.isPointLightShadow!==!0&&this.type===ar&&v(H,y),H.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(P,R,N)};function v(w,p){let y=t.update(_);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new en(s.x,s.y,{format:Gi,type:_n}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(p,null,y,u,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(p,null,y,f,_,null)}function E(w,p,y,P){let R=null,N=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(N!==void 0)R=N;else if(R=y.isPointLight===!0?l:a,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let F=R.uuid,U=p.uuid,k=c[F];k===void 0&&(k={},c[F]=k);let G=k[U];G===void 0&&(G=R.clone(),k[U]=G,p.addEventListener("dispose",A)),R=G}if(R.visible=p.visible,R.wireframe=p.wireframe,P===ar?R.side=p.shadowSide!==null?p.shadowSide:p.side:R.side=p.shadowSide!==null?p.shadowSide:d[p.side],R.alphaMap=p.alphaMap,R.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,R.map=p.map,R.clipShadows=p.clipShadows,R.clippingPlanes=p.clippingPlanes,R.clipIntersection=p.clipIntersection,R.displacementMap=p.displacementMap,R.displacementScale=p.displacementScale,R.displacementBias=p.displacementBias,R.wireframeLinewidth=p.wireframeLinewidth,R.linewidth=p.linewidth,y.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=i.properties.get(R);F.light=y}return R}function S(w,p,y,P,R,N){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&N===ar)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);let k=t.update(w),G=w.material;if(Array.isArray(G)){let $=k.groups;for(let H=0,tt=$.length;H<tt;H++){let X=$[H],et=G[X.materialIndex];if(et&&et.visible){let dt=E(w,et,P,N);w.onBeforeShadow(i,w,p,y,k,dt,X),i.renderBufferDirect(y,null,k,dt,w,X),w.onAfterShadow(i,w,p,y,k,dt,X)}}}else if(G.visible){let $=E(w,G,P,N);w.onBeforeShadow(i,w,p,y,k,$,null),i.renderBufferDirect(y,null,k,$,w,null),w.onAfterShadow(i,w,p,y,k,$,null)}}let U=w.children;for(let k=0,G=U.length;k<G;k++)S(U[k],p,y,P,R,N)}function A(w){w.target.removeEventListener("dispose",A);for(let y in c){let P=c[y],R=w.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function Ey(i,t){function e(){let C=!1,q=new xe,it=null,ot=new xe(0,0,0,0);return{setMask:function(xt){it!==xt&&!C&&(i.colorMask(xt,xt,xt,xt),it=xt)},setLocked:function(xt){C=xt},setClear:function(xt,yt,Gt,st,Zt){Zt===!0&&(xt*=st,yt*=st,Gt*=st),q.set(xt,yt,Gt,st),ot.equals(q)===!1&&(i.clearColor(xt,yt,Gt,st),ot.copy(q))},reset:function(){C=!1,it=null,ot.set(-1,0,0,0)}}}function n(){let C=!1,q=!1,it=null,ot=null,xt=null;return{setReversed:function(yt){if(q!==yt){let Gt=t.get("EXT_clip_control");yt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),q=yt;let st=xt;xt=null,this.setClear(st)}},getReversed:function(){return q},setTest:function(yt){yt?vt(i.DEPTH_TEST):Ft(i.DEPTH_TEST)},setMask:function(yt){it!==yt&&!C&&(i.depthMask(yt),it=yt)},setFunc:function(yt){if(q&&(yt=Mf[yt]),ot!==yt){switch(yt){case Pa:i.depthFunc(i.NEVER);break;case Ia:i.depthFunc(i.ALWAYS);break;case La:i.depthFunc(i.LESS);break;case $s:i.depthFunc(i.LEQUAL);break;case Da:i.depthFunc(i.EQUAL);break;case Na:i.depthFunc(i.GEQUAL);break;case Ua:i.depthFunc(i.GREATER);break;case Fa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ot=yt}},setLocked:function(yt){C=yt},setClear:function(yt){xt!==yt&&(xt=yt,q&&(yt=1-yt),i.clearDepth(yt))},reset:function(){C=!1,it=null,ot=null,xt=null,q=!1}}}function s(){let C=!1,q=null,it=null,ot=null,xt=null,yt=null,Gt=null,st=null,Zt=null;return{setTest:function(Lt){C||(Lt?vt(i.STENCIL_TEST):Ft(i.STENCIL_TEST))},setMask:function(Lt){q!==Lt&&!C&&(i.stencilMask(Lt),q=Lt)},setFunc:function(Lt,Mt,Jt){(it!==Lt||ot!==Mt||xt!==Jt)&&(i.stencilFunc(Lt,Mt,Jt),it=Lt,ot=Mt,xt=Jt)},setOp:function(Lt,Mt,Jt){(yt!==Lt||Gt!==Mt||st!==Jt)&&(i.stencilOp(Lt,Mt,Jt),yt=Lt,Gt=Mt,st=Jt)},setLocked:function(Lt){C=Lt},setClear:function(Lt){Zt!==Lt&&(i.clearStencil(Lt),Zt=Lt)},reset:function(){C=!1,q=null,it=null,ot=null,xt=null,yt=null,Gt=null,st=null,Zt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,x=[],_=null,g=!1,m=null,v=null,E=null,S=null,A=null,w=null,p=null,y=new It(0,0,0),P=0,R=!1,N=null,F=null,U=null,k=null,G=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,tt=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(X)[1]),H=tt>=1):X.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),H=tt>=2);let et=null,dt={},wt=i.getParameter(i.SCISSOR_BOX),qt=i.getParameter(i.VIEWPORT),Z=new xe().fromArray(wt),_t=new xe().fromArray(qt);function Tt(C,q,it,ot){let xt=new Uint8Array(4),yt=i.createTexture();i.bindTexture(C,yt),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<it;Gt++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(q,0,i.RGBA,1,1,ot,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(q+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return yt}let Ut={};Ut[i.TEXTURE_2D]=Tt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ut[i.TEXTURE_CUBE_MAP]=Tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ut[i.TEXTURE_2D_ARRAY]=Tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ut[i.TEXTURE_3D]=Tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),vt(i.DEPTH_TEST),o.setFunc($s),gt(!1),Yt(Ch),vt(i.CULL_FACE),at(ys);function vt(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function Ft(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function Se(C,q){return C===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===q&&u[i.READ_FRAMEBUFFER]===q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,q),u[i.DRAW_FRAMEBUFFER]=q,u[i.READ_FRAMEBUFFER]=q,!0):u[C]===q?!1:(i.bindFramebuffer(C,q),u[C]=q,!0)}function Ot(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),u[C]||null}function Qt(C,q){let it=x,ot=!1;if(C){it=f.get(q),it===void 0&&(it=[],f.set(q,it));let xt=C.textures;if(it.length!==xt.length||it[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,Gt=xt.length;yt<Gt;yt++)it[yt]=i.COLOR_ATTACHMENT0+yt;it.length=xt.length,ot=!0}}else it[0]!==i.BACK&&(it[0]=i.BACK,ot=!0);ot&&i.drawBuffers(it)}function he(C){return _!==C?(i.useProgram(C),_=C,!0):!1}let Q={[Ms]:i.FUNC_ADD,[Gd]:i.FUNC_SUBTRACT,[Vd]:i.FUNC_REVERSE_SUBTRACT};Q[Wd]=i.MIN,Q[Xd]=i.MAX;let ht={[qd]:i.ZERO,[Yd]:i.ONE,[$d]:i.SRC_COLOR,[Lh]:i.SRC_ALPHA,[tf]:i.SRC_ALPHA_SATURATE,[jd]:i.DST_COLOR,[Jd]:i.DST_ALPHA,[Zd]:i.ONE_MINUS_SRC_COLOR,[Dh]:i.ONE_MINUS_SRC_ALPHA,[Qd]:i.ONE_MINUS_DST_COLOR,[Kd]:i.ONE_MINUS_DST_ALPHA,[ef]:i.CONSTANT_COLOR,[nf]:i.ONE_MINUS_CONSTANT_COLOR,[sf]:i.CONSTANT_ALPHA,[rf]:i.ONE_MINUS_CONSTANT_ALPHA};function at(C,q,it,ot,xt,yt,Gt,st,Zt,Lt){if(C===ys){g===!0&&(Ft(i.BLEND),g=!1);return}if(g===!1&&(vt(i.BLEND),g=!0),C!==Hd){if(C!==m||Lt!==R){if((v!==Ms||A!==Ms)&&(i.blendEquation(i.FUNC_ADD),v=Ms,A=Ms),Lt)switch(C){case lr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _i:i.blendFunc(i.ONE,i.ONE);break;case Ph:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ih:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:zt("WebGLState: Invalid blending: ",C);break}else switch(C){case lr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _i:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ph:zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ih:zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:zt("WebGLState: Invalid blending: ",C);break}E=null,S=null,w=null,p=null,y.set(0,0,0),P=0,m=C,R=Lt}return}xt=xt||q,yt=yt||it,Gt=Gt||ot,(q!==v||xt!==A)&&(i.blendEquationSeparate(Q[q],Q[xt]),v=q,A=xt),(it!==E||ot!==S||yt!==w||Gt!==p)&&(i.blendFuncSeparate(ht[it],ht[ot],ht[yt],ht[Gt]),E=it,S=ot,w=yt,p=Gt),(st.equals(y)===!1||Zt!==P)&&(i.blendColor(st.r,st.g,st.b,Zt),y.copy(st),P=Zt),m=C,R=!1}function Et(C,q){C.side===sn?Ft(i.CULL_FACE):vt(i.CULL_FACE);let it=C.side===We;q&&(it=!it),gt(it),C.blending===lr&&C.transparent===!1?at(ys):at(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),o.setFunc(C.depthFunc),o.setTest(C.depthTest),o.setMask(C.depthWrite),r.setMask(C.colorWrite);let ot=C.stencilWrite;a.setTest(ot),ot&&(a.setMask(C.stencilWriteMask),a.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),a.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),ee(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?vt(i.SAMPLE_ALPHA_TO_COVERAGE):Ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function gt(C){N!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),N=C)}function Yt(C){C!==Bd?(vt(i.CULL_FACE),C!==F&&(C===Ch?i.cullFace(i.BACK):C===kd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ft(i.CULL_FACE),F=C}function Dt(C){C!==U&&(H&&i.lineWidth(C),U=C)}function ee(C,q,it){C?(vt(i.POLYGON_OFFSET_FILL),(k!==q||G!==it)&&(k=q,G=it,o.getReversed()&&(q=-q,it=-it),i.polygonOffset(q,it))):Ft(i.POLYGON_OFFSET_FILL)}function se(C){C?vt(i.SCISSOR_TEST):Ft(i.SCISSOR_TEST)}function fe(C){C===void 0&&(C=i.TEXTURE0+$-1),et!==C&&(i.activeTexture(C),et=C)}function D(C,q,it){it===void 0&&(et===null?it=i.TEXTURE0+$-1:it=et);let ot=dt[it];ot===void 0&&(ot={type:void 0,texture:void 0},dt[it]=ot),(ot.type!==C||ot.texture!==q)&&(et!==it&&(i.activeTexture(it),et=it),i.bindTexture(C,q||Ut[C]),ot.type=C,ot.texture=q)}function Ne(){let C=dt[et];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function ne(){try{i.compressedTexImage2D(...arguments)}catch(C){zt("WebGLState:",C)}}function ve(){try{i.compressedTexImage3D(...arguments)}catch(C){zt("WebGLState:",C)}}function lt(){try{i.texSubImage2D(...arguments)}catch(C){zt("WebGLState:",C)}}function Le(){try{i.texSubImage3D(...arguments)}catch(C){zt("WebGLState:",C)}}function Bt(){try{i.compressedTexSubImage2D(...arguments)}catch(C){zt("WebGLState:",C)}}function Wt(){try{i.compressedTexSubImage3D(...arguments)}catch(C){zt("WebGLState:",C)}}function T(){try{i.texStorage2D(...arguments)}catch(C){zt("WebGLState:",C)}}function M(){try{i.texStorage3D(...arguments)}catch(C){zt("WebGLState:",C)}}function O(){try{i.texImage2D(...arguments)}catch(C){zt("WebGLState:",C)}}function nt(){try{i.texImage3D(...arguments)}catch(C){zt("WebGLState:",C)}}function j(C){return d[C]!==void 0?d[C]:i.getParameter(C)}function ct(C,q){d[C]!==q&&(i.pixelStorei(C,q),d[C]=q)}function ft(C){Z.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),Z.copy(C))}function J(C){_t.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),_t.copy(C))}function K(C,q){let it=c.get(q);it===void 0&&(it=new WeakMap,c.set(q,it));let ot=it.get(C);ot===void 0&&(ot=i.getUniformBlockIndex(q,C.name),i.uniformBlockBinding(q,ot,ot),it.set(C,ot))}function ut(C,q,it){let xt=c.get(q).get(C);l[xt]!==it&&(i.bindBufferBase(i.UNIFORM_BUFFER,xt,it),l[xt]=it)}function At(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},et=null,dt={},u={},l={},f=new WeakMap,x=[],_=null,g=!1,m=null,v=null,E=null,S=null,A=null,w=null,p=null,y=new It(0,0,0),P=0,R=!1,N=null,F=null,U=null,k=null,G=null,Z.set(0,0,i.canvas.width,i.canvas.height),_t.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:vt,disable:Ft,bindFramebuffer:Se,getBoundFramebuffer:Ot,drawBuffers:Qt,useProgram:he,setBlending:at,setMaterial:Et,setFlipSided:gt,setCullFace:Yt,setLineWidth:Dt,setPolygonOffset:ee,setScissorTest:se,activeTexture:fe,bindTexture:D,unbindTexture:Ne,compressedTexImage2D:ne,compressedTexImage3D:ve,texImage2D:O,texImage3D:nt,pixelStorei:ct,getParameter:j,updateUBOMapping:K,uniformBlockBinding:ut,texStorage2D:T,texStorage3D:M,texSubImage2D:lt,texSubImage3D:Le,compressedTexSubImage2D:Bt,compressedTexSubImage3D:Wt,scissor:ft,viewport:J,reset:At}}function Ty(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,h=new WeakMap,d=new Set,u,f=new WeakMap,x=new Set,_=new FinalizationRegistry(T=>x.delete(T)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,M){return g?new OffscreenCanvas(T,M):Gr("canvas")}function v(T,M,O){let nt=1,j=Wt(T);if((j.width>O||j.height>O)&&(nt=O/Math.max(j.width,j.height)),nt<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let ct=Math.floor(nt*j.width),ft=Math.floor(nt*j.height);u===void 0&&(u=m(ct,ft));let J=M?m(ct,ft):u;return J.width=ct,J.height=ft,J.getContext("2d").drawImage(T,0,0,ct,ft),Ht("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ct+"x"+ft+")."),J}else return"data"in T&&Ht("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),T;return T}function E(T){return T.type===xn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function S(T){i.generateMipmap(T)}function A(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(T,M,O,nt,j,ct=!1){if(T!==null){if(i[T]!==void 0)return i[T];Ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ft;nt&&(ft=t.get("EXT_texture_norm16"),ft||Ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=M;if(M===i.RED&&(O===i.FLOAT&&(J=i.R32F),O===i.HALF_FLOAT&&(J=i.R16F),O===i.UNSIGNED_BYTE&&(J=i.R8),O===i.UNSIGNED_SHORT&&ft&&(J=ft.R16_EXT),O===i.SHORT&&ft&&(J=ft.R16_SNORM_EXT)),M===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(J=i.R8UI),O===i.UNSIGNED_SHORT&&(J=i.R16UI),O===i.UNSIGNED_INT&&(J=i.R32UI),O===i.BYTE&&(J=i.R8I),O===i.SHORT&&(J=i.R16I),O===i.INT&&(J=i.R32I)),M===i.RG&&(O===i.FLOAT&&(J=i.RG32F),O===i.HALF_FLOAT&&(J=i.RG16F),O===i.UNSIGNED_BYTE&&(J=i.RG8),O===i.UNSIGNED_SHORT&&ft&&(J=ft.RG16_EXT),O===i.SHORT&&ft&&(J=ft.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(J=i.RG8UI),O===i.UNSIGNED_SHORT&&(J=i.RG16UI),O===i.UNSIGNED_INT&&(J=i.RG32UI),O===i.BYTE&&(J=i.RG8I),O===i.SHORT&&(J=i.RG16I),O===i.INT&&(J=i.RG32I)),M===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(J=i.RGB8UI),O===i.UNSIGNED_SHORT&&(J=i.RGB16UI),O===i.UNSIGNED_INT&&(J=i.RGB32UI),O===i.BYTE&&(J=i.RGB8I),O===i.SHORT&&(J=i.RGB16I),O===i.INT&&(J=i.RGB32I)),M===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),O===i.UNSIGNED_INT&&(J=i.RGBA32UI),O===i.BYTE&&(J=i.RGBA8I),O===i.SHORT&&(J=i.RGBA16I),O===i.INT&&(J=i.RGBA32I)),M===i.RGB&&(O===i.UNSIGNED_SHORT&&ft&&(J=ft.RGB16_EXT),O===i.SHORT&&ft&&(J=ft.RGB16_SNORM_EXT),O===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),M===i.RGBA){let K=ct?Hr:oe.getTransfer(j);O===i.FLOAT&&(J=i.RGBA32F),O===i.HALF_FLOAT&&(J=i.RGBA16F),O===i.UNSIGNED_BYTE&&(J=K===me?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT&&ft&&(J=ft.RGBA16_EXT),O===i.SHORT&&ft&&(J=ft.RGBA16_SNORM_EXT),O===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function p(T,M){let O;return T?M===null||M===Bn||M===bs?O=i.DEPTH24_STENCIL8:M===xn?O=i.DEPTH32F_STENCIL8:M===cr&&(O=i.DEPTH24_STENCIL8,Ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Bn||M===bs?O=i.DEPTH_COMPONENT24:M===xn?O=i.DEPTH_COMPONENT32F:M===cr&&(O=i.DEPTH_COMPONENT16),O}function y(T,M){return E(T)===!0||T.isFramebufferTexture&&T.minFilter!==Ce&&T.minFilter!==Ve?Math.log2(Math.max(M.width,M.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?M.mipmaps.length:1}function P(T){let M=new WeakRef(T);n.get(T).__ref=M,x.add(M),_.register(T,M,M)}function R(T){let M=n.get(T).__ref;M!==void 0&&(x.delete(M),_.unregister(M))}function N(T){U(T.target)}function F(T){k(T.target)}function U(T){T.removeEventListener("dispose",N),R(T),$(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&d.delete(T)}function k(T){T.removeEventListener("dispose",F),R(T),tt(T)}function G(){for(let T of x){let M=T.deref();M!==void 0&&(M.isRenderTarget===!0?k(M):U(M))}x.clear(),d.clear()}function $(T){let M=n.get(T);if(M.__webglInit===void 0)return;let O=T.source,nt=f.get(O);if(nt){let j=nt[M.__cacheKey];j.usedTimes--,j.usedTimes===0&&H(T),Object.keys(nt).length===0&&f.delete(O)}n.remove(T)}function H(T){let M=n.get(T);i.deleteTexture(M.__webglTexture);let O=T.source,nt=f.get(O);delete nt[M.__cacheKey],o.memory.textures--}function tt(T){let M=n.get(T);M.__depthDisposeCallback&&M.__depthDisposeCallback();let O=T.depthTexture;if(O&&O.renderTarget===T&&U(O),T.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(M.__webglFramebuffer[j]))for(let ct=0;ct<M.__webglFramebuffer[j].length;ct++)i.deleteFramebuffer(M.__webglFramebuffer[j][ct]);else i.deleteFramebuffer(M.__webglFramebuffer[j]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[j])}else{if(Array.isArray(M.__webglFramebuffer))for(let j=0;j<M.__webglFramebuffer.length;j++)i.deleteFramebuffer(M.__webglFramebuffer[j]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let j=0;j<M.__webglColorRenderbuffer.length;j++)M.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[j]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let nt=T.textures;for(let j=0,ct=nt.length;j<ct;j++){let ft=n.get(nt[j]);ft.__webglTexture&&(i.deleteTexture(ft.__webglTexture),o.memory.textures--),n.remove(nt[j])}n.remove(T)}let X=0;function et(){X=0}function dt(){return X}function wt(T){X=T}function qt(){let T=X;return T>=s.maxTextures&&Ht("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,T}function Z(T){let M=[];return M.push(T.wrapS),M.push(T.wrapT),M.push(T.wrapR||0),M.push(T.magFilter),M.push(T.minFilter),M.push(T.anisotropy),M.push(T.internalFormat),M.push(T.format),M.push(T.type),M.push(T.generateMipmaps),M.push(T.mipmapsAutoUpdate),M.push(T.premultiplyAlpha),M.push(T.flipY),M.push(T.unpackAlignment),M.push(T.colorSpace),M.join()}function _t(T,M){let O=n.get(T);if(T.isVideoTexture&&Le(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&O.__version!==T.version){let nt=T.image;if(nt===null)Ht("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Ht("WebGLRenderer: Texture marked for update but image is incomplete");else{at(O,T,M);return}}else T.isExternalTexture&&(O.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+M)}function Tt(T,M){let O=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){at(O,T,M);return}else T.isExternalTexture&&(O.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+M)}function Ut(T,M){let O=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){at(O,T,M);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+M)}function vt(T,M){let O=n.get(T);if(T.version>0&&O.__version!==T.version){Et(O,T,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+M)}let Ft={[Zs]:i.REPEAT,[Wn]:i.CLAMP_TO_EDGE,[Oa]:i.MIRRORED_REPEAT},Se={[Ce]:i.NEAREST,[dl]:i.NEAREST_MIPMAP_NEAREST,[Hh]:i.NEAREST_MIPMAP_LINEAR,[Ve]:i.LINEAR,[lf]:i.LINEAR_MIPMAP_NEAREST,[yi]:i.LINEAR_MIPMAP_LINEAR},Ot={[df]:i.NEVER,[Jh]:i.ALWAYS,[ff]:i.LESS,[$h]:i.LEQUAL,[pf]:i.EQUAL,[Zh]:i.GEQUAL,[mf]:i.GREATER,[gf]:i.NOTEQUAL};function Qt(T,M){let O=M.magFilter,nt=M.minFilter;if(M.type===xn&&M.format!==qn&&M.format!==Jn&&t.has("OES_texture_float_linear")===!1&&((O!==Ce||nt!==Ce&&nt!==dl)&&Xn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=Ce,nt=nt!==Ce&&nt!==Ve&&M.mipmaps.length>0?dl:Ce),i.texParameteri(T,i.TEXTURE_WRAP_S,Ft[M.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Ft[M.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Ft[M.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Se[O]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Se[nt]),M.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Ot[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Ce||M.minFilter!==Hh&&M.minFilter!==yi||M.type===xn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function he(T,M){let O=!1;T.__webglInit===void 0&&(T.__webglInit=!0,M.addEventListener("dispose",N),P(M));let nt=M.source,j=f.get(nt);j===void 0&&(j={},f.set(nt,j));let ct=Z(M);if(ct!==T.__cacheKey){j[ct]===void 0&&(j[ct]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,O=!0),j[ct].usedTimes++;let ft=j[T.__cacheKey];ft!==void 0&&(j[T.__cacheKey].usedTimes--,ft.usedTimes===0&&H(M)),T.__cacheKey=ct,T.__webglTexture=j[ct].texture}return O}function Q(T,M,O){return Math.floor(Math.floor(T/O)/M)}function ht(T,M,O,nt){let ct=T.updateRanges;if(ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,O,nt,M.data);else{ct.sort((At,C)=>At.start-C.start);let ft=0;for(let At=1;At<ct.length;At++){let C=ct[ft],q=ct[At],it=C.start+C.count,ot=Q(q.start,M.width,4),xt=Q(C.start,M.width,4);q.start<=it+1&&ot===xt&&Q(q.start+q.count-1,M.width,4)===ot?C.count=Math.max(C.count,q.start+q.count-C.start):(++ft,ct[ft]=q)}ct.length=ft+1;let J=e.getParameter(i.UNPACK_ROW_LENGTH),K=e.getParameter(i.UNPACK_SKIP_PIXELS),ut=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let At=0,C=ct.length;At<C;At++){let q=ct[At],it=Math.floor(q.start/4),ot=Math.ceil(q.count/4),xt=it%M.width,yt=Math.floor(it/M.width),Gt=ot,st=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(i.UNPACK_SKIP_ROWS,yt),e.texSubImage2D(i.TEXTURE_2D,0,xt,yt,Gt,st,O,nt,M.data)}T.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i.UNPACK_SKIP_ROWS,ut)}}function at(T,M,O){let nt=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(nt=i.TEXTURE_3D);let j=he(T,M),ct=M.source;e.bindTexture(nt,T.__webglTexture,i.TEXTURE0+O);let ft=n.get(ct);if(ct.version!==ft.__version||j===!0){if(e.activeTexture(i.TEXTURE0+O),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let st=oe.getPrimaries(oe.workingColorSpace),Zt=M.colorSpace===Mi?null:oe.getPrimaries(M.colorSpace),Lt=M.colorSpace===Mi||st===Zt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let K=v(M.image,!1,s.maxTextureSize);K=Bt(M,K);let ut=r.convert(M.format,M.colorSpace),At=r.convert(M.type),C=w(M.internalFormat,ut,At,M.normalized,M.colorSpace,M.isVideoTexture);Qt(nt,M);let q,it=M.mipmaps,ot=M.isVideoTexture!==!0,xt=ft.__version===void 0||j===!0,yt=ct.dataReady,Gt=y(M,K);if(M.isDepthTexture)C=p(M.format===Jn,M.type),xt&&(ot?e.texStorage2D(i.TEXTURE_2D,1,C,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,C,K.width,K.height,0,ut,At,null));else if(M.isDataTexture)if(it.length>0){ot&&xt&&e.texStorage2D(i.TEXTURE_2D,Gt,C,it[0].width,it[0].height);for(let st=0,Zt=it.length;st<Zt;st++)q=it[st],ot?yt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,q.width,q.height,ut,At,q.data):e.texImage2D(i.TEXTURE_2D,st,C,q.width,q.height,0,ut,At,q.data);M.generateMipmaps=!1}else ot?(xt&&e.texStorage2D(i.TEXTURE_2D,Gt,C,K.width,K.height),yt&&ht(M,K,ut,At)):e.texImage2D(i.TEXTURE_2D,0,C,K.width,K.height,0,ut,At,K.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ot&&xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,C,it[0].width,it[0].height,K.depth);for(let st=0,Zt=it.length;st<Zt;st++)if(q=it[st],M.format!==kn)if(ut!==null)if(ot){if(yt)if(M.layerUpdates.size>0){let Lt=ru(q.width,q.height,M.format,M.type);for(let Mt of M.layerUpdates){let Jt=q.data.subarray(Mt*Lt/q.data.BYTES_PER_ELEMENT,(Mt+1)*Lt/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,Mt,q.width,q.height,1,ut,Jt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,q.width,q.height,K.depth,ut,q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,C,q.width,q.height,K.depth,0,q.data,0,0);else Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?yt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,q.width,q.height,K.depth,ut,At,q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,C,q.width,q.height,K.depth,0,ut,At,q.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ot&&xt&&e.texStorage2D(i.TEXTURE_2D,Gt,C,it[0].width,it[0].height);for(let st=0,Zt=it.length;st<Zt;st++)q=it[st],M.format!==kn?ut!==null?ot?yt&&e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,q.width,q.height,ut,q.data):e.compressedTexImage2D(i.TEXTURE_2D,st,C,q.width,q.height,0,q.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?yt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,q.width,q.height,ut,At,q.data):e.texImage2D(i.TEXTURE_2D,st,C,q.width,q.height,0,ut,At,q.data)}else if(M.isDataArrayTexture)if(ot){if(xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,C,K.width,K.height,K.depth),yt)if(M.layerUpdates.size>0){let st=ru(K.width,K.height,M.format,M.type);for(let Zt of M.layerUpdates){let Lt=K.data.subarray(Zt*st/K.data.BYTES_PER_ELEMENT,(Zt+1)*st/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Zt,K.width,K.height,1,ut,At,Lt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ut,At,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,C,K.width,K.height,K.depth,0,ut,At,K.data);else if(M.isData3DTexture)ot?(xt&&e.texStorage3D(i.TEXTURE_3D,Gt,C,K.width,K.height,K.depth),yt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ut,At,K.data)):e.texImage3D(i.TEXTURE_3D,0,C,K.width,K.height,K.depth,0,ut,At,K.data);else if(M.isFramebufferTexture){if(xt)if(ot)e.texStorage2D(i.TEXTURE_2D,Gt,C,K.width,K.height);else{let st=K.width,Zt=K.height;for(let Lt=0;Lt<Gt;Lt++)e.texImage2D(i.TEXTURE_2D,Lt,C,st,Zt,0,ut,At,null),st>>=1,Zt>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let st=i.canvas;if(st.getAttribute("content")!=="drawable"&&st.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==st){st.appendChild(K),d.add(M),st.onpaint=Jt=>{let Ue=Jt.changedElements;for(let Cn of d)Ue.includes(Cn.image)&&(Cn.needsUpdate=!0)},st.requestPaint();return}let Zt;try{Zt=st.getElementImageDefaultSize(K)}catch(Jt){if(Jt.name!=="InvalidStateError")throw Jt;st.requestPaint();return}let Lt=Math.ceil(Zt.width),Mt=Math.ceil(Zt.height);if(Lt===0||Mt===0)return;(xt||T.__width!==Lt||T.__height!==Mt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Lt,Mt,0,i.RGBA,i.UNSIGNED_BYTE,null),T.__width=Lt,T.__height=Mt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:Lt,height:Mt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(it.length>0){if(ot&&xt){let st=Wt(it[0]);e.texStorage2D(i.TEXTURE_2D,Gt,C,st.width,st.height)}for(let st=0,Zt=it.length;st<Zt;st++)q=it[st],ot?yt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,ut,At,q):e.texImage2D(i.TEXTURE_2D,st,C,ut,At,q);M.generateMipmaps=!1}else if(ot){if(xt){let st=Wt(K);e.texStorage2D(i.TEXTURE_2D,Gt,C,st.width,st.height)}yt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut,At,K)}else e.texImage2D(i.TEXTURE_2D,0,C,ut,At,K);E(M)&&M.mipmapsAutoUpdate===!0&&S(nt),ft.__version=ct.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function Et(T,M,O){if(M.image.length!==6)return;let nt=he(T,M),j=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+O);let ct=n.get(j);if(j.version!==ct.__version||nt===!0){e.activeTexture(i.TEXTURE0+O);let ft=oe.getPrimaries(oe.workingColorSpace),J=M.colorSpace===Mi?null:oe.getPrimaries(M.colorSpace),K=M.colorSpace===Mi||ft===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ut=M.isCompressedTexture||M.image[0].isCompressedTexture,At=M.image[0]&&M.image[0].isDataTexture,C=[];for(let Mt=0;Mt<6;Mt++)!ut&&!At?C[Mt]=v(M.image[Mt],!0,s.maxCubemapSize):C[Mt]=At?M.image[Mt].image:M.image[Mt],C[Mt]=Bt(M,C[Mt]);let q=C[0],it=r.convert(M.format,M.colorSpace),ot=r.convert(M.type),xt=w(M.internalFormat,it,ot,M.normalized,M.colorSpace),yt=M.isVideoTexture!==!0,Gt=ct.__version===void 0||nt===!0,st=j.dataReady,Zt=y(M,q);Qt(i.TEXTURE_CUBE_MAP,M);let Lt;if(M.isDepthTexture){if(xt=p(M.format===Jn,M.type),Gt)if(yt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,xt,q.width,q.height);else for(let Mt=0;Mt<6;Mt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,xt,q.width,q.height,0,it,ot,null)}else if(ut){yt&&Gt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Zt,xt,q.width,q.height);for(let Mt=0;Mt<6;Mt++){Lt=C[Mt].mipmaps;for(let Jt=0;Jt<Lt.length;Jt++){let Ue=Lt[Jt];M.format!==kn?it!==null?yt?st&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Jt,0,0,Ue.width,Ue.height,it,Ue.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Jt,xt,Ue.width,Ue.height,0,Ue.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):yt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Jt,0,0,Ue.width,Ue.height,it,ot,Ue.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Jt,xt,Ue.width,Ue.height,0,it,ot,Ue.data)}}}else{if(Lt=M.mipmaps,yt&&Gt){Lt.length>0&&Zt++;let Mt=Wt(C[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Zt,xt,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(At){yt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,C[Mt].width,C[Mt].height,it,ot,C[Mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,xt,C[Mt].width,C[Mt].height,0,it,ot,C[Mt].data);for(let Jt=0;Jt<Lt.length;Jt++){let Cn=Lt[Jt].image[Mt].image;yt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Jt+1,0,0,Cn.width,Cn.height,it,ot,Cn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Jt+1,xt,Cn.width,Cn.height,0,it,ot,Cn.data)}}else{yt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,it,ot,C[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,xt,it,ot,C[Mt]);for(let Jt=0;Jt<Lt.length;Jt++){let Ue=Lt[Jt];yt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Jt+1,0,0,it,ot,Ue.image[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Jt+1,xt,it,ot,Ue.image[Mt])}}}E(M)&&M.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),ct.__version=j.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function gt(T,M,O,nt,j,ct){let ft=r.convert(O.format,O.colorSpace),J=r.convert(O.type),K=w(O.internalFormat,ft,J,O.normalized,O.colorSpace),ut=n.get(M),At=n.get(O);if(At.__renderTarget=M,!ut.__hasExternalTextures){let C=Math.max(1,M.width>>ct),q=Math.max(1,M.height>>ct);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,ct,K,C,q,M.depth,0,ft,J,null):e.texImage2D(j,ct,K,C,q,0,ft,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),lt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,j,At.__webglTexture,0,ve(M)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,j,At.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Yt(T,M,O){if(i.bindRenderbuffer(i.RENDERBUFFER,T),M.depthBuffer){let nt=M.depthTexture,j=nt&&nt.isDepthTexture?nt.type:null,ct=p(M.stencilBuffer,j),ft=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;lt(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve(M),ct,M.width,M.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve(M),ct,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ct,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,T)}else{let nt=M.textures;for(let j=0;j<nt.length;j++){let ct=nt[j],ft=r.convert(ct.format,ct.colorSpace),J=r.convert(ct.type),K=w(ct.internalFormat,ft,J,ct.normalized,ct.colorSpace);lt(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve(M),K,M.width,M.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve(M),K,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,K,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Dt(T,M,O){let nt=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(M.depthTexture);j.__renderTarget=M;let ct=nt?M.depthTexture.image[0]:M.depthTexture.image;(!j.__webglTexture||ct.width!==M.width||ct.height!==M.height)&&(ct.width=M.width,ct.height=M.height,M.depthTexture.needsUpdate=!0),nt?vt(M.depthTexture,0):_t(M.depthTexture,0);let ft=j.__webglTexture,J=ve(M),K=nt?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,ut=M.depthTexture.format===Jn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===qn)lt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,K,ft,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ut,K,ft,0);else if(M.depthTexture.format===Jn)lt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,K,ft,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ut,K,ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ee(T){let M=n.get(T),O=T.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==T.depthTexture){let nt=T.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),nt){let j=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,nt.removeEventListener("dispose",j)};nt.addEventListener("dispose",j),M.__depthDisposeCallback=j}M.__boundDepthTexture=nt}if(T.depthTexture&&!M.__autoAllocateDepthBuffer)if(O)for(let nt=0;nt<6;nt++)Dt(M.__webglFramebuffer[nt],T,nt);else T.texture.mipmaps.length>0?Dt(M.__webglFramebuffer[0],T,0):Dt(M.__webglFramebuffer,T,0);else if(O){M.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[nt]),M.__webglDepthbuffer[nt]===void 0)M.__webglDepthbuffer[nt]=i.createRenderbuffer(),Yt(M.__webglDepthbuffer[nt],T,!1);else{let j=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=M.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ct)}}else if(T.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Yt(M.__webglDepthbuffer,T,!1);else{let j=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function se(T,M,O){let nt=n.get(T);M!==void 0&&gt(nt.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&ee(T)}function fe(T){let M=T.texture,O=n.get(T),nt=n.get(M);T.addEventListener("dispose",F),P(T);let j=T.textures,ct=T.isWebGLCubeRenderTarget===!0,ft=j.length>1;if(ft||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=M.version,o.memory.textures++),ct){O.__webglFramebuffer=[];for(let J=0;J<6;J++)if(M.mipmaps.length>0){O.__webglFramebuffer[J]=[];for(let K=0;K<M.mipmaps.length;K++)O.__webglFramebuffer[J][K]=i.createFramebuffer()}else O.__webglFramebuffer[J]=i.createFramebuffer()}else{if(M.mipmaps.length>0){O.__webglFramebuffer=[];for(let J=0;J<M.mipmaps.length;J++)O.__webglFramebuffer[J]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(ft)for(let J=0,K=j.length;J<K;J++){let ut=n.get(j[J]);ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture(),o.memory.textures++)}if(T.samples>0&&lt(T)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let J=0;J<j.length;J++){let K=j[J];O.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[J]);let ut=r.convert(K.format,K.colorSpace),At=r.convert(K.type),C=w(K.internalFormat,ut,At,K.normalized,K.colorSpace,T.isXRRenderTarget===!0),q=ve(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,C,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,O.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),Yt(O.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),Qt(i.TEXTURE_CUBE_MAP,M);for(let J=0;J<6;J++)if(M.mipmaps.length>0)for(let K=0;K<M.mipmaps.length;K++)gt(O.__webglFramebuffer[J][K],T,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else gt(O.__webglFramebuffer[J],T,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);E(M)?S(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(ft){for(let J=0,K=j.length;J<K;J++){let ut=j[J],At=n.get(ut),C=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(C=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(C,At.__webglTexture),Qt(C,ut),gt(O.__webglFramebuffer,T,ut,i.COLOR_ATTACHMENT0+J,C,0),E(ut)&&S(C)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(J=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,nt.__webglTexture),Qt(J,M),M.mipmaps.length>0)for(let K=0;K<M.mipmaps.length;K++)gt(O.__webglFramebuffer[K],T,M,i.COLOR_ATTACHMENT0,J,K);else gt(O.__webglFramebuffer,T,M,i.COLOR_ATTACHMENT0,J,0);E(M)?S(J):M.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}T.depthBuffer&&ee(T)}function D(T){let M=T.textures;for(let O=0,nt=M.length;O<nt;O++){let j=M[O];if(E(j)&&j.mipmapsAutoUpdate===!0){let ct=A(T),ft=n.get(j).__webglTexture;e.bindTexture(ct,ft),S(ct),e.unbindTexture()}}}let Ne=[];function ne(T){if(T.samples>0){if(lt(T)===!1){let M=T.textures,O=T.width,nt=T.height,j=i.COLOR_BUFFER_BIT,ct=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=n.get(T),J=M.length>1;if(J)for(let ut=0;ut<M.length;ut++)e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let ut=0;ut<M.length;ut++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ft.__webglColorRenderbuffer[ut]);let At=n.get(M[ut]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,At,0)}i.blitFramebuffer(0,0,O,nt,0,0,O,nt,j,i.NEAREST),l===!0&&(Ne.length=0,Ne.push(i.COLOR_ATTACHMENT0+ut),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&Ne.push(ct),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ne))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let ut=0;ut<M.length;ut++){e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,ft.__webglColorRenderbuffer[ut]);let At=n.get(M[ut]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,At,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let M=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function ve(T){return Math.min(s.maxSamples,T.samples)}function lt(T){let M=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Le(T){let M=o.render.frame;h.get(T)!==M&&(h.set(T,M),T.update())}function Bt(T,M){let O=T.colorSpace,nt=T.format,j=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||O!==zr&&O!==Mi&&(oe.getTransfer(O)===me?(nt!==kn||j!==an)&&Ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):zt("WebGLTextures: Unsupported texture color space:",O)),M}function Wt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=qt,this.resetTextureUnits=et,this.getTextureUnits=dt,this.setTextureUnits=wt,this.setTexture2D=_t,this.setTexture2DArray=Tt,this.setTexture3D=Ut,this.setTextureCube=vt,this.rebindTextures=se,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=lt,this.dispose=G}function Ay(i,t){function e(n,s=Mi){let r,o=oe.getTransfer(s);if(n===an)return i.UNSIGNED_BYTE;if(n===pl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ml)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Wh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Xh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Gh)return i.BYTE;if(n===Vh)return i.SHORT;if(n===cr)return i.UNSIGNED_SHORT;if(n===fl)return i.INT;if(n===Bn)return i.UNSIGNED_INT;if(n===xn)return i.FLOAT;if(n===_n)return i.HALF_FLOAT;if(n===qh)return i.ALPHA;if(n===Yh)return i.RGB;if(n===kn)return i.RGBA;if(n===qn)return i.DEPTH_COMPONENT;if(n===Jn)return i.DEPTH_STENCIL;if(n===gl)return i.RED;if(n===xl)return i.RED_INTEGER;if(n===Gi)return i.RG;if(n===_l)return i.RG_INTEGER;if(n===vl)return i.RGBA_INTEGER;if(n===yo||n===Mo||n===bo||n===So)if(o===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===yo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===yo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yl||n===Ml||n===bl||n===Sl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wl||n===El||n===Tl||n===Al||n===Rl||n===wo||n===Cl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wl||n===El)return o===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Tl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Al)return r.COMPRESSED_R11_EAC;if(n===Rl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===wo)return r.COMPRESSED_RG11_EAC;if(n===Cl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Pl||n===Il||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===kl||n===zl||n===Hl||n===Gl||n===Vl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Pl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Il)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ll)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Dl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Nl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ul)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ol)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===kl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Hl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Gl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wl||n===Xl||n===ql)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Wl)return o===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yl||n===$l||n===Eo||n===Zl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Yl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$l)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Eo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===bs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ry=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cy=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,mu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Qr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Pe({vertexShader:Ry,fragmentShader:Cy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ce(new xi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gu=class extends Yn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,x=null,_=typeof XRWebGLBinding<"u",g=new mu,m={},v=e.getContextAttributes(),E=null,S=null,A=[],w=[],p=new rt,y=null,P=null,R=new Ke;R.viewport=new xe;let N=new Ke;N.viewport=new xe;let F=[R,N],U=new hl,k=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let _t=A[Z];return _t===void 0&&(_t=new tr,A[Z]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(Z){let _t=A[Z];return _t===void 0&&(_t=new tr,A[Z]=_t),_t.getGripSpace()},this.getHand=function(Z){let _t=A[Z];return _t===void 0&&(_t=new tr,A[Z]=_t),_t.getHandSpace()};function $(Z){let _t=w.indexOf(Z.inputSource);if(_t===-1)return;let Tt=A[_t];Tt!==void 0&&(Tt.update(Z.inputSource,Z.frame,c||o),Tt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function H(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",tt);for(let Z=0;Z<A.length;Z++){let _t=w[Z];_t!==null&&(w[Z]=null,A[Z].disconnect(_t))}k=null,G=null,g.reset();for(let Z in m)delete m[Z];if(t.setRenderTarget(E),f=null,u=null,d=null,s=null,S=null,qt.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(p.width,p.height,!1),P!==null){let Z=P.camera;Z.fov=P.fov,Z.zoom=P.zoom,Z.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&Ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",H),s.addEventListener("inputsourceschange",tt),v.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(p),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Tt=null,Ut=null,vt=null;v.depth&&(vt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Tt=v.stencil?Jn:qn,Ut=v.stencil?bs:Bn);let Ft={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ft),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new en(u.textureWidth,u.textureHeight,{format:kn,type:an,depthTexture:new pi(u.textureWidth,u.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Tt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Tt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new en(f.framebufferWidth,f.framebufferHeight,{format:kn,type:an,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),qt.setContext(s),qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function tt(Z){for(let _t=0;_t<Z.removed.length;_t++){let Tt=Z.removed[_t],Ut=w.indexOf(Tt);Ut>=0&&(w[Ut]=null,A[Ut].disconnect(Tt))}for(let _t=0;_t<Z.added.length;_t++){let Tt=Z.added[_t],Ut=w.indexOf(Tt);if(Ut===-1){for(let Ft=0;Ft<A.length;Ft++)if(Ft>=w.length){w.push(Tt),Ut=Ft;break}else if(w[Ft]===null){w[Ft]=Tt,Ut=Ft;break}if(Ut===-1)break}let vt=A[Ut];vt&&vt.connect(Tt)}}function X(Z,_t){_t===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(_t.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let _t=Z.near,Tt=Z.far;g.texture!==null&&(g.depthNear>0&&(_t=g.depthNear),g.depthFar>0&&(Tt=g.depthFar)),U.near=N.near=R.near=_t,U.far=N.far=R.far=Tt,(k!==U.near||G!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),k=U.near,G=U.far),U.layers.mask=Z.layers.mask|6,R.layers.mask=U.layers.mask&-5,N.layers.mask=U.layers.mask&-3;let Ut=Z.parent,vt=U.cameras;X(U,Ut);for(let Ft=0;Ft<vt.length;Ft++)X(vt[Ft],Ut);U.projectionMatrix.copy(R.projectionMatrix),U.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&Z.isPerspectiveCamera&&(P={camera:Z,fov:Z.fov,zoom:Z.zoom}),et(Z,U,Ut)};function et(Z,_t,Tt){Tt===null?Z.matrix.copy(_t.matrixWorld):(Z.matrix.copy(Tt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(_t.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(_t.projectionMatrix),Z.projectionMatrixInverse.copy(_t.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=js*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(Z){return m[Z]};let dt=null;function wt(Z,_t){if(h=_t.getViewerPose(c||o),x=_t,h!==null){let Tt=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let Ut=!1;Tt.length!==U.cameras.length&&(U.cameras.length=0,Ut=!0);for(let Ot=0;Ot<Tt.length;Ot++){let Qt=Tt[Ot],he=null;if(f!==null)he=f.getViewport(Qt);else{let ht=d.getViewSubImage(u,Qt);he=ht.viewport,Ot===0&&(t.setRenderTargetTextures(S,ht.colorTexture,ht.depthStencilTexture),t.setRenderTarget(S))}let Q=F[Ot];Q===void 0&&(Q=new Ke,Q.layers.enable(Ot),Q.viewport=new xe,F[Ot]=Q),Q.matrix.fromArray(Qt.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(Qt.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(he.x,he.y,he.width,he.height),Ot===0&&(U.matrix.copy(Q.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ut===!0&&U.cameras.push(Q)}let vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let Ot=d.getDepthInformation(Tt[0]);Ot&&Ot.isValid&&Ot.texture&&g.init(Ot,s.renderState)}if(vt&&vt.includes("camera-access")&&_){t.state.unbindTexture(),d=n.getBinding();for(let Ot=0;Ot<Tt.length;Ot++){let Qt=Tt[Ot].camera;if(Qt){let he=m[Qt];he||(he=new Qr,m[Qt]=he);let Q=d.getCameraImage(Qt);he.sourceTexture=Q}}}}for(let Tt=0;Tt<A.length;Tt++){let Ut=w[Tt],vt=A[Tt];Ut!==null&&vt!==void 0&&vt.update(Ut,_t,c||o)}dt&&dt(Z,_t),_t.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_t}),x=null}let qt=new Qf;qt.setAnimationLoop(wt),this.setAnimationLoop=function(Z){dt=Z},this.dispose=function(){}}},Py=new le,cp=new Xt;cp.set(-1,0,0,0,1,0,0,0,1);function Iy(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,nu(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,E,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,S)):m.isMeshMatcapMaterial?(r(g,m),x(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,v,E):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===We&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===We&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=t.get(m),E=v.envMap,S=v.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(Py.makeRotationFromEuler(S)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(cp),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,E){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=E*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===We&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ly(i,t,e,n){let s={},r={};function o(v,E){let S=E.program;n.uniformBlockBinding(v,S,s[v.id])}function a(v,E){let S=s[v.id];S===void 0&&(x(v),S=l(v),s[v.id]=S,v.addEventListener("dispose",g));let A=E.program;n.updateUBOMapping(v,A);let w=t.render.frame;r[v.id]!==w&&(c(v),r[v.id]=w)}function l(v){let E=i.createBuffer(),S=v.__size,A=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,S,A),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(v){let E=s[v.id],S=v.uniforms,A=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let w=0,p=S.length;w<p;w++){let y=S[w];if(Array.isArray(y))for(let P=0,R=y.length;P<R;P++)h(y[P],w,P,A);else h(y,w,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,E,S,A){if(u(v,E,S,A)===!0){let w=v.__offset,p=v.value;if(Array.isArray(p)){let y=0;for(let P=0;P<p.length;P++){let R=p[P],N=_(R,!0);d(R,v.__data,y),y+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(p,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,v.__data)}}function d(v,E,S){typeof v=="number"||typeof v=="boolean"?E[S]=v:v.isMatrix3?(E[S]=v.elements[0],E[S+1]=v.elements[1],E[S+2]=v.elements[2],E[S+3]=0,E[S+4]=v.elements[3],E[S+5]=v.elements[4],E[S+6]=v.elements[5],E[S+7]=0,E[S+8]=v.elements[6],E[S+9]=v.elements[7],E[S+10]=v.elements[8],E[S+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-S),S):v.toArray(E,S)}function u(v,E,S,A){let w=v.value,p=E+"_"+S;if(Array.isArray(w)){A[p]===void 0&&(A[p]=[]);let y=A[p],P=!1;for(let R=0;R<w.length;R++)f(w[R],y,R)===!0&&(P=!0);return P}return f(w,A,p)}function f(v,E,S){if(E[S]===void 0)return typeof v=="number"||typeof v=="boolean"?E[S]=v:ArrayBuffer.isView(v)?E[S]=v.slice():E[S]=v.clone(),!0;{let A=E[S];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return E[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function x(v){let E=v.uniforms,S=0,A=16;for(let p=0,y=E.length;p<y;p++){let P=Array.isArray(E[p])?E[p]:[E[p]];for(let R=0,N=P.length;R<N;R++){let F=P[R],U=Array.isArray(F.value)?F.value:[F.value],k=Array.isArray(E[p])||Array.isArray(F.value),G=S;for(let H=0,tt=U.length;H<tt;H++){let X=U[H],et=_(X,k),dt=S%A,wt=dt%et.boundary,qt=dt+wt;S+=wt,qt!==0&&A-qt<et.storage&&(S+=A-qt),H===0&&(G=S),S+=et.storage}let $=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new $((S-G)/Float32Array.BYTES_PER_ELEMENT),F.__offset=G}}let w=S%A;return w>0&&(S+=A-w),v.__size=S,v.__cache={},this}function _(v,E){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?Ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):Ht("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(v){let E=v.target;E.removeEventListener("dispose",g),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:m}}var Dy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Kn=null;function Ny(){return Kn===null&&(Kn=new ds(Dy,16,16,Gi,_n),Kn.name="DFG_LUT",Kn.minFilter=Ve,Kn.magFilter=Ve,Kn.wrapS=Wn,Kn.wrapT=Wn,Kn.generateMipmaps=!1,Kn.needsUpdate=!0),Kn}var nc=class{constructor(t={}){let{canvas:e=_f(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=an}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let _=f,g=new Set([vl,_l,xl]),m=new Set([an,Bn,cr,bs,pl,ml]),v=new Uint32Array(4),E=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,w=null,p=[],y=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,F=null,U=null,k=null,G=null;this._outputColorSpace=pn;let $=0,H=0,tt=null,X=-1,et=null,dt=new xe,wt=new xe,qt=null,Z=new It(0),_t=0,Tt=e.width,Ut=e.height,vt=1,Ft=null,Se=null,Ot=new xe(0,0,Tt,Ut),Qt=new xe(0,0,Tt,Ut),he=!1,Q=new Ui,ht=new Ga,at=!1,Et=!1,gt=new le,Yt=new L,Dt=new xe,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},se=!1;function fe(){return tt===null?vt:1}let D=n;function Ne(b,I){return e.getContext(b,I)}let ne,ve,lt,Le,Bt,Wt,T,M,O,nt,j,ct,ft,J,K,ut,At,C,q,it,ot,xt,yt;try{let b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Zt,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),D===null){let I="webgl2";if(D=Ne(I,b),D===null)throw Ne(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Gt()}catch(b){throw e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),zt("WebGLRenderer: "+b.message),b}function Gt(){ne=new X_(D),ne.init(),ot=new Ay(D,ne),ve=new N_(D,ne,t,ot),lt=new Ey(D,ne),ve.reversedDepthBuffer&&u&&lt.buffers.depth.setReversed(!0),U=D.createFramebuffer(),k=D.createFramebuffer(),G=D.createFramebuffer(),Le=new $_(D),Bt=new uy,Wt=new Ty(D,ne,lt,Bt,ve,ot,Le),T=new W_(R),M=new Y0(D),xt=new L_(D,M),O=new q_(D,M,Le,xt),nt=new J_(D,O,M,xt,Le),C=new Z_(D,ve,Wt),K=new U_(Bt),j=new hy(R,T,ne,ve,xt,K),ct=new Iy(R,Bt),ft=new fy,J=new vy(ne),At=new I_(R,T,lt,nt,x,l),ut=new wy(R,nt,ve),yt=new Ly(D,Le,ve,lt),q=new D_(D,ne,Le),it=new Y_(D,ne,Le),Le.programs=j.programs,R.capabilities=ve,R.extensions=ne,R.properties=Bt,R.renderLists=ft,R.shadowMap=ut,R.state=lt,R.info=Le}_!==an&&(P=new j_(_,e.width,e.height,a,s,r));let st=new gu(R,D);this.xr=st,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let b=ne.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=ne.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(b){b===void 0||b===vt||(vt=b,this.setSize(Tt,Ut,!1))},this.getSize=function(b){return b.set(Tt,Ut)},this.setSize=function(b,I,W=!0){if(st.isPresenting){Ht("WebGLRenderer: Can't change size while VR device is presenting.");return}Tt=b,Ut=I,e.width=Math.floor(b*vt),e.height=Math.floor(I*vt),W===!0&&(e.style.width=b+"px",e.style.height=I+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,b,I)},this.getDrawingBufferSize=function(b){return b.set(Tt*vt,Ut*vt).floor()},this.setDrawingBufferSize=function(b,I,W){Tt=b,Ut=I,vt=W,e.width=Math.floor(b*W),e.height=Math.floor(I*W),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,b,I)},this.setEffects=function(b){if(_===an){zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let I=0;I<b.length;I++)if(b[I].isOutputPass===!0){Ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(dt)},this.getViewport=function(b){return b.copy(Ot)},this.setViewport=function(b,I,W,B){b.isVector4?Ot.set(b.x,b.y,b.z,b.w):Ot.set(b,I,W,B),lt.viewport(dt.copy(Ot).multiplyScalar(fe()).round())},this.getScissor=function(b){return b.copy(Qt)},this.setScissor=function(b,I,W,B){b.isVector4?Qt.set(b.x,b.y,b.z,b.w):Qt.set(b,I,W,B),lt.scissor(wt.copy(Qt).multiplyScalar(fe()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(b){lt.setScissorTest(he=b)},this.setOpaqueSort=function(b){Ft=b},this.setTransparentSort=function(b){Se=b},this.getClearColor=function(b){return b.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor(...arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha(...arguments)},this.clear=function(b=!0,I=!0,W=!0){let B=0;if(b){let z=!1;if(tt!==null){let pt=tt.texture.format;z=g.has(pt)}if(z){let pt=tt.texture.type,Rt=m.has(pt),mt=At.getClearColor(),St=At.getClearAlpha(),Nt=mt.r,Vt=mt.g,re=mt.b;Rt?(v[0]=Nt,v[1]=Vt,v[2]=re,v[3]=St,D.clearBufferuiv(D.COLOR,0,v)):(E[0]=Nt,E[1]=Vt,E[2]=re,E[3]=St,D.clearBufferiv(D.COLOR,0,E))}else B|=D.COLOR_BUFFER_BIT}I&&(B|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(B|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&D.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),F=b},this.dispose=function(){e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),P!==null&&P.dispose(),At.dispose(),ft.dispose(),J.dispose(),Wt.dispose(),Bt.dispose(),T.dispose(),nt.dispose(),O.dispose(),xt.dispose(),yt.dispose(),j.dispose(),st.dispose(),st.removeEventListener("sessionstart",Vu),st.removeEventListener("sessionend",Wu),es.stop()};function Zt(b){b.preventDefault(),jh("WebGLRenderer: Context Lost."),N=!0}function Lt(){jh("WebGLRenderer: Context Restored."),N=!1;let b=Le.autoReset,I=ut.enabled,W=ut.autoUpdate,B=ut.needsUpdate,z=ut.type;Gt(),Le.autoReset=b,ut.enabled=I,ut.autoUpdate=W,ut.needsUpdate=B,ut.type=z}function Mt(b){zt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Jt(b){let I=b.target;I.removeEventListener("dispose",Jt),Ue(I)}function Ue(b){Cn(b),Bt.remove(b)}function Cn(b){let I=Bt.get(b).programs;I!==void 0&&(I.forEach(function(W){j.releaseProgram(W)}),(b.isShaderMaterial||b.isNodeMaterial)&&j.releaseShaderCache(b))}this.renderBufferDirect=function(b,I,W,B,z,pt){I===null&&(I=ee);let Rt=z.isMesh&&z.matrixWorld.determinantAffine()<0,mt=um(b,I,W,B,z);lt.setMaterial(B,Rt);let St=W.index,Nt=1;if(B.wireframe===!0){if(St=O.getWireframeAttribute(W),St===void 0)return;Nt=2}let Vt=W.drawRange,re=W.attributes.position,Pt=Vt.start*Nt,ie=(Vt.start+Vt.count)*Nt;pt!==null&&(Pt=Math.max(Pt,pt.start*Nt),ie=Math.min(ie,(pt.start+pt.count)*Nt)),St!==null?(Pt=Math.max(Pt,0),ie=Math.min(ie,St.count)):re!=null&&(Pt=Math.max(Pt,0),ie=Math.min(ie,re.count));let De=ie-Pt;if(De<0||De===1/0)return;xt.setup(z,B,mt,W,St);let Me,ye=q;if(St!==null&&(Me=M.get(St),ye=it,ye.setIndex(Me)),z.isMesh)B.wireframe===!0?(lt.setLineWidth(B.wireframeLinewidth*fe()),ye.setMode(D.LINES)):ye.setMode(D.TRIANGLES);else if(z.isLine){let Ye=B.linewidth;Ye===void 0&&(Ye=1),lt.setLineWidth(Ye*fe()),z.isLineSegments?ye.setMode(D.LINES):z.isLineLoop?ye.setMode(D.LINE_LOOP):ye.setMode(D.LINE_STRIP)}else z.isPoints?ye.setMode(D.POINTS):z.isSprite&&ye.setMode(D.TRIANGLES);if(z.isBatchedMesh)if(ne.get("WEBGL_multi_draw"))ye.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Ye=z._multiDrawStarts,Ct=z._multiDrawCounts,tn=z._multiDrawCount,pe=St?M.get(St).bytesPerElement:1,ns=Bt.get(B).currentProgram.getUniforms();for(let $e=0;$e<tn;$e++)ns.setValue(D,"_gl_DrawID",$e),ye.render(Ye[$e]/pe,Ct[$e])}else if(z.isInstancedMesh)ye.renderInstances(Pt,De,z.count);else if(W.isInstancedBufferGeometry){let Ye=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ct=Math.min(W.instanceCount,Ye);ye.renderInstances(Pt,De,Ct)}else ye.render(Pt,De)};function Gu(b,I,W,B){F!==null&&b.isNodeMaterial&&F.setObject(B,b),at===!0&&K.setState(b,W,!1),b.transparent===!0&&b.side===sn&&b.forceSinglePass===!1?(b.side=We,b.needsUpdate=!0,wr(b,I,B),b.side=zi,b.needsUpdate=!0,wr(b,I,B),b.side=sn):wr(b,I,B)}this.compile=function(b,I,W=null){W===null&&(W=b),F!==null&&F.renderStart(b,I,W),w=J.get(W),w.init(I),y.push(w),W.traverseVisible(function(z){z.isLight&&z.layers.test(I.layers)&&(w.pushLight(z),z.castShadow&&w.pushShadow(z))}),b!==W&&b.traverseVisible(function(z){z.isLight&&z.layers.test(I.layers)&&(w.pushLight(z),z.castShadow&&w.pushShadow(z))}),w.setupLights(),F!==null&&F.updateLights(w.state.lightsArray),Et=this.localClippingEnabled,at=K.init(this.clippingPlanes,Et),at===!0&&K.setGlobalState(this.clippingPlanes,I),F!==null&&ut.render(w.state.shadowsArray,W,I);let B=new Set;return b.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let pt=z.material;if(pt)if(Array.isArray(pt))for(let Rt=0;Rt<pt.length;Rt++){let mt=pt[Rt];Gu(mt,W,I,z),B.add(mt)}else Gu(pt,W,I,z),B.add(pt)}),w=y.pop(),F!==null&&F.renderEnd(),B},this.compileAsync=function(b,I,W=null){let B=this.compile(b,I,W);return new Promise(z=>{function pt(){if(B.forEach(function(Rt){let St=Bt.get(Rt).currentProgram;(St===void 0||St.isReady())&&B.delete(Rt)}),B.size===0){z(b);return}setTimeout(pt,10)}ne.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let Bc=null;function cm(b){Bc&&Bc(b)}function Vu(){es.stop()}function Wu(){es.start()}let es=new Qf;es.setAnimationLoop(cm),typeof self<"u"&&es.setContext(self),this.setAnimationLoop=function(b){Bc=b,st.setAnimationLoop(b),b===null?es.stop():es.start()},st.addEventListener("sessionstart",Vu),st.addEventListener("sessionend",Wu),this.render=function(b,I){if(I!==void 0&&I.isCamera!==!0){zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;F!==null&&F.renderStart(b,I);let W=st.enabled===!0&&st.isPresenting===!0,B=P!==null&&(tt===null||W)&&P.begin(R,tt);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(I),I=st.getCamera()),b.isScene===!0&&b.onBeforeRender(R,b,I,tt),w=J.get(b,y.length),w.init(I),w.state.textureUnits=Wt.getTextureUnits(),y.push(w),gt.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?ht.setFromArrayCamera(I):Q.setFromProjectionMatrix(gt,wn,I.reversedDepth),Et=this.localClippingEnabled,at=K.init(this.clippingPlanes,Et),A=ft.get(b,p.length),A.init(),p.push(A),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let Rt=R.xr.getDepthSensingMesh();Rt!==null&&kc(Rt,I,-1/0,R.sortObjects)}kc(b,I,0,R.sortObjects),A.finish(),F!==null&&F.updateLights(w.state.lightsArray),R.sortObjects===!0&&A.sort(Ft,Se),se=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,se&&At.addToRenderList(A,b),this.info.autoReset===!0&&this.info.reset(),at===!0&&K.beginShadows();let z=w.state.shadowsArray;if(ut.render(z,b,I),at===!0&&K.endShadows(),(B&&P.hasRenderPass())===!1){let Rt=A.opaque,mt=A.transmissive;if(w.setupLights(),I.isArrayCamera){let St=I.cameras;if(mt.length>0)for(let Nt=0,Vt=St.length;Nt<Vt;Nt++){let re=St[Nt];qu(Rt,mt,b,re)}se&&At.render(b);for(let Nt=0,Vt=St.length;Nt<Vt;Nt++){let re=St[Nt];Xu(A,b,re,re.viewport)}}else mt.length>0&&qu(Rt,mt,b,I),se&&At.render(b),Xu(A,b,I)}tt!==null&&H===0&&(Wt.updateMultisampleRenderTarget(tt),Wt.updateRenderTargetMipmap(tt)),B&&P.end(R),b.isScene===!0&&b.onAfterRender(R,b,I),xt.resetDefaultState(),X=-1,et=null,y.pop(),y.length>0?(w=y[y.length-1],Wt.setTextureUnits(w.state.textureUnits),at===!0&&K.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,p.pop(),p.length>0?A=p[p.length-1]:A=null,F!==null&&F.renderEnd()};function kc(b,I,W,B){if(b.visible===!1)return;if(b.layers.test(I.layers)){if(b.isGroup)W=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(I);else if(b.isLight)w.pushLight(b),b.castShadow&&w.pushShadow(b);else if(b.isSprite){let Rt=I.isArrayCamera?ht:Q;if(!b.frustumCulled||b.intersectsFrustum(Rt)){B&&Dt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(gt);let mt=nt.update(b),St=b.material;St.visible&&A.push(b,mt,St,W,Dt.z,null,I)}}else if(b.isMesh||b.isLine||b.isPoints){let Rt=I.isArrayCamera?ht:Q;if(!b.frustumCulled||b.intersectsFrustum(Rt)){let mt=nt.update(b),St=b.material;if(B&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Dt.copy(b.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Dt.copy(mt.boundingSphere.center)),Dt.applyMatrix4(b.matrixWorld).applyMatrix4(gt)),Array.isArray(St)){let Nt=mt.groups;for(let Vt=0,re=Nt.length;Vt<re;Vt++){let Pt=Nt[Vt],ie=St[Pt.materialIndex];ie&&ie.visible&&A.push(b,mt,ie,W,Dt.z,Pt,I)}}else St.visible&&A.push(b,mt,St,W,Dt.z,null,I)}}}let pt=b.children;for(let Rt=0,mt=pt.length;Rt<mt;Rt++)kc(pt[Rt],I,W,B)}function Xu(b,I,W,B){let{opaque:z,transmissive:pt,transparent:Rt}=b;w.setupLightsView(W),at===!0&&K.setGlobalState(R.clippingPlanes,W),B&&lt.viewport(dt.copy(B)),z.length>0&&Vo(z,I,W),pt.length>0&&Vo(pt,I,W),Rt.length>0&&Vo(Rt,I,W),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function qu(b,I,W,B){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[B.id]===void 0){let Pt=ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[B.id]=new en(1,1,{generateMipmaps:!0,type:Pt?_n:an,minFilter:yi,samples:Math.max(4,ve.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:oe.workingColorSpace})}let pt=w.state.transmissionRenderTarget[B.id],Rt=B.viewport||dt;pt.setSize(Rt.z*R.transmissionResolutionScale,Rt.w*R.transmissionResolutionScale);let mt=R.getRenderTarget(),St=R.getActiveCubeFace(),Nt=R.getActiveMipmapLevel();R.setRenderTarget(pt),R.getClearColor(Z),_t=R.getClearAlpha(),_t<1&&R.setClearColor(16777215,.5),R.clear(),se&&At.render(W);let Vt=R.toneMapping;R.toneMapping=Zn;let re=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),w.setupLightsView(B),at===!0&&K.setGlobalState(R.clippingPlanes,B),Vo(b,W,B),Wt.updateMultisampleRenderTarget(pt),Wt.updateRenderTargetMipmap(pt),ne.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let ie=0,De=I.length;ie<De;ie++){let Me=I[ie],{object:ye,geometry:Ye,material:Ct,group:tn}=Me;if(Ct.side===sn&&ye.layers.test(B.layers)){let pe=Ct.side;Ct.side=We,Ct.needsUpdate=!0,Yu(ye,W,B,Ye,Ct,tn),Ct.side=pe,Ct.needsUpdate=!0,Pt=!0}}Pt===!0&&(Wt.updateMultisampleRenderTarget(pt),Wt.updateRenderTargetMipmap(pt))}R.setRenderTarget(mt,St,Nt),R.setClearColor(Z,_t),re!==void 0&&(B.viewport=re),R.toneMapping=Vt}function Vo(b,I,W){let B=I.isScene===!0?I.overrideMaterial:null;for(let z=0,pt=b.length;z<pt;z++){let Rt=b[z],{object:mt,geometry:St,group:Nt}=Rt,Vt=Rt.material;Vt.allowOverride===!0&&B!==null&&(Vt=B),mt.layers.test(W.layers)&&Yu(mt,I,W,St,Vt,Nt)}}function Yu(b,I,W,B,z,pt){F!==null&&z.isNodeMaterial&&F.setObject(b,z),b.onBeforeRender(R,I,W,B,z,pt),b.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),z.onBeforeRender(R,I,W,B,b,pt),z.transparent===!0&&z.side===sn&&z.forceSinglePass===!1?(z.side=We,z.needsUpdate=!0,R.renderBufferDirect(W,I,B,z,b,pt),z.side=zi,z.needsUpdate=!0,R.renderBufferDirect(W,I,B,z,b,pt),z.side=sn):R.renderBufferDirect(W,I,B,z,b,pt),b.onAfterRender(R,I,W,B,z,pt)}function $u(b){let I=0;for(let W of b)W.texture!==null&&I++;return I}function wr(b,I,W){I.isScene!==!0&&(I=ee);let B=Bt.get(b),z=w.state.lights,pt=w.state.shadowsArray,Rt=z.state.version,mt=j.getParameters(b,z.state,pt,I,W,w.state.lightProbeGridArray),St=j.getProgramCacheKey(mt),Nt=B.programs;B.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?I.environment:null,B.fog=I.fog;let Vt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;B.envMap=T.get(b.envMap||B.environment,Vt),B.envMapRotation=B.environment!==null&&b.envMap===null?I.environmentRotation:b.envMapRotation,Nt===void 0&&(b.addEventListener("dispose",Jt),Nt=new Map,B.programs=Nt,B.programVariants=new Map);let re=Nt.get(St);if(re!==void 0){if(B.currentProgram===re&&B.lightsStateVersion===Rt)return Ju(b,mt),re}else mt.uniforms=j.getUniforms(b),F!==null&&b.isNodeMaterial&&F.build(b,W,mt),b.onBeforeCompile(mt,R),re=j.acquireProgram(mt,St),Nt.set(St,re),B.uniforms=mt.uniforms;let Pt=B.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Pt.clippingPlanes=K.uniform),Ju(b,mt),B.needsLights=fm(b),B.lightsStateVersion=Rt,B.needsLights&&(Pt.ambientLightColor.value=z.state.ambient,Pt.sunLights.value=z.state.sun,Pt.sunLightShadows.value=z.state.sunShadow,Pt.directionalLights.value=z.state.directional,Pt.directionalLightShadows.value=z.state.directionalShadow,Pt.spotLights.value=z.state.spot,Pt.spotLightShadows.value=z.state.spotShadow,Pt.rectAreaLights.value=z.state.rectArea,Pt.ltc_1.value=z.state.rectAreaLTC1,Pt.ltc_2.value=z.state.rectAreaLTC2,Pt.pointLights.value=z.state.point,Pt.pointLightShadows.value=z.state.pointShadow,Pt.hemisphereLights.value=z.state.hemi,Pt.sunShadowMatrix.value=z.state.sunShadowMatrix,Pt.sunShadowCascade.value=z.state.sunShadowCascade,Pt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Pt.spotLightMatrix.value=z.state.spotLightMatrix,Pt.spotLightMap.value=z.state.spotLightMap,Pt.pointShadowMatrix.value=z.state.pointShadowMatrix),B.numLightProbeGrids=$u(w.state.lightProbeGridArray),B.currentProgram=re,B.uniformsList=null,re}function hm(b,I,W,B,z){let pt=Bt.get(b),Rt=pt.currentProgram.id+","+B+","+z,mt=pt.programVariants.get(Rt);return mt===void 0?(mt=wr(b,I,W),pt.programVariants.set(Rt,mt)):(pt.currentProgram=mt,pt.uniformsList=null,pt.outputColorSpace=B,pt.toneMapping=z),mt}function Zu(b){if(b.uniformsList===null){let I=b.currentProgram.getUniforms();b.uniformsList=hr.seqWithValue(I.seq,b.uniforms)}return b.uniformsList}function Ju(b,I){let W=Bt.get(b);W.outputColorSpace=I.outputColorSpace,W.batching=I.batching,W.batchingColor=I.batchingColor,W.instancing=I.instancing,W.instancingColor=I.instancingColor,W.instancingMorph=I.instancingMorph,W.skinning=I.skinning,W.morphTargets=I.morphTargets,W.morphNormals=I.morphNormals,W.morphColors=I.morphColors,W.morphTargetsCount=I.morphTargetsCount,W.numClippingPlanes=I.numClippingPlanes,W.numIntersection=I.numClipIntersection,W.vertexAlphas=I.vertexAlphas,W.vertexTangents=I.vertexTangents,W.toneMapping=I.toneMapping}function um(b,I,W,B,z){I.isScene!==!0&&(I=ee),Wt.resetTextureUnits();let pt=I.fog,Rt=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?I.environment:null,mt=tt===null?R.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:oe.workingColorSpace,St=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Nt=T.get(B.envMap||Rt,St),Vt=B.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,re=!!W.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Pt=!!W.morphAttributes.position,ie=!!W.morphAttributes.normal,De=!!W.morphAttributes.color,Me=Zn;B.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Me=R.toneMapping);let ye=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ye=ye!==void 0?ye.length:0,Ct=Bt.get(B),tn=w.state.lights;if(at===!0&&(Et===!0||b!==et)){let we=b===et&&B.id===X;K.setState(B,b,we)}let pe=!1,ns=!1;B.version===Ct.__version?Ct.needsLights&&Ct.lightsStateVersion!==tn.state.version||z.isBatchedMesh&&Ct.batching===!1||!z.isBatchedMesh&&Ct.batching===!0||z.isBatchedMesh&&Ct.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&Ct.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&Ct.instancing===!1||!z.isInstancedMesh&&Ct.instancing===!0||z.isSkinnedMesh&&Ct.skinning===!1||!z.isSkinnedMesh&&Ct.skinning===!0||z.isInstancedMesh&&Ct.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ct.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ct.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ct.instancingMorph===!1&&z.morphTexture!==null||Ct.envMap!==Nt||B.fog===!0&&Ct.fog!==pt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==K.numPlanes||Ct.numIntersection!==K.numIntersection)||Ct.vertexAlphas!==Vt||Ct.vertexTangents!==re||Ct.morphTargets!==Pt||Ct.morphNormals!==ie||Ct.morphColors!==De||Ct.morphTargetsCount!==Ye||Ct.numLightProbeGrids!==$u(w.state.lightProbeGridArray)?pe=!0:(Ct.outputColorSpace!==mt||Ct.toneMapping!==Me)&&(ns=!0):(pe=!0,Ct.__version=B.version);let $e=Ct.currentProgram;(pe===!0||ns===!0)&&($e=ns===!0?hm(B,I,z,mt,Me):wr(B,I,z),F&&B.isNodeMaterial&&F.onUpdateProgram(B,$e,Ct));let Wo=!1,Ri=!1,is=!1,ue=$e.getUniforms(),He=Ct.uniforms;if(lt.useProgram($e.program)&&(Wo=!0,Ri=!0,is=!0),B.id!==X&&(X=B.id,Ri=!0),Wo||et!==b){lt.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ue.setValue(D,"projectionMatrix",b.projectionMatrix),ue.setValue(D,"viewMatrix",b.matrixWorldInverse);let Oe=ue.map.cameraPosition;Oe!==void 0&&Oe.setValue(D,Yt.setFromMatrixPosition(b.matrixWorld)),ve.logarithmicDepthBuffer&&ue.setValue(D,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&ue.setValue(D,"isOrthographic",b.isOrthographicCamera===!0),et!==b&&(et=b,Ri=!0,is=!0)}if(Ct.needsLights&&(tn.state.sunShadowMap.length>0&&ue.setValue(D,"sunShadowMap",tn.state.sunShadowMap,Wt),tn.state.directionalShadowMap.length>0&&ue.setValue(D,"directionalShadowMap",tn.state.directionalShadowMap,Wt),tn.state.spotShadowMap.length>0&&ue.setValue(D,"spotShadowMap",tn.state.spotShadowMap,Wt),tn.state.pointShadowMap.length>0&&ue.setValue(D,"pointShadowMap",tn.state.pointShadowMap,Wt)),z.isSkinnedMesh){ue.setOptional(D,z,"bindMatrix"),ue.setOptional(D,z,"bindMatrixInverse");let we=z.skeleton;we&&(we.boneTexture===null&&we.computeBoneTexture(),ue.setValue(D,"boneTexture",we.boneTexture,Wt))}z.isBatchedMesh&&(ue.setOptional(D,z,"batchingTexture"),ue.setValue(D,"batchingTexture",z._matricesTexture,Wt),ue.setOptional(D,z,"batchingIdTexture"),ue.setValue(D,"batchingIdTexture",z._indirectTexture,Wt),ue.setOptional(D,z,"batchingColorTexture"),z._colorsTexture!==null&&ue.setValue(D,"batchingColorTexture",z._colorsTexture,Wt));let Pn=W.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&C.update(z,W,$e),(Ri||Ct.receiveShadow!==z.receiveShadow)&&(Ct.receiveShadow=z.receiveShadow,ue.setValue(D,"receiveShadow",z.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&I.environment!==null&&(He.envMapIntensity.value=I.environmentIntensity),He.dfgLUT!==void 0&&(He.dfgLUT.value=Ny()),Ri){if(ue.setValue(D,"toneMappingExposure",R.toneMappingExposure),Ct.needsLights&&dm(He,is),pt&&B.fog===!0&&ct.refreshFogUniforms(He,pt),ct.refreshMaterialUniforms(He,B,vt,Ut,w.state.transmissionRenderTarget[b.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){let we=S,Oe=0;for(let Hn of w.state.lightProbeGridArray)Hn.texture!==null&&(we.textures[Oe]=Hn.texture,we.min[Oe]=Hn.boundingBox.min,we.max[Oe]=Hn.boundingBox.max,we.resolution[Oe]=Hn.resolution,we.intensity[Oe]=Hn.intensity,Oe++);for(let Hn in we)we[Hn].length=Oe;He.probesSH.value=we.textures,He.probesMin.value=we.min,He.probesMax.value=we.max,He.probesResolution.value=we.resolution,He.probesIntensity.value=we.intensity}hr.upload(D,Zu(Ct),He,Wt)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(hr.upload(D,Zu(Ct),He,Wt),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&ue.setValue(D,"center",z.center),ue.setValue(D,"modelViewMatrix",z.modelViewMatrix),ue.setValue(D,"normalMatrix",z.normalMatrix),ue.setValue(D,"modelMatrix",z.matrixWorld),B.uniformsGroups!==void 0){let we=B.uniformsGroups;for(let Oe=0,Hn=we.length;Oe<Hn;Oe++){let ju=we[Oe];yt.update(ju,$e),yt.bind(ju,$e)}}return $e}function dm(b,I){b.ambientLightColor.needsUpdate=I,b.sunLights.needsUpdate=I,b.sunLightShadows.needsUpdate=I,b.directionalLights.needsUpdate=I,b.directionalLightShadows.needsUpdate=I,b.pointLights.needsUpdate=I,b.pointLightShadows.needsUpdate=I,b.spotLights.needsUpdate=I,b.spotLightShadows.needsUpdate=I,b.rectAreaLights.needsUpdate=I,b.hemisphereLights.needsUpdate=I}function fm(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(b,I,W){let B=Bt.get(b);B.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Bt.get(b.texture).__webglTexture=I,Bt.get(b.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:W,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,I){let W=Bt.get(b);W.__webglFramebuffer=I,W.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(b,I=0,W=0){tt=b,$=I,H=W;let B=null,z=!1,pt=!1;if(b){let mt=Bt.get(b);if(mt.__useDefaultFramebuffer!==void 0){lt.bindFramebuffer(D.FRAMEBUFFER,mt.__webglFramebuffer),dt.copy(b.viewport),wt.copy(b.scissor),qt=b.scissorTest,lt.viewport(dt),lt.scissor(wt),lt.setScissorTest(qt),X=-1;return}else if(mt.__webglFramebuffer===void 0)Wt.setupRenderTarget(b);else if(mt.__hasExternalTextures)Wt.rebindTextures(b,Bt.get(b.texture).__webglTexture,Bt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Vt=b.depthTexture;if(mt.__boundDepthTexture!==Vt){if(Vt!==null&&Bt.has(Vt)&&(b.width!==Vt.image.width||b.height!==Vt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(b)}}let St=b.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(pt=!0);let Nt=Bt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Nt[I])?B=Nt[I][W]:B=Nt[I],z=!0):b.samples>0&&Wt.useMultisampledRTT(b)===!1?B=Bt.get(b).__webglMultisampledFramebuffer:Array.isArray(Nt)?B=Nt[W]:B=Nt,dt.copy(b.viewport),wt.copy(b.scissor),qt=b.scissorTest}else dt.copy(Ot).multiplyScalar(vt).round(),wt.copy(Qt).multiplyScalar(vt).round(),qt=he;if(W!==0&&(B=U),lt.bindFramebuffer(D.FRAMEBUFFER,B)&&lt.drawBuffers(b,B),lt.viewport(dt),lt.scissor(wt),lt.setScissorTest(qt),z){let mt=Bt.get(b.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+I,mt.__webglTexture,W)}else if(pt){let mt=I;for(let St=0;St<b.textures.length;St++){let Nt=Bt.get(b.textures[St]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+St,Nt.__webglTexture,W,mt)}}else if(b!==null&&W!==0){let mt=Bt.get(b.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,mt.__webglTexture,W)}X=-1};function Ku(b){let I=Bt.get(b);return(I.__readFormat!==b.format||I.__readType!==b.type)&&(I.__readFormat=b.format,I.__readType=b.type,I.__formatReadable=ve.textureFormatReadable(b.format),I.__typeReadable=ve.textureTypeReadable(b.type)),I}this.readRenderTargetPixels=function(b,I,W,B,z,pt,Rt,mt=0){if(!(b&&b.isWebGLRenderTarget)){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Bt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Rt!==void 0&&(St=St[Rt]),Array.isArray(St)&&(St=St[0]),St){let Nt=lt.getBoundFramebuffer(D.READ_FRAMEBUFFER);lt.bindFramebuffer(D.READ_FRAMEBUFFER,St);try{let Vt=b.textures[mt],re=Vt.format,Pt=Vt.type;b.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+mt);let ie=Ku(Vt);if(ie.__formatReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ie.__typeReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=b.width-B&&W>=0&&W<=b.height-z&&D.readPixels(I,W,B,z,ot.convert(re),ot.convert(Pt),pt)}finally{lt.bindFramebuffer(D.READ_FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(b,I,W,B,z,pt,Rt,mt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Bt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Rt!==void 0&&(St=St[Rt]),Array.isArray(St)&&(St=St[0]),St)if(I>=0&&I<=b.width-B&&W>=0&&W<=b.height-z){let Nt=lt.getBoundFramebuffer(D.READ_FRAMEBUFFER);lt.bindFramebuffer(D.READ_FRAMEBUFFER,St);let Vt=b.textures[mt],re=Vt.format,Pt=Vt.type;b.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+mt);let ie=Ku(Vt);if(ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let De=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,De),D.bufferData(D.PIXEL_PACK_BUFFER,pt.byteLength,D.STREAM_READ),D.readPixels(I,W,B,z,ot.convert(re),ot.convert(Pt),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),lt.bindFramebuffer(D.READ_FRAMEBUFFER,Nt);let Me=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await yf(D,Me,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,De),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,pt),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(De),D.deleteSync(Me),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,I=null,W=0){let B=Math.pow(2,-W),z=Math.floor(b.image.width*B),pt=Math.floor(b.image.height*B),Rt=I!==null?I.x:0,mt=I!==null?I.y:0;Wt.setTexture2D(b,0),lt.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,W,0,0,Rt,mt,z,pt),lt.unbindTexture()},this.copyTextureToTexture=function(b,I,W=null,B=null,z=0,pt=0){let Rt,mt,St,Nt,Vt,re,Pt,ie,De,Me=b.isCompressedTexture?b.mipmaps[pt]:b.image;if(W!==null)Rt=W.max.x-W.min.x,mt=W.max.y-W.min.y,St=W.isBox3?W.max.z-W.min.z:1,Nt=W.min.x,Vt=W.min.y,re=W.isBox3?W.min.z:0;else{let ue=Math.pow(2,-z);Rt=Math.floor(b.width*ue),mt=Math.floor(b.height*ue),b.isDataArrayTexture?St=Me.depth:b.isData3DTexture?St=Math.floor(Me.depth*ue):St=1,Nt=0,Vt=0,re=0}B!==null?(Pt=B.x,ie=B.y,De=B.z):(Pt=0,ie=0,De=0);let ye=ot.convert(I.format),Ye=ot.convert(I.type),Ct;I.isData3DTexture?(Wt.setTexture3D(I,0),Ct=D.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Wt.setTexture2DArray(I,0),Ct=D.TEXTURE_2D_ARRAY):(Wt.setTexture2D(I,0),Ct=D.TEXTURE_2D),lt.activeTexture(D.TEXTURE0),lt.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,I.flipY),lt.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),lt.pixelStorei(D.UNPACK_ALIGNMENT,I.unpackAlignment);let tn=lt.getParameter(D.UNPACK_ROW_LENGTH),pe=lt.getParameter(D.UNPACK_IMAGE_HEIGHT),ns=lt.getParameter(D.UNPACK_SKIP_PIXELS),$e=lt.getParameter(D.UNPACK_SKIP_ROWS),Wo=lt.getParameter(D.UNPACK_SKIP_IMAGES);lt.pixelStorei(D.UNPACK_ROW_LENGTH,Me.width),lt.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Me.height),lt.pixelStorei(D.UNPACK_SKIP_PIXELS,Nt),lt.pixelStorei(D.UNPACK_SKIP_ROWS,Vt),lt.pixelStorei(D.UNPACK_SKIP_IMAGES,re);let Ri=b.isDataArrayTexture||b.isData3DTexture,is=I.isDataArrayTexture||I.isData3DTexture;if(b.isDepthTexture){let ue=Bt.get(b),He=Bt.get(I),Pn=Bt.get(ue.__renderTarget),we=Bt.get(He.__renderTarget);lt.bindFramebuffer(D.READ_FRAMEBUFFER,Pn.__webglFramebuffer),lt.bindFramebuffer(D.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Oe=0;Oe<St;Oe++)Ri&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Bt.get(b).__webglTexture,z,re+Oe),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Bt.get(I).__webglTexture,pt,De+Oe)),D.blitFramebuffer(Nt,Vt,Nt+Rt,Vt+mt,Pt,ie,Pt+Rt,ie+mt,D.DEPTH_BUFFER_BIT,D.NEAREST);lt.bindFramebuffer(D.READ_FRAMEBUFFER,null),lt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(z!==0||b.isRenderTargetTexture||Bt.has(b)){let ue=Bt.get(b),He=Bt.get(I);lt.bindFramebuffer(D.READ_FRAMEBUFFER,k),lt.bindFramebuffer(D.DRAW_FRAMEBUFFER,G);for(let Pn=0;Pn<St;Pn++)Ri?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ue.__webglTexture,z,re+Pn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ue.__webglTexture,z),is?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,He.__webglTexture,pt,De+Pn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,He.__webglTexture,pt),z!==0?D.blitFramebuffer(Nt,Vt,Nt+Rt,Vt+mt,Pt,ie,Pt+Rt,ie+mt,D.COLOR_BUFFER_BIT,D.NEAREST):is?D.copyTexSubImage3D(Ct,pt,Pt,ie,De+Pn,Nt,Vt,Rt,mt):D.copyTexSubImage2D(Ct,pt,Pt,ie,Nt,Vt,Rt,mt);lt.bindFramebuffer(D.READ_FRAMEBUFFER,null),lt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else is?b.isDataTexture||b.isData3DTexture?D.texSubImage3D(Ct,pt,Pt,ie,De,Rt,mt,St,ye,Ye,Me.data):I.isCompressedArrayTexture?D.compressedTexSubImage3D(Ct,pt,Pt,ie,De,Me.width,Me.height,St,ye,Me.data):D.texSubImage3D(Ct,pt,Pt,ie,De,Rt,mt,St,ye,Ye,Me):b.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,pt,Pt,ie,Rt,mt,ye,Ye,Me.data):b.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,pt,Pt,ie,Me.width,Me.height,ye,Me.data):D.texSubImage2D(D.TEXTURE_2D,pt,Pt,ie,Rt,mt,ye,Ye,Me);lt.pixelStorei(D.UNPACK_ROW_LENGTH,tn),lt.pixelStorei(D.UNPACK_IMAGE_HEIGHT,pe),lt.pixelStorei(D.UNPACK_SKIP_PIXELS,ns),lt.pixelStorei(D.UNPACK_SKIP_ROWS,$e),lt.pixelStorei(D.UNPACK_SKIP_IMAGES,Wo),pt===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&D.generateMipmap(Ct),lt.unbindTexture()},this.initRenderTarget=function(b){Bt.get(b).__webglFramebuffer===void 0&&Wt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Wt.setTextureCube(b,0):b.isData3DTexture?Wt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Wt.setTexture2DArray(b,0):Wt.setTexture2D(b,0),lt.unbindTexture()},this.resetState=function(){$=0,H=0,tt=null,lt.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};var Uy="varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",xu=(i={})=>new en(4,4,{type:_n,depthBuffer:!1,...i}),rc=class{constructor(t){this.renderer=t,this.strength=.8,this.scene=xu({depthBuffer:!0,samples:4}),this.a=xu(),this.b=xu();let e=(n,s)=>new Pe({uniforms:n,vertexShader:Uy,fragmentShader:s,depthTest:!1,depthWrite:!1});this.bright=e({tex:{value:null},px:{value:new rt}},`
      varying vec2 vUv; uniform sampler2D tex; uniform vec2 px;
      vec3 pick(vec2 o) { vec3 c = min(texture2D(tex, vUv + o * px).rgb, vec3(4.0)); float l = max(c.r, max(c.g, c.b)); return c * smoothstep(0.95, 1.35, l); }
      void main() { gl_FragColor = vec4((pick(vec2(-1.0)) + pick(vec2(1.0, -1.0)) + pick(vec2(-1.0, 1.0)) + pick(vec2(1.0))) * 0.25, 1.0); }`),this.blur=e({tex:{value:null},dir:{value:new rt}},`
      varying vec2 vUv; uniform sampler2D tex; uniform vec2 dir;
      void main() {
        vec3 c = texture2D(tex, vUv).rgb * 0.227;
        c += (texture2D(tex, vUv + dir * 1.385).rgb + texture2D(tex, vUv - dir * 1.385).rgb) * 0.316;
        c += (texture2D(tex, vUv + dir * 3.231).rgb + texture2D(tex, vUv - dir * 3.231).rgb) * 0.0703;
        gl_FragColor = vec4(c, 1.0);
      }`),this.final=e({tex:{value:null},glow:{value:null},k:{value:.8}},`
      varying vec2 vUv; uniform sampler2D tex, glow; uniform float k;
      void main() {
        gl_FragColor = vec4(texture2D(tex, vUv).rgb + texture2D(glow, vUv).rgb * k, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`),this.quad=new ce(new xi(2,2),this.final),this.quad.frustumCulled=!1,this.flat=new Ni,this.flat.add(this.quad),this.eye=new _s}setSize(t,e){this.scene.setSize(t,e);let[n,s]=[Math.max(1,t>>2),Math.max(1,e>>2)];this.a.setSize(n,s),this.b.setSize(n,s),this.bright.uniforms.px.value.set(1/t,1/e),this.px=[1/n,1/s]}pass(t,e){this.quad.material=t,this.renderer.setRenderTarget(e),this.renderer.render(this.flat,this.eye)}render(t,e){let n=this.renderer,s=n.shadowMap.autoUpdate;n.setRenderTarget(this.scene),n.render(t,e),n.shadowMap.autoUpdate=!1,this.bright.uniforms.tex.value=this.scene.texture,this.pass(this.bright,this.a);for(let r of[1,2.6])this.blur.uniforms.tex.value=this.a.texture,this.blur.uniforms.dir.value.set(this.px[0]*r,0),this.pass(this.blur,this.b),this.blur.uniforms.tex.value=this.b.texture,this.blur.uniforms.dir.value.set(0,this.px[1]*r),this.pass(this.blur,this.a);this.final.uniforms.tex.value=this.scene.texture,this.final.uniforms.glow.value=this.a.texture,this.final.uniforms.k.value=this.strength,this.pass(this.final,null),n.shadowMap.autoUpdate=s}},oc=class{constructor(t,e){this.n=170,this.p=new Float32Array(this.n*3),this.c=new Float32Array(this.n*4);let n=new be;n.setAttribute("position",new Te(this.p,3)),n.setAttribute("cs",new Te(this.c,4)),this.points=new fi(n,new Pe({transparent:!0,depthWrite:!1,blending:_i,uniforms:{uScale:e.scale,uBend:e.bend},vertexShader:`attribute vec4 cs; varying vec3 vC; uniform float uScale; ${e.glsl}
        void main() { vec4 mv = viewMatrix * bendWorld(vec4(position, 1.0)); vC = cs.rgb * smoothstep(-95.0, -50.0, mv.z); gl_Position = projectionMatrix * mv; gl_PointSize = min(uScale * cs.a / max(1.0, -mv.z), 420.0); }`,fragmentShader:"varying vec3 vC; void main() { float d = max(0.0, 1.0 - 2.0 * length(gl_PointCoord - 0.5)); gl_FragColor = vec4(vC * d * d, 1.0); }"})),this.points.frustumCulled=!1,this.points.visible=!1,t.add(this.points),this.i=0}begin(){this.i=0}add(t,e,n,s,r,o,a){if(this.i>=this.n)return;let l=this.i++;this.p[l*3]=t,this.p[l*3+1]=e,this.p[l*3+2]=n,this.c[l*4]=s,this.c[l*4+1]=r,this.c[l*4+2]=o,this.c[l*4+3]=a}end(){let t=this.points.geometry;t.setDrawRange(0,this.i),t.attributes.position.needsUpdate=t.attributes.cs.needsUpdate=!0}};var Qn={value:new rt(0,9e-4)},vn={value:0},Vi=`
  uniform vec2 uBend;
  vec4 bendWorld(vec4 w) {
    float d = min(0.0, w.z);
    w.x += uBend.x * d * d;
    w.y -= uBend.y * d * d;
    return w;
  }
`;function _u(i){return i.onBeforeCompile=t=>{t.uniforms.uBend=Qn,t.vertexShader=Vi+t.vertexShader.replace("#include <project_vertex>",`
      vec4 mvPosition = vec4(transformed, 1.0);
      #ifdef USE_INSTANCING
        mvPosition = instanceMatrix * mvPosition;
      #endif
      mvPosition = viewMatrix * bendWorld(modelMatrix * mvPosition);
      gl_Position = projectionMatrix * mvPosition;`)},i}var yn=_u(new gs({vertexColors:!0})),Xe=_u(new On({vertexColors:!0})),up=_u(new On({vertexColors:!0,transparent:!0,blending:_i,depthWrite:!1})),Io=new L,hp=new le,Fy=new En,Oy=new Fn;function $t(i,t=Math.random){let e=[],n=[],s=[];for(let[o,a,l={}]of i){let c=o.clone();if(l.j){let p=new Map,y=c.attributes.position;for(let P=0;P<y.count;P++){let R=`${y.getX(P).toFixed(3)},${y.getY(P).toFixed(3)},${y.getZ(P).toFixed(3)}`;p.has(R)||p.set(R,[(t()-.5)*l.j,(t()-.5)*l.j,(t()-.5)*l.j]);let N=p.get(R);y.setXYZ(P,y.getX(P)+N[0],y.getY(P)+N[1],y.getZ(P)+N[2])}}c.index&&(c=c.toNonIndexed());let h=l.s??1,[d,u,f]=Array.isArray(h)?h:[h,h,h];hp.compose(Io.set(...l.p??[0,0,0]),Fy.setFromEuler(Oy.set(...l.r??[0,0,0])),new L(d,u,f)),c.computeBoundingBox();let{min:x,max:_}=c.boundingBox,g=new It(a).multiplyScalar(l.boost??1),m=l.top?new It(l.top).multiplyScalar(l.boost??1):g,v=c.attributes.position,E=e.length;for(let p=0;p<v.count;p++){let y=(v.getY(p)-x.y)/Math.max(1e-6,_.y-x.y);Io.fromBufferAttribute(v,p).applyMatrix4(hp),e.push(Io.x,Io.y,Io.z),s.push(g.r+(m.r-g.r)*y,g.g+(m.g-g.g)*y,g.b+(m.b-g.b)*y)}let S=new L,A=new L,w=new L;for(let p=E;p<e.length;p+=9){S.set(e[p],e[p+1],e[p+2]),A.set(e[p+3],e[p+4],e[p+5]).sub(S),w.set(e[p+6],e[p+7],e[p+8]).sub(S),A.cross(w).normalize();for(let y=0;y<3;y++)n.push(A.x,A.y,A.z)}}let r=new be;return r.setAttribute("position",new ae(e,3)),r.setAttribute("normal",new ae(n,3)),r.setAttribute("color",new ae(s,3)),r}function ac({solid:i,glow:t},e=!0){let n=new je;if(i){let s=new ce(i,yn);s.castShadow=e,s.receiveShadow=!0,s.frustumCulled=!1,n.add(s)}if(t){let s=new ce(t,Xe);s.frustumCulled=!1,n.add(s)}return n}var V={box:new mi(1,1,1),ico:new ps(1,1),ico0:new ps(1,0),ball:new ps(1,3),octa:new uo(1,0),cone:new er(1,1,7),cone4:new er(1,1,4),tube:new Fi(1,1,1,8),taper:new Fi(.62,1,1,7),disc:new Fi(1,1,1,14),ring:new rr(1,.1,6,22),arc:new rr(1,.13,6,12,Math.PI),wedge:new mi(1,1,1)};{let i=V.wedge.attributes.position;for(let t=0;t<i.count;t++)i.getY(t)>0&&i.getZ(t)>0&&i.setY(t,-.499)}var bi=40,fr=6,vu=[0,1,2,4],By=720,ti=[{name:"Apricot Terraces",top:"#2a7f9e",mid:"#ffc59a",low:"#ffdcb8",sun:"#fff1c4",cloud:"#fff3e6",cloudShade:"#f0a08e",light:"#ffe9c9",sky:"#bfe4ee",ground:"#c98a8a",power:2.5,ambient:1.55,stars:0,sunY:.17,mote:"#ff9db4",moteFall:.5,road:["#f7e3c8","#efd3b8","#fbeed8"],base:"#b9737a",grass:"#7fb58a",grassTop:"#d6dc8c",rock:"#a8616d"},{name:"Jade Monsoon",top:"#06555f",mid:"#8fe0c0",low:"#d8f7da",sun:"#f4ffd8",cloud:"#e4fff0",cloudShade:"#4fae9f",light:"#eaffdf",sky:"#b7f2e0",ground:"#2f7d78",power:2.1,ambient:1.7,stars:0,sunY:.3,mote:"#e2ff9a",moteFall:-.3,road:["#cfe3cf","#bcd8c6","#dcefd8"],base:"#2f6d6b",grass:"#238a6b",grassTop:"#7fe08e",rock:"#2a5f66"},{name:"Plum Night",top:"#170d3a",mid:"#a8407f",low:"#ff8f86",sun:"#ffd9e6",cloud:"#c86a9f",cloudShade:"#3a1c5e",light:"#ffc6da",sky:"#a58cf0",ground:"#5a2c6e",power:1.7,ambient:1.65,stars:1,sunY:.24,mote:"#ffe58a",moteFall:-.12,road:["#b9a2cf","#a78fc2","#cbb5dc"],base:"#4d2c68",grass:"#5b3b8c",grassTop:"#b46bc4",rock:"#432560"},{name:"Frostlight Pass",top:"#2c62b4",mid:"#a9d4f7",low:"#dcebfb",sun:"#ffffff",cloud:"#f4faff",cloudShade:"#8fb0dc",light:"#e6f1ff",sky:"#b8d8ff",ground:"#6f86bd",power:1.7,ambient:1.45,stars:.4,sunY:.14,mote:"#ffffff",moteFall:1.2,road:["#c3d3e8","#b1c5e0","#d3e0f0"],base:"#5f78a8",grass:"#b5cbe6",grassTop:"#eef6ff",rock:"#6b82b0"},{name:"Coral Shallows",top:"#0b4a8c",mid:"#3cc4d2",low:"#b4f0e0",sun:"#fff6cf",cloud:"#dcfff6",cloudShade:"#2a93ae",light:"#f0fff4",sky:"#9deeee",ground:"#2a7c9e",power:2,ambient:1.6,stars:0,sunY:.4,mote:"#d6fbff",moteFall:-.9,road:["#efd6bd","#e4c3aa","#f6e4cf"],base:"#c06f86",grass:"#dba77f",grassTop:"#ffdfae",rock:"#ab5c78"}];function dp(i,t,e,n,s,r,o){i.push([V.disc,e.grass,{p:[n,s,r],s:[o,.5,o*.85],j:.12,top:e.grassTop}]),i.push([V.cone,e.base,{p:[n,s-o*.62-.2,r],s:[o*.95,o*1.25,o*.8],r:[Math.PI,t()*3,0],j:.14,top:e.rock}])}var fp=[(i,t,e,n,s,r,o)=>{let a=(2.6+e()*1.6)*o,l=(e()-.5)*.3;i.push([V.taper,"#8d5148",{p:[n,s+a/2,r],s:[.24*o,a,.24*o],r:[0,0,l],top:"#c98468"}]);let c=[["#f2698a","#ffc1c4"],["#ff8f6b","#ffd9a8"],["#e9537d","#ffb3b8"]][Math.floor(e()*3)];for(let h=0;h<5;h++){let d=h*1.35+e(),u=(.85+e()*.65)*o;i.push([V.ico,c[0],{p:[n-l*a*.5+Math.cos(d)*.95*o,s+a+(e()-.2)*o,r+Math.sin(d)*.95*o],s:[u*1.15,u*.82,u],j:.2,top:c[1]}])}},(i,t,e,n,s,r,o)=>{let a=(3+e()*2.6)*o;if(e()<.5)i.push([V.taper,"#d7efd2",{p:[n,s+a/2,r],s:[.3*o,a,.3*o]}]),i.push([V.cone,"#0f8f7c",{p:[n,s+a+.35*o,r],s:[2*o,1.1*o,2*o],j:.12,top:"#a8f0a0"}]),t.push([V.disc,"#baffb8",{p:[n,s+a-.2*o,r],s:[1.6*o,.05,1.6*o],boost:1.05}]);else{i.push([V.taper,"#2f6d5a",{p:[n,s+a/2,r],s:[.2*o,a,.2*o],r:[0,0,.08],top:"#7fbf7f"}]);for(let l=0;l<8;l++)i.push([V.cone4,"#0d7a5e",{p:[n+Math.cos(l*.785)*1.1*o,s+a-.1*o,r+Math.sin(l*.785)*1.1*o],s:[.38*o,2.5*o,.07],r:[Math.PI/2+.35,0,-l*.785+Math.PI/2,"YXZ"],top:"#a5f58a"}])}},(i,t,e,n,s,r,o)=>{if(e()<.55)for(let a=0;a<4;a++){let l=(1.4+e()*2.8)*o,c=e()*6.28;(a?i:t).push([V.octa,["#8a5cf0","#ff6fb0","#6fa8ff"][a%3],{p:[n+Math.cos(c)*.7*o,s+l*.55,r+Math.sin(c)*.7*o],s:[.36*o,l*.75,.36*o],r:[Math.cos(c)*.3,0,-Math.sin(c)*.35],top:"#ffd6f2",boost:a?1:.95}])}else{let a=3.4*o;i.push([V.taper,"#2c1748",{p:[n,s+a/2,r],s:[.26*o,a,.26*o],top:"#6a3f86"}]);for(let l=0;l<5;l++){let c=l*1.257+e(),h=(1+e()*.8)*o;i.push([V.taper,"#46286a",{p:[n+Math.cos(c)*h*.55,s+a*.85+h*.3,r+Math.sin(c)*h*.55],s:[.09*o,h*1.4,.09*o],r:[Math.sin(c)*.95,0,-Math.cos(c)*.95]}]),t.push([V.ico,"#ffb86b",{p:[n+Math.cos(c)*h,s+a*.78+h*.4,r+Math.sin(c)*h],s:.2*o,boost:1.5}])}}},(i,t,e,n,s,r,o)=>{if(e()<.68){let a=(3.2+e()*2.4)*o;i.push([V.taper,"#4a4468",{p:[n,s+a*.16,r],s:[.2*o,a*.34,.2*o]}]);for(let l=0;l<4;l++){let c=1-l*.22;i.push([V.cone,"#2f6b86",{p:[n,s+a*(.32+l*.2),r],s:[1.35*c*o,a*.36,1.35*c*o],r:[0,e()*3,0],j:.05,top:"#eaf5ff"}])}}else for(let a=0;a<4;a++){let l=(1.2+e()*2.6)*o,c=e()*6.28;(a?i:t).push([V.octa,["#7fc4ff","#b9e4ff","#6fa4f0"][a%3],{p:[n+Math.cos(c)*.6*o,s+l*.5,r+Math.sin(c)*.6*o],s:[.32*o,l*.75,.32*o],r:[Math.cos(c)*.35,0,-Math.sin(c)*.35],top:"#f2fbff",boost:a?1:.92}])}},(i,t,e,n,s,r,o)=>{let a=e(),l=[["#ff6f7d","#ffc0a8"],["#ff9a4a","#ffe08a"],["#b06bd8","#ffb8e8"],["#ff5f9e","#ffd0e4"]][Math.floor(e()*4)];if(a<.45)for(let c=0;c<6;c++){let h=c*1.047+e(),d=(1.4+e()*2.2)*o,u=.25+e()*.3;i.push([V.taper,l[0],{p:[n+Math.cos(h)*d*u*.5,s+d*.5,r+Math.sin(h)*d*u*.5],s:[.26*o,d,.26*o],r:[Math.sin(h)*u,0,-Math.cos(h)*u],j:.05,top:l[1]}]),i.push([V.ico,l[1],{p:[n+Math.cos(h)*d*u,s+d,r+Math.sin(h)*d*u],s:.27*o}])}else if(a<.75){let c=(2.4+e()*1.6)*o,h=(e()-.5)*1.2;i.push([V.taper,l[0],{p:[n,s+c*.18,r],s:[.2*o,c*.4,.2*o]}]);for(let d=-3;d<=3;d++)i.push([V.octa,l[0],{p:[n+Math.sin(d*.3)*c*.5*Math.cos(h),s+c*(.35+Math.cos(d*.3)*.34),r+Math.sin(d*.3)*c*.5*Math.sin(h)],s:[.24*o,c*.36,.08],r:[0,-h,-d*.3],top:l[1]}])}else{i.push([V.taper,l[0],{p:[n,s+.5*o,r],s:[.8*o,1.1*o,.8*o],top:l[1]}]);for(let c=0;c<9;c++){let h=c*.698;t.push([V.cone4,"#8ff5e0",{p:[n+Math.cos(h)*.5*o,s+1.45*o,r+Math.sin(h)*.5*o],s:[.1*o,1*o,.1*o],r:[Math.sin(h)*.45,0,-Math.cos(h)*.45],top:"#ffffff",boost:1.05}])}}}];function ky(i,t){let e=ti[i],n=un(t*977+i*31+3),s=[],r=[];for(let o=0;o<bi;o+=4){for(let a=0;a<3;a++)s.push([V.box,e.road[Math.floor(n()*3)],{p:[(a-1)*2.4,-.1-n()*.025,-o-2],s:[2.3,.2,3.9],j:.015}]);for(let a of[-1,1])n()<.86&&s.push([V.box,e.road[0],{p:[a*3.92,.02+n()*.1,-o-2+(n()-.5)*.4],s:[.46,.4,3.1+n()*.6],r:[0,(n()-.5)*.06,0],j:.07,top:e.road[2]}])}s.push([V.box,e.base,{p:[0,-.42,-bi/2],s:[8.1,.5,bi]}]);for(let o=0;o<9;o++){let a=3.6+n()*3.4;s.push([V.cone,e.base,{p:[(n()-.5)*3.4,-.9-a*.57,-(o+.5)*(bi/9)],s:[2.2+n()*1.2,a,2.4+n()],r:[Math.PI,n()*3,0],j:.12,top:e.rock}])}for(let o of[-10,-30])for(let a of[-1,1])s.push([V.taper,"#4b2b4f",{p:[a*4.5,1,o],s:[.12,2.6,.12]}],[V.box,"#4b2b4f",{p:[a*4.36,2.34,o],s:[.5,.1,.12]}]),s.push([V.cone,"#d8574f",{p:[a*4.16,2.42,o],s:[.36,.26,.36],top:"#ff9a72"}],[V.disc,"#d8574f",{p:[a*4.16,1.72,o],s:[.2,.08,.2]}]);for(let o of[-1,1]){for(let d=0;d<3;d++){let u=2.4+n()*2.6,f=o*(6.4+u+n()*4+d%2*5),x=-1.8+n()*1.8,_=-6-d*13-n()*5;dp(s,n,e,f,x,_,u);let g=1+Math.floor(n()*2);for(let m=0;m<g;m++)fp[i](s,r,n,f+(n()-.5)*u*.9,x+.2,_+(n()-.5)*u*.7,.75+n()*.5);for(let m=0;m<3;m++)s.push([V.ico0,e.rock,{p:[f+(n()-.5)*u*1.5,x+.3,_+(n()-.5)*u*1.1],s:.2+n()*.35,j:.2,top:e.road[1]}])}let a=7+n()*6,l=o*(32+n()*22),c=-9+n()*15,h=-n()*bi;dp(s,n,e,l,c,h,a);for(let d=0;d<4;d++)fp[i](s,r,n,l+(n()-.5)*a*1.2,c+.2,h+(n()-.5)*a,1.5+n());i===1&&r.push([V.box,"#d9fff0",{p:[l-o*a*.8,c-14,h],s:[1.5,28,.3],top:"#ffffff",boost:.85}])}if(t%3===0){for(let a of[-1,1])s.push([V.taper,e.base,{p:[a*6.2,2,-20],s:[.95,12,1.1],j:.12,top:e.road[1]}]);s.push([V.arc,e.road[1],{p:[0,7.4,-20],s:[6.1,3.4,6],j:.05,top:e.road[2]}],[V.box,e.road[0],{p:[0,11.2,-20],s:[15.5,.7,2],j:.16,top:e.road[2]}]);for(let a=0;a<6;a++)s.push([V.cone4,e.grass,{p:[-6+a*2.3+n(),10.3-n()*.6,-20+.95],s:[.3,1.3+n()*1.6,.14],r:[Math.PI,0,0],top:e.grassTop}])}return{solid:$t(s,n),glow:r.length?$t(r,n):null}}function zy(){let e=new Uint8Array(262144),n=un(4242),s=[0,1,2,3].map(a=>Float32Array.from({length:(8<<a)**2},n)),r=(a,l,c)=>{let h=8<<a,d=s[a],u=l/256*h,f=c/256*h,x=Math.floor(u),_=Math.floor(f),g=u-x,m=f-_;g=g*g*(3-2*g),m=m*m*(3-2*m);let v=(E,S)=>d[S%h*h+E%h];return(v(x,_)*(1-g)+v(x+1,_)*g)*(1-m)+(v(x,_+1)*(1-g)+v(x+1,_+1)*g)*m};for(let a=0;a<256;a++)for(let l=0;l<256;l++){let c=r(0,l,a)*.5+r(1,l,a)*.25+r(2,l,a)*.125+r(3,l,a)*.0625;e.set([c*255,r(0,l,a)*255,0,255],(a*256+l)*4)}let o=new ds(e,256,256);return o.wrapS=o.wrapT=Zs,o.magFilter=Ve,o.minFilter=yi,o.generateMipmaps=!0,o.needsUpdate=!0,o}var pp=`
  uniform sampler2D uNoise;
  float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float noise(vec2 p) { return texture2D(uNoise, p * 0.125).g; }
  float fbm(vec2 p) { return texture2D(uNoise, p * 0.125).r; }`,lc=new le,Hy=new It,cc=class{constructor(t){this.scene=t,this.mix={};for(let o of["top","mid","low","sun","cloud","cloudShade","light","sky","ground","mote"])this.mix[o]=new It(ti[0][o]);for(let o of["power","ambient","stars","sunY","moteFall"])this.mix[o]=ti[0][o];t.fog=new Xr(this.mix.low,55,205),this.hemi=new xs(this.mix.sky,this.mix.ground,1.5),this.sun=new vs(this.mix.light,2.4),this.sun.position.set(-9,17,9),this.sun.target.position.set(0,0,-14),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(1536,1536),Object.assign(this.sun.shadow.camera,{left:-16,right:16,top:34,bottom:-18,near:1,far:70}),this.sun.shadow.bias=-8e-4,this.sun.shadow.normalBias=.03,t.add(this.hemi,this.sun,this.sun.target);let e=this.mix;this.skyUniforms={uNoise:{value:zy()},uTime:vn,uTop:{value:e.top},uMid:{value:e.mid},uLow:{value:e.low},uSun:{value:e.sun},uCloud:{value:e.cloud},uShade:{value:e.cloudShade},uStars:{value:0},uSunY:{value:.17},uBend:Qn};let n=new ce(new ms(500,32,20),new Pe({side:We,depthWrite:!1,uniforms:this.skyUniforms,vertexShader:"varying vec3 vDir; void main() { vDir = position; gl_Position = projectionMatrix * viewMatrix * vec4(position + cameraPosition, 1.0); }",fragmentShader:`
        varying vec3 vDir; uniform vec3 uTop, uMid, uLow, uSun, uCloud, uShade; uniform float uTime, uStars, uSunY; uniform vec2 uBend;
        ${pp}
        void main() {
          vec3 d = normalize(vDir);
          float h = d.y;
          vec3 c = mix(uLow, uMid, smoothstep(-0.02, 0.16, h));
          c = mix(c, uTop, smoothstep(0.1, 0.62, h));
          vec3 sd = normalize(vec3(0.26 - uBend.x * 160.0, uSunY, -1.0));
          float a = acos(clamp(dot(d, sd), -1.0, 1.0));
          c += uSun * (0.5 * exp(-a * 5.5) + 0.35 * exp(-a * 18.0));
          float disc = smoothstep(0.093, 0.088, a);
          float bands = uStars > 0.5 ? 1.0 - 0.16 * smoothstep(0.45, 0.62, noise(d.xy * 26.0)) : 1.0;
          c = mix(c, uSun * 1.35 * bands, disc);
          vec2 p = d.xz / (h + 0.16);
          float w = fbm(p * vec2(0.8, 1.7) + vec2(uTime * 0.012, 0.0));
          float cl = smoothstep(0.5, 0.78, w) * smoothstep(0.02, 0.16, h) * (1.0 - smoothstep(0.55, 0.95, h));
          vec3 cc = mix(uShade, uCloud, smoothstep(0.5, 0.86, fbm(p * vec2(0.8, 1.7) + vec2(uTime * 0.012, 0.09))));
          c = mix(c, cc, cl * 0.78 * (1.0 - disc * 0.5));
          if (uStars > 0.01) {
            vec2 g = vec2(atan(d.x, -d.z) * 46.0, h * 60.0), id = floor(g);
            float n = hash(id);
            float s = smoothstep(0.12, 0.0, length(fract(g) - 0.5 - (vec2(hash(id + 3.0), hash(id + 7.0)) - 0.5) * 0.7)) * step(0.86, n);
            c += s * uStars * smoothstep(0.12, 0.4, h) * (0.6 + 0.6 * sin(uTime * 2.0 + n * 90.0)) * (1.0 - cl);
          }
          gl_FragColor = vec4(c, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}));n.frustumCulled=!1,n.renderOrder=20,t.add(n),this.seaUniforms={...this.skyUniforms,uS:{value:0}};let s=new ce(new xi(900,460,60,60).rotateX(-Math.PI/2).translate(0,-21,-200),new Pe({uniforms:this.seaUniforms,vertexShader:`varying vec3 vW; ${Vi} void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * bendWorld(w); }`,fragmentShader:`
        varying vec3 vW; uniform vec3 uLow, uCloud, uShade, uMid; uniform float uTime, uS;
        ${pp}
        void main() {
          vec2 p = vec2(vW.x, vW.z - uS * 0.6) * 0.032;
          float n = fbm(p + fbm(p * 0.7 + uTime * 0.02) * 1.4);
          vec3 c = mix(uShade, mix(uMid, uCloud, 0.6), smoothstep(0.28, 0.72, n));
          c = mix(c, uLow, smoothstep(40.0, 190.0, length(vW.xz)));
          gl_FragColor = vec4(c, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}));s.frustumCulled=!1,s.renderOrder=10,t.add(s),this.bank=ti.map(()=>[]),this.wait=0,this.chunks=Array.from({length:fr},()=>{let o=new ce(this.piece(0,0).solid,yn),a=new ce(this.piece(0,0).solid,Xe);return o.receiveShadow=!0,o.castShadow=!0,o.frustumCulled=a.frustumCulled=!1,t.add(o,a),{a:o,b:a,index:null}});let r=fr*bi/10;this.flames=new di($t([[V.ball,"#ff9a3d",{s:[.17,.24,.17],top:"#fff2b0",boost:1.9}]]),Xe,r),this.pools=new di(Gy(),up,r);for(let o of[this.flames,this.pools])o.frustumCulled=!1,o.instanceMatrix.setUsage(To),t.add(o);this.motes=this.buildMotes(),t.add(this.motes),this.landIndex=0}buildMotes(){let e=new Float32Array(780),n=new Float32Array(260);for(let o=0;o<260;o++)e.set([Math.random()*44,Math.random()*16,Math.random()*70],o*3),n[o]=Math.random();let s=new be;s.setAttribute("position",new Te(e,3)),s.setAttribute("k",new Te(n,1)),this.moteUniforms={uTime:vn,uS:{value:0},uFall:{value:0},uColour:{value:this.mix.mote},uScale:{value:900},uBend:Qn};let r=new fi(s,new Pe({transparent:!0,depthWrite:!1,uniforms:this.moteUniforms,vertexShader:`
        attribute float k; varying float vA; uniform float uTime, uS, uFall, uScale; ${Vi}
        void main() {
          vec3 p = position;
          p.x = mod(p.x + sin(uTime * 0.7 + k * 40.0) * 1.2, 44.0) - 22.0;
          p.y = mod(p.y - uFall, 16.0) - 2.0;
          p.z = mod(p.z + uS, 70.0) - 64.0;
          vec4 mv = viewMatrix * bendWorld(vec4(p, 1.0));
          vA = (0.55 + 0.45 * sin(uTime * 2.0 + k * 60.0)) * smoothstep(-64.0, -45.0, p.z) * smoothstep(-1.5, -5.0, mv.z);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = uScale * (0.05 + 0.08 * k) / max(1.0, -mv.z);
        }`,fragmentShader:`varying float vA; uniform vec3 uColour; void main() { float d = length(gl_PointCoord - 0.5); gl_FragColor = vec4(uColour * 1.25, smoothstep(0.5, 0.2, d) * vA * 0.85);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));return r.frustumCulled=!1,r}piece(t,e){return this.bank[t][e]??=ky(t,vu[e])}prepare(){for(let t=0;t<ti.length;t++)for(let e=0;e<vu.length;e++)if(!this.bank[t][e])return this.piece(t,e),!0;return!1}landAt(t){return Math.floor(Math.max(0,t)/By)%ti.length}update(t,e,n,s){s&&(this.wait+=e)>.12&&(this.wait=0,this.prepare()||(this.wait=-1e9));let r=Math.floor((t-14)/bi);for(let h=0;h<fr;h++){let d=r+h,u=this.chunks[(d%fr+fr)%fr];if(u.index!==d){u.index=d;let f=this.piece(this.landAt(d*bi),((d*7+5)%11+11)%11%vu.length);u.a.geometry=f.solid,u.b.visible=!!f.glow,f.glow&&(u.b.geometry=f.glow)}u.a.position.z=u.b.position.z=t-d*bi,u.a.castShadow=h<2}let o=Math.floor((t-14)/20)*20+10;for(let h=0;h<this.flames.count;h++){let d=o+Math.floor(h/2)*20,u=(h%2?1:-1)*4.16,f=Tn.clamp((t+26-d)/9,0,1),x=f*(1+Math.sin(f*Math.PI)*.7)*(1+Math.sin(vn.value*11+h*2)*.07*f);lc.makeScale(x+1e-4,x+1e-4,x+1e-4).setPosition(u,2.04,t-d),this.flames.setMatrixAt(h,lc),n&&f>0&&n.add(u,2.04,t-d,.62*x,.27*x,.07*x,2.6),lc.makeScale(x+1e-4,1,x+1e-4).setPosition(u*.86,.035,t-d),this.pools.setMatrixAt(h,lc)}this.flames.instanceMatrix.needsUpdate=this.pools.instanceMatrix.needsUpdate=!0;let a=ti[this.landAt(t+30)],l=1-Math.exp(-e*.9);for(let h in this.mix)this.mix[h].isColor?this.mix[h].lerp(Hy.set(a[h]),l):this.mix[h]+=(a[h]-this.mix[h])*l;let c=this.mix;this.scene.fog.color.copy(c.low),this.hemi.color.copy(c.sky),this.hemi.groundColor.copy(c.ground),this.hemi.intensity=c.ambient,this.sun.color.copy(c.light),this.sun.intensity=c.power,this.skyUniforms.uStars.value=c.stars,this.skyUniforms.uSunY.value=c.sunY,this.seaUniforms.uS.value=t,this.moteUniforms.uS.value=t,this.moteUniforms.uFall.value+=c.moteFall*e*2,Qn.value.x=Math.sin(t/170)*85e-5+Math.sin(t/71)*3e-4,Qn.value.y=85e-5+Math.sin(t/240)*35e-5}};function Gy(){let i=new gi(1.9,20).rotateX(-Math.PI/2),t=new Float32Array(i.attributes.position.count*3);return t.set([.55,.24,.07]),i.setAttribute("color",new Te(t,3)),i}var ln="#1a1030",Ts="#3a2560",zn="#e9d9c4",Lo="#b79f94",Vy="#e8fff4",pr="#ff4d7d",mp="#4df0d0",As=(i,t,e,n=1,s=.35,r=1.6)=>[-1,1].map(o=>[V.ball,Vy,{p:[i+o*.2*n,t,e],s:[.11*n,.15*n,.05],r:[0,0,o*s],boost:r}]),hc=(i,t,e,n,s)=>[-1,1].map(r=>[V.box,s,{p:[i+r*.13,t,e],s:[.34,.09,.04],r:[0,0,-r*n*.75],boost:1.7}]),gp={bramble(){let i=un(5),t=[],e=[];for(let n=0;n<7;n++){let s=-.95+n*.31,r=.55+i()*.35;t.push([V.arc,ln,{p:[s,0,(i()-.5)*.4],s:[.42,r,.9],r:[0,i()*1.2-.6,(i()-.5)*.3],top:"#7c2f73"}]);for(let o=0;o<3;o++){let a=.5+i()*2.1;t.push([V.cone4,"#5a2560",{p:[s+Math.cos(a)*.44,Math.sin(a)*r,(i()-.5)*.3],s:[.06,.26,.06],r:[(i()-.5)*1,0,a-Math.PI/2],top:pr}])}n%2&&e.push([V.ico0,pr,{p:[s,r+.02,.2],s:.085,boost:1.8}])}return e.push(...hc(0,.42,.42,1,mp)),{solid:$t(t,i),glow:$t(e,i)}},ink(){let i=un(9),t=[],e=[];for(let[n,s,r,o]of[[0,0,1.05,1.45],[-.35,.9,.7,.75],[.4,-.95,.68,.7],[.5,.7,.5,.6]])e.push([V.disc,"#a75cff",{p:[n,.012,s],s:[r+.07,.02,o+.07],boost:1.1}]),t.push([V.disc,ln,{p:[n,.03,s],s:[r,.03,o]}]);return t.push([V.ico,Ts,{p:[-.35,.03,.3],s:[.3,.2,.3]}],[V.ico,Ts,{p:[.45,.03,-.6],s:[.2,.14,.2]}]),e.push(...As(-.35,.17,.52,.55,-.2),...As(.45,.12,-.44,.4,.2)),{solid:$t(t,i),glow:$t(e,i)}},beam(){let i=un(12),t=[],e=[];for(let n of[-1,1])t.push([V.taper,Lo,{p:[n*1.12,1.6,0],s:[.15,3.2,.2],top:zn,j:.08}]);t.push([V.box,zn,{p:[0,1.85,0],s:[2.5,1.15,.5],j:.05,top:"#fff1dc"}]),t.push([V.box,ln,{p:[0,2.95,0],s:[2.6,.95,.42],j:.12,top:Ts}]);for(let n=0;n<7;n++)t.push([V.cone4,ln,{p:[-1.05+n*.35,2.42-i()*.15,.24],s:[.13,.45+i()*.35,.08],r:[Math.PI,0,0]}]);return e.push(...As(0,2.95,.26,1.25,.4),...hc(-.62,1.7,.28,-1,pr),...hc(0,1.7,.28,-1,pr),...hc(.62,1.7,.28,-1,pr)),{solid:$t(t,i),glow:$t(e,i)}},totem(){let i=un(21),t=[],e=[];[[.55,1.05,1.1],[1.55,.95,.95],[2.5,1.02,.9]].forEach(([s,r,o],a)=>t.push([V.box,a%2?zn:Lo,{p:[0,s,0],s:[r*1.95,o,r*1.5],r:[0,(i()-.5)*.22,0],j:.09,top:a%2?"#fff1dc":zn}])),t.push([V.ico,ln,{p:[0,3.05,0],s:[1.08,.42,.85],j:.12,top:Ts}]);for(let s=0;s<6;s++)t.push([V.cone4,ln,{p:[-.85+s*.34,2.72-i()*.2,.74],s:[.16,.7+i()*.7,.1],r:[Math.PI,0,0]}]);return t.push([V.box,ln,{p:[0,1.28,.76],s:[.9,.16,.08]}],[V.box,ln,{p:[0,.42,.82],s:[.5,.3,.06]}]),e.push(...As(0,1.68,.77,1.7,.45)),{solid:$t(t,i),glow:$t(e,i)}},totem1(){let i=un(27),t=[],e=[];t.push([V.tube,Lo,{p:[0,.16,0],s:[.78,.32,.7],j:.05,top:zn}]),t.push([V.ball,zn,{p:[0,1.3,0],s:[1.02,1.08,.86],j:.05,top:"#fff1dc"}]),t.push([V.tube,Lo,{p:[0,2.38,0],s:[.56,.42,.52],top:zn}],[V.disc,zn,{p:[0,2.62,0],s:[.78,.16,.7],top:"#fff1dc"}]);for(let n of[-1,1])t.push([V.ring,"#c8705a",{p:[n*.98,1.86,0],s:[.34,.46,.9],top:"#ff9a72"}]);t.push([V.disc,"#c8705a",{p:[0,.86,0],s:[.98,.14,.84]}],[V.disc,"#c8705a",{p:[0,1.95,0],s:[.87,.1,.74]}]),t.push([V.ico,ln,{p:[0,2.86,0],s:[.68,.36,.6],j:.12,top:Ts}]);for(let n=0;n<5;n++)t.push([V.cone4,ln,{p:[-.56+n*.28,2.45-i()*.2,.6+n%2*.12],s:[.15,.8+i()*.8,.1],r:[Math.PI,0,0]}]);return e.push(...As(0,1.42,.86,1.5,.4)),{solid:$t(t,i),glow:$t(e,i)}},totem2(){let i=un(29),t=[],e=[];t.push([V.box,Lo,{p:[0,.2,0],s:[1.95,.4,1.5],j:.05,top:zn}]);for(let n=0;n<3;n++)t.push([V.tube,n%2?zn:"#f3e6d2",{p:[(i()-.5)*.12,.78+n*.74,0],s:[.86-n*.02,.72,.78],r:[0,i(),(i()-.5)*.09],j:.05,top:"#fff1dc"}]);t.push([V.cone,zn,{p:[.3,2.95,-.1],s:[.52,.72,.52],j:.16,top:"#fff1dc"}]);for(let n=0;n<9;n++)t.push([V.arc,ln,{p:[Math.cos(n*.7)*.5,.5+n*.27,.42+Math.sin(n*1.7)*.2],s:[.62,.5,.9],r:[.2,n*.5,n*1.3],top:"#7c2f73"}]);t.push([V.ball,ln,{p:[0,1.5,.62],s:[.6,.52,.36],top:Ts}]),e.push(...As(0,1.54,.98,1.5,.15));for(let[n,s]of[[-.6,.72],[.62,1.05],[-.5,2.3],[.5,2.45]])e.push([V.ico0,pr,{p:[n,s,.66],s:.09,boost:1.8}]);return{solid:$t(t,i),glow:$t(e,i)}},wisp(){let i=un(33),t=[],e=[];t.push([V.ball,ln,{p:[0,1.25,0],s:[.82,.72,.72],top:"#5b3a9a"}]);for(let n=0;n<7;n++){let s=n/7*6.28;t.push([V.cone,Ts,{p:[Math.cos(s)*.5,.52,Math.sin(s)*.45],s:[.13,.95,.13],r:[Math.PI+Math.sin(s)*.25,0,Math.cos(s)*.25],top:ln}])}return e.push(...As(0,1.3,.68,1.6,-.25),[V.ring,"#a75cff",{p:[0,.95,0],s:[.78,.68,.6],r:[Math.PI/2,0,0],boost:1.6}]),{solid:$t(t,i),glow:$t(e,i)}}},xp=4;function _p(){let i=un(41),t=[],e=[];t.push([V.box,"#8a7f8c",{p:[0,.72,-2],s:[2.1,1.5,4],top:"#b9aeb6"}]);for(let n of[-.45,-3.55])t.push([V.box,"#d8d0d2",{p:[0,.72,n],s:[2.28,1.5,.72],j:.04,top:"#f4eeee"}]);for(let n of[-1,-3])t.push([V.box,"#ffffff",{p:[0,1.59,n],s:[2.36,.22,1.94],j:.02}]);for(let n of[-1,1])t.push([V.disc,"#5a4a62",{p:[n*1.05,.72,-2],s:[.42,.05,.42],r:[0,0,Math.PI/2]}]),e.push([V.ico0,"#ffb45a",{p:[n*1.08,.72,-2],s:[.1,.24,.2],boost:1.5}]),e.push([V.box,"#ffcf7a",{p:[n*1.13,1.715,-2],s:[.07,.05,3.7],boost:1.25}]);return{solid:$t(t,i),glow:$t(e,i)}}function vp(){let i=[[V.wedge,"#c9bfc4",{p:[0,.85,-3],s:[2.34,1.7,6],top:"#ffffff"}]],t=[],e=Math.atan(1.7/6);for(let n of[.24,.5,.76])for(let s of[-1,1])t.push([V.box,mp,{p:[s*.36,1.7*n+.03,-6*n],s:[.92,.05,.2],r:[e,s*-.62,0],boost:1.5}]);for(let n of[-1,1])t.push([V.box,"#ffcf7a",{p:[n*1.13,.865,-3],s:[.07,.05,6.1],r:[e,0,0],boost:1.25}]);return{solid:$t(i),glow:$t(t)}}function yu(){let i=[],t=[];for(let e of[-1,1])i.push([V.octa,e<0?"#ff5f6d":"#ffb52e",{p:[e*.2,.12,0],s:[.42,.62,.07],r:[0,e*.35,0],top:e<0?"#ff9a8a":"#fff0a8"}]),i.push([V.ball,"#2b1636",{p:[e*.17,.18,.09],s:[.055,.085,.03]}]);for(let e=0;e<4;e++)t.push([V.octa,["#4df0d0","#ffd34d"][e%2],{p:[Math.sin(e*1.4)*.12,-.62-e*.2,0],s:[.1,.07,.03],boost:1.5}]);return{solid:$t(i),glow:$t(t)}}var yp={kite:yu,bloom(){let i=[],t=[];for(let e=0;e<8;e++){let n=e/8*6.283;i.push([V.ball,"#ff7aa2",{p:[Math.cos(n)*.72,.13,Math.sin(n)*.72],s:[.46,.07,.24],r:[0,-n,.24],top:"#ffe1ea"}])}return t.push([V.ball,"#ffe27a",{p:[0,.16,0],s:[.42,.16,.42],boost:1.5}],[V.ring,"#ffb0c8",{p:[0,.06,0],s:[1.12,1.12,.4],r:[Math.PI/2,0,0],boost:1.5}]),{solid:$t(i),glow:$t(t)}},lodestone(){let i=[],t=[[V.octa,"#59d8ff",{s:[.26,.4,.26],boost:1.7}]];for(let e=0;e<6;e++){let n=e/6*6.283;i.push([V.ico0,"#5d6d8c",{p:[Math.cos(n)*.56,Math.sin(n*2)*.09,Math.sin(n)*.56],s:.14,top:"#cfe6ff"}])}return{solid:$t(i),glow:$t(t)}},twin(){let i=[];for(let t of[-1,1])i.push([V.ball,"#ff6a2b",{p:[t*.24,-.1,0],s:[.24,.26,.24],boost:1.5}],[V.cone,"#ff8a35",{p:[t*.24,.24,0],s:[.2,.6,.2],r:[0,0,t*.2],top:"#fff0a8",boost:1.6}]);return{glow:$t(i)}},bell(){return{solid:$t([[V.taper,"#7fe0c4",{p:[0,0,0],s:[.46,.62,.46],top:"#e9fff8"}],[V.disc,"#d9fff2",{p:[0,-.32,0],s:[.54,.09,.54]}],[V.ring,"#d9fff2",{p:[0,.42,0],s:.13}]]),glow:$t([[V.ball,"#fff3b0",{p:[0,-.42,0],s:.13,boost:1.8}]])}},kindling(){let i=[];for(let t=0;t<5;t++)i.push([V.tube,"#8a5236",{p:[(t-2)*.1,-.2,t%2*.12],s:[.065,.85,.065],r:[.2,0,(t-2)*.3],top:"#d99a63"}]);return{solid:$t(i),glow:$t([[V.cone,"#ff5a2a",{p:[0,.3,.05],s:[.24,.62,.24],top:"#ffe98a",boost:1.7}]])}}},Mp=()=>$t([[V.octa,"#ffb52e",{s:[.2,.33,.2],top:"#fff6c9",boost:1.75}]]);var Xy=(i,t)=>new Pe({transparent:!0,depthWrite:!1,side:sn,uniforms:{uTime:vn,uPower:{value:1},uBlow:{value:.5},uInner:{value:new It(i)},uOuter:{value:new It(t)}},vertexShader:`
    uniform float uTime, uPower, uBlow; varying float vH; varying vec3 vN, vV;
    void main() {
      vec3 p = position; float h = clamp(p.y, 0.0, 1.3); vH = h / 1.3;
      p.xz *= 0.75 + 0.25 * uPower;
      p.x += sin(uTime * 9.0 + h * 5.0) * 0.13 * h * h;
      p.z += (uBlow + sin(uTime * 12.0 + h * 6.0) * 0.12) * h * h;
      p.y *= uPower * (1.0 + 0.09 * sin(uTime * 17.0));
      vec4 mv = modelViewMatrix * vec4(p, 1.0);
      vN = normalMatrix * normal; vV = -mv.xyz;
      gl_Position = projectionMatrix * mv;
    }`,fragmentShader:`
    uniform vec3 uInner, uOuter; varying float vH; varying vec3 vN, vV;
    void main() {
      float f = abs(dot(normalize(vN), normalize(vV)));
      vec3 c = mix(uInner * 1.7, uOuter * 1.5, clamp(vH * 1.15 + (1.0 - f) * 0.55, 0.0, 1.0));
      gl_FragColor = vec4(c, (1.0 - smoothstep(0.72, 1.0, vH)) * smoothstep(0.0, 0.35, f));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}),bp=new ho([[0,-.05],[.27,0],[.33,.16],[.27,.42],[.16,.72],[.07,1.02],[0,1.3]].map(i=>new rt(...i)),14),Si=(i,t=yn)=>{let e=new ce($t(i),t);return e.castShadow=t===yn,e},uc=(i,...t)=>{let e=new je;return e.position.set(...i),e.add(...t),e},qy=(()=>{let i=new ir([[-.02,0],[.2,.36],[.05,.36],[.17,.72],[-.13,.72],[-.2,.27],[-.05,.27]].map(t=>new rt(...t)));return new co(i,{depth:.1,bevelEnabled:!1}).translate(0,0,-.05)})(),Do=i=>[-1,1].flatMap(i),Yy={cinder:{light:[.55,.22,.05],limb:["#3b2436","#6d3a48","#ff7a2e"],shoe:["#d8574f","#ff8a68"],solid:[[V.ball,"#3b2436",{p:[0,.02,0],s:[.45,.5,.41],top:"#6d3a48"}],[V.ball,"#3b2436",{p:[0,.4,0],s:[.41,.34,.38],top:"#6d3a48"}],[V.box,"#f3e2c2",{p:[0,.02,.43],s:[.4,.4,.2],j:.04}],[V.box,"#d8574f",{p:[0,.13,.47],s:[.44,.17,.2],j:.03}]],glow:[[V.ball,"#ff7a2e",{p:[0,-.04,-.13],s:[.31,.31,.31],top:"#ffd27a",boost:1.35}],[V.box,"#ff7a2e",{p:[.3,-.1,.25],s:[.05,.3,.05],r:[0,0,.5],boost:1.6}],[V.box,"#ff7a2e",{p:[-.32,-.02,.22],s:[.05,.26,.05],r:[0,0,-.6],boost:1.6}],[V.box,"#ff7a2e",{p:[.2,.52,.31],s:[.04,.2,.04],r:[.3,0,-.7],boost:1.6}],[V.box,"#ff7a2e",{p:[-.12,.45,.36],s:[.04,.16,.04],r:[.2,0,.5],boost:1.6}]],flame:{colours:["#fff0a0","#ff4a1c"],at:[[0,.58,.02,1],[-.17,.54,.05,.66],[.18,.54,.06,.7]]}},pip:{light:[.3,.5,.06],limb:["#24507e","#4f8cc4","#ffd45e"],shoe:["#e7a52b","#ffd45e"],face:.44,arm:.33,solid:[[V.ball,"#24507e",{p:[0,0,0],s:[.33,.44,.31],top:"#4f8cc4"}],[V.ball,"#2f6496",{p:[0,.44,0],s:[.42,.35,.37],top:"#72b0e2"}],...Do(i=>[[V.tube,"#1d3552",{p:[i*.17,.87,-.05],s:[.022,.3,.022],r:[-.25,0,-i*.35]}],[V.ball,"#ff9f8a",{p:[i*.29,.34,-.25],s:[.06,.045,.03]}]])],glow:Do(i=>[[V.ball,"#e8ff6a",{p:[i*.225,1.03,-.09],s:.065,boost:1.5}]]),build(i){let t=uc([0,-.06,.24],Si([[V.ball,"#b8f23c",{p:[0,-.04,.2],s:[.3,.29,.36],top:"#f6ffb0",boost:1.45}]],Xe),Si([.08,.26].map(r=>[V.ring,"#1d3552",{p:[0,-.04,r],s:[.29,.28,.5]}]))),e=new On({color:"#d9fbff",transparent:!0,opacity:.62,side:sn,depthWrite:!1}),n=new gi(1,18),s=Do(r=>[[.62,.3,.55],[.44,.2,.05]].map(([o,a,l])=>{let c=new ce(n,e);c.scale.set(o/2,a/2,1),c.position.x=r*o/2;let h=uc([r*.1,.24,.27],c);return h.userData={k:r,tilt:l},[h]}).flat());return i.add(t,...s),({power:r,t:o,still:a})=>{t.scale.setScalar(.45+.62*r+Math.sin(o*6)*.02);for(let l of s)l.rotation.set(0,-l.userData.k*(.35+Math.sin(o*(a?16:70))*.4),l.userData.k*l.userData.tilt)}}},tuff:{light:[.55,.2,.32],limb:["#6b6f7d","#8f949e","#a9adb3"],shoe:["#5c8f3f","#8cc45c"],face:.33,solid:[[V.ico,"#686c7a",{p:[0,.12,0],s:[.5,.56,.45],j:.14,top:"#a7abb4"}],[V.ico,"#5c9a45",{p:[0,.55,.03],s:[.44,.2,.41],j:.12,top:"#a5d66a"}],[V.ico,"#5c9a45",{p:[-.2,.18,.36],s:[.2,.15,.12],j:.1,top:"#8cc45c"}],[V.ico,"#6fae4e",{p:[.24,-.1,.33],s:[.15,.12,.11],j:.1,top:"#a5d66a"}],[V.tube,"#4c8a3a",{p:[0,.82,.02],s:[.035,.36,.035]}],...Do(i=>[[V.ball,"#5fae45",{p:[i*.19,.87,.02],s:[.19,.035,.09],r:[0,0,i*.45],top:"#b7e876"}]])],glow:[],build(i){let t=[0,1,2,3,4].map(n=>n/5*6.283),e=uc([0,1.02,.02],Si([[V.ball,"#ffe27a",{p:[0,.07,0],s:.1,boost:1.6}],...t.map(n=>[V.ball,"#ff5f93",{p:[Math.cos(n)*.15,.06,Math.sin(n)*.15],s:[.12,.045,.085],r:[0,-n,.55],top:"#ffb8d0",boost:1.3}])],Xe));return i.add(e),({power:n,t:s})=>{e.scale.setScalar(.3+1.05*n),e.rotation.set(Math.sin(s*3)*.12,s*.6,Math.sin(s*2.3)*.12)}}},wick:{light:[.6,.32,.1],limb:["#8a2531","#c0404a","#ffc36b"],shoe:["#2b1636","#54345f"],face:.3,eyes:"dark",solid:[[V.disc,"#8a2531",{p:[0,.68,0],s:[.27,.11,.27],top:"#d8515a"}],[V.disc,"#8a2531",{p:[0,-.33,0],s:[.27,.1,.27],top:"#d8515a"}],...[-.17,.02,.22,.42].map(i=>[V.ring,"#d98a4a",{p:[0,i,0],s:[[.4,.475,.475,.41][Math.round((i+.17)/.195)],[.4,.475,.475,.41][Math.round((i+.17)/.195)],.16],r:[Math.PI/2,0,0]}]),[V.box,"#ffc93d",{p:[0,-.02,.5],s:[.05,.26,.05]}],[V.cone,"#ffc93d",{p:[0,-.24,.5],s:[.08,.24,.08],top:"#fff0b0"}]],glow:[[V.ball,"#ffab5c",{p:[0,.14,0],s:[.47,.55,.45],top:"#fff3d6",boost:1.04}]],flame:{colours:["#fffbe0","#ffa31c"],at:[[0,.72,0,.72]]}},squall:{light:[.55,.45,.08],limb:["#4f4a7c","#8d86bd","#cfc9ee"],shoe:["#f0a81c","#ffd95e"],face:.32,solid:[[V.ball,"#5d578e",{p:[0,.12,0],s:[.45,.48,.4],top:"#a9a2d6"}],...[[-.34,.1,.12,.25],[.35,.06,.1,.26],[-.25,.5,.06,.27],[.27,.5,.05,.25],[0,.64,.05,.29],[0,.22,.3,.3],[-.2,-.14,.22,.23],[.2,-.16,.22,.22]].map(([i,t,e,n])=>[V.ball,"#7770a8",{p:[i,t,e],s:n,top:"#dcd7f5"}])],glow:[],build(i){let t=(n,s,r,o,a)=>{let l=Si([[qy,"#ffc21c",{top:"#fff08a",boost:1.3}]],Xe);return l.position.set(n,s,r),l.rotation.z=a,l.userData.k=o,l},e=[t(0,.84,0,1.05,0),t(-.25,.68,.05,.72,.6),t(.27,.68,.05,.72,-.6)];return i.add(...e),({power:n,t:s})=>e.forEach((r,o)=>r.scale.setScalar(r.userData.k*(.25+.85*n)*(Math.sin(s*13+o*2.1)>.82?1.2:1)))}},rime:{light:[.1,.34,.6],limb:["#4aa3d8","#a8e4ff","#eafcff"],shoe:["#2b5fa8","#6fb4f0"],face:.38,solid:[[V.ico0,"#58b4e6",{p:[0,0,0],s:[.46,.54,.42],top:"#c4f0ff"}],[V.ico0,"#7ecbf2",{p:[0,.42,0],s:[.45,.38,.4],r:[0,.6,0],top:"#effcff"}],...[[-.36,.62,.02,.34,.75],[.36,.62,.02,.34,-.75],[-.23,.74,.12,.4,.4],[.23,.74,.12,.4,-.4]].map(([i,t,e,n,s])=>[V.cone4,"#6cc6f4",{p:[i,t,e],s:[.09,n,.09],r:[.2,0,s],top:"#ffffff"}]),...[[0,.3,.42,1.1],[0,.04,.46,1.25],[0,-.2,.42,1.4]].map(([i,t,e,n])=>[V.cone4,"#6cc6f4",{p:[i,t,e],s:[.1,.3,.1],r:[n,0,0],top:"#ffffff"}])],glow:[[V.octa,"#4db8ff",{p:[0,-.02,-.34],s:[.13,.19,.12],top:"#d8f6ff",boost:1.5}]],flame:{colours:["#f2fdff","#2f8dff"],at:[[0,.62,.02,.92],[-.12,.62,.05,.6],[.13,.62,.05,.62]]}}},$y=[new It("#ffffff"),new It("#ff2f7e")];function dc(i){let t=Yy[i],e=new je;e.add(Si(t.solid)),t.glow.length&&e.add(Si(t.glow,Xe));let n=t.face??.42,s=t.eyes==="dark",r=Si(Do(m=>[...s?[]:[[V.ball,"#fff8e8",{p:[m*.16,0,0],s:[.115,.145,.05],boost:.92}]],[V.ball,"#2a1430",{p:[m*.15,-.01,-.04],s:s?[.075,.115,.03]:[.066,.092,.03]}],[V.ball,"#ffffff",{p:[m*.15+.022,.03,-.065],s:s?.026:.02,boost:1.4}]]),Xe);r.position.set(0,n,{cinder:-.36,pip:-.35,tuff:-.44,wick:-.42,squall:-.38,rime:-.39}[i]);let o=Si([[V.arc,s?"#8a2531":"#ffb25e",{s:[.085,.07,.3],r:[0,0,Math.PI],boost:s?1:1.3}]],Xe);o.position.set(0,n-.15,r.position.z-.03),e.add(r,o);let[a,l,c]=t.limb,h=(m,v,E,S,A)=>{let w=uc([m,v,0],Si([[V.tube,a,{p:[0,-E/2,0],s:[S,E,S],top:l}],[V.ball,A?t.shoe[0]:l,{p:[0,-E,A?-.07:0],s:A?[.13,.1,.2]:[.1,.1,.1],top:A?t.shoe[1]:c}]]));return e.add(w),w},d=[h(-.19,-.32,.32,.085,!0),h(.19,-.32,.32,.085,!0)],u=[h(-(t.arm??.44),.12,.34,.065,!1),h(t.arm??.44,.12,.34,.065,!1)],f=[],x=null,_=null;t.flame&&(x=Xy(...t.flame.colours),_=t.flame.colours.map(m=>new It(m)),f=t.flame.at.map(([m,v,E,S])=>{let A=new ce(bp,x);return A.position.set(m,v,E),A.scale.setScalar(S),A.rotation.z=-m*1.6,e.add(A),A}));let g=t.build?.(e);return{id:i,body:e,eyes:r,smile:o,legs:d,arms:u,light:t.light,tick(m){if(x){let v=x.uniforms,E=m.ready?$y:_;v.uPower.value=m.power,v.uBlow.value=m.still?.08:.55,v.uInner.value.lerp(E[0],.1),v.uOuter.value.lerp(E[1],.1);for(let S of f)S.visible=m.power>.04}g?.(m)},dispose(){e.traverse(m=>{m.geometry&&m.geometry!==bp&&m.geometry.dispose(),m.material&&m.material!==yn&&m.material!==Xe&&m.material.dispose()})}}}var Sp=new It,fc=class{constructor(t){this.root=new je,this.pivot=new je,this.pivot.position.y=.72,this.root.add(this.pivot),t.add(this.root),this.tail=Array.from({length:12},()=>new L);let e=new be;e.setAttribute("position",new Te(new Float32Array(72),3));let n=[];for(let o=0;o<11;o++)n.push(o*2,o*2+1,o*2+2,o*2+1,o*2+3,o*2+2);e.setIndex(n),e.setAttribute("color",new Te(new Float32Array(72),3)),this.ribbon=new ce(e,new gs({vertexColors:!0,side:sn,emissive:"#2b1420"})),this.ribbon.frustumCulled=!1,t.add(this.ribbon);let s=(o,a,l)=>new Pe({transparent:!0,depthWrite:!1,blending:_i,uniforms:{uTime:vn,uA:{value:0},uC:{value:new It(o).multiplyScalar(l)}},vertexShader:"varying vec3 vN, vV, vP; void main() { vP = position; vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalMatrix * normal; vV = -mv.xyz; gl_Position = projectionMatrix * mv; }",fragmentShader:`varying vec3 vN, vV, vP; uniform vec3 uC; uniform float uA, uTime; void main() { float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), ${a}); float s = 0.75 + 0.25 * sin(vP.z * 9.0 - uTime * 26.0 + vP.x * 5.0); gl_FragColor = vec4(uC * f * s * uA * smoothstep(1.0, -0.35, vP.z), 1.0); }`}),r=new ms(1,28,20);this.comet=new ce(r,s("#ff7a2a","1.6",2.2)),this.comet.scale.set(1.1,1.1,1.8),this.comet.position.set(0,.95,.75),this.bell=new ce(r,s("#6ff5d2","2.6",1.3)),this.bell.position.y=.85,this.root.add(this.comet,this.bell),this.kite=ac(yu()),this.kite.children[0].add(...[-1,1].map(o=>{let a=new ce($t([[V.tube,"#fff6e6",{p:[0,0,0],s:[.014,.95,.014]}]]),yn);return a.position.set(o*.24,-.72,.02),a.rotation.z=o*-.13,a})),this.kite.visible=!1,this.lift=0,this.root.add(this.kite),this.blob=new ce(new gi(.62,18).rotateX(-Math.PI/2),new On({color:"#2b1636",transparent:!0,opacity:.38,depthWrite:!1})),this.blob.visible=!1,t.add(this.blob),this.wear("cinder",{colours:["#ff6a55","#ff8a68"]}),this.phase=0,this.spin=0,this.flip=0,this.squash=0,this.power=1,this.blink=2}wear(t,e){if(this.is?.id!==t&&(this.is&&(this.pivot.remove(this.is.body),this.is.dispose()),this.is=dc(t),this.body=this.is.body,this.pivot.add(this.body),this.collar=null),this.scarf===e&&this.collar)return;this.scarf=e,this.collar&&(this.body.remove(this.collar),this.collar.geometry.dispose());let[n,s]={cinder:[.22,.45],pip:[.18,.31],tuff:[-.02,.53],wick:[-.05,.485],squall:[.02,.47],rime:[.17,.46]}[t];this.collar=new ce($t([[V.tube,e.colours[0],{p:[0,n,0],s:[s,.13,s*.92],top:e.colours[1]}]]),yn),this.collar.castShadow=!0,this.body.add(this.collar),this.dye()}dye(t=0){let{colours:e,stripes:n,shift:s}=this.scarf,r=this.ribbon.geometry.attributes.color,[o,a]=e.map(l=>new It(l));for(let l=0;l<12;l++){let c=n?(l>>1)%2:l/11,h=s?Sp.setHSL((.45+.35*Math.sin(t*.9-l*.22)+1)%1,.85,.62):Sp.copy(o).lerp(a,c);r.setXYZ(l*2,h.r,h.g,h.b),r.setXYZ(l*2+1,h.r,h.g,h.b)}r.needsUpdate=!0}jump(){this.flip=Math.random()<.45?1:0,this.squash=.3}land(){this.flip=0,this.squash=-.35}update(t,e,{idle:n,dead:s}){let r=t.hero,o=vn.value;this.root.position.set(r.x,r.y,0),this.blob.position.set(r.x,t.floor+.03,0),this.blob.scale.setScalar(1/(1+Math.max(0,r.y-t.floor)*.35));let a=t.power.kite>0;this.lift+=((a?1:0)-this.lift)*(1-Math.exp(-e*9)),this.kite.visible=this.lift>.03,this.kite.scale.setScalar(1.35*this.lift),this.kite.position.set(Math.sin(o*2.1)*.12-r.lean*.01,2.62+Math.sin(o*3.3)*.08,.1),this.kite.rotation.set(-.3,0,Math.sin(o*2.1)*.12-r.lean*.02);let l=r.rolling>0;this.phase+=e*(n?2.4:Math.min(25,t.speed*.86));let c=this.phase,h=!r.grounded;l?this.spin-=e*17:this.spin=0;let d=0;h&&this.flip&&(d=-Math.PI*2*Tn.smoothstep(14-r.vy,1,25)),this.pivot.rotation.x=l?this.spin:n?0:d-.13,this.pivot.rotation.z=-Tn.clamp(r.lean*.035,-.5,.5),this.pivot.rotation.y=-Tn.clamp(r.lean*.03,-.45,.45),this.pivot.position.y=l?.42:.72+(h||n?Math.sin(o*2.4)*.02:Math.abs(Math.sin(c))*.11),this.squash+=(0-this.squash)*(1-Math.exp(-e*11));let u=l?.8:1;this.body.scale.set(u*(1-this.squash*.5),u*(1+this.squash),u*(1-this.squash*.5));let f=n?.06:h?.35:1,{legs:x,arms:_,eyes:g,smile:m}=this.is;x[0].rotation.x=l?1.9:h?.9:Math.sin(c)*1.15*f,x[1].rotation.x=l?1.9:h?-.5:-Math.sin(c)*1.15*f,_[0].rotation.set(l?1.6:h?.4:-Math.sin(c)*f,0,h?-2.2:-.32-(n?Math.sin(o*2.4)*.06:0)),_[1].rotation.set(l?1.6:h?.4:Math.sin(c)*f,0,h?2.2:n?2.45+Math.sin(o*7)*.3:.32),this.blink-=e,this.blink<-.12&&(this.blink=1.5+Math.random()*3),g.scale.y=this.blink<0||s?.12:1,m.rotation.z=s?Math.PI:0;let v=s?.02:[.3,.42,.72,1][Math.max(0,t.health)]+(t.comet>0?.55:0)+(t.charge>=1?.12:0);this.power+=(v-this.power)*(1-Math.exp(-e*6)),this.is.tick({power:this.power,t:o,still:n,ready:t.charge>=1||t.comet>0}),this.scarf.shift&&this.dye(o),this.root.visible=!(t.invuln>0&&t.comet<=0&&!a&&!s&&Math.sin(o*38)>.35);let E=this.comet.material.uniforms.uA;E.value+=((t.comet>0?Math.min(1,t.comet*2):0)-E.value)*.2,this.comet.visible=E.value>.01;let S=this.bell.material.uniforms.uA;S.value+=((t.power.bell?1:0)-S.value)*.15,this.bell.visible=S.value>.01,this.bell.scale.setScalar(1.12+Math.sin(o*4)*.03);let A=this.tail[0].set(r.x-.12,r.y+this.pivot.position.y+.22,.4),w=this.ribbon.geometry.attributes.position;for(let p=0;p<12;p++){if(p){let R=this.tail[p],N=this.tail[p-1],F=1-Math.exp(-e*26);R.x+=(N.x+Math.sin(o*8-p*.7)*.022*p*.5-R.x)*F,R.y+=(N.y-(n?.085:.012)+(n?0:Math.sin(o*13-p*.8)*.03)-R.y)*F,R.z=A.z+p*(n?.025:.125)}let y=this.tail[p],P=.09+p*.006;w.setXYZ(p*2,y.x-P,y.y+.03,y.z),w.setXYZ(p*2+1,y.x+P,y.y-.05,y.z)}w.needsUpdate=!0,this.ribbon.geometry.computeVertexNormals(),this.ribbon.visible=this.root.visible}},pc=class{constructor(t){this.group=new je,this.blobs=[];let e=$t([[V.ball,"#0d0720",{top:"#3a2263"}]]);for(let s=0;s<34;s++){let r=s%2?1:-1,o=new ce(e,yn);o.userData={x:r*(2.3+Math.random()*4.6),z:-1.5+Math.random()*4.6,r:.6+Math.random()*.85,k:Math.random()*6},this.group.add(o),this.blobs.push(o)}let n=$t([-1,1].map(s=>[V.ball,"#dffff2",{p:[s*.2,0,0],s:[.1,.15,.04],r:[0,0,s*.3],boost:1.6}]));this.eyes=[[-3.2,.4],[3.3,.1],[-4.9,-1],[5,-.7]].map(([s,r],o)=>{let a=new ce(n,Xe),l=this.blobs[o];return l.userData={x:s,z:r,r:1.15+o%2*.2,k:o*1.7},a.userData={host:l,k:o*1.7},this.group.add(a),a}),t.add(this.group),this.level=0}update(t,e,{idle:n,dead:s}){let r=n?0:s?1.9:(t.comet>0?0:(3-t.health)*.36)+(t.stagger>0?.35:0);if(this.level+=(r-this.level)*(1-Math.exp(-e*(s?1.6:2.6))),this.group.visible=this.level>.02,!this.group.visible)return;let o=vn.value,a=this.level;for(let l of this.blobs){let c=l.userData,h=s?Math.max(0,a-.5)*.62:0;l.position.set(c.x*(1.25-.25*Math.min(1,a))*(1-h),-1.9+a*1.7+Math.sin(o*2.3+c.k)*.25,c.z+Math.sin(o*1.7+c.k)*.3),l.scale.setScalar(c.r*(.8+.2*Math.sin(o*3+c.k*2)))}for(let l of this.eyes){let c=l.userData,h=c.host.scale.x;l.position.copy(c.host.position).add({x:-Math.sign(c.host.position.x)*h*.3,y:h*.56,z:h*.76}),l.rotation.x=-.5,l.scale.y=Math.sin(o*.9+c.k*3)>.96?.1:1}}};var ei=1100,mc=class{constructor(t){this.p=new Float32Array(ei*3),this.c=new Float32Array(ei*3),this.a=new Float32Array(ei*2),this.v=new Float32Array(ei*3),this.life=new Float32Array(ei),this.max=new Float32Array(ei),this.size=new Float32Array(ei),this.g=new Float32Array(ei),this.next=0;let e=new be;e.setAttribute("position",new Te(this.p,3)),e.setAttribute("color",new Te(this.c,3)),e.setAttribute("sa",new Te(this.a,2)),this.uniforms={uScale:{value:900},uBend:Qn},this.points=new fi(e,new Pe({transparent:!0,depthWrite:!1,uniforms:this.uniforms,vertexShader:`attribute vec3 color; attribute vec2 sa; varying vec3 vC; varying float vA; uniform float uScale; ${Vi}
        void main() { vC = color; vA = sa.y; vec4 mv = viewMatrix * bendWorld(vec4(position, 1.0)); gl_Position = projectionMatrix * mv; gl_PointSize = uScale * sa.x / max(0.6, -mv.z); }`,fragmentShader:`varying vec3 vC; varying float vA; void main() { float d = length(gl_PointCoord - 0.5); gl_FragColor = vec4(vC, smoothstep(0.5, 0.25, d) * vA);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),this.points.frustumCulled=!1,t.add(this.points),this.colour=new It}emit(t,e,n,s,r,o,a,l,c,h=0,d=1.6){let u=this.next;this.next=(u+1)%ei,this.p.set([t,e,n],u*3),this.v.set([s,r,o],u*3),this.colour.set(a).multiplyScalar(d),this.c.set([this.colour.r,this.colour.g,this.colour.b],u*3),this.life[u]=this.max[u]=c,this.size[u]=l,this.g[u]=h}burst(t,e,n,s,r,{speed:o=5,up:a=3,size:l=.16,life:c=.6,gravity:h=12,boost:d=1.6}={}){for(let u=0;u<s;u++){let f=Math.random()*6.283,x=Math.random()*2-1,_=Math.sqrt(1-x*x),g=o*(.35+Math.random()*.65);this.emit(t,e,n,Math.cos(f)*_*g,x*g+a,Math.sin(f)*_*g,r[u%r.length],l*(.5+Math.random()),c*(.6+Math.random()*.7),h,d)}}update(t,e){for(let s=0;s<ei;s++){if(this.life[s]<=0){this.a[s*2+1]=0;continue}this.life[s]-=t;let r=Math.max(0,this.life[s]/this.max[s]);this.v[s*3+1]-=this.g[s]*t,this.p[s*3]+=this.v[s*3]*t,this.p[s*3+1]+=this.v[s*3+1]*t,this.p[s*3+2]+=this.v[s*3+2]*t+e,this.a[s*2]=this.size[s]*(.35+.65*r),this.a[s*2+1]=Math.min(1,r*1.8)}let n=this.points.geometry.attributes;n.position.needsUpdate=n.color.needsUpdate=n.sa.needsUpdate=!0}};var Zy=[{id:"cinder",name:"Cinder",price:0,text:"A living ember. Steady, warm and ready for anything."},{id:"pip",name:"Pip",price:500,text:"A firefly with a long reach. Sparks drift in from the lane beside you.",gear:{pull:3}},{id:"tuff",name:"Tuff",price:900,text:"A mossy stone that mends. A lost flame comes back after 30 sparks, not 50.",gear:{mend:30}},{id:"wick",name:"Wick",price:1400,text:"A paper lantern that holds its glow. Power-ups last 40% longer.",gear:{stretch:1.4}},{id:"squall",name:"Squall",price:2e3,text:"A very small storm. The comet is ready after 54 sparks, not 72.",gear:{sparks:54}},{id:"rime",name:"Rime",price:2800,text:"An ice crystal with a cold fire. The comet burns for 6 seconds, not 4.5.",gear:{comet:6}}],Jy=[{id:"coral",name:"Coral",price:0,colours:["#ff6a55","#ff8a68"],text:"The one you set out with."},{id:"tidewater",name:"Tidewater",price:150,colours:["#127a86","#5ff0d4"],text:"Deep teal that lightens to foam."},{id:"marigold",name:"Marigold",price:150,colours:["#ff9d1c","#ffe86b"],text:"Bright enough to be seen from the next island."},{id:"damson",name:"Damson",price:200,colours:["#5b2a86","#e06bd0"],text:"Dark plum with a pink edge."},{id:"candy",name:"Candy stripe",price:350,colours:["#ff3f6e","#fff6e6"],stripes:!0,text:"Stripes all the way down."},{id:"glacier",name:"Glacier",price:250,colours:["#2f7fd6","#e6fbff"],text:"Cold blue that fades to frost."},{id:"bumble",name:"Bumble",price:450,colours:["#ffc21c","#2b1636"],stripes:!0,text:"Yellow and black, for the busy."},{id:"aurora",name:"Aurora",price:700,colours:["#4df0d0","#a06bff"],shift:!0,text:"Never the same colour twice."}],Mu=[{id:"embers",name:"Embers",price:0,colours:["#ff7a2e","#ffc04a"],text:"What every runner leaves behind."},{id:"petals",name:"Petals",price:250,colours:["#ff8fb4","#ffd3e0","#ff5f93"],size:1.5,fall:1.6,life:.9,text:"Blossom that drifts down after you."},{id:"snow",name:"Snowfall",price:350,colours:["#ffffff","#bfeaff","#8fd4ff"],size:1.1,fall:2.4,life:1,text:"Leaves a little winter on the road."},{id:"stardust",name:"Stardust",price:500,colours:["#fff3a8","#9fd0ff","#ffffff"],size:.8,fall:0,life:1.1,rate:1.7,text:"Fine, bright and slow to fade."},{id:"leaves",name:"Fallen leaves",price:400,colours:["#ffb52e","#f2452f","#b5531c"],size:1.5,fall:1.2,life:1,text:"It is always autumn just behind you."},{id:"bubbles",name:"Bubbles",price:600,colours:["#9ff5ff","#ffffff","#d6c4ff"],size:1.7,fall:-1.8,life:1.2,text:"They float up and pop."},{id:"prism",name:"Prism",price:900,colours:["#ff4d6d","#ffb52e","#f8ff5c","#4df0a0","#4db8ff","#b06bff"],size:1.2,fall:-.6,life:.9,rate:1.6,text:"Every colour at once."}],Ky=[{id:"bell",name:"Glass bell",price:60,text:"Start a run with a bell that takes one hit for you."},{id:"jar",name:"Comet in a jar",price:80,text:"Start a run with the comet ready to go."},{id:"start",name:"Kite in a bag",price:100,text:"Start a run in the air, with a line of sparks to follow."},{id:"wind",name:"Second wind",price:150,text:"When your last flame goes out, two light again. Only used up when it saves you."}],jy=[{id:"lodestone",name:"Stronger lodestone",prices:[200,400,800,1600],text:"The lodestone pulls sparks for 2 more seconds a level."},{id:"twin",name:"Longer twin flame",prices:[200,400,800,1600],text:"Double points last 2.5 more seconds a level."},{id:"kite",name:"Longer kite",prices:[250,500,1e3],text:"The kite carries you for 1 more second a level."},{id:"luck",name:"Lucky road",prices:[300,600,1200],text:"Power-ups turn up more often."}],Wi={runner:Zy,scarf:Jy,trail:Mu,boost:Ky,upgrade:jy},wi=(i,t)=>Wi[i].find(e=>e.id===t);function wp({runner:i="cinder",levels:t={}}={}){let{stretch:e=1,...n}=wi("runner",i)?.gear??{};return{...n,power:{lodestone:(9+2*(t.lodestone??0))*e,twin:(10+2.5*(t.twin??0))*e,kite:(5+(t.kite??0))*e},luck:.85**(t.luck??0)}}var bu=matchMedia("(prefers-reduced-motion: reduce)").matches,gc=new le,No=new L,Ep=new It,Tp={totem:4.6,beam:4.6,wisp:3},Ap=300,Xi=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),Uo=[{glow:!0,dpr:1.5,mp:2.6,shadow:1536},{glow:!0,dpr:1.15,mp:1.5,shadow:1024},{glow:!1,dpr:1.35,mp:1.1,shadow:1024},{glow:!1,dpr:1,mp:.8,shadow:0},{glow:!1,dpr:.8,mp:.5,shadow:0},{glow:!1,dpr:.6,mp:.3,shadow:0,bare:!0}],Su={auto:null,smooth:4,pretty:0},xc=class{constructor(t,{look:e="auto",tier:n=null,onTier:s}={}){let r=matchMedia("(pointer: coarse)").matches;this.look=e,this.onTier=s,this.quality=Su[e]??n??(r?2:1),this.renderer=new nc({canvas:t,antialias:this.quality>=2,powerPreference:"high-performance",stencil:!1}),this.renderer.shadowMap.enabled=!0,this.renderer.toneMapping=xo,this.scene=new Ni,this.camera=new Ke(60,1,.1,1200),this.world=new cc(this.scene),this.hero=new fc(this.scene),this.hush=new pc(this.scene),this.particles=new mc(this.scene),this.glow=new rc(this.renderer),this.halos=new oc(this.scene,{scale:this.particles.uniforms.uScale,bend:Qn,glsl:Vi}),this.kinds={};for(let[o,a]of Object.entries({...gp,...yp}))this.kinds[o]={parts:a(),free:[]};this.live=new Map,this.sparks=new di(Mp(),Xe,Ap),this.sparks.frustumCulled=!1,this.scene.add(this.sparks),this.decks=[[vp(),10],[_p(),110]].map(([o,a])=>[[o.solid,yn],[o.glow,Xe]].map(([l,c],h)=>{let d=new di(l,c,a);if(d.frustumCulled=!1,d.castShadow=d.receiveShadow=!h,d.instanceMatrix.setUsage(To),!h)for(let u=0;u<a;u++)d.setColorAt(u,Ep.set("#ffffff"));return this.scene.add(d),d})),this.shake=0,this.camX=0,this.camY=0,this.menu=1,this.fov=60,this.trail=0,this.wake=Mu[0],this.shop=0,this.side=0,this.frames=[],this.settle=1,this.apply(),this.renderer.compile(this.scene,this.camera),addEventListener("resize",()=>this.resize())}apply(){let t=Uo[this.quality],e=this.world.sun;e.castShadow=t.shadow>0,t.shadow&&e.shadow.mapSize.x!==t.shadow&&(e.shadow.mapSize.set(t.shadow,t.shadow),e.shadow.map?.dispose(),e.shadow.map=null),this.halos.points.visible=!t.glow,this.hero.blob.visible=!t.shadow,this.world.motes.visible=!t.bare,this.frames=[],this.settle=.8,this.resize()}setLook(t){this.look=t,Su[t]!==null&&(this.quality=Su[t],this.apply())}resize(){let t=innerWidth,e=innerHeight,n=Uo[this.quality],s=Math.min(devicePixelRatio||1,n.dpr,Math.sqrt(n.mp*1e6/(t*e)));this.renderer.setPixelRatio(s),this.renderer.setSize(t,e),n.glow&&this.glow.setSize(Math.round(t*s),Math.round(e*s)),this.camera.aspect=t/e,this.baseFov=t>=e?58:Math.min(80,Tn.radToDeg(2*Math.atan(Math.tan(.42)/(t/e)))),this.particles.uniforms.uScale.value=this.world.moteUniforms.uScale.value=e*s/(2*Math.tan(Tn.degToRad(this.baseFov)/2))}watch(t){if(this.look!=="auto"||t>1e3)return;if(this.settle>0){this.settle-=t/1e3;return}if(this.frames.push(t),this.frames.length<24)return;let e=this.frames.sort((n,s)=>n-s)[12];this.frames=[],!(e<19.5||this.quality>=Uo.length-1)&&(this.quality=Math.min(Uo.length-1,this.quality+(e>45?3:e>28?2:1)),this.apply(),this.onTier?.(this.quality))}reset(){for(let[,t]of this.live)t.visible=!1,this.kinds[t.userData.kind].free.push(t);this.live.clear()}portraits(t){let e=new Ni,n=new Ke(30,1,.1,20),s=new vs("#fff0d8",2.6);s.position.set(-2,3,-4),e.add(s,new xs("#fff4e4","#b57a8c",1.7)),e.background=new It("#f7d9bf"),n.position.set(1.15,.75,-4.6),n.lookAt(0,.3,0);let r=this.renderer,o=r.getPixelRatio(),a=Math.min(192,r.domElement.width,r.domElement.height),l={},c=r.getViewport(new xe);r.setRenderTarget(null),r.setViewport(0,0,a/o,a/o);for(let h of t){let d=dc(h);d.arms[0].rotation.z=-.5,d.arms[1].rotation.z=2.3,d.tick({power:.8,t:.3,still:!0,ready:!1}),e.add(d.body),r.render(e,n);let u=document.createElement("canvas");u.width=u.height=a,u.getContext("2d").drawImage(r.domElement,0,r.domElement.height-a,a,a,0,0,a,a),l[h]=u.toDataURL("image/webp",.9),e.remove(d.body),d.dispose()}return r.setViewport(c),l}place(t,e,n){let s=this.live.get(t.id);if(!s){let r=t.kind==="totem"&&t.id%3?`totem${t.id%3}`:t.kind,o=this.kinds[r];s=o.free.pop()??ac(o.parts),s.userData.kind=r,s.rotation.set(0,0,0),s.scale.setScalar(1),s.parent||this.scene.add(s),this.live.set(t.id,s)}return s.visible=!0,s.userData.seen=this.tick,s.position.set(t.x,e,n-t.s),s}drawDecks(t){let e=t.s,n=[0,0],s=(r,o,a)=>{let[l,c]=this.decks[r],h=n[r];h>=l.instanceMatrix.count||(n[r]++,gc.makeTranslation(o.x,0,e-a),l.setMatrixAt(h,gc),c.setMatrixAt(h,gc),l.setColorAt(h,Ep.set(ti[this.world.landAt(a)].road[2])))};for(let r of t.decks){r.from>e-14&&s(0,r,r.from);for(let o=r.from+6;o<r.to-.1;o+=xp)o>e-14&&s(1,r,o)}this.decks.forEach((r,o)=>r.forEach(a=>{a.count=n[o],a.visible=n[o]>0,a.instanceMatrix.needsUpdate=!0,a.instanceColor&&(a.instanceColor.needsUpdate=!0)}))}event(t,e){let n=this.particles,s=e.hero,r=o=>[o.x,1+(o.y??0),e.s-o.s];switch(t.type){case"jump":this.hero.jump(),n.burst(s.x,s.y+.1,.2,10,["#ffe2b8","#ff9a4a"],{speed:3,up:1,size:.16,life:.4,gravity:4});break;case"land":this.hero.land(),n.burst(s.x,s.y+.1,0,14,["#ffe2b8","#ffc08a"],{speed:4,up:.6,size:.18,life:.4,gravity:3,boost:1});break;case"bloom":n.burst(s.x,s.y+.3,0,40,["#ff7aa2","#ffe1ea","#ffe27a"],{speed:7,up:6,life:.9}),this.hero.jump(),this.hero.flip=1;break;case"spark":n.burst(t.it.x,t.it.y,-.2,6,["#ffdf70","#fff6c9"],{speed:3.4,up:1,size:.12,life:.35,gravity:0});break;case"power":case"heal":n.burst(s.x,s.y+1,0,34,["#8ff5e0","#ffffff","#ffd76a"],{speed:6,up:2,life:.8,gravity:2});break;case"smash":n.burst(...r(t.o),60,["#ff7a2e","#ffe08a","#6d4aa8","#2a1748"],{speed:13,up:5,size:.34,life:.8,gravity:20}),this.shake=Math.max(this.shake,.35);break;case"bellbreak":n.burst(s.x,s.y+1,0,50,["#8ff5e0","#ffffff"],{speed:9,up:3,size:.2,life:.8}),this.shake=.5;break;case"hurt":n.burst(s.x,s.y+.9,-.6,50,["#2a1748","#6d4aa8","#ff7a2e"],{speed:9,up:4,size:.34,life:.9,boost:1}),this.shake=.8;break;case"comet":n.burst(s.x,s.y+1,0,70,["#ff4a8a","#ffb25e","#ffffff"],{speed:12,up:2,size:.26,life:.7,gravity:0}),this.shake=.4;break;case"deck":n.burst(s.x,1.7+.1,0,16,["#ffcf7a","#fff6e6"],{speed:5,up:1.6,size:.15,life:.45,gravity:6});break;case"bump":n.burst(s.x+t.dir*.6,s.y+.9,0,14,["#fff1dc","#d8c4b8"],{speed:3.5,up:1.4,size:.15,life:.4,gravity:9,boost:1}),this.shake=Math.max(this.shake,.14);break;case"close":n.burst((s.x+t.o.x)/2,1.1,.4,22,["#4df0d0","#ffffff"],{speed:6,up:1,size:.13,life:.45,gravity:0});break;case"kiteend":n.burst(s.x,s.y+2.2,0,26,["#ff8a7a","#ffd34d","#ffffff"],{speed:5,up:2,size:.2,life:.8,gravity:3});break;case"wind":n.burst(s.x,1,0,80,["#ffffff","#ffd76a","#ff9a4a"],{speed:10,up:4,size:.28,life:1,gravity:2}),this.shake=.6;break;case"over":n.burst(s.x,1.4,0,60,["#8a7a90","#4a3a58"],{speed:3,up:3,size:.45,life:1.7,gravity:-1,boost:.7});break}}render(t,e,{menu:n,moving:s,shop:r=!1,side:o=!1}){this.tick=(this.tick||0)+1,vn.value+=e;let a=t.hero,l=t.s,c=vn.value,h=t.over,d=s?t.speed:0,u=Uo[this.quality].glow?null:this.halos;u?.begin(),this.world.update(l,e,u,n),this.world.hemi.intensity*=1+.65*this.menu,this.world.sun.intensity*=1-.2*this.menu,this.hero.update(t,e,{idle:n&&!o,dead:h}),this.hush.update(t,e,{idle:n,dead:h});for(let p of t.obstacles){if(p.broken&&p.kind!=="ink")continue;let y=Tp[p.kind]?Tp[p.kind]*Tn.smoothstep(l-p.s,.7,3.6):0,P=this.place(p,(p.y??0)-y+(p.kind==="wisp"?Math.sin(c*5+p.id)*.14:0),l);p.kind==="wisp"&&(P.rotation.z=Math.sin(c*2.6+p.phase)*.2)}this.drawDecks(t);let f=0;for(let p of t.items)if(!p.gone)if(p.kind==="spark")u&&l-p.s>-70&&u.add(p.x,p.y,l-p.s,.3,.17,.03,1),f<Ap&&this.sparks.setMatrixAt(f++,gc.makeRotationY(c*3.4+p.s*.35).setPosition(p.x,p.y+Math.sin(c*3+p.s)*.05,l-p.s));else if(p.kind==="bloom")this.place(p,0,l).scale.setScalar(p.used?1.35:1+Math.sin(c*5)*.05);else{let y=this.place(p,p.y+.15+Math.sin(c*3)*.12,l);y.rotation.y=c*2.2,y.scale.setScalar(1.35)}this.sparks.count=f,this.sparks.instanceMatrix.needsUpdate=!0;for(let[p,y]of this.live)y.userData.seen!==this.tick&&(y.visible=!1,this.kinds[y.userData.kind].free.push(y),this.live.delete(p));if((s||r)&&!h){let p=this.wake;for(this.trail+=e*(t.comet>0?150:(a.rolling>0?70:34)*(p.rate??1));this.trail>1;){this.trail--;let y=t.comet>0,P=p.fall===void 0,R=y?["#ff4a8a","#ffb25e","#fff0c0"]:p.colours,N=y?.8:r?1.5:P?.25:.7,F=(.07+Math.random()*.13)*(y?1:p.size??1);this.particles.emit(a.x+(Math.random()-.5)*N,a.y+.5+Math.random()*1.1,.4,(Math.random()-.5)*1.6,.4+Math.random()*1.4,-d*.45,R[Math.floor(Math.random()*R.length)],F,y?.5:p.life??.5,y?-1.5:p.fall??-1.5)}}if(u){let p=this.hero.power,y=t.comet>0||t.charge>=1;this.hero.root.visible&&p>.04&&u.add(a.x,a.y+(a.rolling>0?.6:1.55),.1,...(y?[.55,.12,.26]:this.hero.is.light).map(P=>P*p),3+(t.comet>0?2.5:0)),u.end()}this.particles.update(e,d*e),this.menu=Xi(this.menu,n?1:0,n?4:2.6,e);let x=Tn.smoothstep(this.menu,0,1);this.shop=Xi(this.shop,r?1:0,6,e),this.side=Xi(this.side,o?1:0,5,e),this.camX=Xi(this.camX,a.x*.62,9,e),this.camY=Xi(this.camY,Math.min(a.y,3)*.42+Math.max(0,a.y-3)*.95,6,e),this.shake=Xi(this.shake,0,6,e);let _=bu?0:this.shake,g=this.camera.aspect>1.05,m=x*Math.PI*((g?.86:.93)-this.side*.5),v=6.7-x*(g?2.7:1.7)+this.shop*(g?.3:.9),E=this.camX+Math.sin(m)*v,S=Math.cos(m)*v,A=(3.85+this.camY)*(1-x)+(g?1.45:1.9)*x;if(this.camera.position.set(E+(Math.random()-.5)*_*.5,A+(Math.random()-.5)*_*.5,S),No.set(this.camX*.9,(1.5+this.camY*.8+this.hero.lift*1.1)*(1-x)+(g?1.15:.35)*x,-6.5*(1-x)),g){let p=x*(1.15+this.shop*.35);No.x-=Math.cos(m)*p,No.z+=Math.sin(m)*p}else No.y-=this.shop*1.95;this.camera.lookAt(No),this.camera.rotation.z-=bu?0:a.lean*.0014;let w=bu?0:(t.comet>0?17:0)+Math.max(0,d-15)*.42;this.fov=Xi(this.fov,this.baseFov+(n?-8:w),4,e),this.camera.fov=this.fov,this.camera.updateProjectionMatrix(),u?(this.renderer.setRenderTarget(null),this.renderer.render(this.scene,this.camera)):(this.glow.strength=Xi(this.glow.strength,t.comet>0?1.3:.8,4,e),this.glow.render(this.scene,this.camera))}landName(t){return ti[this.world.landAt(t)].name}};var eM={metres:[i=>`Run ${i} metres in one run`,!0],unhurt:[i=>`Run ${i} metres without being hit`,!0],haul:[i=>`Pick up ${i} sparks in one run`,!0],points:[i=>`Score ${i} points in one run`,!0],sparks:[i=>`Pick up ${i} sparks`],jump:[i=>`Jump ${i} times`],roll:[i=>`Roll ${i} times`],power:[i=>`Pick up ${i} power-ups`],smash:[i=>`Smash ${i} things as a comet`],comet:[i=>`Become a comet ${i} times`,!1,"Become a comet"],deck:[i=>`Run along ${i} walkways`,!1,"Run along a walkway"],close:[i=>`Dodge at the last moment ${i} times`],bloom:[i=>`Bounce on ${i} flowers`],kite:[i=>`Fly the kite ${i} times`,!1,"Catch a kite and fly"]},wu={far:["metres 300","haul 50","unhurt 400","metres 800","points 5000","haul 150","unhurt 900","metres 1600","points 20000","haul 300","unhurt 1500","metres 2600","points 50000"],many:["sparks 100","jump 30","power 4","roll 25","sparks 500","jump 120","power 15","roll 80","sparks 1500","smash 60","power 40","sparks 3000"],trick:["deck 1","comet 1","close 3","kite 1","bloom 5","smash 12","deck 12","close 12","kite 4","comet 12","bloom 20","close 40","deck 40"]},qi=Object.keys(wu),nM=i=>i<100?Math.round(i):i<2e3?Math.round(i/10)*10:Math.round(i/500)*500,iM=Object.fromEntries(qi.map(i=>[i,wu[i].filter((t,e,n)=>n.findLastIndex(s=>s.split(" ")[0]===t.split(" ")[0])===e)]));function sM(i,t){let e=wu[i],n=iM[i],s=t-e.length,r=s<0?0:1+Math.floor(s/n.length),[o,a]=(s<0?e[t]:n[s%n.length]).split(" "),l=nM(a*(1+.4*r)),[c,h,d]=eM[o];return{track:i,level:t,kind:o,n:l,once:!!h,text:l===1?d:c(l.toLocaleString("en")),reward:Math.min(250,40+15*t)}}var _c=class{constructor(t){this.player=t,this.begin()}begin(){this.n={},this.at=Object.fromEntries(qi.map(t=>[t,this.mark(t)]))}mark(t){let[e,n]=this.player().goals[t];return{id:this.player().id,level:e,have:n,from:{...this.n}}}count(t){this.n[t]=(this.n[t]??0)+1}now(t,e){let n=this.player();(this.at[t].id!==n.id||this.at[t].level!==n.goals[t][0])&&(this.at[t]=this.mark(t));let{level:s,have:r,from:o}=this.at[t],a=sM(t,s),l=e?{metres:e.s,unhurt:e.unhurt,haul:e.sparks,points:e.score}[a.kind]:0,c=a.once?Math.max(n.goals[t][1],l??0):Math.max(n.goals[t][1],r+(this.n[a.kind]??0)-(o[a.kind]??0));return{...a,have:Math.min(a.n,Math.floor(c))}}list(t=null){return qi.map(e=>this.now(e,t))}check(t){let e=[];for(let n of qi){let s=this.now(n,t);s.have<s.n||(this.player().goals[n]=[s.level+1,0],this.at[n]=this.mark(n),e.push(s))}return e}keep(t){let e=!1;for(let n of qi){let{have:s}=this.now(n,t),r=this.player().goals[n];s>r[1]&&(r[1]=s,e=!0)}return e}};var mr=8,rM=14,An=["hand","keys"],oM={runner:"cinder",scarf:"coral",trail:"embers"},aM=1e9,Ei=(i,t=aM)=>Number.isFinite(i)?Math.max(0,Math.min(t,Math.floor(i))):0,Oo=i=>/^[a-z0-9]{1,16}$/.test(i),qe=i=>i&&typeof i=="object"&&!Array.isArray(i)?i:{},vc=(i,t)=>Object.values(i).reduce((e,n)=>e+n[t],0),Rs=()=>Array.from({length:10},()=>Math.floor(Math.random()*36).toString(36)).join(""),Bo=i=>[...String(i??"").replace(/[\p{C}\p{Zl}\p{Zp}]/gu,"").replace(/\s+/g," ").trim()].slice(0,rM).join("").trim();function Rp(i){let t={};for(let e of Object.keys(qe(i)).filter(Oo).sort().slice(0,200))t[e]=[Ei(i[e]?.[0]),Ei(i[e]?.[1])];return t}function rn(i,t){i=qe(i);let e={id:Oo(t??i.id??"")?t??i.id:Rs(),name:Bo(i.name)||"Player",at:Ei(i.at,1e14)};e.owns={};for(let r of["runner","scarf","trail"])e.owns[r]=Wi[r].filter(o=>o.price&&qe(i.owns)[r]?.includes?.(o.id)).map(o=>o.id);for(let[r,o]of Object.entries(oM))e[r]=e.owns[r].includes(i[r])?i[r]:o;e.levels={};for(let r of Wi.upgrade)e.levels[r.id]=Ei(qe(i.levels)[r.id],r.prices.length);e.stock={},e.packed={};for(let r of Wi.boost)e.stock[r.id]=Rp(qe(i.stock)[r.id]),e.packed[r.id]=qe(i.packed)[r.id]!==!1;e.purse=Rp(i.purse),e.practised={hand:!!qe(i.practised).hand,keys:!!qe(i.practised).keys};let n=!i.tops&&An.filter(r=>e.practised[r]),s=qe(i.tops);e.tops={};for(let r of An)e.tops[r]=Ei(n?.length===1&&n[0]===r?i.best:s[r]);e.best=Math.max(Ei(i.best),...Object.values(e.tops)),e.goals={};for(let r of qi)e.goals[r]=[Ei(qe(i.goals)[r]?.[0],9999),Ei(qe(i.goals)[r]?.[1])];return e}var Cp=(i,t)=>{let e={};for(let n of new Set([...Object.keys(i),...Object.keys(t)]))e[n]=[Math.max(i[n]?.[0]??0,t[n]?.[0]??0),Math.max(i[n]?.[1]??0,t[n]?.[1]??0)];return e};function Eu(i,t){i=rn(i),t=rn(t,i.id);let n={...t.at>i.at||t.at===i.at&&JSON.stringify(t)>JSON.stringify(i)?t:i,best:Math.max(i.best,t.best),purse:Cp(i.purse,t.purse),owns:{},levels:{},stock:{},tops:{},goals:{},practised:{}};for(let s of Object.keys(i.owns))n.owns[s]=[...i.owns[s],...t.owns[s]];for(let s of Object.keys(i.levels))n.levels[s]=Math.max(i.levels[s],t.levels[s]);for(let s of Object.keys(i.stock))n.stock[s]=Cp(i.stock[s],t.stock[s]);for(let s of An)n.tops[s]=Math.max(i.tops[s],t.tops[s]);for(let s of qi){let[r,o]=[i.goals[s],t.goals[s]];n.goals[s]=r[0]>o[0]||r[0]===o[0]&&r[1]>o[1]?r:o}for(let s of Object.keys(i.practised))n.practised[s]=i.practised[s]||t.practised[s];return rn(n,i.id)}var Yi=i=>Math.max(0,vc(i.purse,0)-vc(i.purse,1)),Mc=(i,t)=>Math.max(0,vc(i.stock[t],0)-vc(i.stock[t],1)),gr=(i,t,e)=>!wi(t,e).price||i.owns[t].includes(e),bc=(i,t,e)=>t==="upgrade"?wi(t,e).prices[i.levels[e]]:wi(t,e).price,Sc=i=>i.best>Math.max(...Object.values(i.tops))?i.best:0,Fo=i=>!i.at&&!i.best&&!Object.keys(i.purse).length,Tu=i=>{let t=2166136261;for(let e=0;e<i.length;e++)t=Math.imul(t^i.charCodeAt(e),16777619);return(t>>>0).toString(36)},$i=i=>{let t=JSON.stringify(rn(i,i.id));return`${t.length.toString(36)}.${Tu(t)}`};function Pp(i){let t=btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(i)))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");return`EMBER.${t}.${Tu(t)}`}function lM(i){let[,t,e]=/EMBER\.([\w-]+)\.([0-9a-z]+)/.exec(String(i).replace(/\s+/g,""))??[];if(!t||Tu(t)!==e)return null;try{let n=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(t.replace(/-/g,"+").replace(/_/g,"/")),s=>s.charCodeAt(0))));return Oo(n?.id??"")?rn(n):null}catch{return null}}var yc=class{constructor(t,{now:e=Date.now}={}){this.store=t,this.now=e,this.onchange=()=>{},this.device=t.get("device",null),Oo(this.device??"")||(this.device=Rs(),t.set("device",this.device),t.get("device",null)!==this.device&&(this.device="visitor")),this.kept=this.device!=="visitor",this.read(qe(t.get("players",null)))}read(t){this.owner=typeof t.owner=="string"?t.owner:null,this.gone=Object.fromEntries(Object.keys(qe(t.gone)).filter(Oo).map(e=>[e,!0])),this.players=(Array.isArray(t.players)?t.players:[]).map(e=>rn(e)).filter(e=>!this.gone[e.id]),this.players.length||(this.players=[this.first()]),this.id=t.id,this.me||(this.id=this.players[0].id)}first(){let t=this.store,e=Ei(t.get("best",0));return rn({id:Rs(),name:"Player 1",best:e,at:e?this.now():0,practised:{hand:t.get("practised-hand",!1),keys:t.get("practised-keys",!1)}})}get me(){return this.players.find(t=>t.id===this.id)}save(t=!0){t&&(this.me.at=this.now()),this.keep(),this.onchange()}keep(){this.stale||this.store.set("players",{id:this.id,owner:this.owner,players:this.players,gone:this.gone})}arrive(t){this.owner=t;let e=qe(this.store.get(`left-${t}`,null));for(let n of Array.isArray(e.players)?e.players:[])this.settle(this.absorb(n));Object.assign(this.gone,qe(e.gone)),this.store.set(`left-${t}`,null),this.keep()}leave(t){t&&this.store.set(`left-${this.owner}`,{players:this.players,gone:this.gone}),this.owner=null,this.gone={},this.players=[rn({id:Rs(),name:"Player 1"})],this.id=this.players[0].id,this.keep()}settle(t){let{me:e}=this;e===t||!Fo(e)||(this.players=this.players.filter(n=>n!==e),this.id=t.id)}reread(){let t=qe(this.store.get("players",null));if((t.owner??null)!==this.owner)return this.stale=!0,!1;for(let e of Object.keys(qe(t.gone)))this.gone[e]||this.remove(e,"cloud");for(let e of Array.isArray(t.players)?t.players:[])this.gone[e.id]||this.settle(this.absorb(e));return this.onchange("cloud"),!0}add(t){if(t=Bo(t),!t||this.players.length>=mr)return!1;let e=rn({id:Rs(),name:t});return this.players.push(e),this.id=e.id,this.save(),!0}choose(t){this.players.some(e=>e.id===t)&&(this.id=t,this.save())}rename(t){return t=Bo(t),t?(this.me.name=t,this.save(),!0):!1}remove(t,e){this.gone[t]=!0,this.players=this.players.filter(n=>n.id!==t),this.players.length||(this.players=[rn({id:Rs(),name:"Player 1"})]),this.me||(this.id=this.players[0].id),this.keep(),this.onchange(e)}absorb(t){let e=rn(t),n=this.players.findIndex(s=>s.id===e.id);return n<0?this.players.push(e):this.players[n]=Eu(this.players[n],e),this.players.find(s=>s.id===e.id)}useCode(t){let e=lM(t);if(!e)return null;this.gone[e.id]&&(e.id=Rs());let n=this.players.some(s=>s.id===e.id);return!n&&this.players.length>=mr&&!Fo(this.me)?null:(!n&&Fo(this.me)&&(this.players=this.players.filter(s=>s!==this.me)),this.id=this.absorb(e).id,this.save(),this.me)}count(t,e,n){(t[this.device]??=[0,0])[e]+=n}earn(t){t>0&&(this.count(this.me.purse,0,Math.floor(t)),this.save())}score(t,e){let{me:n}=this,s=t>n.tops[e];return s&&(n.tops[e]=Math.floor(t),n.best=Math.max(n.best,n.tops[e]),this.save()),s}sortBest(t){let e=Sc(this.me);e&&(this.me.tops[t]=e,this.save())}buy(t,e){let n=this.me,s=bc(n,t,e);if(s===void 0||Yi(n)<s)return!1;if(t==="boost")this.count(n.stock[e],0,1),n.packed[e]=!0;else if(t==="upgrade")n.levels[e]++;else{if(gr(n,t,e))return!1;n.owns[t].push(e),n[t]=e}return this.count(n.purse,1,s),this.players[this.players.indexOf(n)]=rn(n),this.save(),!0}wear(t,e){gr(this.me,t,e)&&(this.me[t]=e,this.save())}pack(t,e){this.me.packed[t]=e,this.save()}has(t){return this.me.packed[t]&&Mc(this.me,t)>0}use(t){let e=this.me;return this.has(t)?(this.count(e.stock[t],1,1),this.save(),!0):!1}};var cM=i=>new Promise((t,e)=>setTimeout(()=>e(Object.assign(new Error("timed out"),{code:"slow"})),i)),cn=(i,t=2e4)=>Promise.race([i,cM(t)]),Au=["auth/user-token-expired","auth/user-disabled","auth/user-not-found","auth/invalid-user-token","auth/invalid-refresh-token"],hM=["permission-denied","not-found","failed-precondition","invalid-argument"],Ip=[4,10,20,40,60],uM=50,Ru={hand:"leaderboard",keys:"swipeboard"},dM=5e6,Lp=i=>JSON.stringify([i.name,i.runner,i.score]),Dp=i=>{let{name:t,runner:e,score:n}=i.data();return{id:i.id,name:Bo(t)||"Player",runner:wi("runner",e)?.id??"cinder",score:Math.max(0,Math.floor(Number(n))||0)}},wc=class{constructor({roster:t,store:e,config:n,load:s=()=>import("./firebase-4UDYEWF6.js"),phone:r=null,tell:o=()=>{}}){Object.assign(this,{roster:t,store:e,config:n,load:s,phone:r,tell:o}),this.saved=n?e.get("cloud",null):null,this.saved&&this.saved.uid!==t.owner&&(this.saved=null);let a=this.saved?.board;a&&(!a.sent||typeof a.sent=="string")&&(a.sent={hand:a.sent,keys:null}),this.busy=!1,this.problem=null,this.tries=0,this.checked=0}get email(){return this.saved?.email??null}get waiting(){return!!this.saved&&this.unsent().length+this.unsentGone().length+this.unsentRows().length>0}get state(){return this.config?this.saved?this.problem??(this.busy?"busy":"saved"):"guest":"off"}unsent(){return this.roster.players.filter(t=>!Fo(t)&&this.saved.sent[t.id]!==$i(t))}unsentGone(){return Object.keys(this.roster.gone).filter(t=>this.saved.sent[t]&&this.saved.sent[t]!=="gone")}champion(t){return this.roster.players.reduce((e,n)=>n.tops[t]>e.tops[t]?n:e)}row(t){let e=this.champion(t);return{name:e.name,runner:e.runner,score:Math.min(dM,e.tops[t])}}get joined(){return!!this.saved?.board?.in}wanted(t){let e=this.row(t);return this.joined&&e.score>0?Lp(e):null}unsentRows(){let t=this.saved.board;return t?An.filter(e=>{let n=this.wanted(e);return n!==(t.sent[e]??null)&&!(n&&t.refused?.[e]===n)}):[]}start(t=700){this.saved&&this.later(t)}changed(){this.saved&&(this.tell(),this.problem!=="expired"&&this.later(1200))}wake(){this.saved&&this.problem!=="expired"&&(this.problem||this.waiting||Date.now()-this.checked>3e4)&&(this.tries=0,this.later(0))}later(t){clearTimeout(this.timer),this.timer=setTimeout(()=>this.sync(),t)}open(t=!1){return this.opening??=(async()=>{let e=await this.load(),{emulator:n,...s}=this.config,r=e.initializeApp(s,{automaticDataCollectionEnabled:!1}),o=e.initializeAuth(r,{persistence:[e.indexedDBLocalPersistence,e.browserLocalPersistence],...t&&!this.phone&&{popupRedirectResolver:e.browserPopupRedirectResolver}}),a=e.getFirestore(r);return n&&(e.connectAuthEmulator(o,n.auth,{disableWarnings:!0}),e.connectFirestoreEmulator(a,...n.firestore)),await o.authStateReady(),{F:e,auth:o,db:a}})().catch(e=>{throw this.opening=null,e}),this.opening}async sync(){if(!this.saved||this.problem==="expired")return;if(clearTimeout(this.timer),this.busy){this.again=!0;return}let t=this.saved;this.busy=!0,this.again=!1,this.tell();let e=0;try{let{F:n,auth:s,db:r}=await cn(this.open());if(this.saved!==t)return;if(s.currentUser?.uid!==t.uid)throw Object.assign(new Error("signed out"),{code:Au[0]});let o=n.collection(r,"accounts",t.uid,"players");await this.pull(n,o,t),(!this.checked||!t.board)&&await this.findRows(n,r,t);for(let a=0;a<4&&this.saved===t&&this.waiting;a++)await this.push(n,r,o,t);if(this.saved!==t)return;this.problem=null,this.tries=0,this.checked=Date.now(),this.waiting&&(e=1200)}catch(n){if(this.saved!==t)return;Au.includes(n?.code)?this.problem="expired":(this.problem=hM.includes(n?.code)?"refused":"offline",this.problem==="refused"&&console.error(n),e=Ip[Math.min(this.tries++,Ip.length-1)]*1e3)}finally{this.busy=!1,this.saved===t&&this.store.set("cloud",t),this.tell(),this.again&&!e&&(e=1),e&&this.saved&&this.later(e)}}async pull(t,e,n){let s=n.seen?t.query(e,t.where("changed",">",t.Timestamp.fromMillis(n.seen-6e4))):e,{docs:r}=await cn(t.getDocs(s));if(this.saved!==n)return;let o=!1,a=null;for(let l of r){let{player:c,gone:h,changed:d}=l.data(),{roster:u}=this;if(n.seen=Math.max(n.seen,d?.toMillis()??0),h){n.sent[l.id]="gone",u.players.some(g=>g.id===l.id)&&(u.remove(l.id,"cloud"),o=!0);continue}let f=rn(c,l.id);if(n.sent[l.id]=$i(f),u.gone[l.id])continue;let x=u.players.find(g=>g.id===l.id);if(x&&$i(x)===$i(f))continue;let _=u.absorb(f);o=!0,(!a||_.at>a.at)&&(a=_)}a&&this.roster.settle(a),o&&(this.roster.keep(),this.roster.onchange("cloud"))}async push(t,e,n,s){let{roster:r}=this;await this.pushRows(t,e,s);for(let o of this.unsentGone())await cn(t.runTransaction(e,async a=>{a.set(t.doc(n,o),{gone:!0,changed:t.serverTimestamp()})})),s.sent[o]="gone";for(let{id:o}of this.unsent()){let a=rn(r.players.find(c=>c.id===o),o),l=await cn(t.runTransaction(e,async c=>{let h=t.doc(n,o),d=await c.get(h),u=d.exists()?d.data():null;if(u?.gone)return null;let f=u?Eu(a,u.player):a;return c.set(h,{player:f,changed:t.serverTimestamp()}),f}));if(this.saved!==s)return;if(!l){s.sent[o]="gone",r.remove(o,"cloud");continue}s.sent[o]=$i(l),$i(l)!==$i(a)&&r.players.some(c=>c.id===o)&&(r.absorb(l),r.keep(),r.onchange("cloud"))}}async findRows(t,e,n){let s={};if(await Promise.all(An.map(async a=>{try{let l=await cn(t.getDoc(t.doc(e,Ru[a],n.uid)));s[a]=l.exists()?Lp(Dp(l)):null}catch(l){if(l?.code!=="permission-denied")throw l;s[a]=null}})),this.saved!==n)return;let r=n.board??{in:!1,sent:{}},o=An.some(a=>r.sent[a]);!r.in&&o||(n.board={in:An.some(a=>s[a])||r.in&&!o,sent:s})}async pushRows(t,e,n){for(let s of this.unsentRows()){let r=t.doc(e,Ru[s],n.uid),o=this.wanted(s),a=n.board;try{o?await cn(t.setDoc(r,{...this.row(s),changed:t.serverTimestamp()})):await cn(t.deleteDoc(r)),a.sent[s]=o}catch(l){if(l?.code!=="permission-denied"||!o)throw l;(a.refused??={})[s]=o}if(this.saved!==n)return}}join(t){this.saved.board={in:t,sent:this.saved.board?.sent??{}},this.store.set("cloud",this.saved),this.later(0)}async top(t){let e=this.saved,{F:n,auth:s,db:r}=await cn(this.open());if(s.currentUser?.uid!==e?.uid)throw Object.assign(new Error("signed out"),{code:Au[0]});let o=n.collection(r,Ru[t]),{score:a}=this.row(t),l=(await cn(n.getDocs(n.query(o,n.orderBy("score","desc"),n.limit(uM))))).docs.map(Dp),c=l.findIndex(h=>h.id===e.uid)+1;return!c&&this.joined&&a&&(c=1+(await cn(n.getCount(n.query(o,n.where("score",">",a),n.orderBy("score","desc"),n.limit(1e3))))).data().count),{at:Date.now(),rows:l,place:c}}ready(){this.config&&!this.saved&&this.open(!0).catch(()=>{})}async signIn(){let t;if(this.phone){let e=await this.phone.pick(this.config.webClientId),{F:n,auth:s}=await cn(this.open());({user:t}=await cn(n.signInWithCredential(s,n.GoogleAuthProvider.credential(e))))}else{let{F:e,auth:n}=await cn(this.open(!0)),s=new e.GoogleAuthProvider;s.setCustomParameters({prompt:"select_account"}),{user:t}=await e.signInWithPopup(n,s,e.browserPopupRedirectResolver)}await this.enter(t)}async enter({uid:t,email:e}){let{roster:n}=this;(n.owner!==t||!this.saved)&&(n.owner&&n.owner!==t&&n.leave(!0),n.arrive(t),this.saved={uid:t,email:e,seen:0,sent:{}}),this.saved.email=e,this.problem=null,this.store.set("cloud",this.saved),await Promise.race([this.sync(),new Promise(s=>setTimeout(s,4e3))])}async signOut(){this.waiting&&this.problem!=="expired"&&await Promise.race([this.sync(),new Promise(e=>setTimeout(e,6e3))]);let t=this.waiting;clearTimeout(this.timer),this.roster.leave(t),this.saved=null,this.problem=null,this.store.set("cloud",null),this.roster.onchange("cloud"),this.tell();try{let{F:e,auth:n}=await cn(this.open(),5e3);await e.signOut(n),this.phone?.forget()}catch{}return t}},Np="You closed Google\u2019s window. Press the button to try again.",Ec={"auth/popup-closed-by-user":Np,"auth/cancelled-popup-request":Np,"google/cancelled":"No account was picked. Press the button to try again.","google/none":"There\u2019s no Google account on this phone yet. Add one in the phone\u2019s settings, or play as a guest.","google/missing":"Signing in needs Google Play services, and they\u2019re missing or too old on this phone. Update them in the Play Store, or play as a guest.","auth/popup-blocked":"Your browser stopped Google\u2019s window from opening. Allow pop-ups for this page, then try again.","auth/network-request-failed":"No internet. You need it once, to sign in. Until then you can play as a guest.","auth/user-disabled":"This account has been turned off.","auth/too-many-requests":"Too many tries. Wait a few minutes, then try again.",slow:"The connection is too slow right now. Try again in a moment.","auth/operation-not-allowed":"Google sign-in isn\u2019t turned on in Firebase yet.","auth/configuration-not-found":"Google sign-in isn\u2019t turned on in Firebase yet.","auth/unauthorized-domain":"This web address isn\u2019t on the list of allowed domains in Firebase yet."};var ge=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n},Cs=i=>i.toLocaleString("en"),Cu=i=>{let t=ge("span","sparks","");return t.append(ge("i"),Cs(i)),t},fM=i=>{let[t,e]=i.colours,n=i.stripes?`repeating-linear-gradient(100deg, ${t} 0 12px, ${e} 12px 24px)`:i.shift?"linear-gradient(100deg, #4df0a0, #4db8ff, #a06bff, #ff7ad0)":`linear-gradient(100deg, ${t}, ${e})`,s=ge("span","ribbon");return s.style.background=n,s},pM=i=>{let t=ge("span","dotted");for(let e=0;e<9;e++){let n=ge("i"),s=7+e*5%4*4;Object.assign(n.style,{background:i.colours[e%i.colours.length],width:`${s}px`,height:`${s}px`,left:`${8+e*37%78}%`,top:`${14+e*53%66}%`}),t.append(n)}return t},mM={bell:'<path d="M24 5a16 16 0 0 1 16 16v17H8V21A16 16 0 0 1 24 5z" fill="#4df0d0"/><path d="M15 32V21a9 9 0 0 1 6-8" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/><path d="M5 40h38" stroke="#2b1636" stroke-width="5" stroke-linecap="round"/>',jar:'<path d="M13 14h22v5c5 3 6 6 6 11 0 9-5 13-17 13S7 39 7 30c0-5 1-8 6-11z" fill="#fff6e6" stroke="#2b1636" stroke-width="3"/><path d="M14 6h20v8H14z" fill="#2b1636"/><path d="M24 20c1 5 8 7 8 13a8 8 0 0 1-16 0c0-4 4-5 4-8 2 0 3 1 3 2 1-2 1-4 1-7z" fill="#ff4d7d"/>',wind:'<path d="M24 4c1 8 14 12 14 25a14 14 0 0 1-28 0c0-8 6-10 6-17 4 2 5 4 6 7 2-4 3-9 2-15z" fill="#ff5a2a"/><path d="M24 22c0 5 6 6 6 12a6 6 0 0 1-12 0c0-5 6-6 6-12z" fill="#ffe08a"/><path d="M5 20c3-3 3-6 0-9M43 20c-3-3-3-6 0-9" fill="none" stroke="#2b1636" stroke-width="3.5" stroke-linecap="round"/>',lodestone:'<path d="M9 8h10v17a5 5 0 0 0 10 0V8h10v17a15 15 0 0 1-30 0z" fill="#f2452f"/><path d="M9 8h10v8H9zM29 8h10v8H29z" fill="#2b1636"/>',twin:'<path d="M16 8c1 6 9 9 9 18a9 9 0 0 1-18 0c0-6 4-7 4-12 3 1 4 3 4 5 1-3 1-7 1-11z" fill="#ff5a2a"/><path d="M34 14c1 5 8 8 8 15a8 8 0 0 1-16 0c0-5 3-6 3-10 3 1 3 3 4 4 1-2 1-6 1-9z" fill="#ffb52e"/>',luck:'<path d="M24 24c-9 1-15-2-15-8 0-5 7-8 10-3 1 2 4 6 5 11 1-5 4-9 5-11 3-5 10-2 10 3 0 6-6 9-15 8zM24 24c-7 2-11 6-10 11 1 4 7 4 8-1 1-3 1-6 2-10 1 4 1 7 2 10 1 5 7 5 8 1 1-5-3-9-10-11z" fill="#3fa35a"/><path d="M24 26c0 6 2 12 6 16" fill="none" stroke="#2b6b3c" stroke-width="3.5" stroke-linecap="round"/>'},gM=i=>{let t=ge("span","sign");return t.innerHTML=`<svg viewBox="0 0 48 48" aria-hidden="true">${mM[i.id]}</svg>`,t},Up=[["runner","Runners",["runner"]],["scarf","Scarves",["scarf"]],["trail","Trails",["trail"]],["gear","Gear",["boost","upgrade"]]],Tc=class{constructor({roster:t,stage:e,sound:n}){Object.assign(this,{roster:t,stage:e,sound:n,tab:"runner",on:null});for(let[s,r]of Up){let o=ge("button","",r);o.type="button",o.dataset.tab=s,o.addEventListener("click",()=>this.show(s)),Y("tabs").append(o)}Y("dealgo").addEventListener("click",()=>this.act()),Y("dealpack").addEventListener("click",()=>{let s=this.on;t.pack(s.id,!t.me.packed[s.id]),this.draw()})}get pictures(){return this.shots??=this.stage.portraits(Wi.runner.map(t=>t.id))}show(t=this.tab){this.tab=t;let e=this.roster.me,n=Up.find(([r])=>r===t)[2];this.goods=n.flatMap(r=>Wi[r].map(o=>({...o,shelf:r,item:o}))),this.on=this.goods.find(r=>e[r.shelf]===r.id)??this.goods[0];let s=Y("goods");s.replaceChildren(...this.goods.map(r=>{let o=ge("button","good");if(o.type="button",r.shelf==="runner"){let a=ge("img");a.src=this.pictures[r.id],a.alt="",o.append(a)}else o.append({scarf:fM,trail:pM}[r.shelf]?.(r)??gM(r));return o.append(ge("b","",r.name),ge("small")),o.addEventListener("click",()=>{this.on=r,this.sound("tick"),this.draw()}),r.card=o,o})),s.scrollTop=0,this.draw()}preview(){let{me:t}=this.roster,e=n=>wi(n,this.on?.shelf===n?this.on.id:t[n]);this.stage.hero.wear(e("runner").id,e("scarf")),this.stage.wake=e("trail")}get side(){return this.tab==="scarf"||this.tab==="trail"}dress(){this.on=null,this.preview()}draw(){let{me:t}=this.roster,e=Yi(t),n=this.on;Y("purse").textContent=Cs(e);for(let c of Y("tabs").children)c.setAttribute("aria-pressed",c.dataset.tab===this.tab);for(let c of this.goods){let h=c.card.lastChild,d=bc(t,c.shelf,c.id);c.card.setAttribute("aria-pressed",c===n);let u="";if(c.shelf==="boost"){let f=Mc(t,c.id);u=f?`You have ${f}`:""}else c.shelf==="upgrade"?u=d===void 0?"Full":t.levels[c.id]?`Level ${t.levels[c.id]}`:"":t[c.shelf]===c.id?u="Wearing":gr(t,c.shelf,c.id)&&(u="Yours");c.card.classList.toggle("worn",u==="Wearing"),h.replaceChildren(u||Cu(d))}let s=bc(t,n.shelf,n.id),r=Y("dealgo"),o=Y("dealpack"),a=!["boost","upgrade"].includes(n.shelf)&&gr(t,n.shelf,n.id);Y("dealname").textContent=n.name,Y("dealtext").textContent=n.text,r.disabled=!1,a?(r.disabled=t[n.shelf]===n.id,r.textContent=r.disabled?"Wearing":n.shelf==="runner"?`Play as ${n.name}`:"Wear it"):s===void 0?(r.disabled=!0,r.textContent="Fully upgraded"):e<s?(r.disabled=!0,r.textContent=`${Cs(s-e)} more sparks needed`):r.replaceChildren(n.shelf==="upgrade"?`Upgrade to level ${t.levels[n.id]+1} for `:"Buy for ",Cu(s));let l=n.shelf==="boost"&&Mc(t,n.id)>0;o.style.display=l?"":"none",l&&(o.textContent=t.packed[n.id]?"Packed":"Not packed",o.setAttribute("aria-pressed",t.packed[n.id])),this.preview()}act(){let t=this.on,{me:e}=this.roster;!["boost","upgrade"].includes(t.shelf)&&gr(e,t.shelf,t.id)?(this.roster.wear(t.shelf,t.id),this.sound("good")):this.sound(this.roster.buy(t.shelf,t.id)?"best":"no"),this.draw()}},xM={off:"Accounts are kept on this device. To move one, use its save code.",none:"This browser won\u2019t let the game save. Copy your save code before you leave.",guest:"You\u2019re playing as a guest, so your players are only on this device. Sign in to keep them safe and play them anywhere.",saved:"Everything is saved online.",busy:"Checking for anything new.",waiting:"New progress is on its way online.",offline:"You\u2019re offline. Keep playing: your progress is kept here and goes online by itself later.",refused:"The online save isn\u2019t working right now. Your progress is safe on this device.",expired:"Please sign in again to carry on saving online. Your progress is safe on this device."},_M={busy:"Signed in, checking for changes",saved:"Signed in and saved online",waiting:"Signed in, saving",offline:"Signed in, offline",refused:"Signed in, not saving online",expired:"Sign in again"},Ac=class{constructor({roster:t,shop:e,sound:n,cloud:s}){Object.assign(this,{roster:t,shop:e,sound:n,cloud:s,form:null}),Y("addplayer").addEventListener("click",()=>this.open("add")),Y("usecode").addEventListener("click",()=>this.open("code")),Y("signin").addEventListener("click",()=>this.signIn(Y("signnote"),()=>this.open(null))),Y("signout").addEventListener("click",()=>this.open("signout")),Y("nameform").addEventListener("submit",r=>{r.preventDefault(),this.submit()}),Y("formcancel").addEventListener("click",()=>this.open(null))}status(){let{cloud:t,roster:e}=this,n=t.state;n==="saved"&&t.waiting&&(n="waiting"),(n==="off"||n==="guest")&&!e.kept&&(n="none"),Y("saved").textContent=`${t.email&&n!=="expired"?`Signed in as ${t.email}. `:""}${xM[n]}`;let s=!!t.email,r=Y("cloudsign");Y("account").style.display=n==="off"||this.form?"none":"",Y("signin").style.display=!s||n==="expired"?"":"none",Y("signout").style.display=s?"":"none",r.style.display=s?"":"none",r.setAttribute("class",n==="saved"||n==="busy"?"full":""),r.setAttribute("aria-label",_M[n]??"")}show(){this.then=null,Y("signnote").textContent="",this.cloud.ready(),this.open(null)}open(t){if(!t&&this.then){let{then:r}=this;this.then=null,r()}this.form=t;let{me:e}=this.roster,n=Y("nameinput"),s=Y("codeinput");Y("nameform").style.display=t?"":"none",Y("formerror").textContent="",n.parentElement.style.display=t==="add"||t==="rename"?"":"none",s.parentElement.style.display=t==="code"||t==="copy"?"":"none",Y("formgo").disabled=!1,s.readOnly=t==="copy",Y("formtitle").textContent={add:"New player",rename:`Rename ${e.name}`,code:"Use a save code",copy:`${e.name}\u2019s save code`,remove:`Delete ${e.name}?`,signout:"Sign out?"}[t]??"",Y("formtext").textContent={signout:this.cloud.waiting?"Some progress hasn\u2019t gone online yet. It stays on this device and is sent the next time you sign in here.":"Your players are saved online. They leave this device until you sign in again.",code:"Paste a code from another device.",copy:"Paste this into the game on another device. It is a copy from right now, so make a new one after you play more.",remove:`This deletes ${e.name}, ${Cs(Yi(e))} sparks and everything bought. It can\u2019t be undone.`}[t]??"",Y("formgo").textContent={add:"Add player",rename:"Save name",code:"Use this code",copy:"Copy code",remove:"Delete for good",signout:"Sign out"}[t]??"",Y("formgo").classList.toggle("danger",t==="remove"),n.value=t==="rename"?e.name:"",s.value=t==="copy"?Pp(e):"",this.draw(),(t==="add"||t==="rename")&&(n.focus(),n.select()),t==="code"&&s.focus()}draw(){this.status();let{roster:t}=this;Y("roster").replaceChildren(...t.players.map(n=>{let s=ge("li",n===t.me?"me":""),r=ge("button");r.type="button",r.setAttribute("aria-pressed",n===t.me);let o=ge("img"),a=ge("span","who"),l=ge("small"),c=ge("small","tops");if(o.src=this.shop.pictures[n.runner],o.alt="",l.append(Cu(Yi(n))),c.append(...Ko(n)),a.append(ge("b","",n.name),l,c),r.append(o,a,ge("em","",n===t.me?"Playing":"Switch")),r.addEventListener("click",()=>{n!==t.me&&(t.choose(n.id),this.sound("good"),this.open(null))}),s.append(r),n===t.me&&Sc(n)){let h=ge("div","which"),d=(f,x)=>{let _=ge("button","big",x);return _.type="button",_.addEventListener("click",()=>{t.sortBest(f),this.sound("good"),this.draw()}),_},u=ge("div","row");u.append(...An.map(f=>d(f,Ar[f]))),h.append(ge("p","",`Your older best is ${Cs(Sc(n))}, from before the game kept two. How did you play that run?`),u),s.append(h)}if(n===t.me){let h=ge("div","does");for(let[d,u]of[["rename","Rename"],["copy","Save code"],["remove","Delete"]]){let f=ge("button","plain",u);f.type="button",f.addEventListener("click",()=>this.open(d)),h.append(f)}s.append(h)}return s}));let e=t.players.length>=mr;Y("addplayer").disabled=e,Y("addplayer").textContent=e?`Room for ${mr} players`:"Add a player",Y("playerbuttons").style.display=this.form?"none":""}async signIn(t,e){let n=document.querySelectorAll(".google"),s=this.asking={};for(let o of n)o.disabled=!0;t.textContent="Pick your Google account.";let r="";try{await this.cloud.signIn()}catch(o){Ec[o?.code]||console.error(o),r=Ec[o?.code]??(navigator.onLine?"That didn\u2019t work. Try again in a moment.":Ec["auth/network-request-failed"])}for(let o of n)o.disabled=!1;s===this.asking&&(this.sound(r?"no":"good"),t.textContent=r,r||e())}async submit(){if(Y("formgo").disabled)return;let{roster:t,form:e}=this,n=s=>{Y("formerror").textContent=s,this.sound("no")};if(e==="add"&&!t.add(Y("nameinput").value)||e==="rename"&&!t.rename(Y("nameinput").value))return n("Type a name first.");if(e==="code"&&!t.useCode(Y("codeinput").value))return n(t.players.length>=mr?"There is no room. Delete a player first.":"That code isn\u2019t complete. Copy all of it and try again.");if(e==="remove"&&t.remove(t.id),e==="signout"&&(Y("formgo").disabled=!0,Y("formerror").textContent="One moment\u2026",await this.cloud.signOut()),e==="copy"){let s=Y("codeinput");s.focus(),s.select();let r=!1;try{await navigator.clipboard.writeText(s.value),r=!0}catch{try{r=document.execCommand("copy")}catch{}}Y("formerror").textContent=r?"Copied.":"Select the code and copy it.";return}this.sound("good"),this.open(null)}},vM=i=>{let t=Math.round(i/6e4);return t<1?"just now":t<60?`${t} min ago`:t<1440?`${Math.round(t/60)} h ago`:`${Math.round(t/1440)} days ago`},Rc=class{constructor({cloud:t,players:e,shop:n,store:s,sound:r}){Object.assign(this,{cloud:t,players:e,shop:n,store:s,sound:r,way:"hand"});for(let o of Y("ways").children)o.addEventListener("click",()=>{r("tick"),this.show(o.dataset.way)});Y("boardgoogle").addEventListener("click",()=>e.signIn(Y("boardnote"),()=>this.show(this.way))),Y("boardjoin").addEventListener("click",()=>{if(this.nameless&&!t.joined)return this.rename(this.nameless.id,this.way);t.join(!t.joined),r("good"),this.draw()})}get lists(){let t=this.store.get("boards",null);return t&&t.uid===this.cloud.saved?.uid?t:{}}get list(){return this.lists[this.way]??null}get old(){let{list:t}=this;return!t||Date.now()-t.at>6e4||t.mine!==JSON.stringify(this.cloud.saved.board)}show(t="hand"){this.cloud.ready(),this.way=t,this.trouble="",Y("boardnote").textContent="",Y("board").scrollTop=0,this.draw(),this.fetch()}async fetch(){let{cloud:t}=this,e=t.saved?.uid;if(!e||this.busy||t.problem==="expired"||!this.old||t.busy||t.unsentRows().length&&!t.problem)return;this.busy=!0;let{way:n}=this,s=JSON.stringify(t.saved.board),r="";try{let o={mine:s,...await t.top(n)};this.store.set("boards",{...this.lists,uid:e,[n]:o})}catch(o){r=o?.code==="permission-denied"?"This leaderboard isn\u2019t open yet.":"You\u2019re offline.",o?.code==="permission-denied"&&console.error(o)}if(this.busy=!1,n!==this.way)return this.fetch();this.trouble=r,this.draw()}async peek(t){let{cloud:e,lists:n}=this,s=e.saved?.uid;if(!(!s||this.busy||e.problem||!navigator.onLine||Date.now()-(n[t]?.at??0)<6*36e5))try{let r={mine:"",...await e.top(t)};e.saved?.uid===s&&this.store.set("boards",{...this.lists,uid:s,[t]:r})}catch{}}status(){this.open&&(this.draw(),this.fetch())}get nameless(){let{cloud:t,way:e}=this,n=An.map(s=>t.champion(s)).filter((s,r)=>s.tops[An[r]]);return(n.length?n:[t.champion(e)]).find(s=>/^Player( \d+)?$/.test(s.name))}get open(){return document.body.dataset.screen==="board"}draw(){let{cloud:t,list:e}=this,n=!!t.saved&&t.problem!=="expired",s=t.row(this.way),r=e?.rows??[];for(let l of Y("ways").children)l.setAttribute("aria-pressed",l.dataset.way===this.way);Y("ways").style.display=n||t.saved?"":"none";let o=(l,c,h)=>{let d=ge("li",h?"me":""),u=ge("img");return u.src=this.shop.pictures[c.runner],u.alt="",d.append(ge("em","",l>1e3?"1,000+":Cs(l)),u,ge("b","",c.name),ge("span","points",Cs(c.score))),d};Y("board").replaceChildren(...r.map((l,c)=>o(c+1,l,l.id===t.saved.uid)));let a=t.joined&&e?.place>r.length&&s.score;Y("boardme").replaceChildren(...a?[o(e.place,s,!0)]:[]),Y("boardgoogle").style.display=n?"none":"",Y("boardjoin").style.display=n?"":"none",Y("boardjoin").className=t.joined?"plain":"big",Y("boardjoin").textContent=t.joined?"Take me off the leaderboards":this.nameless?"Pick a name to join":`Join as ${s.name}`,Y("boardask").textContent=n?t.saved.board?.refused?.[this.way]?"Your score can\u2019t be shown on the leaderboard right now. It\u2019s still saved.":t.joined?s.score?"":this.way==="hand"?"You\u2019re in. Finish a run with your hand and it shows up here.":"You\u2019re in. Finish a run with swipes or keys and it shows up here.":`Everyone who plays will see ${this.nameless?"your player\u2019s name":`the name ${s.name}`}, the runner and the best scores. Your email is never shown.`:t.saved?"Please sign in again to see the latest.":"Sign in with Google to see the best runs and add yours.",Y("boardnews").textContent=n?this.trouble&&e?`${this.trouble} This list is from ${vM(Date.now()-e.at)}.`:this.trouble?`${this.trouble}${/offline/.test(this.trouble)?" The list appears when you\u2019re back.":""}`:e?r.length?"":"Nobody is here yet. Be the first.":"Fetching the best runs.":""}};var Cc={apiKey:"AIzaSyCMG5KgCnJsaOD4omQlFf8OrTGD8P4zGWg",authDomain:"project-347f7885-1e1f-4ad4-884.firebaseapp.com",projectId:"project-347f7885-1e1f-4ad4-884",appId:"1:577104762902:web:ef9ca4a2a3143e01dd7d37",webClientId:"577104762902-4no8dmk7jr6pcajnjtl7hkieugugt5au.apps.googleusercontent.com"};var Pc=window.EmberCam,Fp=i=>Object.assign(new Error(i),{code:i}),Ic=null;Pc?.google&&(window.emberGoogle={token:i=>Ic?.ok(i),failed:i=>Ic?.no(Fp(`google/${i}`))});var Op=Pc?.google?{pick:i=>new Promise((t,e)=>{Ic?.no(Fp("google/cancelled")),Ic={ok:t,no:e},Pc.google(i)}),forget:()=>Pc.googleOut()}:null;var Bp=document.documentElement.dataset.offline,Pu=null,Lc=!1;function kp(i){if(!Bp||!navigator.serviceWorker)return;let{serviceWorker:t}=navigator;Lc=!!t.controller,t.addEventListener("controllerchange",()=>{Lc&&location.reload(),Lc=!0}),t.register(Bp,{updateViaCache:"none"}).then(e=>{let n=()=>{e.waiting&&Lc&&(Pu=e.waiting,i()&&Iu())};n(),e.addEventListener("updatefound",()=>e.installing?.addEventListener("statechange",n));let s=Date.now();document.addEventListener("visibilitychange",()=>{!document.hidden&&Date.now()-s>36e5&&(s=Date.now(),e.update().catch(()=>{}))})}).catch(()=>{})}function Iu(){Pu?.postMessage("go"),Pu=null}var ze={get(i,t){try{return JSON.parse(localStorage.getItem(`ember-${i}`))??t}catch{return t}},set(i,t){try{localStorage.setItem(`ember-${i}`,JSON.stringify(t))}catch{}}},Xp=location.hash.includes("debug"),Ie=new Jo,de=new Zo,Mn=Vc?new Yo:new Is,Ki=new Xo({sensitivity:ze.get("sens",1)}),bn;try{bn=new xc(Y("stage"),{look:ze.get("look","auto"),tier:ze.get("tier",null),onTier:i=>ze.set("tier",i)})}catch(i){throw console.error(i),Ie.screen("broken"),i}var _e=new yc(ze),Fu=i=>{de.start(),de.fx(i)},Ai=new Tc({roster:_e,stage:bn,sound:Fu}),ii=new wc({roster:_e,store:ze,config:Cc,phone:Op,tell:()=>{ni.status(),ji.status()}}),ni=new Ac({roster:_e,shop:Ai,sound:Fu,cloud:ii}),ji=new Rc({cloud:ii,players:ni,shop:Ai,store:ze,sound:Fu}),yM={show(){Y("senswrap").style.display=Ci||Mn.stream||Ge==="hand"||_e.me.practised.hand?"":"none",Y("drill").checked=zo}},br={shop:Ai,players:ni,board:ji,settings:yM},xr=new Ps({warmup:!0}),te="menu",Nc="menu",Lu=0,Ge="keys",kt=new Ps({warmup:!0}),Dc="",Uc=0,qp=null,Rn=null,_r=0,Du=!1,yr=0,Ou=!1,Zi=0,Yp=0,zo=!1,ko=[],Nu=0,Ji=new _c(()=>_e.me),Fc=()=>performance.now()/1e3;function hn(i){te=i,Ie.screen(i),de.duck(i==="paused"||i==="over"),i==="menu"&&(de.mood(0),de.land(0),Iu()),["menu","paused","over"].includes(i)&&Zp(),["menu","welcome"].includes(i)?MM():["calibrate","warmup","run"].includes(i)&&Jp()}var $p=()=>kt.warmup?null:kt;function Zp(){Ie.goals(Ji.list($p()))}var Ti=null;async function Jp(){if(!(Ti||Vc||!navigator.wakeLock)){Ti="asking";try{let i=await navigator.wakeLock.request("screen");if(!Ti)return i.release();Ti=i,i.addEventListener("release",()=>{Ti===i&&(Ti=null)})}catch{Ti=null}}}function MM(){Ti?.release?.(),Ti=null}var Kp=i=>{ze.get("buzz",!0)&&navigator.vibrate?.(i)};function jp(){let{me:i}=_e;Ie.set("myname",i.name),Ie.set("mysparks",Yi(i).toLocaleString("en")),document.body.classList.toggle("played",!!i.best||Object.values(i.practised).some(Boolean)),document.body.classList.toggle("handy",i.practised.hand),Y("bestline").replaceChildren(...i.best?Ko(i):[])}_e.onchange=i=>{if(jp(),te==="menu"&&Zp(),i!=="cloud")return ii.changed();te==="shop"?Ai.draw():Ai.dress(),te==="players"&&!ni.form&&ni.draw(),ji.status()};function Oc(){let i=kt.sparks-Lu;Lu=kt.sparks,Ji.keep($p())&&!i&&_e.save(),_e.earn(i)}function Qi(i){de.start(),br[te]||(Nc=te),hn(i),br[i].show()}function bM(){ii.ready(),hn("welcome")}function Qp(){ze.set("welcomed",!0),te==="welcome"&&hn("menu")}ji.rename=(i,t)=>{_e.choose(i),Qi("players"),ni.open("rename"),ni.then=()=>{Qi("board"),ji.show(t)}};function Sr(){Ai.dress(),hn(Nc==="paused"&&kt.over?"menu":Nc)}function tm(){kt.gear.bell=_e.use("bell"),kt.gear.jar=_e.use("jar"),kt.gear.start=_e.use("start")}function em(){let i=_e.me.tops[Ge];ko=[...(ji.lists[Ge]?.rows??[]).filter(e=>e.id!==ii.saved?.uid&&e.score!==i).map(e=>({name:e.name,score:e.score})),...i?[{score:i}]:[]].sort((e,n)=>e.score-n.score),Nu=-9}function SM(){let i=n=>n.toLocaleString("en"),t=null;for(;ko.length&&kt.score>ko[0].score;)t=ko.shift();if(t&&(Nu=kt.time,Ie.rival(t.name?`You passed ${t.name}!`:"Your best run yet!",!0),de.fx(t.name?"pass":"goal")),kt.time-Nu<2.2)return;let[e]=ko;Ie.rival(e?e.name?`Next: ${e.name}, ${i(e.score)}`:`Your best: ${i(e.score)}`:"")}var nm=i=>(Lu=0,new Ps({warmup:i,gear:{...wp(_e.me),wind:_e.has("wind")}}));function ts(){if(Oc(),_e.stale)return location.reload();Mn.stop(),document.body.classList.remove("hand"),Ge="keys",bn.reset(),kt=nm(!0),Ji.begin(),Ie.hud(kt),jp(),hn("menu")}function Ho(i){Oc(),bn.reset(),kt=nm(i),Ji.begin(),em(),Ie.rival(""),ji.peek(Ge),i||(tm(),kt.outfit()),Ie.hud(kt),Dc="",yr=0,Y("count").textContent="",Y("flaretext").textContent=Ge==="hand"?"Fist":Ci?"Comet":"Space",de.mood(1),de.land(0),i?(Zi=-1,hn("warmup"),im()):hn("run")}var wM={NotAllowedError:"The camera is blocked for this page. If you just allowed it, press the button again. You can still play without it.",NotFoundError:"No camera was found. Plug one in, or play without it.",NotReadableError:"Another app is using the camera. Close it, then try again.",Unsupported:"This page can\u2019t reach a camera. Open the game over https or on localhost, or play without it."},Mr=0;async function EM(){de.start();let i=++Mr;Y("loadbar").style.width="0",Y("loadtext").textContent="Choose Allow when your browser asks.",hn("loading");try{if(await Mn.start(t=>{Y("loadbar").style.width=`${t*100}%`,Y("loadtext").textContent=t<1?`Fetching the hand tracker, ${Math.round(t*100)}%`:"Almost ready"}),i!==Mr)return te==="menu"&&Mn.stop();Ge="hand",document.body.classList.add("hand"),Ki.reset(),Rn=null,hn("calibrate")}catch(t){if(i!==Mr)return;console.error(t),ts(),Y("menunote").textContent=wM[t.name]??"The hand tracker didn\u2019t start on this device. You can still play without it.",Y("menunote").classList.add("bad")}}function TM(){de.start(),Mr++,Ge="keys",Ho(zo||!_e.me.practised.keys)}function Go(i,t){te==="run"&&(Y("pausetitle").textContent=i??"Paused",Y("pausetext").textContent=t??(Ge==="hand"?"":Ci?"Swipe to steer, jump and roll.":"Arrow keys steer, jump and roll. Space is the comet."),hn("paused"))}function Bu(){te==="paused"&&(Ou=!1,hn("run"),yr=Fc()+1.8)}function AM(){let i=_e.me.tops[Ge],t=kt.sparks,e=_e.score(kt.score,Ge);Oc(),Y("overtitle").textContent=e?"New best run":"Snuffed out",Y("final").textContent=kt.score.toLocaleString("en"),Y("overtext").textContent=`${Math.floor(kt.s).toLocaleString("en")} metres${e||!i?"":`. Your best ${Ar[Ge].toLowerCase()} is ${i.toLocaleString("en")}`}. You picked up ${t.toLocaleString("en")} sparks and have ${Yi(_e.me).toLocaleString("en")} to spend.`,Y("againtext").textContent=Ge==="hand"?"Hold a fist to run again":"Run again",_r=0,Du=!1,de.mood(0),de.fx(e?"best":"over"),setTimeout(()=>{kt.over&&te==="run"&&hn("over")},1100)}var RM={hand:[["right","Slide your hand right"],["left","Now all the way left"],["up","Lift it quickly to jump"],["down","Drop it quickly to roll"],["fist","Close your fist to become a comet"]],keys:[["right","Press the right arrow"],["left","Press the left arrow"],["up","Up arrow jumps"],["down","Down arrow rolls"],["fist","Space turns you into a comet"]],touch:[["right","Swipe right"],["left","Swipe left"],["up","Swipe up to jump"],["down","Swipe down to roll"],["fist","Tap the comet button"]]},Uu=()=>RM[Ge==="hand"?"hand":Ci?"touch":"keys"];function im(){Zi++,Yp=Fc();let i=Uu();if(Y("coachdots").innerHTML=i.map((t,e)=>`<i class="${e<Zi?"on":""}"></i>`).join(""),Zi>=i.length)return sm();Y("coachart").innerHTML=Xc(i[Zi][0]),Y("coachtext").textContent=i[Zi][1]}function sm(){zo=!1,_e.me.practised[Ge]=!0,_e.save(),tm(),kt.endWarmup(),hn("run"),Ie.toast("Run!"),de.fx("charged")}function rm(i){te!=="warmup"||Zi>=Uu().length||Fc()-Yp<.35||i===Uu()[Zi][0]&&(de.fx("good"),im())}var ku=()=>(te==="run"||te==="warmup")&&!yr&&!kt.over,zu=i=>{Ge!=="hand"&&om(i)};function om(i){ku()&&(i==="left"?kt.left():i==="right"?kt.right():i==="up"?kt.jump():i==="down"?kt.roll():i==="fist"&&kt.flare(),rm(i))}Y("cam").prepend(Mn.view);Mn.onlost=()=>{ts(),Y("menunote").textContent="The camera stopped. Try your hand again, or play without it.",Y("menunote").classList.add("bad")};Mn.onhand=(i,t,e)=>{Ki.lead=Math.min(.13,Math.max(.045,Mn.lag+(Mn.native?0:.035)));let n=Ki.update(i,t,e);qp={landmarks:i,hand:n};let s=Y("cam"),r=Uc;n&&(Uc=e),s.classList.toggle("lost",!n);let o=0;if(te==="calibrate")o=CM(i,t,e);else if(n){if(ku()){n.lane!==kt.hero.lane&&(kt.setLane(n.lane),rm(n.lane===2?"right":n.lane===0?"left":""));for(let l of n.moves)l!=="lane"&&om(l);n.moves.length&&(s.classList.add("hit"),setTimeout(()=>s.classList.remove("hit"),160))}te==="over"&&(n.fist||(Du=!0),_r=Du&&n.fist?_r+Math.min(.1,e-r):0,_r>=.6&&(_r=0,Ho(!1))),te==="paused"&&Ou&&Bu()}let a=n?n.fist?"Fist":n.vert==="up"?"Jump":n.vert==="down"?"Roll":["Left","Middle","Right"][n.lane]:"Show me your hand";Ie.set("camtext",te==="calibrate"?n?"Hold it there":"Show me your hand":a),Ie.camera(t,i,n,{progress:o,calibrating:te==="calibrate",lead:Math.min(.1,Mn.lag),draw:Mn.native?l=>Mn.draw(l):void 0})};function CM(i,t,e){let n=i&&Hc(i,t);if(!(n&&n.curled<=1&&n.x>t*.32&&n.x<t*.68&&n.y>.2&&n.y<.85))return Rn=null,Ie.set("caltitle",n?n.curled>1?"Open your hand wide":"Move your hand nearer the middle":"Hold up one open hand"),0;(!Rn||Math.hypot(n.x-Rn.x,n.y-Rn.y)>.09)&&(Rn={x:n.x,y:n.y,t:e}),Rn.x+=(n.x-Rn.x)*.1,Rn.y+=(n.y-Rn.y)*.1,Ie.set("caltitle","Lovely, keep still");let r=(e-Rn.t)/1.1;return r>=1&&(Ki.reset(),Ki.calibrate(Rn.x),Uc=e,de.fx("good"),Ho(zo||!_e.me.practised.hand)),Math.min(1,r)}window.emberBack=()=>["menu","welcome","broken"].includes(te)?!1:(br[te]?Sr():te==="run"&&!kt.over?Go():(Mr++,ts()),!0);var zp={ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",ArrowUp:"up",KeyW:"up",ArrowDown:"down",KeyS:"down",Space:"fist"};addEventListener("keydown",i=>{if(!(i.repeat||i.ctrlKey||i.metaKey||i.altKey)){if(br[te]){i.code==="Escape"&&Sr();return}if(i.code==="Escape"||i.code==="KeyP")return te==="paused"?Bu():Go();if(i.code==="KeyM")return Y("mute").click();ku()&&zp[i.code]&&(i.preventDefault(),zu(zp[i.code]))}});var vr=null;Y("stage").addEventListener("pointerdown",i=>{vr={x:i.clientX,y:i.clientY}});addEventListener("pointermove",i=>{if(!vr)return;let t=i.clientX-vr.x,e=i.clientY-vr.y;Math.max(Math.abs(t),Math.abs(e))<28||(vr=null,zu(Math.abs(t)>Math.abs(e)?t>0?"right":"left":e>0?"down":"up"))});for(let i of["pointerup","pointercancel"])addEventListener(i,()=>{vr=null});var Ae=(i,t)=>Y(i).addEventListener("click",e=>{e.currentTarget.blur(),t()});Ae("playhand",EM);Ae("playkeys",TM);Ae("loadcancel",()=>{Mr++,ts()});Ae("calcancel",ts);Ae("skip",sm);Ae("pause",()=>Go());Ae("resume",Bu);Ae("quit",ts);Ae("home",ts);Ae("opensettings",()=>Qi("settings"));Ae("pausesettings",()=>Qi("settings"));Ae("settingsback",Sr);Ae("openshop",()=>Qi("shop"));Ae("overshop",()=>Qi("shop"));Ae("welcomegoogle",()=>{de.start(),ni.signIn(Y("welcomenote"),Qp)});Ae("guest",()=>{de.start(),Qp()});Ae("openplayers",()=>Qi("players"));Ae("shopback",Sr);Ae("playersback",Sr);Ae("openboard",()=>Qi("board"));Ae("boardback",Sr);Ae("again",()=>Ho(!1));Ae("flare",()=>zu("fist"));var Hu=i=>{de.mute(i),ze.set("muted",i),Y("mute").lastElementChild.textContent=i?"Sound off":"Sound on",Y("mute").setAttribute("aria-pressed",!i)};Ae("mute",()=>Hu(!de.muted));Y("sens").value=ze.get("sens",1);Y("sens").addEventListener("input",i=>{Ki.sensitivity=Number(i.target.value),ze.set("sens",Ki.sensitivity)});Y("look").value=bn.look;Y("look").addEventListener("change",i=>{ze.set("look",i.target.value),bn.setLook(i.target.value)});for(let i of["music","effects"]){let t=ze.get(i,.8);de.volume(i,t),Y(i).value=t,Y(i).addEventListener("input",e=>{de.start(),de.muted&&Hu(!1),de.volume(i,Number(e.target.value)),ze.set(i,de.loud[i])}),Y(i).addEventListener("change",()=>{i==="effects"&&de.fx("good")})}Y("buzzwrap").style.display=Ci&&navigator.vibrate?"":"none";Y("buzz").checked=ze.get("buzz",!0);Y("buzz").addEventListener("change",i=>{ze.set("buzz",i.target.checked),Kp(40)});Y("drill").addEventListener("change",i=>{zo=i.target.checked});document.addEventListener("visibilitychange",()=>{document.hidden?(Go(),Oc()):(ii.wake(),["calibrate","warmup","run","paused"].includes(te)&&Jp())});addEventListener("online",()=>ii.wake());addEventListener("storage",i=>{i.key==="ember-players"&&!_e.reread()&&(br[te]||["menu","welcome"].includes(te))&&location.reload()});var Hp={charged:()=>Ge==="hand"?"Comet ready: make a fist":"Comet ready",multiplier:i=>`\xD7${i.value} points`,bellbreak:()=>"The bell took it",wind:()=>"Second wind"},PM={lodestone:"Lodestone",twin:"Twin flame",bell:"Glass bell",kindling:"Kindling",kite:"Kite"},Gp={hurt:70,bellbreak:45,smash:22,over:[90,60,140],bump:18};function am(i){kt.update(i);for(let t of kt.drain())bn.event(t,kt),t.type==="over"?AM():t.type==="wind"?(_e.use("wind"),de.fx("best")):de.fx({notready:"no",multiplier:"good",heal:"power",bellbreak:"hurt",wind:"best"}[t.type]??(t.kind==="kite"?"kite":t.type)),Gp[t.type]&&Kp(Gp[t.type]),kt.warmup||Ji.count(t.type==="spark"?"sparks":t.type),Hp[t.type]&&Ie.toast(Hp[t.type](t)),t.type==="power"&&(Ie.toast(PM[t.kind]),t.kind==="kite"&&Ji.count("kite")),t.type==="close"&&Ie.toast("Close one!");if(!kt.warmup){let t=bn.landName(kt.s);t!==Dc&&(Dc||kt.s>25)&&(Dc=t,Ie.toast(t),de.land(bn.world.landAt(kt.s)));for(let e of Ji.check(kt))_e.earn(e.reward),Ie.met(e),de.fx("goal");SM()}de.mood(kt.over?0:kt.comet>0?3:kt.s>900?2:1)}var Vp=performance.now(),Wp=0;function lm(i){requestAnimationFrame(lm);let t=i-Vp;if(Vp=i,Xp&&window.ember.hold)return;let e=Math.min(.05,Math.max(0,t/1e3)),n=Fc();te!=="loading"&&!document.hidden&&bn.watch(t);let s=!1;if(te==="run"||te==="warmup"){if(yr){let l=Math.ceil((yr-n)/.6);l!==Wp&&(Wp=l,Y("count").textContent=l>0?l:"",de.fx("tick",l<=0)),l<=0&&(yr=0)}else{s=!kt.over;for(let l=e;l>0;l-=1/60)am(Math.min(l,1/60));Ge==="hand"&&te==="run"&&!kt.over&&n-Uc>.9&&(Ou=!0,Go("Where did your hand go?","Hold it up to the camera and the run carries on."))}Ie.hud(kt)}te==="over"&&(Y("fistfill").style.transform=`scaleX(${Math.min(1,_r/.6)})`);let r=te==="shop",o=r&&Ai.side,a=te==="paused"||te==="settings"&&Nc==="paused";o&&(xr.update(e),xr.drain(),xr.s>600&&(xr.s=0)),bn.render(br[te]&&!a?xr:kt,a?0:e,{menu:!a&&["menu","welcome","loading","calibrate","shop","players","board","settings"].includes(te),moving:s||o,shop:r,side:o})}Ci&&(Y("playkeys").textContent=Y("playkeys").dataset.touch);Hu(ze.get("muted",!1));Xp&&(window.ember={get sim(){return kt},set sim(i){kt=i},get screen(){return te},get last(){return qp},stage:bn,reader:Ki,tracker:Mn,ui:Ie,roster:_e,cloud:ii,board:ji,goals:Ji,audio:de,scout:em,shopfront:xr,shop:Ai,players:ni,go:hn,begin:Ho,advance:am,hold:!1,draw:(i=1/60,t={menu:!1,moving:!0})=>{Ie.hud(kt),bn.render(kt,i,t)}});Ai.dress();ts();Cc&&!ii.email&&!ze.get("welcomed",!1)&&bM();requestAnimationFrame(lm);Y("openboard").style.display=Cc?"":"none";ni.status();ii.start();kp(()=>te==="menu");
