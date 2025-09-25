// server.js
const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

let messages = []; // Fake DB
let waitingClients = []; // Store long-polling clients

// ---------------- SHORT POLLING ----------------
app.get("/poll", (req, res) => {
  if (messages.length > 0) {
    res.json({ newMessages: messages });
    messages = []; // uncomment if you want auto-clear
  } else {
    res.json({ newMessages: [] });
  }
});

// ---------------- LONG POLLING ----------------
app.get("/long-poll", (req, res) => {
  if (messages.length > 0) {
    // If messages already available → respond immediately
    res.json({ newMessages: messages });
    messages = [];
  } else {
    // Otherwise, hold the request (push to waiting list)
    waitingClients.push(res);

    // Safety timeout: after 25s, send empty response
    setTimeout(() => {
      const index = waitingClients.indexOf(res);
      if (index !== -1) {
        waitingClients.splice(index, 1);
        res.json({ newMessages: [] });
      }
    }, 25000);
  }
});

// ---------------- SEND MESSAGE ----------------
app.post("/send", (req, res) => {
  const { message } = req.body;
  messages.push(message);

  // Respond to any waiting long-poll clients
  waitingClients.forEach((clientRes) => {
    clientRes.json({ newMessages: messages });
  });
  waitingClients = []; // clear waiting clients

  res.json({ status: "Message received" });
});

app.listen(PORT, () =>
  console.log(`✅ Server running on http://localhost:${PORT}`)
);
