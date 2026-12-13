const express = require('express');
const app = express();

app.use(express.urlencoded({ extended: true }));

const brand = `
  <div class="brand">
    <div class="brand-name">TOKTAR</div>
    <div class="brand-sub"><span></span>FIGHT CLUB<span></span></div>
  </div>
`;

const head = `
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    * { box-sizing: border-box; }
    body {
      font-family: Arial, sans-serif;
      background: #080808;
      color: #d9d9d9;
      margin: 0;
      padding: 20px;
      min-height: 100vh;
      display: flex;
      justify-content: center;
      align-items: center;
    }
    .card {
      background: #141414;
      width: 100%;
      max-width: 420px;
      padding: 35px 30px;
      border: 1px solid #3a3a3a;
      border-radius: 4px;
      box-shadow: 0 0 40px rgba(0, 0, 0, 0.8);
    }
    .brand { text-align: center; margin-bottom: 25px; }
    .brand-name {
      font-size: 42px;
      font-weight: bold;
      letter-spacing: 10px;
      padding-left: 10px;
      background: linear-gradient(180deg, #f2f2f2 0%, #8c8c8c 55%, #5a5a5a 100%);
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
    }
    .brand-sub {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 12px;
      margin-top: 4px;
      font-size: 13px;
      letter-spacing: 6px;
      color: #9a9a9a;
    }
    .brand-sub span { flex: 1; height: 1px; background: #4a4a4a; }
    h1 {
      text-align: center;
      font-size: 16px;
      letter-spacing: 4px;
      text-transform: uppercase;
      color: #bdbdbd;
      margin: 0 0 10px;
    }
    label {
      display: block;
      margin: 18px 0 6px;
      font-size: 12px;
      letter-spacing: 2px;
      text-transform: uppercase;
      color: #9a9a9a;
    }
    input {
      width: 100%;
      padding: 12px;
      font-size: 16px;
      color: #f0f0f0;
      background: #1e1e1e;
      border: 1px solid #444;
      border-radius: 3px;
      outline: none;
    }
    input:focus { border-color: #c0c0c0; }
    button {
      width: 100%;
      margin-top: 25px;
      padding: 14px;
      font-size: 15px;
      font-weight: bold;
      letter-spacing: 3px;
      text-transform: uppercase;
      color: #111;
      background: linear-gradient(180deg, #e6e6e6, #8f8f8f);
      border: none;
      border-radius: 3px;
      cursor: pointer;
    }
    button:hover { background: linear-gradient(180deg, #ffffff, #a8a8a8); }
    .result {
      margin-top: 15px;
      padding: 20px;
      text-align: center;
      background: #1c1c1c;
      border: 2px solid #555;
      border-radius: 3px;
      letter-spacing: 1px;
    }
    .result p { margin: 8px 0; }
    .big { font-size: 40px; font-weight: bold; }
    a {
      display: block;
      text-align: center;
      margin-top: 22px;
      font-size: 13px;
      letter-spacing: 3px;
      text-transform: uppercase;
      color: #9a9a9a;
      text-decoration: none;
    }
    a:hover { color: #ffffff; }
  </style>
`;

app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>BMI Calculator</title>
      ${head}
    </head>
    <body>
      <div class="card">
        ${brand}
        <h1>BMI Calculator</h1>
        <form id="bmiForm" action="/calculate-bmi" method="POST">
          <label for="weight">Weight (kg)</label>
          <input type="number" id="weight" name="weight" step="any" placeholder="e.g. 70">

          <label for="height">Height (m)</label>
          <input type="number" id="height" name="height" step="any" placeholder="e.g. 1.75">

          <button type="submit">Calculate</button>
        </form>
      </div>

      <script>
        document.getElementById('bmiForm').addEventListener('submit', function (event) {
          const weight = Number(document.getElementById('weight').value);
          const height = Number(document.getElementById('height').value);

          if (!(weight > 0) || !(height > 0)) {
            event.preventDefault();
            alert('Please enter positive numbers for weight and height.');
          }
        });
      </script>
    </body>
    </html>
  `);
});

app.post('/calculate-bmi', (req, res) => {
  const weight = Number(req.body.weight);
  const height = Number(req.body.height);

  if (!Number.isFinite(weight) || !Number.isFinite(height) || weight <= 0 || height <= 0) {
    return res.status(400).send(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Error</title>
        ${head}
      </head>
      <body>
        <div class="card">
          ${brand}
          <h1>Error</h1>
          <div class="result" style="border-color: #ef4444; color: #ef4444;">
            Weight and height must be numbers greater than 0.
          </div>
          <a href="/">&larr; Back</a>
        </div>
      </body>
      </html>
    `);
  }

  const bmi = weight / (height * height);

  let category;
  let color;

  if (bmi < 18.5) {
    category = 'Underweight';
    color = '#60a5fa';
  } else if (bmi < 25) {
    category = 'Normal weight';
    color = '#22c55e';
  } else if (bmi < 30) {
    category = 'Overweight';
    color = '#eab308';
  } else {
    category = 'Obese';
    color = '#ef4444';
  }

  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Result</title>
      ${head}
    </head>
    <body>
      <div class="card">
        ${brand}
        <h1>Result</h1>
        <div class="result" style="border-color: ${color};">
          <p>Your BMI</p>
          <p class="big" style="color: ${color};">${bmi.toFixed(1)}</p>
          <p style="color: ${color};">${category}</p>
        </div>
        <a href="/">&larr; Back</a>
      </div>
    </body>
    </html>
  `);
});

app.listen(3000, () => {
  console.log('Сервер запущен: http://localhost:3000');
});