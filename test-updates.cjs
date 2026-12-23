const assert = require('node:assert/strict');
const fs = require('node:fs');
const api = require('./easyPLU.user.js');
const base = JSON.parse(fs.readFileSync(__dirname+'/catalog.json', 'utf8'));
(async () => {
  const crypto=require("node:crypto").webcrypto;
  assert.equal(await api.checkDeveloperPin("0000",crypto),false);
  assert.equal(await api.checkDeveloperPin("12",crypto),false);
  const runtime=JSON.parse(fs.readFileSync(__dirname+'/runtime.json','utf8'));
  const compiled=await api.compileRuntime(runtime,api.VERSION,crypto);
  assert.equal(compiled.VERSION,api.VERSION);
  assert.equal(typeof compiled.mount,'function');
  await assert.rejects(api.compileRuntime({...runtime,source:runtime.source+';'},api.VERSION,crypto),/Prüfsumme/);
  await assert.rejects(api.compileRuntime(runtime,'9.0.0',crypto),/Ungültiges Update-Paket/);
  await assert.rejects(api.compileRuntime(runtime,api.VERSION,crypto,()=>{throw Error('CSP')}),/Safari.*CSP/);
  const wrappedRuntime=await api.downloadRuntime({fetcher:async url=>{
    assert(url.includes('runtime.json'));return {ok:true,status:200,text:async()=>JSON.stringify(runtime)};
  }},100);
  assert.equal(wrappedRuntime.sha256,runtime.sha256);
  const validated = api.validateRelease(base);
  assert.equal(validated.catalog.length,219);
  for(const [name,plu] of [
    ['Quitten','74'],['Quitte','74'],['Quitten (lose)','74'],
    ['Dinkelbursche','682'],['Brot Dinkelbur','682'],['Brot Dinkelbursche','682'],
    ['Dinkel-Bursche (Aktion)','682'],
    ['Vollkornbrötchen (Listung)','717'],['Nusshappen (Aktion)','681'],
    ['Hefe Erdbeer-Topfen-Stange (Aktion)','826'],['Schokoladenkrapfen (Listung)','815'],
    ['Großer Zwirbel (Listung)','979'],['Pizza Donut Margherita (Aktion)','896'],
    ['Mini Ovale Prosciutto e Mascarpone','973'],['Gurken (lose)','310']
  ]) assert.equal(api.matchCatalog(name,validated.catalog,validated.codes).plu,plu);
  const fallback = JSON.parse(fs.readFileSync(__dirname+'/easyPLU.user.js','utf8').match(/^  const fallback = (.+);$/m)[1]);
  assert.deepEqual(fallback,base,'Offline-Katalog weicht vom veröffentlichten Katalog ab');
  const nextCatalog=base.catalogVersion+1;
  const next=api.VERSION.split('.').map(Number);next[2]++;const nextVersion=next.join('.');
  const remote={...base,catalogVersion:nextCatalog,scriptVersion:nextVersion,codes:[...base.codes,'1001'],catalog:[...base.catalog,{name:'Testartikel',variant:null,plu:'1001',aliases:[],autofill:true}]};
  let saved=null;
  const io={readCache:async()=>saved,saveCache:async x=>{saved=x},download:async()=>JSON.stringify(remote)};
  const first=await api.checkCatalogUpdate(base,io);
  assert.equal(first.release.catalogVersion,nextCatalog);
  assert(first.online); assert(first.codeUpdate);
  assert.equal(api.matchCatalog('Testartikel',first.release.catalog,first.release.codes).plu,'1001');
  assert(first.updateStatus.includes(nextVersion+" verfügbar"));
  assert.equal(saved.catalogVersion,nextCatalog);
  const savedPrefs={catalogRevision:'github-catalog-'+base.catalogVersion,codes:base.codes,overrides:[{name:'Gurken',plu:'310'}]};
  const state=api.initializeCatalogState(first.release.codes,savedPrefs,'github-catalog-'+nextCatalog);
  assert(state.codes.includes('1001'));assert.equal(state.overrides[0].plu,'310');
  const offline=await api.checkCatalogUpdate(base,{...io,download:async()=>{throw Error('offline')}});
  assert.equal(offline.release.catalogVersion,nextCatalog);
  assert(!offline.online); assert.match(offline.errorDetail,/offline/);
  const empty=await api.checkCatalogUpdate(base,{...io,download:async()=>{throw Error('offline')},readCache:async()=>null});
  assert.equal(empty.release.catalogVersion,base.catalogVersion);
  const invalid=await api.checkCatalogUpdate(base,{...io,download:async()=>({...remote,catalogVersion:nextCatalog+1,codes:['invalid']})});
  assert.equal(invalid.release.catalogVersion,nextCatalog);
  const stale=await api.checkCatalogUpdate(base,{...io,download:async()=>base});
  assert.equal(stale.release.catalogVersion,nextCatalog); assert(stale.online); assert.match(stale.updateStatus,/ältere Version/);
  const timed=await api.checkCatalogUpdate(base,{...io,download:()=>new Promise(()=>{})},25);
  assert.equal(timed.release.catalogVersion,nextCatalog);
  assert.deepEqual(api.initializeCatalogState(base.codes,{catalogRevision:'github-catalog-'+base.catalogVersion,codes:['310']},'github-catalog-'+base.catalogVersion).codes,['310']);
  const header=fs.readFileSync(__dirname+'/easyPLU.meta.js','utf8');
  assert.equal(header,fs.readFileSync(__dirname+'/easyPLU.user.js','utf8').split('// ==/UserScript==')[0]+'// ==/UserScript==\n');
  const payload = JSON.stringify(base);
  const wrapped = JSON.stringify({encoding:'base64',content:Buffer.from(payload).toString('base64')});
  assert.equal(api.parseCatalogPayload(wrapped).catalog.length,219);
  const getResponse = data => ({ok:true,status:200,text:async()=>data});
  const split=await api.downloadCatalog({fetcher:async url=>getResponse(JSON.stringify(
    url.startsWith("https://api.github.com/") ? {...base,catalogVersion:nextCatalog+1} : remote
  ))},100);
  assert.equal(split.catalogVersion,nextCatalog+1);
  assert.equal(split.scriptVersion,nextVersion);
  assert.match(split.sourceNote,/abweichend/);
  const partial=await api.downloadCatalog({fetcher:async url=>{
    if(url.startsWith("https://api.github.com/"))throw Error("rate limited");
    return getResponse(payload);
  }},100);
  assert.equal(partial.sourceNote,"nur Raw");
  const repaired=await api.downloadRuntime({fetcher:async url=>getResponse(JSON.stringify(
    url.startsWith("https://api.github.com/") ? runtime : {...runtime,source:runtime.source+";"}
  ))},100,api.VERSION,crypto);
  assert.equal(repaired.source,runtime.source);
  const viaFetch=await api.downloadCatalog({gmRequest:async()=>{throw Error('GM blocked')},fetcher:async()=>getResponse(payload)},100);
  assert.equal(viaFetch.catalog.length,219);
  const viaGm=await api.downloadCatalog({gmRequest:async()=>({status:'200',response:payload}),fetcher:async()=>{throw Error('CSP')}},100);
  assert.equal(viaGm.catalog.length,219);
  const viaCallback=await api.downloadCatalog({gmRequest:opts=>{queueMicrotask(()=>opts.onload({status:200,responseText:payload}));return {abort(){}};}},100);
  assert.equal(viaCallback.catalog.length,219);
  const viaApi=await api.downloadCatalog({fetcher:async url=>url.includes('raw.githubusercontent')?getResponse('not JSON'):getResponse(wrapped)},100);
  assert.equal(viaApi.catalog.length,219);
  assert.equal(viaApi.sourceNote,"nur API");
  await assert.rejects(api.downloadCatalog({gmRequest:async()=>{throw Error('GM denied')},fetcher:async()=>{throw Error('CSP')}},100),/GM denied.*CSP|CSP.*GM denied/);
  const source=fs.readFileSync(__dirname+'/easyPLU.user.js','utf8');
  assert(source.indexOf('id="update-check"') < source.indexOf('id="body"'));
  assert(source.includes('$("update-check").addEventListener("click", manualUpdate)'));
  assert(source.includes('id="dev-panel" class="panel hidden" inert'));
  assert(source.includes('devOn("save-mapping","click"'));
  console.log('PASS: lookup, validation, version checks, cache, timeout, rollback protection, local mappings, metadata');
})().catch(err=>{console.error(err);process.exit(1)});
