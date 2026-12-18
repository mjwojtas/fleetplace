import { describe, expect, it } from "vitest";
import { isAuthorized } from "./basicAuth";

const header = (user: string, pass: string) => `Basic ${btoa(`${user}:${pass}`)}`;

describe("isAuthorized (shared test password)", () => {
  it("lets everyone in when no password is configured", () => {
    expect(isAuthorized(null, undefined)).toBe(true);
    expect(isAuthorized(null, "")).toBe(true);
  });

  it("requires the right password when one is configured", () => {
    expect(isAuthorized(null, "s3cret")).toBe(false);
    expect(isAuthorized(header("tester", "wrong"), "s3cret")).toBe(false);
    expect(isAuthorized(header("tester", "s3cret"), "s3cret")).toBe(true);
    expect(isAuthorized(header("", "s3cret"), "s3cret")).toBe(true);
  });

  it("rejects malformed headers", () => {
    expect(isAuthorized("Bearer abc", "s3cret")).toBe(false);
    expect(isAuthorized("Basic !!!", "s3cret")).toBe(false);
    expect(isAuthorized(`Basic ${btoa("nocolon")}`, "s3cret")).toBe(false);
  });
});
