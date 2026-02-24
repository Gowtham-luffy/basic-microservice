const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("Microservice is running successfully!");
});

app.get("/api/message", (req, res) => {
  res.json({
    message: "Hello from my Microservice!",
    status: "Success",
    timestamp: new Date()
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
