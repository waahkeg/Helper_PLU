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
async function testPacing(mode, interrupt = false, route = "active", group = "ALL EXCEPT GOLDPLU (6)", lang = "en") {
  // Exercise both ends of the timing ranges without sleeping in real time.
  const draws = [0,0,0,0,.5,.999, .999,.999,.999,.999,.5,0];
  const {win,get} = boot(() => draws.shift());
  await waitReady(win);
  const el = id => get().shadow.getElementById(id);
  const progress = [], bar = el("entry-progress");
  Object.defineProperty(bar, "value", {set(value){progress.push(value);}});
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
  const clicks = [];
  win.document.documentElement.lang = lang;
  const german = group.startsWith("Alle") || group.startsWith("ALLE");
  const scope = german ? (lang === "de" ? "ALLE VORHANDENEN (6)" : "Alle vorhandenen") : "All available";
  const start = german ? "Test starten" : "Start test";
  const test = german ? "PLU-Test" : "PLU Test";
  let page = route, ticks = 0;
  const tile = (textContent, next) => visible({textContent,click(){
    clicks.push(textContent);
    page = next;
    ticks = 0;
  }});
  win.document.querySelectorAll = selector => {
    if (selector.startsWith("button,a[href]")) {
      if (page === "home") return [tile("Learning"),tile("One of Four"),tile(test,"groups")];
      if (page === "groups" && ticks >= 3) return [
        tile("BAKE OFF (6)"),tile("Nur Gold PLU (6)"),tile(group,"scope"),tile("Start"),tile(scope)
      ];
      if (page === "scope") {
        assert(el("status").textContent.startsWith((german ? "Alle außer Gold PLU" : "All except GoldPLU")+" gewählt"));
        const other = [tile("Alles"),tile("All"),tile("Alle vorhandenen löschen"),tile(start)];
        return ticks < 4 ? other : [...other, tile(scope,"launch")];
      }
      if (page === "launch") {
        return [tile(scope),tile(start,"loading")];
      }
      if (page === "groupOnly") return [tile("All except Gold PLU (115)","loading")];
      return [tile("PLU Test","groups")];
    }
    if (page !== "active") return [];

    if (selector === "#finished" && answers.length === 2) return [visible({})];
    return targets.has(selector) ? [targets.get(selector)] : [];
  };
  win.setTimeout = (resolve,ms) => {
    ticks++;
    if (page==="loading" && ticks>=4) page="active";
    if (ms !== 100) waits.push(ms); // Exclude the article stability polls.
    if (interrupt && inputs.length === 1) el("auto").fire("click");
    queueMicrotask(resolve);
  };
  await el("auto").fire("click");
  for (let i=0; i<10 && el("auto").textContent !== "▶ START"; i++) {
    await new Promise(resolve => setImmediate(resolve));
  }
  assert.equal(el("auto").textContent,"▶ START",el("status").textContent);
  assert.deepEqual(clicks,route==="home" ? [test,group,scope,start] :
    route==="groupOnly" ? ["All except Gold PLU (115)"] : []);
  if (interrupt) {
    assert.deepEqual(inputs,["3"]);
    assert.deepEqual(answers,[]);
    assert.deepEqual(changes,[]);
    return;
  }
  assert.deepEqual(answers,["310","200"],el("status").textContent);
  assert.deepEqual(progress.filter(value=>value>0),[1,2,3,1,2,3]);
  assert.equal(bar.max,3);
  assert.equal(bar.hidden,true);
  assert.match(el("result-message").textContent,/nicht eindeutig lesbar/);
  assert.deepEqual(inputs,["3","31","310","2","20","200"]);
  if (mode === "field") assert.deepEqual(changes,answers);
  assert.deepEqual(waits,[900,200,240,280,500, 1500,440,400,360,800]);
}

