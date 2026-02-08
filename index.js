const express = require("express");
const app = express();
const PORT = 3000;

// Middleware to parse JSON
app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.send("🚀 Basic Node.js App is Running");
});

// Sample API route
app.get("/api/hello", (req, res) => {
  res.json({
    message: "Hello from Node.js API"
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
