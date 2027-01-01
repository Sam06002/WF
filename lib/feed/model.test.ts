import { expect, it } from "vitest";
import { validDraft } from "./model";

it("rejects blank drafts", () => {
  expect(validDraft("")).toBe(false);
  expect(validDraft(" \n\t ")).toBe(false);
});

it("accepts a draft at 500 characters and rejects one at 501", () => {
  expect(validDraft("a".repeat(500))).toBe(true);
  expect(validDraft("a".repeat(501))).toBe(false);
});
