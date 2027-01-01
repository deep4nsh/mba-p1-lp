'use strict';
const mode = new URLSearchParams(location.search).get('mode');
if (mode === 'submitted') {
  document.getElementById('thanks-title').textContent = 'Your guidance request is received.';
  document.getElementById('thanks-message').textContent = 'The MBA Wallah team will contact you using the mobile number you provided. Meanwhile, you can keep exploring the faculty and teaching previews.';
}
