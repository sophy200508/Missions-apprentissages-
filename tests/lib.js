const {chromium}=require('playwright');
const path=require('path'),fs=require('fs');
// Par défaut : le fichier index.html du dépôt. Pour tester le site publié : APP_URL=https://… node tests/….
const URL=process.env.APP_URL||'file://'+path.resolve(__dirname,'..','index.html');
const OUT=path.join(__dirname,'resultats');fs.mkdirSync(OUT,{recursive:true});
const out=name=>path.join(OUT,name);
async function open(browser,seed){
 const ctx=await browser.newContext({acceptDownloads:true});
 const p=await ctx.newPage();
 p.errs=[];p.dialogs=[];p.promptAnswer=null;p.confirmAnswer=true;
 p.on('pageerror',e=>p.errs.push('PAGEERROR '+e.message));
 p.on('console',m=>{if(m.type()==='error')p.errs.push('CONSOLE '+m.text().slice(0,300))});
 p.on('dialog',async d=>{p.dialogs.push(d.type()+': '+d.message());try{if(d.type()==='prompt')await d.accept(p.promptAnswer??'');else if(d.type()==='confirm'){p.confirmAnswer?await d.accept():await d.dismiss();}else await d.accept();}catch(e){}});
 if(seed)await p.addInitScript(s=>{if(!sessionStorage.getItem('__seeded')){for(const k in s)localStorage.setItem(k,s[k]);sessionStorage.setItem('__seeded','1');}},seed);
 await p.goto(URL);await p.waitForTimeout(150);
 return p;
}
async function alertBox(p){return await p.evaluate(()=>{const a=document.querySelector('#main [role=alert], #runtimeErrorPanel');return a?a.innerText.slice(0,300):''});}
async function createChild(p,name,level){
 await p.evaluate(()=>showFamilyHome());
 await p.click('text=＋ Ajouter un enfant');
 await p.fill('#newLearnerNameV85',name);await p.selectOption('#newLearnerLevelV85',level);
 await p.click('text=Créer son espace');await p.waitForTimeout(50);
}
module.exports={chromium,open,alertBox,createChild,URL,out};