async function testRepeat({lang="de",scores=[97,99,100],wrong=false,missing=false,duplicate=false,disabled=false,stall=false,cancel=false,fromResult=false,screenshot=false}={}) {
  data.clear();cache.clear();offline=true;
  const {win,get}=boot(()=>.5);
  await waitReady(win);
  const el=id=>get().shadow.getElementById(id);
  const visible=props=>({getAttribute:()=>null,hasAttribute:()=>false,closest:()=>null,...props});
  const make=(textContent,extra={})=>visible({textContent,...extra});
  const de=lang==="de";
  const values=new Map();
  win.sessionStorage={getItem:k=>values.get(k),setItem:(k,v)=>values.set(k,v),removeItem:k=>values.delete(k)};
  win.document.documentElement.lang=lang;
  const product=make("Gurken");
  const field=visible({textContent:"",isContentEditable:true});
  const pad=visible({});
  pad.querySelectorAll=()=>[..."0123456789"].map(digit=>make(digit,{tagName:"BUTTON",parentElement:pad,click(){field.textContent+=digit;}}));
  let round=0,attempts=0,page=fromResult?"result":"active",ticks=0,retries=0,observer;
  win.MutationObserver=class{constructor(fn){observer=fn}observe(){}disconnect(){observer=null}};
  const confirm=visible({click(){
    assert.equal(field.textContent,attempts%2===0?"310":"200");
    attempts++;field.textContent="";
    product.textContent=attempts%2===0?"Gurken":"Blumenkohl";
    if(wrong){page="wrong";observer?.();return;}
    if(attempts%(screenshot?6:2)===0){page="result";ticks=0;observer?.();}
  }});
  const targets=new Map([[el("product-selector").value,product],[el("input-selector").value,field],
    [el("keypad-selector").value,pad],[el("confirm-selector").value,confirm]]);
  el("entry-mode").value="keypad";
  function retry(){retries++;assert(retries<=scores.length);if(!stall){page="leaving";ticks=0;}}
  const label=de?"PLU-Wissen":"PLU knowledge";
  win.document.querySelectorAll=selector=>{
    if(selector.startsWith("button,a[href]")){
      if(page==="result"||page==="leaving"){
        if(screenshot && ticks<2) return []; // Counters appear before navigation.
        const again=make(screenshot?"Next Round":de?"Noch eine Runde":"One more round",{click:retry,disabled});
        const nodes=[make(screenshot?"Dashboard":de?"zum Dashboard":"Back to dashboard",{click(){throw Error("Dashboard clicked")}}),make(screenshot?"Overall Stats":de?"Gesamtstatistik":"Overall statistics"),again,make("100 %"),make(label)];
        if(!missing&&ticks>=3) nodes.push(make(label+" "+scores[round]+" %"));
        if(duplicate)nodes.push(make(again.textContent,{click:retry}));
        return nodes;
      }
      return [];
    }
    if(selector.startsWith('[role="alert"]')){
      if (screenshot && (page==="result" || page==="leaving")) return [make("Wrong",{parentElement:make("Wrong0",{innerText:"Wrong 0"})})];
      if(page==="wrong"||page==="result"||page==="leaving")return [make(de?"Falsch":"Wrong")];
      return [];
    }
    return page==="active"||page==="wrong" ? (targets.has(selector)?[targets.get(selector)]:[]):[];
  };
  win.setTimeout=(resolve,ms)=>{
    ticks++;
    if(cancel&&page==="result"&&ticks===4)el("auto").fire("click");
    if(page==="leaving"&&ticks>=5){round++;page="active";ticks=0;}
    queueMicrotask(resolve);
  };
  await el("auto").fire("click");
  for(let i=0;i<20&&el("auto").textContent!=="▶ START";i++)await new Promise(r=>setImmediate(r));
  const status=el("status").textContent;
  const dialog=el("result-dialog");
  if (cancel || wrong || stall) assert.equal(dialog.attributes.open,undefined);
  else {
    assert.equal(dialog.attributes.open,"",status);
    const expected = missing ? "Der Gesamtstand war auf der Ergebnisseite nicht eindeutig lesbar."
      : "Du hast insgesamt " + ((duplicate || disabled) ? scores[0] : scores.at(-1)).toLocaleString("de-DE") + " % PLU-Wissen erreicht.";
    assert.equal(el("result-message").textContent,expected);
    await el("result-close").fire("click");
    assert.equal(dialog.attributes.open,undefined);
  }
  assert.equal(el("auto").textContent,"▶ START",status);
  if(wrong){assert.match(status,/Fehleranzeige erkannt/);assert.equal(attempts,1);assert.equal(retries,0);}
  else if(cancel){assert.match(status,/Manuell angehalten/);assert.equal(retries,0);}
  else if(missing||duplicate||(disabled&&scores[0]!==100)){assert.match(status,/nicht eindeutig erkennbar/);assert.equal(retries,0);}
  else if(stall){assert.match(status,/nicht bereit/);assert.equal(retries,1);}
  else{assert.match(status,/100 % PLU-Wissen erreicht/);assert.equal(retries,scores.length-1);assert.equal(attempts,(screenshot?6:2)*(scores.length-(fromResult?1:0)));}
  assert.equal(values.size,0);
}

