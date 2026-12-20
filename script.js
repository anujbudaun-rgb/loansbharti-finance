document.addEventListener('DOMContentLoaded',()=>{
 const menu=document.getElementById('menu');
 const nav=document.getElementById('links')||document.getElementById('nav');
 const year=document.getElementById('year');
 if(year)year.textContent=new Date().getFullYear();
 if(!menu||!nav)return;
 const drawerLinks=[
  ['/','Home'],
  ['/personal-loan/','Personal Loan'],
  ['/debt-consolidation/','Debt Consolidation'],
  ['/debt-management/','Debt Hub'],
  ['/emi-calculator/','EMI Calculator'],
  ['/about/','About'],
  ['/contact/','Contact']
 ];
 const current=location.pathname.replace('index.html','').replace(/\/$/,'')||'/';
 nav.innerHTML='<div class="lb-drawer-top"><button class="lb-drawer-close" type="button" aria-label="Close menu">×</button></div>'+
  drawerLinks.map(([href,label])=>'<a class="lb-drawer-link" href="'+href+'"'+(current===(href.endsWith('/')?href.slice(0,-1):href)?' aria-current="page"':'')+'>'+label+'</a>').join('')+
  '<a class="lb-drawer-apply" href="/contact/#leadForm">Apply Now</a>';
 nav.setAttribute('aria-label','Main navigation');
 nav.classList.add('lb-mobile-drawer');
 const originalParent=nav.parentElement;
 const originalNext=nav.nextSibling;
 const syncDrawerLayer=()=>{
  if(window.innerWidth<=900&&nav.parentElement!==document.body)document.body.appendChild(nav);
  else if(window.innerWidth>900&&nav.parentElement===document.body)originalParent.insertBefore(nav,originalNext&&originalNext.parentNode===originalParent?originalNext:null);
 };
 syncDrawerLayer();
 const close=nav.querySelector('.lb-drawer-close');
 const backdrop=document.createElement('button');
 backdrop.type='button';backdrop.className='lb-drawer-backdrop';backdrop.setAttribute('aria-label','Close navigation menu');
 document.body.appendChild(backdrop);
 const setOpen=open=>{
  nav.classList.toggle('lb-drawer-open',open);
  backdrop.classList.toggle('lb-drawer-open',open);
  document.body.classList.toggle('lb-drawer-open',open);
  menu.setAttribute('aria-expanded',String(open));
  menu.setAttribute('aria-label',open?'Close menu':'Open menu');
 };
 menu.addEventListener('click',event=>{event.preventDefault();setOpen(!nav.classList.contains('lb-drawer-open'));});
 close.addEventListener('click',()=>setOpen(false));
 backdrop.addEventListener('click',()=>setOpen(false));
 nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setOpen(false)));
 document.addEventListener('keydown',event=>{if(event.key==='Escape')setOpen(false);});
 window.addEventListener('resize',()=>{if(window.innerWidth>900)setOpen(false);syncDrawerLayer();},{passive:true});
});
// EMI calculator
(function(){const amount=document.getElementById('calcAmount'),rate=document.getElementById('calcRate'),tenure=document.getElementById('calcTenure'),current=document.getElementById('currentEmi');if(!amount||!rate||!tenure)return;const money=n=>'₹'+Math.round(n).toLocaleString('en-IN');function calculate(){const P=Math.max(0,Number(amount.value)||0),r=(Number(rate.value)||0)/1200,n=Math.max(1,Number(tenure.value)||1);const emi=r===0?P/n:P*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1);const total=emi*n,interest=total-P;document.getElementById('emiResult').textContent=money(emi);document.getElementById('interestResult').textContent=money(interest);document.getElementById('totalResult').textContent=money(total);const old=Number(current?.value)||0;document.getElementById('savingResult').textContent=old>0?(old-emi>=0?'Estimated monthly saving: ':'Estimated monthly increase: ')+money(Math.abs(old-emi)):'Enter your current combined monthly payments to compare';const totalDiff=(old*n)-total;document.getElementById('savingTotalResult').textContent=old>0?(totalDiff>=0?'Potential difference over '+n+' months (before fees): ':'Potential extra cost over '+n+' months (before fees): ')+money(Math.abs(totalDiff)):'Enter current payments to estimate the total difference';} [amount,rate,tenure,current].forEach(x=>x&&x.addEventListener('input',calculate));calculate();})();


