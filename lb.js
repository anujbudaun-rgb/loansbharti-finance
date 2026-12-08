(function(){var $=function(id){return document.getElementById(id)},money=function(n){return '₹'+Math.round(n).toLocaleString('en-IN')};var y=$('year');if(y)y.textContent=new Date().getFullYear();var inc=$('inc'),emi=$('emi');if(!inc||!emi)return;function update(){var income=+inc.value,dues=+emi.value,p=Math.round(dues/income*100),tone,msg,state=$('state');$('incv').textContent=money(income);$('emiv').textContent=money(dues);$('pct').textContent=p+'%';if(p<=30){tone='#18864b';state.textContent='Lower EMI share';msg='Your repayments are below the illustrative 30% reference. Consider your full budget and other obligations.'}else if(p<=50){tone='#b36b00';state.textContent='Higher EMI share';msg='A sizeable part of your take-home income goes to repayments. Review essential expenses and other obligations.'}else{tone='#c0392b';state.textContent='High EMI share';msg='A large share of your take-home income goes to repayments. If payments are difficult, contact your lenders promptly to discuss options.'}state.style.color=tone;state.style.background=p<=30?'#e4f6ec':p<=50?'#fff1d9':'#fde6e3';$('pct').style.color=tone;$('fill').style.width=Math.min(100,p)+'%';$('fill').style.background=tone;$('msg').textContent=msg}inc.addEventListener('input',update);emi.addEventListener('input',update);update()})();

/* User-entered total repayment comparison; no default savings claim */
(function(){
  var ids=['saveCurrentEmi','saveCurrentMonths','saveNewEmi','saveNewMonths','saveFees'];
  var els=ids.map(function(id){return document.getElementById(id)}),out=document.getElementById('saveResult'),detail=document.getElementById('saveBreakdown');
  if(!out||els.some(function(el){return !el}))return;
  var money=function(n){return '₹'+Math.round(n).toLocaleString('en-IN')};
  function calc(){
    var v=els.map(function(el){return el.value.trim()===''?NaN:Number(el.value)});
    if(v.some(function(n){return !Number.isFinite(n)})||v.slice(0,4).some(function(n){return n<=0})||v[4]<0){out.textContent='Add your figures to compare';detail.textContent='Current remaining payments − new loan repayments − all one-time charges';return}
    var current=v[0]*v[1],next=v[2]*v[3]+v[4],diff=current-next;
    out.textContent=(diff>=0?'Estimated lower cost: ':'Estimated extra cost: ')+money(Math.abs(diff));
    detail.textContent='Current remaining payments '+money(current)+' · New repayments plus fees '+money(next)+'. '+(diff>=0?'Based on these inputs, the new offer costs less overall.':'Based on these inputs, the new offer costs more overall.');
  }
  els.forEach(function(el){el.addEventListener('input',calc)});
})();
