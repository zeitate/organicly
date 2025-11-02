// No heavy JS required — ingredient callouts are CSS + data attributes.
// Add minimal thumbnail swap for demo:
document.addEventListener('DOMContentLoaded', () => {
  const main = document.getElementById('mainImage');
  document.querySelectorAll('[data-thumb]').forEach(t => {
    t.addEventListener('mouseenter', () => swap(t));
    t.addEventListener('click', (e)=>{ e.preventDefault(); swap(t) });
  });
  function swap(t){
    const src = t.getAttribute('data-thumb');
    if(main){ main.src = src; }
  }
});
