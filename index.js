const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
dotenv.config();



const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3001;
const EMAIL = "chetna1701015@gmail.com";
const GEMINI_KEY = process.env.GEMINI_API_KEY;

if (!GEMINI_KEY) {
  throw new Error("Gemini API key missing");
}

/* ---------------- HEALTH API ---------------- */

app.get("/health", (req, res) => {
  res.status(200).json({
    is_success: true,
    official_email: "chetna170105@gmail.com",
  });
});

/* ---------------- HELPERS ---------------- */

function fibonacci(n) {
  const result = [0, 1];
  for (let i = 2; i < n; i++) {
    result.push(result[i - 1] + result[i - 2]);
  }
  return result.slice(0, n);
}

function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}

function gcd(a, b) {
  return b === 0 ? a : gcd(b, a % b);
}

function hcf(arr) {
  if (arr.length === 0) throw new Error("Empty array");
  return arr.reduce((a, b) => gcd(a, b));
}

function lcm(arr) {
  if (arr.length === 0) throw new Error("Empty array");
  if (arr.includes(0)) return 0;
  return arr.reduce((a, b) => (a * b) / gcd(a, b));
}

/* ---------------- POST BFHL ---------------- */

app.post("/bfhl", async (req, res) => {
  try {
    const body = req.body;
    const keys = Object.keys(body);

    if (keys.length !== 1) {
      return res.status(400).json({
        is_success: false,
        official_email: "chetna1701015@gmail.com",
        error: "Exactly one operation is required",
      });
    }

    const key = keys[0];
    let data;

    switch (key) {
      case "fibonacci":
        if (!Number.isInteger(body.fibonacci) || body.fibonacci <= 0) {
          throw new Error("Invalid fibonacci input");
        }
        data = fibonacci(body.fibonacci);
        break;

      case "prime":
        if (!Array.isArray(body.prime)) throw new Error("Invalid prime input");
        data = body.prime.filter(
          (n) => Number.isInteger(n) && isPrime(n)
        );
        break;

      case "lcm":
        if (!Array.isArray(body.lcm)) throw new Error("Invalid lcm input");
        data = lcm(body.lcm);
        break;

      case "hcf":
        if (!Array.isArray(body.hcf)) throw new Error("Invalid hcf input");
        data = hcf(body.hcf);
        break;

      case "AI":
        if (typeof body.AI !== "string") throw new Error("Invalid AI input");

        const aiRes = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${GEMINI_KEY}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents: [{ parts: [{ text: body.AI }] }],
            }),
          }
        );

        const aiJson = await aiRes.json();
        data =
          aiJson?.candidates?.[0]?.content?.parts?.[0]?.text?.split(" ")[0] ||
          "Unknown";
        break;

      default:
        throw new Error("Unsupported operation");
    }

    res.status(200).json({
      is_success: true,
      official_email: "chetna1701015@gmail.com",
      data,
    });
  } catch (err) {
    res.status(400).json({
      is_success: false,
      official_email: "chetna1701015@gmail.com",
      error: err.message,
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
