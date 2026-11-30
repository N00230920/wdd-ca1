import { describe, test, expect, afterEach, vi } from "vitest";
import {
  createSignedUrl,
  isValidSignature,
} from "../../src/utils/signedUrl.js";

// Helper: turn the link into test parts, so the tests can check them
function parse(link) {
  const url = new URL(link);
  return {
    url,
    expires: url.searchParams.get("expires"),
    signature: url.searchParams.get("signature"),
  };
}

describe("signed storage links", () => {
  // Put the real clock back after any test that fakes the time
  afterEach(() => {
    vi.useRealTimers();
  });
  //vi is the vitest object that lets us control the clock, so we can test expiration without waiting an hour

  // Tests that the link has the right format and query parameters
  test("builds a link to /api/storage with the name and type", () => {
    const { url } = parse(
      createSignedUrl("abc.jpg", "Photo.jpg", "image/jpeg"),
    );

    // The URL object lets us check the parts of the link
    expect(url.origin).toBe("http://localhost:3000");
    expect(url.pathname).toBe("/api/storage/abc.jpg");
    expect(url.searchParams.get("name")).toBe("Photo.jpg");
    expect(url.searchParams.get("type")).toBe("image/jpeg");
  });

  // Tests that the link accepts a link it made itself
  test("accepts a link it made itself", () => {
    const { expires, signature } = parse(
      createSignedUrl("abc.jpg", "Photo.jpg", "image/jpeg"),
    );
    expect(isValidSignature("abc.jpg", expires, signature)).toBe(true);
  });

  // Tests that the link rejects a link for a different file
  test("rejects the signature if the key was changed", () => {
    // Someone edits the URL to try to download a different file
    const { expires, signature } = parse(
      createSignedUrl("abc.jpg", "Photo.jpg", "image/jpeg"),
    );
    expect(isValidSignature("someone-else.jpg", expires, signature)).toBe(
      false,
    );
  });

  // Tests that the link rejects a link after it has expired
  test("rejects the link after 1 hour", () => {
    // Fake timers let the test move the clock forward instead of waiting
    vi.useFakeTimers();
    const { expires, signature } = parse(
      createSignedUrl("abc.jpg", "Photo.jpg", "image/jpeg"),
    );

    vi.advanceTimersByTime(61 * 60 * 1000); // 61 minutes later

    // The signature is still the same, but the link has expired and is no longer valid
    expect(isValidSignature("abc.jpg", expires, signature)).toBe(false);
  });
});
