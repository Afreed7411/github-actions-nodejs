const fs = require("fs");
const path = require("path");
const ejs = require("ejs");
const { siteConfig } = require("../src/siteConfig");

async function build() {
  const rootDir = path.join(__dirname, "..");
  const distDir = path.join(rootDir, "dist");
  const templatePath = path.join(rootDir, "views", "index.ejs");

  fs.mkdirSync(distDir, { recursive: true });

  const buildInfo = {
    appName: siteConfig.appName,
    version: siteConfig.version,
    builtAt: new Date().toISOString(),
    status: "ready",
  };

  const renderedHtml = await ejs.renderFile(templatePath, {
    siteConfig,
    buildInfo,
    environment: process.env.NODE_ENV || "production",
    calcResult: null,
    calcError: null,
    formValues: { a: "10", b: "5", op: "add" },
  });

  fs.writeFileSync(path.join(distDir, "index.html"), renderedHtml, "utf8");
  fs.writeFileSync(
    path.join(distDir, "build-info.json"),
    JSON.stringify(buildInfo, null, 2),
    "utf8"
  );

  console.log("Build succeeded:");
  console.log("- dist/index.html");
  console.log("- dist/build-info.json");
}

build().catch((err) => {
  console.error("Build failed:", err);
  process.exit(1);
});
