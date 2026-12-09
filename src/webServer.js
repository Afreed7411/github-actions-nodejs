const express = require("express");
const fs = require("fs");
const path = require("path");
const { add, subtract, multiply, divide } = require("./calculator");
const { siteConfig } = require("./siteConfig");

const OPERATIONS = {
  add,
  subtract,
  multiply,
  divide,
};

function readBuildInfo() {
  const buildInfoPath = path.join(__dirname, "..", "dist", "build-info.json");
  try {
    const raw = fs.readFileSync(buildInfoPath, "utf8");
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function buildViewModel(overrides = {}) {
  return {
    siteConfig,
    buildInfo: readBuildInfo(),
    environment: process.env.NODE_ENV || "development",
    calcResult: null,
    calcError: null,
    formValues: { a: "10", b: "5", op: "add" },
    ...overrides,
  };
}

function createWebApp() {
  const app = express();

  app.set("view engine", "ejs");
  app.set("views", path.join(__dirname, "..", "views"));
  app.use(express.urlencoded({ extended: false }));

  app.get("/", (req, res) => {
    res.render("index", buildViewModel());
  });

  app.post("/calculate", (req, res) => {
    const rawA = req.body.a ?? "0";
    const rawB = req.body.b ?? "0";
    const op = req.body.op || "add";
    const a = Number(rawA);
    const b = Number(rawB);
    const formValues = { a: String(rawA), b: String(rawB), op };

    const operationFn = OPERATIONS[op];
    if (!operationFn) {
      res.status(400).render(
        "index",
        buildViewModel({
          calcError: `Unsupported operation: ${op}`,
          formValues,
        })
      );
      return;
    }

    if (Number.isNaN(a) || Number.isNaN(b)) {
      res.status(400).render(
        "index",
        buildViewModel({
          calcError: "Both inputs must be valid numbers.",
          formValues,
        })
      );
      return;
    }

    try {
      const calcResult = operationFn(a, b);
      res.render("index", buildViewModel({ calcResult, formValues }));
    } catch (err) {
      res.status(400).render(
        "index",
        buildViewModel({
          calcError: err.message,
          formValues,
        })
      );
    }
  });

  app.get("/health", (req, res) => {
    res.json({
      status: "ok",
      app: siteConfig.appName,
      version: siteConfig.version,
      buildInfo: readBuildInfo(),
    });
  });

  return app;
}

if (require.main === module) {
  const port = process.env.PORT || 3000;
  const app = createWebApp();
  app.listen(port, () => {
    console.log(`EJS website running at http://localhost:${port}`);
  });
}

module.exports = { createWebApp, readBuildInfo };
