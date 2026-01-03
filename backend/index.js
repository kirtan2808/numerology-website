/***********************
 * BASIC SETUP
 ***********************/
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");


// node-fetch for streaming
const fetch = (...args) =>
  import("node-fetch").then(({ default: fetch }) => fetch(...args));

const app = express();

/***********************
 * CORS (Browser + Mobile + EventSource SAFE)
 ***********************/
app.use(
  cors({
    origin: "*",
    methods: ["GET","POST"],
    allowedHeaders: ["Content-Type", "Cache-Control"],
  })
);

app.use(express.json());

// ✅ Ollama MUST be local
const OLLAMA_URL = "http://127.0.0.1:11434/api/generate";

/***********************
 * SSE HEADERS
 ***********************/
function setSSEHeaders(res) {
  res.writeHead(200, {
    "Content-Type": "text/event-stream; charset=utf-8",
    "Cache-Control": "no-cache, no-transform",
    "Connection": "keep-alive",
    "Access-Control-Allow-Origin": "*",
    "X-Accel-Buffering": "no",
  });

  // 🔥 VERY IMPORTANT FOR MOBILE + DEV TUNNEL
  if (res.flushHeaders) {
    res.flushHeaders();
  }
}


/***********************
 * STREAM FROM OLLAMA
 ***********************/
async function streamFromOllama(res, prompt) {
  const ollamaRes = await fetch(OLLAMA_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "llama3",
      stream: true,
      prompt,
    }),
  });

  // 🔥 heartbeat (mobile / tunnel safe)
  const heartbeat = setInterval(() => {
    res.write(":\n\n");
  }, 15000);

  ollamaRes.body.on("data", (chunk) => {
    const lines = chunk.toString().split("\n");

    for (const line of lines) {
      if (!line.trim()) continue;

      try {
        const json = JSON.parse(line);

        if (json.response) {
          res.write(`data: ${json.response}\n\n`);
        }

        if (json.done) {
          res.write("event: end\ndata: END\n\n");
          clearInterval(heartbeat);
        }

      } catch {
        // ignore partial chunks
      }
    }
  });

  ollamaRes.body.on("end", () => {
    clearInterval(heartbeat);
    res.end();
  });

  ollamaRes.body.on("error", () => {
    clearInterval(heartbeat);
    res.end();
  });
}

/***********************
 * LIFE PATH STREAM
 ***********************/
app.get("/api/chat-stream", async (req, res) => {
  const { birthdate, lifePath } = req.query;
  console.log("🟢 BACKEND HIT: /api/chat-stream");
  console.log("Query:", req.query);

  if (!birthdate || !lifePath) return res.end();

  setSSEHeaders(res);

  const prompt = `
You are a professional numerologist.

Explain Life Path Number ${lifePath}
for birthdate ${birthdate}

Use STRICT Markdown only.

### 🌱 Life Purpose
(2–3 short lines)

### 💼 Career & Work
- Suitable careers
- Work style
- Growth advice

### 💪 Strengths & ⚠️ Challenges
**Strengths**
- Point 1
- Point 2

**Challenges**
- Point 1
- Point 2

### 💰 Money & Stability
(Simple advice)

### ❤️ Relationships
(Emotional guidance)
`;

  await streamFromOllama(res, prompt);
});

/***********************
 * DESTINY STREAM
 ***********************/
app.get("/api/destiny-stream", async (req, res) => {
  const { name, destiny } = req.query;
  console.log("🟢 BACKEND HIT: /api/destiny-stream");
  console.log("Query:", req.query);

  if (!name || !destiny) return res.end();

  setSSEHeaders(res);

  const prompt = `
You are a professional numerologist.

Explain Destiny Number ${destiny}
for the name "${name}"

Use STRICT Markdown only.

### 🌟 Core Life Purpose
(2–3 lines)

### 💼 Career Direction
- Suitable careers
- Work style
- Growth advice

### 💪 Strengths & ⚠️ Weaknesses
**Strengths**
- Point 1
- Point 2

**Weaknesses**
- Point 1
- Point 2

### 💰 Money Mindset
(Simple advice)

### ❤️ Relationships
(Compatibility & behavior)
`;

  await streamFromOllama(res, prompt);
});

/***********************
 * SOUL URGE STREAM
 ***********************/
app.get("/api/soulurge-stream", async (req, res) => {
  const { name, soulUrge } = req.query;
  console.log("🟢 BACKEND HIT: /api/soulurge-stream");
  console.log("Query:", req.query);

  if (!name || !soulUrge) return res.end();

  setSSEHeaders(res);

  const prompt = `
You are a professional numerologist.

Explain Soul Urge Number ${soulUrge}
for the name "${name}"

Use STRICT Markdown only.

### 💖 Inner Desire & Motivation
### 🧠 Emotional Nature
### ❤️ Relationships & Love
### 💼 Work Satisfaction
### 🌿 Inner Fulfillment Advice
`;

  await streamFromOllama(res, prompt);
});

/***********************
 * MULANK STREAM
 ***********************/
app.get("/api/mulank-stream", async (req, res) => {
  const { birthdate, mulank } = req.query;
  console.log("🟢 BACKEND HIT: /api/mulank-stream");
  console.log("Query:", req.query);

  if (!birthdate || !mulank) return res.end();

  setSSEHeaders(res);

  const prompt = `
You are a professional numerologist.

Explain Mulank (Birth Number) ${mulank}
for birth date ${birthdate}

Use STRICT Markdown only.

### 🔢 Core Personality
### 🧠 Thinking & Behavior
### 💼 Work & Action Style
### 💪 Strengths
### ⚠️ Challenges
### 🌱 Life Guidance
`;

  await streamFromOllama(res, prompt);
});

/***********************
 * CONTACT EMAIL (FIXED)
 ***********************/
app.post("/api/contact-send", async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: "All fields required" });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: `"Website Contact" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,
      subject: "📩 New Contact Message",
      html: `
        <h3>New Contact Message</h3>
        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Message:</b><br/>${message}</p>
      `,
    });

    res.json({ success: true });
  } catch (err) {
    console.error("EMAIL ERROR:", err.message);
    res.status(500).json({ error: err.message });
  }
});



/***********************
 * SERVER START
 ***********************/
app.listen(5000, "0.0.0.0", () => {
  console.log("🚀 Server running on http://localhost:5000");
});
