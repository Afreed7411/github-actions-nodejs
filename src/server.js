const http = require("http");
const { add, subtract } = require("./calculator");

function createAppServer() {
  return http.createServer((req, res) => {
    const url = new URL(req.url, "http://localhost");
    res.setHeader("Content-Type", "application/json");

    if (url.pathname === "/health") {
      res.writeHead(200);
      res.end(JSON.stringify({ status: "ok" }));
      return;
    }

    if (url.pathname === "/add") {
      const a = Number(url.searchParams.get("a") ?? 0);
      const b = Number(url.searchParams.get("b") ?? 0);
      if (Number.isNaN(a) || Number.isNaN(b)) {
        res.writeHead(400);
        res.end(JSON.stringify({ error: "Parameters a and b must be numbers" }));
        return;
      }
      res.writeHead(200);
      res.end(JSON.stringify({ result: add(a, b) }));
      return;
    }

    if (url.pathname === "/subtract") {
      const a = Number(url.searchParams.get("a") ?? 0);
      const b = Number(url.searchParams.get("b") ?? 0);
      if (Number.isNaN(a) || Number.isNaN(b)) {
        res.writeHead(400);
        res.end(JSON.stringify({ error: "Parameters a and b must be numbers" }));
        return;
      }
      res.writeHead(200);
      res.end(JSON.stringify({ result: subtract(a, b) }));
      return;
    }

    res.writeHead(200);
    res.end(
      JSON.stringify({
        message: "GitHub Actions Demo API",
        endpoints: ["/health", "/add?a=2&b=3", "/subtract?a=5&b=2"],
      })
    );
  });
}

if (require.main === module) {
  const port = process.env.PORT || 3000;
  const server = createAppServer();
  server.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
  });
}

module.exports = { createAppServer };
