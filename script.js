// Smooth scroll for nav links and simple contact handler
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});

function handleSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const msg = document.getElementById('message').value.trim();
  const formMsg = document.getElementById('formMsg');
  if(!name || !email || !msg) { formMsg.textContent = 'Please complete the form.'; return; }
  formMsg.textContent = 'Thanks! Your message was noted (demo).';
  // In real site, connect to an email/API. This is a placeholder.
  setTimeout(()=>{ formMsg.textContent=''; document.getElementById('name').value=''; document.getElementById('email').value=''; document.getElementById('message').value=''; }, 2500);
}
