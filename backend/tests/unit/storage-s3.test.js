// Tests the S3 branch of storage.service.js without talking to AWS.
// The AWS SDK is replaced with mocks, so no network or credentials are needed.
// The tests check what our code sends to AWS (bucket, key, expiry), because
// checking the mock's own return value alone would prove nothing.
import { describe, test, expect, vi, beforeEach } from "vitest";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import {
  GetObjectCommand,
  DeleteObjectCommand,
  PutObjectCommand,
} from "@aws-sdk/client-s3";
import {
  getUrl,
  deleteFile,
  saveFile,
} from "../../src/services/storage.service.js";

// Vitest moves vi.hoisted() and vi.mock() above the imports. config.js reads
// process.env once, when it is imported, so the S3 settings must be set here,
// before storage.service.js (and config.js) load.
const { send } = vi.hoisted(() => {
  process.env.STORAGE_DRIVER = "s3";
  process.env.S3_BUCKET = "test-bucket";
  process.env.AWS_REGION = "eu-west-1";
  return { send: vi.fn() };
});

// getSignedUrl normally signs the link with AWS credentials
vi.mock("@aws-sdk/s3-request-presigner", () => ({
  getSignedUrl: vi.fn(async () => "https://signed.example.com/file"),
}));

// Keep the real command classes, so the tests can read command.input,
// but swap the client: every s3.send() goes to the send mock instead of AWS.
vi.mock("@aws-sdk/client-s3", async (importOriginal) => ({
  ...(await importOriginal()),
  S3Client: class {
    constructor() {
      this.send = send;
    }
  },
}));

describe("storage service with the S3 driver", () => {
  // Forget the calls from the previous test, so each test starts clean
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test("getUrl asks S3 for a 1-hour link to the right file", async () => {
    const url = await getUrl("abc-123", "Report.pdf", "application/pdf");

    expect(getSignedUrl).toHaveBeenCalledOnce();
    // mock.calls[0] holds the arguments of the first call
    const [, command, options] = getSignedUrl.mock.calls[0];
    expect(command).toBeInstanceOf(GetObjectCommand);
    expect(command.input.Bucket).toBe("test-bucket");
    expect(command.input.Key).toBe("abc-123");
    expect(options).toEqual({ expiresIn: 3600 });
    expect(url).toBe("https://signed.example.com/file");
  });

  test("getUrl makes download names with spaces and accents safe", async () => {
    await getUrl("abc-123", "My Café.pdf", "application/pdf");

    const [, command] = getSignedUrl.mock.calls[0];
    expect(command.input.ResponseContentDisposition).toBe(
      "attachment; filename*=UTF-8''My%20Caf%C3%A9.pdf",
    );
  });

  test("deleteFile sends a DeleteObjectCommand", async () => {
    await deleteFile("abc-123");

    expect(send).toHaveBeenCalledOnce();
    const [command] = send.mock.calls[0];
    expect(command).toBeInstanceOf(DeleteObjectCommand);
    expect(command.input).toEqual({ Bucket: "test-bucket", Key: "abc-123" });
  });

  test("saveFile uploads the bytes with their type", async () => {
    const body = Buffer.from("hello");
    await saveFile("abc-123", body, "text/plain");

    const [command] = send.mock.calls[0];
    expect(command).toBeInstanceOf(PutObjectCommand);
    expect(command.input).toEqual({
      Bucket: "test-bucket",
      Key: "abc-123",
      Body: body,
      ContentType: "text/plain",
    });
  });

  test("an S3 error reaches the caller", async () => {
    // Make the next send() fail, like AWS refusing the request
    send.mockRejectedValueOnce(new Error("AccessDenied"));

    await expect(deleteFile("abc-123")).rejects.toThrow("AccessDenied");
  });
});
