const assert=require('node:assert/strict');
const vm=require("node:vm");const fs=require("node:fs");const nodeCrypto=require("node:crypto");
const {webcrypto}=require('node:crypto');
const release=require(__dirname+'/catalog.json');
class FakeEl {
  constructor(id='',classes=''){this.id=id;this.classes=new Set(classes.split(/\s+/).filter(Boolean));this.handlers={};this.attributes={};this.style={};this.value='';this.dataset={};this.isConnected=true;this.disabled=false;this.textContent='';this.classList={contains:c=>this.classes.has(c),add:c=>this.classes.add(c),remove:c=>this.classes.delete(c),toggle:(c,set)=>{if(set===undefined)set=!this.classes.has(c);set?this.classes.add(c):this.classes.delete(c);return set}}}
  addEventListener(type,fn){(this.handlers[type]??=[]).push(fn)}
  async fire(type){for(const fn of this.handlers[type]??[])await fn({target:this,cancelable:true,preventDefault(){}})}
  setAttribute(k,v){this.attributes[k]=v}removeAttribute(k){delete this.attributes[k]}focus(){}remove(){this.isConnected=false;}replaceChildren(){}append(){}contains(){return false}getBoundingClientRect(){return {top:12,left:12,width:350,height:300}}
  attachShadow(){const map={};const shadow={getElementById:id=>{if(!map[id])throw Error('Missing id: '+id);return map[id]},querySelector:()=>new FakeEl()};Object.defineProperty(shadow,'innerHTML',{set(html){for(const m of html.matchAll(/<[^<>]+\bid="([^"]+)"[^<>]*>/g)){const cls=m[0].match(/class="([^"]+)"/)?.[1];assert(!map[m[1]],'Duplicate id '+m[1]);map[m[1]]=new FakeEl(m[1],cls||'');}}});this.shadow=shadow;return shadow}
}
const baseRuntime=require(__dirname+'/runtime.json');
const oldVersion=baseRuntime.version,parts=oldVersion.split('.').map(Number);parts[2]++;const nextVersion=parts.join('.');
const source=baseRuntime.source.replace('const VERSION = "'+oldVersion+'";','const VERSION = "'+nextVersion+'";');
const newer={...baseRuntime,version:nextVersion,source,sha256:nodeCrypto.createHash('sha256').update(source).digest('hex')};
let published=release, offline=false, corrupt=false;
const requests=[];
const cache=new Map(),data=new Map(),storage={getItem:k=>data.get(k)||null,setItem:(k,v)=>data.set(k,v)};
const GM={
  getValue:async(k,d)=>cache.get(k)??d,
  setValue:async(k,v)=>cache.set(k,v),
  xmlHttpRequest:async opt=>{
    if(offline)throw Error('offline');
    const api=opt.url.startsWith("https://api.github.com/");
    const runtime=opt.url.includes("runtime.json");
    requests.push([api?"api":"raw",runtime?"runtime":"catalog"].join("-"));
    // Both endpoints are HTTP 200, but only the API sees the new commit.
    const pkg=corrupt ? {...newer,source:newer.source+";"} : newer;
    const value=runtime ? (api?pkg:baseRuntime) : (api?published:release);
    const json=JSON.stringify(value);
    return {status:200,responseText:api?JSON.stringify({encoding:"base64",content:Buffer.from(json).toString("base64")}):json};
  }
};
function boot(random){
  const win={crypto:webcrypto,localStorage:storage,innerWidth:390,innerHeight:844,setInterval:()=>1,clearInterval(){},setTimeout,location:{hostname:'easy-plu.knowledge-hero.com',pathname:'/test'},getComputedStyle:()=>({display:'block',visibility:'visible',opacity:'1'})};
  let host;const doc={defaultView:win,createElement:()=>new FakeEl(),documentElement:{append(el){host=el}},getElementById:()=>host?.isConnected?host:null, querySelectorAll:()=>[]};win.document=doc;
  const context={window:win,GM,console,TextEncoder,TextDecoder,Uint8Array,AbortController,atob,setTimeout,clearTimeout};
  if (random) context.Math = Object.assign(Object.create(Math), {random});
  vm.createContext(context);vm.runInContext(fs.readFileSync(__dirname+'/easyPLU.user.js','utf8'),context);
  return {win,get:()=>host};
}
async function waitReady(win){for(let i=0;i<100;i++){if(win.__localPluHelper&&!win.__helperPluBooting)return;await new Promise(r=>setTimeout(r,10));}throw Error("Boot timeout");}
async function testPacing(mode, interrupt = false) {
  // Exercise both ends of the timing ranges without sleeping in real time.
  const draws = [0,0,0,0,.5,.999, .999,.999,.999,.999,.5,0];
  const {win,get} = boot(() => draws.shift());
  await waitReady(win);
  const el = id => get().shadow.getElementById(id);
  const visible = props => ({getAttribute:()=>null,hasAttribute:()=>false,...props});
  const product = visible({textContent:"Gurken"});
  const inputs = [], changes = [], answers = [], waits = [];
  const field = visible({
    textContent:"", isContentEditable:true, focus(){}, ownerDocument:{defaultView:{Event}},
    dispatchEvent(event) { (event.type === "input" ? inputs : changes).push(this.textContent); }
  });
  const pad = visible({});
  const keys = [..."0123456789"].map(digit => visible({
    tagName:"BUTTON", textContent:digit, parentElement:pad,
    click() { field.textContent += digit; inputs.push(field.textContent); }
  }));
  pad.querySelectorAll = () => keys;
  const confirm = visible({click() {
    answers.push(field.textContent);
    field.textContent = "";
    product.textContent = "Blumenkohl";
  }});
  el("entry-mode").value = mode;
  el("finish-selector").value = "#finished";
  const targets = new Map([
    [el("product-selector").value, product], [el("input-selector").value, field],
    [el("keypad-selector").value, pad], [el("confirm-selector").value, confirm]
  ]);
  win.document.querySelectorAll = selector => {
    if (selector === "#finished" && answers.length === 2) return [visible({})];
    return targets.has(selector) ? [targets.get(selector)] : [];
  };
  win.setTimeout = (resolve,ms) => {
    if (ms !== 100) waits.push(ms); // Exclude the article stability polls.
    if (interrupt && inputs.length === 1) el("auto").fire("click");
    queueMicrotask(resolve);
  };
  await el("auto").fire("click");
  assert(el("compact").disabled, "minimize disabled during test");
  await el("compact").fire("click");
  assert(!el("run-controls").classList.contains("hidden"), "stop control stays visible");
  for (let i=0; i<10 && el("auto").textContent !== "▶ START"; i++) {
    await new Promise(resolve => setImmediate(resolve));
  }
  assert.equal(el("auto").textContent,"▶ START",el("status").textContent);
  if (interrupt) {
    assert.deepEqual(inputs,["3"]);
    assert.deepEqual(answers,[]);
    assert.deepEqual(changes,[]);
    return;
  }
  assert.deepEqual(answers,["310","200"],el("status").textContent);
  assert.equal(el("run-count").textContent,"2 Bestätigungsversuche");
  assert.deepEqual(inputs,["3","31","310","2","20","200"]);
  if (mode === "field") assert.deepEqual(changes,answers);
  assert.deepEqual(waits,[900,200,240,280,500, 1500,440,400,360,800]);
}

