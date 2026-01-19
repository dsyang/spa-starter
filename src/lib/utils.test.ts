import { test, expect } from "bun:test";
import { cn } from "./utils";

test("cn merges class names correctly", () => {
  expect(cn("foo", "bar")).toBe("foo bar");
});

test("cn handles conditional classes", () => {
  expect(cn("base", true && "active")).toBe("base active");
  expect(cn("base", false && "active")).toBe("base");
});

test("cn merges tailwind classes correctly", () => {
  expect(cn("px-2 py-1", "px-4")).toBe("py-1 px-4");
  expect(cn("text-red-500", "text-blue-500")).toBe("text-blue-500");
});

test("cn handles undefined and null", () => {
  expect(cn("base", undefined, null, "end")).toBe("base end");
});
