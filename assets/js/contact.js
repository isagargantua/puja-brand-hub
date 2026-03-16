/**
 * contact.js
 * Handles the brand inquiry contact form submission.
 *
 * Currently: client-side only (shows success message, clears form).
 * To make it real: replace submitForm() with a Formspree fetch call.
 *
 * Formspree setup (free):
 *   1. Go to https://formspree.io and create a free form
 *   2. Get your form endpoint: https://formspree.io/f/YOUR_ID
 *   3. Replace the placeholder URL below
 */

const FORMSPREE_URL = 'https://formspree.io/f/YOUR_FORM_ID'; // TODO: replace with real ID

async function submitContactForm() {
  const name    = document.getElementById('cf-name').value.trim();
  const company = document.getElementById('cf-company').value.trim();
  const type    = document.getElementById('cf-type').value;
  const budget  = document.getElementById('cf-budget').value.trim();
  const message = document.getElementById('cf-message').value.trim();
  const success = document.getElementById('form-success');

  // Basic validation
  if (!name) { alert('Please enter your name.'); return; }
  if (!type) { alert('Please select a collaboration type.'); return; }

  // Option A: Static success (use this until Formspree is set up)
  success.style.display = 'block';
  clearForm();

  // Option B: Uncomment this block to use Formspree
  /*
  try {
    const res = await fetch(FORMSPREE_URL, {
      method:  'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({ name, company, type, budget, message }),
    });
    if (res.ok) {
      success.style.display = 'block';
      clearForm();
    } else {
      alert('Something went wrong. Please try again or reach out via LinkedIn.');
    }
  } catch (err) {
    alert('Network error. Please try again.');
  }
  */
}

function clearForm() {
  ['cf-name', 'cf-company', 'cf-budget', 'cf-message'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  const typeEl = document.getElementById('cf-type');
  if (typeEl) typeEl.selectedIndex = 0;
}
