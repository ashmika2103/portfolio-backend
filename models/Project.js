const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({
  projectName: String,
  description: String,
  technologies: String,
  githubLink: String
});

module.exports = mongoose.model("Project", projectSchema);