(() => {
  const form = document.querySelector('#leadForm.lb-basic-form');
  if (!form) return;
  const fields = form.querySelector('.lb-fields');
  const submit = form.querySelector('button[type=submit]');
  const heading = form.querySelector('.lb-form-title');
  if (!fields || !heading || !submit) return;
  const first = ['name','phone','loanCategory','location'].map(key => form.elements.namedItem(key));
  if (first.some(x => !x)) return;
  const steps = document.createElement('div');
  steps.className = 'lb-step';
  steps.setAttribute('aria-live','polite');
  heading.after(steps);
  const next = document.createElement('button');
  next.type = 'button';
  next.className = 'lb-next';
  next.textContent = 'Continue →';
  const back = document.createElement('button');
  back.type = 'button';
  back.className = 'lb-back';
  back.textContent = '← Back';
  const note = document.createElement('div');
  note.className = 'lb-note';
  note.textContent = 'Your enquiry is sent only after you submit step 2.';
  fields.after(next,note);
  steps.after(back);
  const firstRows = first.map(x => x.closest('label'));
  const rows = Array.from(fields.children);
  function show(page, focus) {
    form.dataset.page = String(page);
    steps.textContent = page === 1 ? 'Step 1 of 2 · Contact details' : 'Step 2 of 2 · Work and income';
    rows.forEach(row => row.hidden = firstRows.includes(row) !== (page === 1));
    next.hidden = page !== 1;
    back.hidden = page === 1;
    if (focus) {
      steps.tabIndex = -1;
      steps.focus({preventScroll:true});
      form.scrollIntoView({block:'start',behavior:'instant'});
    }
  }
  function advance() {
    for (const input of first) {
      if (!input.reportValidity()) return;
    }
    show(2,true);
  }
  next.addEventListener('click',advance);
  back.addEventListener('click',() => show(1,true));
  form.addEventListener('submit',event => {
    if (form.dataset.page === '1') {
      event.preventDefault();
      event.stopImmediatePropagation();
      advance();
    } else if (first.some(x => !x.validity.valid)) {
      event.preventDefault();
      event.stopImmediatePropagation();
      show(1,true);
      advance();
    }
  },true);
  form.addEventListener('reset',() => show(1,false));
  show(1,false);
})();