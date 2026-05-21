const average = require("../src/average");

describe("average", () => {
  test("average of two numbers", () => {
    expect(average(2, 3)).toBe(5);
  });
});