const { login } = require("./login");

describe("Login Function", () => {
  test("should return true for valid credentials", () => {
    expect(login("admin", "123")).toBe(true);
  });

  test("should return false for incorrect password", () => {
    expect(login("admin", "1234")).toBe(false);
  });

  test("should return false for incorrect username", () => {
    expect(login("user", "123")).toBe(false);
  });

  test("should return false for incorrect username and password", () => {
    expect(login("user", "1234")).toBe(false);
  });
});
