const express = require("express");
const { readFileSync } = require("node:fs");
const path = require("node:path");

const app = express();
const port = 3000;
const host = process.env.BMI_HOST || "127.0.0.1";
const page = readFileSync(path.join(__dirname, "views", "index.html"), "utf8");

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

function readNumber(value) {
  if (typeof value !== "string") {
    return null;
  }

  const text = value.trim();
  const numberFormat = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i;

  if (!numberFormat.test(text)) {
    return null;
  }

  const number = Number(text);
  if (!Number.isFinite(number)) {
    return null;
  }

  return number;
}

function getBmiCategory(bmi) {
  if (bmi < 18.5) {
    return "Underweight";
  }
  if (bmi < 25) {
    return "Normal weight";
  }
  if (bmi < 30) {
    return "Overweight";
  }
  return "Obese";
}

function formatBmi(bmi, category) {
  if (bmi < 0.01) {
    return bmi.toExponential(2);
  }

  const rounded = bmi.toFixed(2);
  if (getBmiCategory(Number(rounded)) !== category) {
    return `&lt; ${rounded}`;
  }
  return rounded;
}

function showPage(res, status, feedback, weight = "", height = "") {
  const html = page
    .replace("{{weight}}", weight ?? "")
    .replace("{{height}}", height ?? "")
    .replace("{{feedback}}", feedback);
  return res.status(status).send(html);
}

function showError(res, message, weight, height) {
  return showPage(res, 400, `
    <section class="feedback error" aria-labelledby="feedback-title">
      <h2 id="feedback-title">Check your values</h2>
      <p>${message}</p>
    </section>
  `, weight, height);
}

app.get("/", (req, res) => {
  return showPage(res, 200, `
    <section class="feedback" aria-labelledby="feedback-title">
      <h2 id="feedback-title">Your result</h2>
      <p>Enter your weight and height to see your BMI.</p>
    </section>
  `);
});

app.post("/calculate-bmi", (req, res) => {
  const { weight: weightInput, height: heightInput } = req.body || {};
  const weight = readNumber(weightInput);
  const height = readNumber(heightInput);

  if (weight === null || height === null || weight <= 0 || height <= 0) {
    return showError(res, "Enter a number greater than 0 for weight and height.", weight, height);
  }

  const bmi = Number((weight / height / height).toPrecision(15));
  if (!Number.isFinite(bmi) || bmi <= 0) {
    return showError(res, "These numbers are too large or too small. Check both values.", weight, height);
  }

  const category = getBmiCategory(bmi);
  const bmiText = formatBmi(bmi, category);

  return showPage(res, 200, `
    <section class="feedback result" data-category="${category}" aria-labelledby="feedback-title">
      <h2 id="feedback-title">Your BMI</h2>
      <p class="bmi-value">${bmiText}</p>
      <p class="bmi-category">${category}</p>
    </section>
  `, weight, height);
});

app.listen(port, host, (error) => {
  if (error) {
    throw error;
  }
  const address = host.includes(":") ? `[${host}]` : host;
  console.log(`BMI Calculator is running at http://${address}:${port}`);
});
