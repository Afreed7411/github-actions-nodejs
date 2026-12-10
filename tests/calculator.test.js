const { add, subtract, multiply, divide } = require("../src/calculator");
const { createAppServer } = require("../src/server");

describe("Calculator", () => {
  test("adds two numbers", () => {
    expect(add(2, 3)).toBe(10);
  });

  test("subtracts two numbers", () => {
    expect(subtract(10, 4)).toBe(6);
  });

  test("multiplies two numbers", () => {
    expect(multiply(3, 4)).toBe(12);
  });

  test("divides two numbers", () => {
    expect(divide(10, 2)).toBe(5);
  });

  test("throws an error when dividing by zero", () => {
    expect(() => divide(10, 0)).toThrow("Cannot divide by zero");
  });
});

describe("HTTP Server", () => {
  let server;
  let baseUrl;

  beforeAll((done) => {
    server = createAppServer();
    server.listen(0, () => {
      const { port } = server.address();
      baseUrl = `http://localhost:${port}`;
      done();
    });
  });

  afterAll((done) => {
    server.close(done);
  });

  test("GET /health returns status ok", async () => {
    const res = await fetch(`${baseUrl}/health`);
    const data = await res.json();
    expect(res.status).toBe(200);
    expect(data).toEqual({ status: "ok" });
  });

  test("GET /add returns sum", async () => {
    const res = await fetch(`${baseUrl}/add?a=4&b=6`);
    const data = await res.json();
    expect(res.status).toBe(200);
    expect(data).toEqual({ result: 10 });
  });
});
