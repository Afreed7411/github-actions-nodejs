const { createWebApp } = require("../src/webServer");
const { siteConfig } = require("../src/siteConfig");

describe("EJS Website", () => {
  let server;
  let baseUrl;

  beforeAll((done) => {
    const app = createWebApp();
    server = app.listen(0, () => {
      const { port } = server.address();
      baseUrl = `http://localhost:${port}`;
      done();
    });
  });

  afterAll((done) => {
    server.close(done);
  });

  test("GET / renders the EJS homepage", async () => {
    const res = await fetch(`${baseUrl}/`);
    const html = await res.text();

    expect(res.status).toBe(200);
    expect(res.headers.get("content-type")).toContain("text/html");
    expect(html).toContain(siteConfig.appName);
    expect(html).toContain(siteConfig.bannerText);
    expect(html).toContain("CI/CD Pipeline Flow");
  });

  test("GET /health returns website metadata", async () => {
    const res = await fetch(`${baseUrl}/health`);
    const data = await res.json();

    expect(res.status).toBe(200);
    expect(data.status).toBe("ok");
    expect(data.app).toBe(siteConfig.appName);
    expect(data.version).toBe(siteConfig.version);
  });

  test("POST /calculate renders calculation result", async () => {
    const body = new URLSearchParams({ a: "8", b: "2", op: "multiply" });
    const res = await fetch(`${baseUrl}/calculate`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
    });
    const html = await res.text();

    expect(res.status).toBe(200);
    expect(html).toContain("Result: 16");
  });

  test("POST /calculate handles divide by zero with 400", async () => {
    const body = new URLSearchParams({ a: "8", b: "0", op: "divide" });
    const res = await fetch(`${baseUrl}/calculate`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
    });
    const html = await res.text();

    expect(res.status).toBe(400);
    expect(html).toContain("Error: Cannot divide by zero");
  });
});
