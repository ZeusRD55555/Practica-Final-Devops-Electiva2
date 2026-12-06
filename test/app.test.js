const request = require("supertest");
const { app, greeting } = require("../src/app");

describe("Aplicación Hola Mundo", () => {
  test("greeting() devuelve Hola Mundo", () => {
    expect(greeting()).toBe("Hola Mundo");
  });

  test("GET / responde 200 y muestra Hola Mundo", async () => {
    const response = await request(app).get("/");

    expect(response.status).toBe(200);
    expect(response.text).toContain("Hola Mundo");
  });
});
