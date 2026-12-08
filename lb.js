(function(){var $=function(id){return document.getElementById(id)},money=function(n){return '₹'+Math.round(n).toLocaleString('en-IN')};var y=$('year');if(y)y.textContent=new Date().getFullYear();var inc=$('inc'),emi=$('emi');if(!inc||!emi)return;function update(){var income=+inc.value,dues=+emi.value,p=Math.round(dues/income*100),tone,msg,state=$('state');$('incv').textContent=money(income);$('emiv').textContent=money(dues);$('pct').textContent=p+'%';if(p<=30){tone='#18864b';state.textContent='Lower EMI share';msg='Your repayments are below the illustrative 30% reference. Consider your full budget and other obligations.'}else if(p<=50){tone='#b36b00';state.textContent='Higher EMI share';msg='A sizeable part of your take-home income goes to repayments. Review essential expenses and other obligations.'}else{tone='#c0392b';state.textContent='High EMI share';msg='A large share of your take-home income goes to repayments. If payments are difficult, contact your lenders promptly to discuss options.'}state.style.color=tone;state.style.background=p<=30?'#e4f6ec':p<=50?'#fff1d9':'#fde6e3';$('pct').style.color=tone;$('fill').style.width=Math.min(100,p)+'%';$('fill').style.background=tone;$('msg').textContent=msg}inc.addEventListener('input',update);emi.addEventListener('input',update);update()})();

(function(){
  var current=document.getElementById('saveCurrentEmi'),proposed=document.getElementById('saveNewEmi');
  var out=document.getElementById('saveResult'),detail=document.getElementById('saveBreakdown');
  if(!current||!proposed||!out||!detail)return;
  var money=function(n){return '₹'+Math.round(n).toLocaleString('en-IN')};
  function update(){
    var a=Number(current.value),b=Number(proposed.value);
    if(!current.value||!proposed.value||!Number.isFinite(a)||!Number.isFinite(b)||a<=0||b<=0){
      out.textContent='Dono amounts enter karein';out.style.color='#0b2450';
      detail.textContent='Aapki current EMI aur estimated EMI ka difference yahan dikhega.';return;
    }
    var diff=a-b;
    if(diff>0){out.textContent=money(diff)+' / month';out.style.color='#16864b';detail.textContent='Abhi '+money(a)+' · LoansBharti option estimate '+money(b)+'.';}
    else if(diff<0){out.textContent=money(Math.abs(diff))+' / month extra';out.style.color='#b45309';detail.textContent='Is estimate mein monthly EMI badhegi: abhi '+money(a)+' · option '+money(b)+'.';}
    else{out.textContent='No monthly difference';out.style.color='#0b2450';detail.textContent='Dono monthly EMI amounts barabar hain.';}
  }
  current.addEventListener('input',update);proposed.addEventListener('input',update);update();
})();

/* Live illustrative EMI estimator: editable current EMI, estimated scenario updates automatically */
(function(){
  var input=document.getElementById('heroCurrentEmi');
  var estimated=document.getElementById('heroEstimatedEmi');
  var saving=document.getElementById('heroSaving');
  var yearly=document.getElementById('heroYearly');
  if(!input||!estimated||!saving||!yearly)return;
  var money=function(n){return '₹'+Math.round(n).toLocaleString('en-IN')};
  function update(){
    var raw=input.value.replace(/[^0-9]/g,'');
    var current=Number(raw);
    if(!raw||!Number.isFinite(current)||current<=0){
      estimated.textContent='—';saving.textContent='—';yearly.textContent='—';return;
    }
    input.value=Number(raw).toLocaleString('en-IN');
    var newEmi=Math.round(current*0.56);
    var diff=current-newEmi;
    estimated.textContent=money(newEmi);
    saving.textContent=money(diff);
    yearly.textContent=money(diff*12);
  }
  input.addEventListener('input',function(){
    var caret=input.selectionStart;
    var raw=input.value.replace(/[^0-9]/g,'');
    input.value=raw?Number(raw).toLocaleString('en-IN'):'';
    try{input.setSelectionRange(input.value.length,input.value.length)}catch(e){}
    update();
  });
  update();
})();
