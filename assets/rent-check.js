// Free rent check form: sends via Web3Forms, falls back to WhatsApp.
(()=>{
const form=document.getElementById('rent-check-form');if(!form)return;
const pt=form.dataset.lang==='pt',btn=form.querySelector('.rc-btn'),err=form.querySelector('.rc-error'),fields=form.querySelector('.rc-fields'),thanks=form.querySelector('.rc-thanks');
const v=n=>String(form.elements[n]?form.elements[n].value:'').trim();
form.addEventListener('submit',async e=>{
e.preventDefault();err.hidden=true;
if(form.elements.botcheck&&form.elements.botcheck.checked)return;
if(!form.reportValidity())return;
const label=btn.textContent;btn.disabled=true;btn.textContent=pt?'A enviar...':'Sending...';
const data={access_key:v('access_key'),subject:v('subject'),from_name:v('from_name'),name:v('name'),email:v('email'),phone:v('phone'),location:v('location'),situation:v('situation'),preferred_contact:v('preferred_contact'),page:location.pathname};
try{
const r=await fetch(form.action,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(data)});
const out=await r.json();
if(r.ok&&out.success){fields.hidden=true;thanks.hidden=false;thanks.focus();return;}
throw new Error('send failed');
}catch(x){
const a=err.querySelector('a');const txt=(pt?'Olá The Blue Door, gostaria de uma estimativa de renda gratuita.\nNome: ':'Hello The Blue Door, I would like a free rent check.\nName: ')+v('name')+(pt?'\nLocalização: ':'\nLocation: ')+v('location')+(pt?'\nSituação: ':'\nSituation: ')+v('situation');
a.href='https://wa.me/351910174828?text='+encodeURIComponent(txt);err.hidden=false;btn.disabled=false;btn.textContent=label;}
});
})();