async function testRepeatNavigation() {
  const values=new Map(),clicks=[];
  const sessionStorage={getItem:k=>values.get(k),setItem:(k,v)=>values.set(k,v),removeItem:k=>values.delete(k)};
  function page(entries,fast=false) {
    const win={crypto:webcrypto,localStorage:storage,sessionStorage,innerWidth:390,innerHeight:844,
      location:{pathname:"/test"},setInterval:()=>1,clearInterval(){},setTimeout:fast?cb=>{if(!clicks.length)queueMicrotask(cb)}:()=>{},getComputedStyle:()=>({})};
    let host;
    const nodes=entries.map(label=>({textContent:label,getAttribute:()=>null,hasAttribute:()=>false,closest:()=>null,click(){clicks.push(label);}}));
    const doc={defaultView:win,createElement:()=>new FakeEl(),documentElement:{append(el){host=el}},
      querySelectorAll:selector=>selector.startsWith("button,a[href]")?nodes:[]};
    require("./easyPLU.user.js").mount(doc,release);
    return host.shadow.getElementById("auto");
  }
  await page(["zum Dashboard","Noch eine Runde","Gesamtstatistik","PLU-Wissen 97 %"],true).fire("click");
  for(let i=0;i<20&&!clicks.length;i++)await new Promise(r=>queueMicrotask(r));
  assert.deepEqual(clicks,["Noch eine Runde"]);
  assert.equal(JSON.parse([...values.values()][0]).step,"repeat");
  page(["PLU-Test","Alle außer Gold PLU (5)"]);
  assert.deepEqual(clicks,["Noch eine Runde","Alle außer Gold PLU (5)"]);
  page(["Alle vorhandenen"]);
  assert.deepEqual(clicks,["Noch eine Runde","Alle außer Gold PLU (5)","Alle vorhandenen"]);
  const stop=page(["Test starten"]);
  assert.deepEqual(clicks,["Noch eine Runde","Alle außer Gold PLU (5)","Alle vorhandenen","Test starten"]);
  await stop.fire("click");
  assert.equal(values.size,0);
}

async function testLaunchNavigation() {
  const values = new Map(), clicks = [];
  const sessionStorage = {getItem:k=>values.get(k),setItem:(k,v)=>values.set(k,v),removeItem:k=>values.delete(k)};
  function page(label) {
    const win = {crypto:webcrypto,localStorage:storage,sessionStorage,innerWidth:390,innerHeight:844,
      location:{pathname:"/"},setInterval:()=>1,clearInterval(){},setTimeout(){},getComputedStyle:()=>({})};
    let host;
    const tile = {textContent:label,getAttribute:()=>null,hasAttribute:()=>false,closest:()=>null,click:()=>clicks.push(label)};
    const doc = {defaultView:win,createElement:()=>new FakeEl(),documentElement:{append(el){host=el}},
      querySelectorAll:selector=>selector.startsWith("button,a[href]") ? [tile] : []};
    require("./easyPLU.user.js").mount(doc,release);
    return host.shadow.getElementById("auto");
  }
  await page("PLU Test").fire("click");
  assert.deepEqual(clicks,["PLU Test"]);
  page("ALL EXCEPT GOLDPLU (73)");
  assert.deepEqual(clicks,["PLU Test","ALL EXCEPT GOLDPLU (73)"]);
  page("All available (73)");
  assert.deepEqual(clicks,["PLU Test","ALL EXCEPT GOLDPLU (73)","All available (73)"]);
  const stop = page("Start test");
  assert.deepEqual(clicks,["PLU Test","ALL EXCEPT GOLDPLU (73)","All available (73)","Start test"]);
  await stop.fire("click");
  assert.equal(values.size,0);
  page("PLU Test");
  assert.equal(clicks.length,4);
}