// LoansBharti shared enquiry confirmation (used by every page with #leadForm)
(function(){
  const forms = document.querySelectorAll('form#leadForm');
  if (!forms.length) return;
  const endpoint = "https://script.google.com/macros/s/AKfycbx76WNUyfYAr4jF5J7nA_Yfui76wE_xq-6AaovVCU8q2VT7LZSBQ4S36UsyTcPgcgGVAg/exec";

  function showThankYouScreen(){
    if (document.getElementById('lbThankYouScreen')) return;
    const screen = document.createElement('section');
    screen.id = 'lbThankYouScreen';
    screen.setAttribute('role','dialog');
    screen.setAttribute('aria-modal','true');
    screen.setAttribute('aria-labelledby','lbThankYouTitle');
    screen.style.cssText = 'position:fixed;inset:0;z-index:2147483000;overflow-y:auto;display:flex;align-items:center;justify-content:center;padding:24px 16px;background:linear-gradient(145deg,#f3f7ff 0%,#ffffff 52%,#edf4ff 100%);font-family:Arial,Helvetica,sans-serif;box-sizing:border-box;';
    screen.innerHTML = `
      <div style="width:100%;max-width:520px;background:#fff;border:1px solid #e5eaf3;border-radius:24px;padding:32px 24px;box-shadow:0 20px 60px rgba(20,55,110,.12);text-align:center;box-sizing:border-box;">
        <div style="width:76px;height:76px;margin:0 auto 18px;border-radius:50%;background:#e8f7ee;color:#16834a;display:flex;align-items:center;justify-content:center;font-size:42px;font-weight:700;">✓</div>
        <div style="font-size:13px;letter-spacing:1.8px;text-transform:uppercase;font-weight:700;color:#2463b8;margin-bottom:10px;">LoansBharti</div>
        <h1 id="lbThankYouTitle" style="font-size:32px;line-height:1.2;color:#142b4e;margin:0 0 12px;">Thank you for your enquiry</h1>
        <p style="font-size:17px;line-height:1.6;color:#42536b;margin:0 0 24px;">Your browser has sent the enquiry request, but this page cannot confirm that it reached our team. If you do not hear from us by the next working day, please contact us on WhatsApp or call +91 95685 80025.</p>
        <div style="background:#f5f8fd;border-radius:16px;padding:20px;text-align:left;margin:0 0 24px;">
          <h2 style="font-size:17px;color:#18345b;margin:0 0 16px;">What happens next?</h2>
          <div style="display:flex;gap:12px;align-items:flex-start;margin:12px 0;color:#40516a;font-size:14px;line-height:1.5;"><span style="background:#dceaff;color:#205db1;border-radius:50%;width:26px;height:26px;flex:0 0 26px;display:flex;align-items:center;justify-content:center;font-weight:700;">1</span><span>Our team reviews your enquiry.</span></div>
          <div style="display:flex;gap:12px;align-items:flex-start;margin:12px 0;color:#40516a;font-size:14px;line-height:1.5;"><span style="background:#dceaff;color:#205db1;border-radius:50%;width:26px;height:26px;flex:0 0 26px;display:flex;align-items:center;justify-content:center;font-weight:700;">2</span><span>We contact you to understand your requirements.</span></div>
          <div style="display:flex;gap:12px;align-items:flex-start;margin:12px 0 0;color:#40516a;font-size:14px;line-height:1.5;"><span style="background:#dceaff;color:#205db1;border-radius:50%;width:26px;height:26px;flex:0 0 26px;display:flex;align-items:center;justify-content:center;font-weight:700;">3</span><span>We explore suitable loan consolidation options based on your profile.</span></div>
        </div>
        <a href="/" style="display:block;width:100%;box-sizing:border-box;background:#205bb5;color:#fff;text-decoration:none;padding:16px 20px;border-radius:12px;font-size:16px;font-weight:700;box-shadow:0 8px 18px rgba(32,91,181,.2);">Visit LoansBharti Website →</a>
        <p style="font-size:12px;line-height:1.5;color:#7b8798;margin:18px 0 0;">Your information is handled securely. Never share OTPs, PINs or banking passwords.</p>
        <div style="font-size:13px;color:#8490a1;margin-top:18px;">Many Loans. One EMI.</div>
      </div>`;
    document.body.appendChild(screen);
    document.body.style.overflow = 'hidden';
    const homeLink = screen.querySelector('a');
    homeLink.addEventListener('click',function(){ document.body.style.overflow = ''; });
    homeLink.focus();
  }

  forms.forEach(function(form){
    const status = form.querySelector('#formStatus') || form.querySelector('.status');
    const submit = form.querySelector('button[type="submit"], input[type="submit"]');
    const startedAt = Date.now();

    function showStatus(message, success){
      let box = status;
      if (!box) {
        box = document.createElement('div');
        box.className = 'status';
        box.setAttribute('role','status');
        box.setAttribute('aria-live','polite');
        if (submit) submit.insertAdjacentElement('afterend', box);
        else form.appendChild(box);
      }
      box.textContent = message;
      box.hidden = false;
      box.style.setProperty('display','block','important');
      box.style.setProperty('visibility','visible','important');
      box.style.setProperty('opacity','1','important');
      box.style.setProperty('min-height','42px');
      box.style.setProperty('padding','12px');
      box.style.setProperty('margin-top','12px');
      box.style.setProperty('border-radius','6px');
      box.style.setProperty('background', success ? '#eaf8f0' : '#fff4e5');
      box.style.setProperty('color', success ? '#17663e' : '#805000');
      box.scrollIntoView({behavior:'smooth',block:'nearest'});
    }

    form.addEventListener('submit', async function(event){
      event.preventDefault();
      // Carry calculator inputs into the calculator enquiry form before validation.
      if (form.getAttribute('data-lead-source') === 'EMI Calculator Page') {
        [['amount','requestedAmount'],['rate','interestRate'],['months','tenureMonths']].forEach(function(pair){
          const source = document.getElementById(pair[0]);
          const target = form.querySelector('[name="' + pair[1] + '"]');
          if (source && target && source.value) target.value = source.value;
        });
      }
      if (!form.reportValidity()) return;

      const data = new FormData(form);
      if (String(data.get('website') || '').trim()) return;
      if (Date.now() - startedAt < 1500) {
        showStatus('Please wait a moment and try again.', false);
        return;
      }

      const phone = String(data.get('phone') || '').trim();
      if (!/^[6-9][0-9]{9}$/.test(phone)) {
        const phoneField = form.querySelector('[name="phone"]');
        if (phoneField) {
          phoneField.setCustomValidity('Enter a valid 10-digit Indian mobile number.');
          phoneField.reportValidity();
          phoneField.setCustomValidity('');
        }
        return;
      }

      const payload = new URLSearchParams();
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({event:'lb_lead_submit_attempt',lead_source:form.getAttribute('data-lead-source') || 'Website',page_path:window.location.pathname});
      payload.set('leadSource', form.getAttribute('data-lead-source') || 'Website');
      payload.set('pageUrl', window.location.href);
      data.forEach(function(value, key){
        if (key !== 'website') payload.append(key, String(value));
      });

      if (submit) {
        submit.disabled = true;
        if (submit.tagName === 'INPUT') submit.value = 'Submitting...';
        else submit.textContent = 'Submitting...';
      }
      showStatus('Submitting your enquiry...', false);

      try {
        await fetch(endpoint, {
          method: 'POST',
          mode: 'no-cors',
          headers: {'Content-Type':'application/x-www-form-urlencoded;charset=UTF-8'},
          body: payload.toString()
        });
        form.reset();
        window.dataLayer.push({event:'lb_lead_request_dispatched',lead_source:form.getAttribute('data-lead-source') || 'Website',page_path:window.location.pathname});
        showThankYouScreen();
      } catch (error) {
        showStatus('Unable to submit right now. Please try again or call +91 95685 80025.', false);
      } finally {
        if (submit) {
          submit.disabled = false;
          if (submit.tagName === 'INPUT') submit.value = 'Submit Enquiry →';
          else submit.textContent = 'Submit Enquiry →';
        }
      }
    });
  });
})();


