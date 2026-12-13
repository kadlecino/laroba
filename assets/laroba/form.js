// LAROBA enquiry form: the questions of the division not chosen are switched off, so they are neither shown nor sent.
document.querySelectorAll('form.qform').forEach(form => {
  const pick = () => {
    const div = (form.querySelector('input[name="divize"]:checked') || {}).value;
    form.querySelectorAll('.q-clean, .q-build').forEach(step => {
      const on = step.classList.contains(div === 'BUILD' ? 'q-build' : 'q-clean');
      step.querySelectorAll('input').forEach(i => { i.disabled = !on; });
      if (on) { step.classList.remove('q-step--in'); void step.offsetWidth; step.classList.add('q-step--in'); }
    });
  };
  const want = new URLSearchParams(location.search).get('divize');
  if (want) { const r = form.querySelector(`input[name="divize"][value="${want.toUpperCase()}"]`); if (r) r.checked = true; }
  form.addEventListener('change', e => { if (e.target.name === 'divize') pick(); });
  document.querySelectorAll('[data-divize]').forEach(a => a.addEventListener('click', () => {
    const r = form.querySelector(`input[name="divize"][value="${a.dataset.divize}"]`); if (r) { r.checked = true; pick(); }
  }));
  pick();
});