async function testLaunchGuards() {
  const {win,get} = boot();
  await waitReady(win);
  const el = id => get().shadow.getElementById(id);
  const control = (textContent,extra={}) => ({
    textContent, getAttribute:()=>null, hasAttribute:()=>false, closest:()=>null,
    click(){ throw Error("Falscher Klick: "+textContent); }, ...extra
  });
  let controls = [], polls = 0, stop = false, clicks = 0;
  const session = new Map();
  win.sessionStorage = {getItem:k=>session.get(k),setItem:(k,v)=>session.set(k,v),removeItem:k=>session.delete(k)};
  win.document.querySelectorAll = s => s.startsWith("button,a[href]") ? controls : [];
  win.setTimeout = cb => {
    polls++;
    if (stop) el("auto").fire("click");
    queueMicrotask(cb);
  };
  async function check(message) {
    polls=0;
    await el("auto").fire("click");
    await new Promise(resolve=>setImmediate(resolve));
    assert.match(el("status").textContent,message);
    assert.equal(el("auto").textContent,"▶ START");
    assert.equal(session.size,0);
  }
  controls = [control("PLU learning mode"),control("ALL EXCEPT GOLDPLU (6)")];
  await check(/Test starten/);
  controls = [control("PLU-Lernmodus"),control("Alle außer Gold PLU (6)")];
  await check(/Test starten/);
  controls = [control("Alle außer Gold PLU"),control("All except GoldPLU")];
  await check(/Mehrere passende/);
  controls = [control("PLU Test"),control("PLU Test")];
  await check(/Mehrere passende/);
  controls = [control("PLU Test",{disabled:true}),control("PLU Test",{hidden:true}),control("Login")];
  await check(/Kein eindeutiger Teststart/);
  controls = [control("PLU Test",{click(){clicks++;}})];
  await check(/All except GoldPLU nicht gefunden/);
  assert.equal(clicks,1);
  win.document.documentElement.lang = "de-DE";
  await check(/Alle außer Gold PLU nicht gefunden/);
  assert.equal(clicks,2);
  const group = next => control("Alle außer Gold PLU",{click(){controls=next;}});
  controls = [group([control("Alles"), control("Test starten"), control("Alle vorhandenen",{disabled:true})])];
  await check(/Alle vorhandenen.*nicht gefunden/);
  controls = [group([control("Alle vorhandenen"),control("Alle vorhandenen (3)")])];
  await check(/Mehrere passende/);
  controls = [control("PLU Test",{click(){clicks++;}})];
  stop=true;
  await check(/Manuell angehalten/);
  assert.equal(polls,1);
  assert.equal(clicks,3);
}

