const pkg = require("../package.json");

const siteConfig = {
  appName: "GitHub Actions Classroom Demo",
  bannerText: "Build, Test, and Deploy a Node.js + EJS Website",
  themeColor: "#2563eb",
  version: pkg.version,
  pipelineStages: [
    {
      step: 1,
      name: "Build",
      command: "npm run build",
      description: "Validates EJS templates and generates dist/ build artifacts.",
    },
    {
      step: 2,
      name: "Test",
      command: "npm test",
      description: "Runs Jest unit and HTTP route tests before anything is deployed.",
    },
    {
      step: 3,
      name: "Deploy",
      command: "GitHub Actions deploy job",
      description: "Runs on main after build and test pass, verifying startup.",
    },
    {
      step: 4,
      name: "Run Locally",
      command: "npm start",
      description: "Starts the Node.js + EJS web server on http://localhost:3000.",
    },
  ],
};

module.exports = { siteConfig };
