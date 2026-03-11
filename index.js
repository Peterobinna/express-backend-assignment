// Import express
const express = require("express");

// Create express app
const app = express();

// Define port
const PORT = 3000;

// Middleware to parse JSON
app.use(express.json());

// Middleware to log requests
app.use((req, res, next) => {
  console.log(`Request received: ${req.url}`);
  next();
});

// Home route
app.get("/", (req, res) => {
  res.send("Welcome to my first Express server!");
});

// About route
app.get("/about", (req, res) => {
  res.send("This is the about page.");
});

// Contact route
app.get("/contact", (req, res) => {
  res.send("Contact us at fakeemail@example.com");
});

// Get all users
app.get("/users", (req, res) => {
  const users = [
    { id: 1, name: "Alice" },
    { id: 2, name: "Bob" },
    { id: 3, name: "Charlie" },
  ];

  res.json(users);
});

// Get user by ID
app.get("/users/:id", (req, res) => {
  const userId = req.params.id;
  res.send(`You requested user with ID: ${userId}`);
});

// Search route with query parameter
app.get("/search", (req, res) => {
  const name = req.query.name;

  if (!name) {
    return res.send("Please provide a name query parameter.");
  }

  res.send(`You searched for: ${name}`);
});

// Post new user
app.post("/users", (req, res) => {
  const newUser = req.body;

  res.json({
    message: "User received successfully",
    user: newUser,
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
