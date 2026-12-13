const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

function getCategory(bmi) {
  if (bmi < 18.5) return { name: 'Underweight', css: 'underweight' };
  if (bmi < 25)   return { name: 'Normal weight', css: 'normal' };
  if (bmi < 30)   return { name: 'Overweight', css: 'overweight' };
  return { name: 'Obese', css: 'obese' };
}

function renderPage({ weight = '', height = '', error = '', result = null } = {}) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>BMI Calculator</title>
  <link rel="stylesheet" href="/style.css">
</head>
<body>
  <main class="card">
    <h1>BMI Calculator</h1>
    <form id="bmi-form" action="/calculate-bmi" method="POST" novalidate>
      <label for="weight">Weight (kg)</label>
      <input type="number" id="weight" name="weight" step="any" value="${weight}" placeholder="e.g. 70">

      <label for="height">Height (m)</label>
      <input type="number" id="height" name="height" step="any" value="${height}" placeholder="e.g. 1.75">

      <button type="submit">Calculate</button>
    </form>
    <p id="client-error" class="error" ${error ? '' : 'hidden'}>${error}</p>
    ${result ? `
    <section class="result ${result.css}">
      <h2>Your BMI: ${result.bmi}</h2>
      <p>Category: <strong>${result.name}</strong></p>
    </section>` : ''}
  </main>
  <script src="/script.js"></script>
</body>
</html>`;
}

app.get('/', (req, res) => {
  res.send(renderPage());
});

app.post('/calculate-bmi', (req, res) => {
  const weight = Number(req.body.weight);
  const height = Number(req.body.height);
  const raw = { weight: req.body.weight, height: req.body.height };

  const valid =
    req.body.weight && req.body.height &&
    Number.isFinite(weight) && Number.isFinite(height) &&
    weight > 0 && height > 0;

  if (!valid) {
    return res.status(400).send(
      renderPage({ ...raw, error: 'Please enter valid positive numbers for weight and height.' })
    );
  }

  const bmi = weight / (height * height);
  const category = getCategory(bmi);

  res.send(renderPage({ ...raw, result: { bmi: bmi.toFixed(1), ...category } }));
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});