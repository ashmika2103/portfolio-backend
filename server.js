const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB Connection (LOCAL)
mongoose.connect("mongodb://127.0.0.1:27017/portfolioDB")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// Schema
const Project = require("./models/Project");

// Home route
app.get("/", (req, res) => {
  res.send("Portfolio API Running");
});

// GET projects
app.get("/projects", async (req, res) => {
  const data = await Project.find();
  res.json(data);
});

// POST project (optional)
app.post("/projects", async (req, res) => {
  const project = new Project(req.body);
  await project.save();
  res.json(project);
});

// Server start
app.listen(5000, () => {
  console.log("Server running on port 5000");
});