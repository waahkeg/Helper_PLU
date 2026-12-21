const assert = require('node:assert/strict');
const fs = require('node:fs');
const api = require('./easyPLU.user.js');
const base = JSON.parse(fs.readFileSync(__dirname+'/catalog.json', 'utf8'));
(async () => {
  const validated = api.validateRelease(base);
  assert.equal(validated.catalog.length,218);
  for(const [name,plu] of [
    ['Vollkornbrötchen (Listung)','717'],['Nusshappen (Aktion)','681'],
    ['Hefe Erdbeer-Topfen-Stange (Aktion)','826'],['Schokoladenkrapfen (Listung)','815'],
    ['Großer Zwirbel (Listung)','979'],['Pizza Donut Margherita (Aktion)','896'],
    ['Mini Ovale Prosciutto e Mascarpone','973'],['Gurken (lose)','310']
  ]) assert.equal(api.matchCatalog(name,validated.catalog,validated.codes).plu,plu);
  const remote={...base,catalogVersion:2,scriptVersion:'1.5.14',codes:[...base.codes,'1001'],catalog:[...base.catalog,{name:'Testartikel',variant:null,plu:'1001',aliases:[],autofill:true}]};
  let saved=null;
  const io={readCache:async()=>saved,saveCache:async x=>{saved=x},download:async()=>JSON.stringify(remote)};
  const first=await api.checkCatalogUpdate(base,io);
  assert.equal(first.release.catalogVersion,2);
  assert.equal(api.matchCatalog('Testartikel',first.release.catalog,first.release.codes).plu,'1001');
  assert.match(first.updateStatus,/1.5.14 verfügbar/);
  assert.equal(saved.catalogVersion,2);
  const savedPrefs={catalogRevision:'github-catalog-1',codes:base.codes,overrides:[{name:'Gurken',plu:'310'}]};
  const state=api.initializeCatalogState(first.release.codes,savedPrefs,'github-catalog-2');
  assert(state.codes.includes('1001'));assert.equal(state.overrides[0].plu,'310');
  const offline=await api.checkCatalogUpdate(base,{...io,download:async()=>{throw Error('offline')}});
  assert.equal(offline.release.catalogVersion,2);
  const empty=await api.checkCatalogUpdate(base,{...io,download:async()=>{throw Error('offline')},readCache:async()=>null});
  assert.equal(empty.release.catalogVersion,1);
  const invalid=await api.checkCatalogUpdate(base,{...io,download:async()=>({...remote,catalogVersion:3,codes:['invalid']})});
  assert.equal(invalid.release.catalogVersion,2);
  const stale=await api.checkCatalogUpdate(base,{...io,download:async()=>base});
  assert.equal(stale.release.catalogVersion,2);
  const timed=await api.checkCatalogUpdate(base,{...io,download:()=>new Promise(()=>{})},25);
  assert.equal(timed.release.catalogVersion,2);
  assert.deepEqual(api.initializeCatalogState(base.codes,{catalogRevision:'github-catalog-1',codes:['310']},'github-catalog-1').codes,['310']);
  const header=fs.readFileSync(__dirname+'/easyPLU.meta.js','utf8');
  assert.equal(header,fs.readFileSync(__dirname+'/easyPLU.user.js','utf8').split('// ==/UserScript==')[0]+'// ==/UserScript==\n');
  console.log('PASS: lookup, validation, version checks, cache, timeout, rollback protection, local mappings, metadata');
})().catch(err=>{console.error(err);process.exit(1)});
