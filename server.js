const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

app.get("/events", (req, res) => {
  console.log('New SSE connection established');
  
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");

  // Send initial connection message
  res.write(`data: ${JSON.stringify({ message: "Connected to SSE server", time: new Date().toLocaleTimeString() })}\n\n`);

  const intervalId = setInterval(() => {
    const data = { time: new Date().toLocaleTimeString() };
    console.log('Sending SSE event:', data);
    res.write(`data: ${JSON.stringify(data)}\n\n`);
  }, 1000);

  // Handle client disconnect
  req.on('close', () => {
    console.log('SSE connection closed by client');
    clearInterval(intervalId);
  });
});

app.listen(3001, () => {
  console.log("Server running on port 3001");
});