// Accessible scroll-reveal motion for all LoansBharti pages.
document.addEventListener('DOMContentLoaded',()=>{
  const reduceMotion=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduceMotion||!('IntersectionObserver' in window)) return;
  const targets=document.querySelectorAll('main section .wrap > :is(.heading,.cards,.content,.hero-grid,.tool-grid,.calculator,.apply-grid), main section .wrap > .cards > *, main section .wrap > .content > h2, main section .wrap > .content > p, main section .wrap > .content > ul, main section .wrap > .content > ol');
  if(!targets.length) return;
  document.body.classList.add('lb-motion-ready');
  targets.forEach((el,i)=>{el.setAttribute('data-lb-reveal','');if(el.parentElement&&el.parentElement.classList.contains('cards'))el.setAttribute('data-lb-delay',String((i%4)+1));});
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('lb-in-view');observer.unobserve(entry.target);}});
  },{threshold:.12,rootMargin:'0px 0px -36px 0px'});
  targets.forEach(el=>observer.observe(el));
});


// Privacy-safe CRO tracking for contact intent and service CTA clicks.
document.addEventListener('click',function(event){
 const link=event.target.closest('a[href]'); if(!link) return;
 const href=link.getAttribute('href')||''; let eventName='';
 if(/^tel:/i.test(href)) eventName='lb_call_click';
 else if(/wa\.me|api\.whatsapp\.com/i.test(href)) eventName='lb_whatsapp_click';
 else if(href.indexOf('/personal-loan/')!==-1) eventName='lb_personal_loan_cta_click';
 else if(href.indexOf('/debt-consolidation/')!==-1) eventName='lb_debt_consolidation_cta_click';
 else if(href.indexOf('/overdraft/')!==-1) eventName='lb_overdraft_cta_click';
 else if(href.indexOf('/emi-calculator/')!==-1) eventName='lb_emi_calculator_cta_click';
 if(eventName){window.dataLayer=window.dataLayer||[];window.dataLayer.push({event:eventName,link_url:href,page_path:location.pathname});}
},true);

