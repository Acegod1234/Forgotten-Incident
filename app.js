const form = document.querySelector('#flag-form');
const result = document.querySelector('#result');
form.addEventListener('submit', async (event) => {
  event.preventDefault(); result.className = 'result'; result.textContent = 'VERIFYING…';
  const flag = new FormData(form).get('flag');
  try {
    const response = await fetch('/api/submit', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({flag})});
    const data = await response.json(); result.className = data.correct ? 'result ok' : 'result no'; result.textContent = data.message;
  } catch { result.className = 'result no'; result.textContent = 'The verifier is offline. Try again shortly.'; }
});
