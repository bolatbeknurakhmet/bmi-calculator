const form = document.getElementById('bmi-form');
const errorBox = document.getElementById('client-error');

form.addEventListener('submit', (e) => {
  const w = parseFloat(document.getElementById('weight').value);
  const h = parseFloat(document.getElementById('height').value);

  if (!Number.isFinite(w) || !Number.isFinite(h) || w <= 0 || h <= 0) {
    e.preventDefault();
    errorBox.textContent = 'Weight and height must be positive numbers!';
    errorBox.hidden = false;
  }
});