/* Shared navigation across every LoansBharti page. Homepage retains its bespoke drawer. */
document.addEventListener('DOMContentLoaded',function(){
  if(document.querySelector('nav#mobile-navigation')||document.querySelector('.menu-open-link')) return;
  let header=document.querySelector('header');
  if(!header){
    header=document.createElement('header');
    header.className='lb-shared-header';
    header.innerHTML='<div class="lb-shared-header-inner"><a class="lb-shared-brand" href="/" aria-label="LoansBharti home"><img src="/assets/loansbharti-logo.jpg" alt="LoansBharti — Many loans. One EMI." width="396" height="100"></a></div>';
    document.body.insertBefore(header,document.body.firstChild);
  }
  let host=header.querySelector('.headin,.head,.bar,.lb-shared-header-inner,.wrap')||header;
  let nav=header.querySelector('nav');
  if(!nav){nav=document.createElement('nav');nav.className='nav';nav.setAttribute('aria-label','Main navigation');host.appendChild(nav);}
  nav.classList.add('lb-mobile-drawer','lb-global-nav');
  if(!nav.id)nav.id='lb-main-navigation';
  nav.innerHTML='<div class="drawer-head"><a href="/" aria-label="LoansBharti home"><img src="/assets/loansbharti-logo.jpg" alt="LoansBharti" width="396" height="100"></a><button class="menu-close-link" type="button" aria-label="Close navigation menu">×</button></div>'+
    '<a class="drawer-link" href="/"><span class="drawer-icon" aria-hidden="true">⌂</span><span>Home</span></a>'+
    '<details class="drawer-product-group"><summary class="drawer-products">Explore Products <span aria-hidden="true">›</span></summary><div class="drawer-submenu">'+
    '<a href="/personal-loan/"><span>◉</span>Personal Loan</a><a href="/debt-consolidation/"><span>↔</span>Debt Consolidation</a><a href="/overdraft/"><span>▣</span>Overdraft Options</a><a href="/emi-calculator/"><span>▤</span>EMI Calculator</a></div></details>'+
    '<a class="drawer-link" href="/debt-management/"><span class="drawer-icon" aria-hidden="true">▤</span><span>Debt Management Hub</span></a>'+
    '<a class="drawer-link" href="/finance/"><span class="drawer-icon" aria-hidden="true">▧</span><span>Learning Center</span></a>'+
    '<a class="drawer-link" href="/about/"><span class="drawer-icon" aria-hidden="true">♧</span><span>About Us</span></a>'+
    '<a class="drawer-link" href="/contact/"><span class="drawer-icon" aria-hidden="true">☏</span><span>Contact Us</span></a>'+
    '<a class="drawer-link" href="/faq/"><span class="drawer-icon" aria-hidden="true">?</span><span>FAQs</span></a>'+
    '<div class="drawer-offer"><div class="offer-copy"><small>LOANSBHARTI</small><strong>Explore debt consolidation</strong><b>One monthly repayment</b><a href="/debt-consolidation/">Check Options <span>›</span></a></div><div class="offer-art" aria-hidden="true"><span class="rupee">₹</span><span class="coin coin-one">₹</span><span class="coin coin-two">₹</span></div></div>';
  nav.querySelectorAll('a[href]').forEach(function(link){
    try{if(new URL(link.href,location.href).pathname.replace(/\/$/,'')===location.pathname.replace(/\/$/,'')&&location.pathname!=='/')link.setAttribute('aria-current','page');}catch(e){}
  });
  let trigger=header.querySelector('button.menu,button[aria-controls]');
  if(!trigger){
    trigger=document.createElement('button');trigger.type='button';trigger.className='menu lb-global-menu';trigger.textContent='☰';
    trigger.setAttribute('aria-label','Open navigation menu');host.insertBefore(trigger,nav);
  }else{trigger.classList.add('lb-global-menu');trigger.type='button';}
  trigger.setAttribute('aria-controls',nav.id);trigger.setAttribute('aria-expanded','false');trigger.setAttribute('aria-label','Open navigation menu');
  let backdrop=header.querySelector('.lb-global-backdrop');
  if(!backdrop){backdrop=document.createElement('div');backdrop.className='lb-global-backdrop';backdrop.setAttribute('aria-hidden','true');header.appendChild(backdrop);}
  function setOpen(open){
    document.body.classList.toggle('lb-drawer-open',open);nav.classList.toggle('lb-drawer-open',open);backdrop.classList.toggle('lb-drawer-open',open);
    trigger.setAttribute('aria-expanded',String(open));trigger.setAttribute('aria-label',open?'Close navigation menu':'Open navigation menu');trigger.textContent=open?'×':'☰';
    if(open){const first=nav.querySelector('.drawer-link');if(first)first.focus();}
    else trigger.focus({preventScroll:true});
  }
  trigger.addEventListener('click',function(){setOpen(!nav.classList.contains('lb-drawer-open'));});
  backdrop.addEventListener('click',function(){setOpen(false);});
  nav.addEventListener('click',function(event){if(event.target.closest('a[href],.menu-close-link'))setOpen(false);});
  document.addEventListener('keydown',function(event){if(event.key==='Escape'&&nav.classList.contains('lb-drawer-open'))setOpen(false);});
  window.addEventListener('resize',function(){if(window.innerWidth>1000&&nav.classList.contains('lb-drawer-open'))setOpen(false);});
});
