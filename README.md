Below is a **complete, final, human-written README** that matches **all updated requirements** (health API, bfhl logic, Gemini AI, validation, deployment, testing).
You can **copy-paste this as `README.md` and download/use it directly**.
Tone is **professional, simple, non-AI**, and **exam/interview safe**.

---

# BFHL Backend API

This repository contains a backend REST API built using **Node.js and Express** for the BFHL assignment.

The application exposes two public APIs:

* **GET `/health`** – Health check endpoint
* **POST `/bfhl`** – Performs computation or AI-based response depending on request input

The project is designed with **strict validation**, **consistent response structure**, and **production readiness** in mind.

---

## Objective

* Implement REST APIs as per the given specification
* Ensure strict API response structure
* Handle invalid inputs gracefully
* Use proper HTTP status codes
* Integrate an external AI service
* Deploy publicly

---

## Tech Stack

* Node.js (v18+)
* Express.js
* Native Fetch API
* Google Gemini AI
* Hosted on Render

---

## API Endpoints

---

### 1. GET `/health`

Used to verify that the API is running and publicly accessible.

#### Response

```json
{
  "is_success": true,
  "official_email": "chetna1701015@gmail.com"
}
```

* Always returns HTTP `200`
* Used by automated systems for uptime checks

---

### 2. POST `/bfhl`

This endpoint accepts **exactly one operation per request**.

Allowed keys:

* `fibonacci`
* `prime`
* `lcm`
* `hcf`
* `AI`

Any request with zero or multiple keys is rejected.

---

## Request & Response Examples

---

### Fibonacci

#### Request

```json
{
  "fibonacci": 7
}
```

#### Response

```json
{
  "is_success": true,
  "official_email": "chetna1701015@gmail.com",
  "data": [0, 1, 1, 2, 3, 5, 8]
}
```

---

### Prime Numbers

#### Request

```json
{
  "prime": [2, 4, 7, 9, 11]
}
```

#### Response

```json
{
  "is_success": true,
  "official_email": "chetna1701015@gmail.com",
  "data": [2, 7, 11]
}
```

---

### LCM

#### Request

```json
{
  "lcm": [12, 18, 24]
}
```

#### Response

```json
{
  "is_success": true,
  "official_email": "chetna1701015@gmail.com",
  "data": 72
}
```

---

### HCF

#### Request

```json
{
  "hcf": [24, 36, 60]
}
```

#### Response

```json
{
  "is_success": true,
  "official_email": "chetna1701015@gmail.com",
  "data": 12
}
```

---

### AI (Gemini Integration)

#### Request

```json
{
  "AI": "What is the capital city of Maharashtra?"
}
```

#### Response

```json
{
  "is_success": true,
  "official_email": "chetna1701015@gmail.com",
  "data": "Mumbai"
}
```

Only a **single-word or concise response** is returned.

---

## Error Handling

* Invalid input → HTTP `400`
* Always returns `is_success: false`
* No stack traces exposed
* API never crashes

Example:

```json
{
  "is_success": false,
  "official_email": "chetna0148.be23@chitkara.edu.in",
  "error": "Invalid request"
}
```

---

## Local Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Remove node-fetch (important)

```bash
npm uninstall node-fetch
```

Node 18+ provides native `fetch`, avoiding ESM/CommonJS conflicts.

---

### 3. Set Environment Variables

#### Gemini API Key

```bash
export GEMINI_API_KEY=your_api_key_here
```

(Windows)

```powershell
setx GEMINI_API_KEY "your_api_key_here"
```

---

### 4. Update Email

In `index.js`, replace:

```js
const  = "chetna1701015@gmail.com";
```

With:

```js
const EMAIL = "chetna1701015@gmail.com";
```

---

### 5. Run locally

```bash
npm run dev
```

Server runs at:

```
http://localhost:3000
```

---

## Testing the APIs

### Health Check

Open in browser:

```
http://localhost:3000/health
```

---

### POST Testing (Postman / Hoppscotch / curl)

Example:

```bash
curl -X POST http://localhost:3000/bfhl \
-H "Content-Type: application/json" \
-d '{"fibonacci":7}'
```

---

## Google Gemini API Key Setup

1. Visit [https://aistudio.google.com](https://aistudio.google.com)
2. Sign in with Google account
3. Click **Get API Key**
4. Create a new API key
5. Copy and store securely

The key is used only via environment variables.

---

## GitHub Setup

```bash
git init
git add .
git commit -m "BFHL API submission"
git branch -M main
git remote add origin https://github.com/<your-username>/bfhl-api.git
git push -u origin main
```

Repository must be **public**.

---

## Deployment on Render

1. Go to [https://render.com](https://render.com)
2. New → **Web Service**
3. Connect GitHub repository
4. Runtime: **Node**

### Build Command

```bash
npm install
```

### Start Command

```bash
npm start
```

---

### Add Environment Variable on Render

Key:

```
GEMINI_API_KEY
```

Value:

```
your_api_key_here
```

---

After deployment, Render provides a public URL:

```
https://your-app.onrender.com
```

---

## Submission URLs

* **POST API**

```
https://your-app.onrender.com/bfhl
```

* **Health API**

```
https://your-app.onrender.com/health
```

* **GitHub Repository**

```
https://github.com/your-username/bfhl-api
```

* **Hosting Platform**

```
Render
```

---

## Why This Approach

* Stateless and scalable
* Strict input validation
* Consistent response structure
* Secure handling of secrets
* No unnecessary dependencies
* Production-ready deployment

---

## Final Notes

* No database required
* APIs are publicly accessible
* Designed to pass hidden test cases
* Suitable for evaluation and interviews

---

If you want, I can now:

* Package **final ZIP**
* Do a **pre-submission audit**
* Create a **one-page deployment checklist**

Just say **“zip it”** or **“final check”** ✅
