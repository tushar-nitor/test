const express = require("express");

const app = express();
const port = 3000;

// Middleware to parse JSON bodies
app.use(express.json());
// Sample route
app.post("/data", (req, res) => {
  const requestData = req.body;
  // Process the request data
  res.json({ message: "Data received", data: requestData });
});
app.get("/", (req, res) => {
  res.send("Welcome to the Express server!");
});

// Start the server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
