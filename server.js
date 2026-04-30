const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let users = [];      // temporary database
let projects = [];   // project storage

// test route
app.get("/", (req, res) => {
  res.send("Backend is running");
});

// REGISTER
app.post("/register", (req, res) => {
  let { email, password } = req.body;

  email = email.trim();
  password = password.trim();

  users.push({ email, password });

  console.log("Users:", users);

  res.json({ message: "User saved (temporary database)" });
});

// LOGIN
app.post("/login", (req, res) => {
  let { email, password } = req.body;

  email = email.trim();
  password = password.trim();

  const user = users.find(
    (u) => u.email === email && u.password === password
  );

  if (user) {
    res.json({ message: "Login successful" });
  } else {
    res.status(400).json({ message: "Invalid credentials" });
  }
});

// ADD PROJECT
app.post("/projects", (req, res) => {
  const { title, description } = req.body;

  projects.push({ title, description });

  console.log("Projects:", projects);

  res.json({ message: "Project submitted" });
});

// GET PROJECTS
app.get("/projects", (req, res) => {
  res.json(projects);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});