(async()=>{
  for (const mode of ["keypad","field"]) {
    await testPacing(mode);
    await testPacing(mode,true);
  }
  console.log("PASS: per-entry pace, individual digits, confirmation and stop in both modes");
  data.clear(); cache.clear();
  const {win,get}=boot();await waitReady(win);assert.equal(win.__localPluHelper.version,oldVersion);
  const status=()=>get().shadow.getElementById("github-status").textContent;
  assert(status().includes("Aktiv v"+oldVersion+" · GitHub v"+oldVersion));
  const ui=id=>get().shadow.getElementById(id);
  await ui("collapse").fire("click");
  assert(!ui("body").classList.contains("hidden"));
  assert.equal(ui("collapse").attributes["aria-expanded"],"true");
  await ui("compact").fire("click");
  assert(ui("run-controls").classList.contains("hidden"));
  assert(ui("body").classList.contains("hidden"));
  assert.equal(ui("compact").attributes["aria-expanded"],"false");
  assert.equal(ui("dev-toggle").attributes["aria-expanded"],"false");
  await ui("compact").fire("click");
  assert(!ui("run-controls").classList.contains("hidden"));
  assert.equal(ui("compact").attributes["aria-expanded"],"true");
  assert.equal(ui("run-count").textContent,"0 Bestätigungsversuche");
  console.log("PASS: details, minimize, reopen, accessible state, visible counter");

  const old=get();published={...release,scriptVersion:nextVersion};
  corrupt=true;
  await old.shadow.getElementById("update-check").fire("click");
  assert(old.isConnected);
  assert.equal(win.__localPluHelper.version,oldVersion);
  assert(!cache.has("helper-plu.runtime.v1"));
  assert.match(status(),/Installation fehlgeschlagen.*Prüfsumme/);
  assert(!old.shadow.getElementById("update-install").classList.contains("hidden"));
  requests.length=0;
  corrupt=false;
  await old.shadow.getElementById("update-check").fire("click");
  assert.deepEqual(requests.sort(),["api-catalog","api-runtime","raw-catalog","raw-runtime"]);
  assert(!old.isConnected,"old panel not removed");assert.equal(win.__localPluHelper.version,nextVersion);
  assert.match(status(),/automatisch aktualisiert/);
  assert(status().includes("Aktiv v"+nextVersion+" · GitHub v"+nextVersion));
  assert.equal(cache.get("helper-plu.runtime.v1").version,nextVersion);
  offline=true;
  const again=boot();await waitReady(again.win);assert.equal(again.win.__localPluHelper.version,nextVersion);
  assert.match(again.get().shadow.getElementById("github-status").textContent,/GitHub nicht erreichbar/);
  cache.clear();offline=false;
  const fresh=boot();await waitReady(fresh.win);
  assert.equal(fresh.win.__localPluHelper.version,nextVersion);
  console.log("PASS: stale Raw, corrupt package, click retry, offline restart, startup update");
})().catch(err=>{console.error(err);process.exit(1)});