async function testOpenResultsPage() {
  let host, tick, labels = ["Dashboard","Next Round","Overall Stats","Store Ranking #1","Correct 6","Wrong 0"];
  const win = {location:{pathname:"/test"},localStorage:storage,clearInterval(){},setInterval(fn){tick=fn;},getComputedStyle:()=>({})};
  const doc = {defaultView:win, createElement:()=>new FakeEl(),documentElement:{append(el){host=el;}},
    querySelectorAll: selector => selector.startsWith("button,a[href]") ? labels.map(textContent=>({
      textContent, getAttribute:()=>null, hasAttribute:()=>false, closest:()=>null,
      click(){assert.fail("Idle results must not launch another round");}
    })) : []};
  const handle = require("./easyPLU.user.js").mount(doc,release);
  const el=id=>host.shadow.getElementById(id);
  labels.push("PLU Knowledge100 %");
  tick();tick();
  assert.equal(el("result-dialog").attributes.open,"");
  assert.equal(el("result-message").textContent,"Du hast insgesamt 100 % PLU-Wissen erreicht.");
  await el("result-close").fire("click");
  tick();tick();
  assert.equal(el("result-dialog").attributes.open,undefined);
  labels=["Dashboard"];tick();
  labels=["Overall Stats","Dashboard","Next Round","97,5 % PLU Knowledge"];tick();tick();
  assert.match(el("result-message").textContent,/97,5 %/);
  handle.destroy();
}

function testManualStartOnly() {
  const localStorage = {getItem: key => key.endsWith(".nextWeeklyCheck") ? "1" : null, setItem(){}};
  let tick, clicks = 0;
  const win = {localStorage, location:{pathname:"/"}, setTimeout(){}, clearInterval(){},
    setInterval(fn){tick=fn;}, getComputedStyle:()=>({})};
  const nodes = ["PLU Test","PLU-Wissen 80 %"].map(textContent => ({
    textContent, getAttribute:()=>null, hasAttribute:()=>false, closest:()=>null, click(){clicks++;}
  }));
  const doc = {defaultView:win, createElement:()=>new FakeEl(), documentElement:{append(){}},
    querySelectorAll: selector => selector.startsWith("button,a[href]") ? nodes : []};
  const helper = require("./easyPLU.user.js").mount(doc,release);
  const clock = Date.now;
  try {
    let now = clock();
    Date.now = () => now;
    for (let day=0; day<10; day++) { now += 86400000; tick(); }
    assert.equal(clicks,0);
  } finally { Date.now = clock; helper.destroy(); }
}

(async()=>{
  testManualStartOnly();
  await testOpenResultsPage();
  await testRepeat();
  await testRepeat({lang:"en"});
  await testRepeat({lang:"en",screenshot:true,scores:[97.5,100]});
  await testRepeat({scores:[100]});
  await testRepeat({scores:[100],disabled:true});
  await testRepeat({fromResult:true,scores:[97,100]});
  await testRepeat({wrong:true});
  await testRepeat({missing:true});
  await testRepeat({duplicate:true,scores:[97.5]});
  await testRepeat({disabled:true});
  await testRepeat({stall:true});
  await testRepeat({cancel:true});
  console.log("PASS: results page, 97 → 99 → 100, German/English, actual error, manual stop, missing score, disabled/duplicate retry, stuck page");
  offline=false;
  await testRepeatNavigation();
  await testLaunchNavigation();
  await testLaunchGuards();
  console.log("PASS: launch ambiguity, disabled and hidden buttons, timeout, stop and no duplicate clicks");
  for (const mode of ["keypad","field"]) {
    await testPacing(mode);
    await testPacing(mode,true);
    await testPacing(mode,false,"home");
    await testPacing(mode,false,"home","All except GoldPLU","de");
    await testPacing(mode,false,"home","Alle außer Gold PLU","de-DE");
    await testPacing(mode,false,"home","ALLE AUSSER GOLDPLU (6)","de");
    await testPacing(mode,false,"home","Alle außer Gold-PLU (115)","en");
    await testPacing(mode,false,"groupOnly");
  }
  console.log("PASS: PLU Test -> group -> Alle vorhandenen / All available -> start, active test, per-entry pace, individual digits, confirmation and stop in both modes");
  data.clear(); cache.clear();
  const {win,get}=boot();await waitReady(win);assert.equal(win.__localPluHelper.version,oldVersion);
  const status=()=>get().shadow.getElementById("github-status").textContent;
  assert(status().includes("Aktiv v"+oldVersion+" · GitHub v"+oldVersion));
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
