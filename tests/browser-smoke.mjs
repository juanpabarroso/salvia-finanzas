import {chromium} from 'playwright';import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import assert from 'node:assert/strict';const root=path.resolve(import.meta.dirname,'..');const mime={'.html':'text/html','.js':'application/javascript','.css':'text/css','.json':'application/json'};const server=http.createServer((req,res)=>{const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname),file=path.resolve(root,'.'+pathname);if(!file.startsWith(root+path.sep)&&file!==root){res.writeHead(403).end();return}const target=fs.statSync(file,{throwIfNoEntry:false})?.isDirectory()?path.join(file,'index.html'):file;fs.readFile(target,(err,buf)=>{if(err){res.writeHead(404).end('Not found');return}res.setHeader('Content-Type',mime[path.extname(target)]||'application/octet-stream');res.end(buf)})});await new Promise(ok=>server.listen(0,'127.0.0.1',ok));const url='http://127.0.0.1:'+server.address().port+'/';const browser=await chromium.launch({headless:true});let errors=[];try{for(const viewport of [{width:1365,height:900},{width:390,height:844}]){const context=await browser.newContext({viewport,acceptDownloads:true});const page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));await page.goto(url);assert.equal(await page.locator('#welcome').evaluate(e=>e.classList.contains('active')),true);assert.equal(await page.locator('#dashboard').evaluate(e=>e.classList.contains('active')),false);await page.locator('[data-welcome-go="dashboard"]').first().click();assert.equal(await page.locator('#dashboard').evaluate(e=>e.classList.contains('active')),true);assert.equal(await page.locator('#salvia-dashboard-v17 .sd17-tile').count(),4);assert.ok(await page.locator('#salvia-dashboard-v17').getByText('Sin datos suficientes').count()>0);await page.locator('#salvia-dashboard-v17 [data-sd17-go="accounts"]').first().click();assert.equal(await page.locator('#accounts').evaluate(e=>e.classList.contains('active')),true);await page.locator('#sd17-confirm-accounts').click();assert.ok(await page.evaluate(()=>JSON.parse(localStorage.getItem('salvia-dashboard-v17')).confirmedAccounts));await page.evaluate(()=>window.salviaGo('dashboard'));assert.match(await page.locator('#salvia-dashboard-v17').textContent(),/Dinero disponible/);await page.evaluate(()=>window.salviaGo('accounts'));const frame=page.frameLocator('#salvia-v041-frame');
await frame.locator('#nav-assets').click();
assert.equal(await frame.locator('nav.nav button').count(),2);
await frame.locator('button[onclick="openAccount()"]').click();
await frame.locator('#accountForm [name="name"]').fill('Cuenta test');
await frame.locator('#accountForm [name="balance"]').fill('1200');
await frame.locator('#accountForm button[type="submit"]').click();
await frame.getByText('Cuenta test',{exact:true}).first().waitFor();
await frame.getByRole('button',{name:'Añadir habitual'}).click();
await frame.locator('#sourceForm [name="name"]').fill('Nómina test');
await frame.locator('#sourceForm [name="amount"]').fill('1400');
await frame.locator('#sourceForm [name="automatic"]').selectOption('no');
await frame.locator('#sourceForm [name="account"]').selectOption({label:'Cuenta test'});
await frame.locator('#sourceForm button[type="submit"]').click();
await frame.getByRole('button',{name:'Editar configuración'}).click();
await frame.locator('#sourceForm [name="amount"]').fill('1500');
await frame.locator('#sourceForm button[type="submit"]').click();
await frame.locator('#nav-income').click();
await frame.getByRole('button',{name:'Registrar manualmente'}).first().click();
await frame.locator('#receiptForm [name="amount"]').fill('1500');
await frame.locator('#receiptForm [name="account"]').selectOption({label:'Cuenta test'});
await frame.locator('#receiptForm button[type="submit"]').click();
await frame.locator('#receiptForm').waitFor({state:'detached'});
const canonical=await page.evaluate(()=>window.salviaStore.get());
const account=canonical.accounts.find(a=>a.name==='Cuenta test');
const source=canonical.incomeSources.find(a=>a.name==='Nómina test');
assert.ok(account&&source);
assert.equal(account.opening,1200);
assert.equal(source.v41Data.revisions.at(-1).data.amount,1500);
const receipts=canonical.tx.filter(t=>t.type==='income'&&t.incomeSourceId===source.id);
assert.equal(receipts.length,1);
assert.equal(receipts[0].amount,1500);
assert.equal(receipts[0].to,account.id);
await page.evaluate(()=>window.salviaGo('movements'));
await page.locator('#sg-add').click();
await page.locator('#sg-form [name="concept"]').fill('Gasto test');
await page.locator('#sg-form [name="amount"]').fill('75');
await page.locator('#sg-form [name="from"]').selectOption(account.id);
assert.equal(await page.locator('#sg-form [name="incomeSource"]').count(),0);
await page.locator('#sg-form button[type="submit"]').click();
await page.locator('#sg-form').waitFor({state:'hidden'});
await page.locator('#sg-list').getByText('Gasto test',{exact:true}).waitFor();
const withExpense=await page.evaluate(()=>window.salviaStore.get());
const expense=withExpense.tx.filter(t=>t.type==='expense'&&t.concept==='Gasto test');
assert.equal(expense.length,1);
assert.equal(expense[0].amount,75);
assert.equal(expense[0].from,account.id);
assert.ok(!expense[0].incomeSourceId);
assert.equal(withExpense.tx.length,canonical.tx.length+1);
assert.equal(withExpense.tx.filter(t=>t.type==='income'&&t.incomeSourceId===source.id).length,1);
await page.evaluate(()=>window.salviaGo('accounts'));
await frame.locator('#nav-assets').click();
await frame.locator("button[onclick=\"openAsset('investment')\"]").click();
await frame.locator('#assetForm [name="name"]').fill('Fondo test');
await frame.locator('#assetForm [name="investmentCostBasis"]').fill('500');
await frame.locator('#assetForm [name="value"]').fill('550');
await frame.locator('#assetForm button[type="submit"]').click();
await frame.getByText('Fondo test',{exact:true}).first().waitFor();
assert.match(await frame.locator('#app').textContent(),/Patrimonio neto estimado/);
const after=await page.evaluate(()=>window.salviaStore.get());
assert.equal(after.assetsDetailed.find(a=>a.name==='Fondo test').value,550);
assert.equal(after.tx.filter(t=>t.type==='income'&&t.incomeSourceId===source.id).length,1);
assert.equal(after.tx.length,withExpense.tx.length);
if(viewport.width<600)await page.locator('.s-mobile').click();await page.locator('#nav [data-route="planning"]').click();assert.equal(await page.locator('#planning-hub').evaluate(e=>e.classList.contains('active')),true);assert.equal(await page.locator('#title').textContent(),'Mi planificación');await page.locator('#planning-hub [data-plan-open="planning-detail"]').click();assert.equal(await page.locator('#planning').evaluate(e=>e.classList.contains('active')),true);assert.equal(await page.locator('#title').textContent(),'Plan financiero');await page.locator('#salaryTemplate').click();assert.equal(await page.locator('[data-salary-amount]').count(),17);for(let i=0;i<17;i++)await page.locator('[data-salary-amount="'+i+'"]').fill(i<12?'1200':'800');await page.locator('#salarySave').click();assert.match(await page.locator('#salaryMessage').textContent(),/guardado/i);await page.locator('#compareRun').click();assert.equal(await page.locator('#compareTable tbody tr').count(),12);await page.locator('#dailyIncomeSource').selectOption('exact17');await page.locator('#dailySave').click();assert.ok(await page.locator('#dailyTable tbody tr').count()>0);
// Dashboard actuals must not include future movements, even in the current month.
const dashboardActuals=await page.evaluate(()=>{
 const store=window.salviaStore, original=store.get,state=original();
 const account=state.accounts.find(a=>a.name==='Cuenta test');
 const today=new Date(), iso=d=>d.toLocaleDateString('sv-SE');
 const tomorrow=new Date(today.getFullYear(),today.getMonth(),today.getDate()+1);
 const tx=[{id:'dashboard-posted',type:'income',date:iso(today),amount:100,to:account.id},{id:'dashboard-future',type:'expense',date:iso(tomorrow),amount:9999,from:account.id}];
 const values=()=>Array.from(document.querySelectorAll('#salvia-dashboard-v17 .sd17-value')).slice(0,2).map(e=>e.textContent);
 try{
  store.get=()=>({...state,tx:tx.slice(0,1)});window.salviaDashboardRefresh();const baseline=values();
  store.get=()=>({...state,tx});window.salviaDashboardRefresh();return {baseline,withFuture:values()};
 }finally{store.get=original;window.salviaDashboardRefresh()}
});
assert.deepEqual(dashboardActuals.withFuture,dashboardActuals.baseline);
assert.match(dashboardActuals.baseline[1],/100,00/);
// Real dashboard and finance engine: independent synthetic expected amounts.
const upcoming=await page.evaluate(()=>{
 const store=window.salviaStore, original=store.get, state=original();
 const account=state.accounts.find(a=>a.name==='Cuenta test');
 const now=new Date(), iso=offset=>new Date(now.getFullYear(),now.getMonth(),now.getDate()+offset).toLocaleDateString('sv-SE');
 const due=iso(1), key='planned:partial';
 const base={...state,recurring:[],debts:[],plannedPayments:[],scheduledIncome:[],tx:[],salviaSuppressedDebtOccurrences:[],salviaSuppressedExpenseOccurrences:[]};
 const value=()=>document.querySelectorAll('#salvia-dashboard-v17 .sd17-value')[2].textContent;
 const read=fixture=>{store.get=()=>({...base,...fixture});window.salviaDashboardRefresh();return value()};
 const payment={id:'partial',due,amount:100};
 const linked={id:'linked',type:'expense',date:due,amount:40,from:account.id,salviaPlannedOccurrence:key};
 try{
  return {
   partial:read({plannedPayments:[payment],tx:[linked]}),
   postedPartial:read({plannedPayments:[payment],tx:[{...linked,date:iso(0)}]}),
   crossMonth:read({plannedPayments:[{id:'next-month',due:new Date(now.getFullYear(),now.getMonth()+1,1).toLocaleDateString('sv-SE'),amount:125}]}),
   suppressed:read({plannedPayments:[payment],salviaSuppressedExpenseOccurrences:[key]}),
   boundary:read({plannedPayments:[{id:'inside',due:iso(30),amount:70},{id:'outside',due:iso(31),amount:900}],tx:[{id:'future',type:'expense',date:iso(2),amount:20,from:account.id},{id:'today',type:'expense',date:iso(0),amount:800,from:account.id}]}),
   disabled:read({debts:[{id:'disabled',salviaAutoEnabled:false,salviaPayment:500,salviaAutoStart:due,salviaPaymentDay:Number(due.slice(-2)),salviaFrequency:'monthly',salviaPaymentAccountId:account.id}]})
  };
 }finally{store.get=original;window.salviaDashboardRefresh()}
});
assert.match(upcoming.partial,/100,00/);
assert.match(upcoming.postedPartial,/60,00/);
// The next month starts within 30 days except on the first day of a 31-day month.
const todayForBoundary=new Date();
const daysToNextMonth=Math.round((Date.UTC(todayForBoundary.getFullYear(),todayForBoundary.getMonth()+1,1)-Date.UTC(todayForBoundary.getFullYear(),todayForBoundary.getMonth(),todayForBoundary.getDate()))/86400000);
assert.match(upcoming.crossMonth,daysToNextMonth<=30?/125,00/:/0,00/);
assert.match(upcoming.suppressed,/0,00/);
assert.match(upcoming.boundary,/90,00/);
assert.equal(upcoming.disabled,'Sin datos suficientes');
// Exercise the real analytics consumer with synthetic contract variants, without changing stored data.
await page.evaluate(()=>window.salviaGo('analytics'));
assert.equal(await page.locator('#analytics').evaluate(e=>e.classList.contains('active')),true);
await page.evaluate(()=>{
 const original=window.SalviaAnalysis;
 const analyze=original.analyze;
 const today=new Date().toLocaleDateString('sv-SE');
 const base=analyze(window.salviaStore.get(),{today,end:today.slice(0,7),count:6});
 window.__salviaTestAnalysis=original;
 window.SalviaAnalysis={...original,analyze:()=>({...base,savingsForecast:{...base.savingsForecast,scenarios:{conservative:100,central:200,optimistic:300},variableExpenseBaseline:400,disclaimer:'Escenario sintético',dataQuality:{completenessStatus:'unverified',classificationProvenance:'current_snapshot'},backtest:{calibrationEligible:false}}})};
 window.salviaAnalyticsRefresh();
});
const scenarios=page.locator('#an-scenarios');
await scenarios.locator('summary').click();
assert.match(await scenarios.textContent(),/Completitud histórica no verificada/);
assert.match(await scenarios.textContent(),/sin verificar revisiones históricas/);
assert.match(await scenarios.textContent(),/intervalos no están calibrados/);
await page.evaluate(()=>{
 const previous=window.SalviaAnalysis.analyze;
 window.SalviaAnalysis={...window.SalviaAnalysis,analyze:()=>{const a=previous();return {...a,savingsForecast:{...a.savingsForecast,dataQuality:undefined,backtest:undefined}}}};
 window.salviaAnalyticsRefresh();
});
assert.match(await scenarios.textContent(),/No se acredita la completitud histórica/);
assert.match(await scenarios.textContent(),/Procedencia temporal no acreditada/);
assert.match(await scenarios.textContent(),/No se acredita calibración estadística/);
await page.evaluate(()=>{
 const previous=window.SalviaAnalysis.analyze;
 window.SalviaAnalysis={...window.SalviaAnalysis,analyze:()=>{const a=previous();return {...a,savingsForecast:{reason:'Historial insuficiente'}}}};
 window.salviaAnalyticsRefresh();
});
assert.match(await scenarios.textContent(),/Escenarios de ahorro no disponibles: Historial insuficiente/);
assert.equal(await scenarios.locator('details').count(),0);
await page.evaluate(()=>{window.SalviaAnalysis=window.__salviaTestAnalysis;delete window.__salviaTestAnalysis;window.salviaAnalyticsRefresh()});
// Real engine and consumer: synthetic historical movements through the store read boundary.
const realPredictive=await page.evaluate(()=>{
 const store=window.salviaStore, originalGet=store.get, state=originalGet();
 const today=new Date(), month=offset=>{const d=new Date(today.getFullYear(),today.getMonth()+offset,1);return d.toLocaleDateString('sv-SE').slice(0,7)};
 const account=state.accounts.find(a=>a.name==='Cuenta test');
 const historical=[100,200,300].map((amount,i)=>({id:'predictive-test-'+i,type:'expense',date:month(i-3)+'-01',amount,from:account.id,concept:'Gasto sintético '+i,category:'Historial sintético'}));
 const future={id:'predictive-future-test',type:'expense',date:month(1)+'-01',amount:9999,from:account.id,concept:'Futuro sintético',category:'Futuro sintético'};
 const end=document.getElementById('an-end'), previousEnd=end.value;
 try{
  store.get=()=>({...state,tx:[...historical,future]});
  end.value=month(1);
  window.salviaAnalyticsRefresh();
  const result=window.salviaAnalysisSnapshot();
  return {forecast:result.savingsForecast,categoryText:document.getElementById('an-categories').textContent,scenarioText:document.getElementById('an-scenarios').textContent};
 }finally{store.get=originalGet;end.value=previousEnd;window.salviaAnalyticsRefresh()}
});
assert.equal(realPredictive.forecast.variableExpenseBaseline,200);
assert.equal(realPredictive.forecast.backtest.calibrationEligible,false);
assert.match(realPredictive.scenarioText,/Completitud histórica no verificada/);
assert.match(realPredictive.scenarioText,/intervalos no están calibrados/);
assert.match(realPredictive.categoryText,/Historial sintético/);
assert.doesNotMatch(realPredictive.categoryText,/Futuro sintético/);
const [download]=await Promise.all([page.waitForEvent('download'),(async()=>{if(viewport.width<600)await page.locator('.s-mobile').click();await page.locator('#nav [data-route="settings"]').click()})().then(()=>page.locator('#exportJson').click())]);assert.match(download.suggestedFilename(),/salvia-copia-completa/);const file=await download.path();const payload=JSON.parse(fs.readFileSync(file,'utf8'));assert.equal(payload.format,'salvia-backup');assert.equal(payload.main.version,3);assert.ok(payload.extras['salvia-salary-v12']);page.on('dialog',dialog=>dialog.accept());await page.evaluate(()=>localStorage.removeItem('salvia-salary-v12'));await Promise.all([page.waitForEvent('load'),page.locator('#jsonFile').setInputFiles(file)]);assert.equal(await page.evaluate(()=>localStorage.getItem('salvia-salary-v12')),payload.extras['salvia-salary-v12']);const restored=await page.evaluate(()=>window.salviaStore.get());assert.deepEqual(restored.tx,payload.main.tx);assert.deepEqual(restored.assetsDetailed,payload.main.assetsDetailed);// Restoration reloads to the welcome screen, which hides the entire navigation.
console.log('Restored viewport:',viewport.width);
if(await page.locator('#welcome').evaluate(e=>e.classList.contains('active'))){
  await page.locator('[data-welcome-go="dashboard"]').first().click();
  assert.equal(await page.locator('#dashboard').evaluate(e=>e.classList.contains('active')),true);
}
if(!await page.locator('#settings').evaluate(e=>e.classList.contains('active'))){
  const settingsLink=page.locator('#nav [data-route="settings"]');
  if(!await settingsLink.isVisible()&&viewport.width<600){
    const menu=page.locator('.s-mobile');
    if(await menu.getAttribute('aria-expanded')!=='true')await menu.click();
  }
  await settingsLink.click();
}
assert.equal(await page.locator('#settings').evaluate(e=>e.classList.contains('active')),true);await Promise.all([page.waitForEvent('load'),page.locator('#reset').click()]);assert.equal(await page.evaluate(()=>localStorage.getItem('salvia-salary-v12')),null);await page.close();await context.close()}assert.deepEqual(errors,[]);console.log('Browser smoke passed: desktop and mobile, navigation, salary, comparison, daily treasury and backup.')}finally{await browser.close();await new Promise(ok=>server.close(ok))}