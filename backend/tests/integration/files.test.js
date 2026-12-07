import { describe, test, expect, beforeEach } from "vitest";
import { api, registerUser, auth } from "./helpers.js";

// Uploads a file the same way a browser form does (multipart/form-data),
// in the "files" field that upload.array() reads
function upload(token, name, content = "hello") {
  return api
    .post("/api/files")
    .set(auth(token))
    .attach("files", Buffer.from(content), name);
}

// A file's url is a full link (API_URL + path). Supertest only needs the path.
function downloadPath(url) {
  const { pathname, search } = new URL(url);
  return pathname + search;
}

describe("files API", () => {
  // A new logged in user for every test (setup.js empties the tables first)
  let token;
  beforeEach(async () => {
    ({ token } = await registerUser());
  });

  test("needs a logged in user", async () => {
    // requireAuth runs for the whole router in files.routes.js
    const res = await api.get("/api/files");
    expect(res.status).toBe(401);
  });

  test("uploads a file, lists it and counts it towards storage", async () => {
    const res = await upload(token, "notes.txt", "hello");
    expect(res.status).toBe(201);
    expect(res.body[0]).toMatchObject({ name: "notes.txt", size_bytes: 5 });

    const list = await api.get("/api/files").set(auth(token));
    expect(list.body.map((f) => f.name)).toEqual(["notes.txt"]);

    const me = await api.get("/api/auth/me").set(auth(token));
    expect(me.body.storage_used_bytes).toBe(5);
  });

  test("refuses bad uploads", async () => {
    // No file in the request
    const empty = await api.post("/api/files").set(auth(token));
    expect(empty.status).toBe(400);

    // Over MAX_UPLOAD_MB, which is 1 in testEnv.js. Multer stops it.
    const big = await upload(token, "big.bin", Buffer.alloc(1024 * 1024 + 1));
    expect(big.status).toBe(413);

    // Same name twice: the UNIQUE (user_id, name) rule in the database.
    // Also checks that errorHandler sends errors as JSON.
    await upload(token, "same.txt");
    const duplicate = await upload(token, "same.txt");
    expect(duplicate.status).toBe(409);
    expect(duplicate.body).toEqual({
      error: "A file with that name already exists",
    });
  });

  test("searches and sorts the list", async () => {
    await upload(token, "banana.txt");
    await upload(token, "apple.txt");
    await upload(token, "cherry.csv");

    const search = await api.get("/api/files?q=.txt").set(auth(token));
    expect(search.body).toHaveLength(2);

    const sorted = await api
      .get("/api/files?sort=name&order=asc")
      .set(auth(token));
    expect(sorted.body.map((f) => f.name)).toEqual([
      "apple.txt",
      "banana.txt",
      "cherry.csv",
    ]);

    // SORT_COLUMNS in files.service.js only allows known columns
    const bad = await api.get("/api/files?sort=password_hash").set(auth(token));
    expect(bad.status).toBe(400);
  });

  test("renames and stars a file", async () => {
    const [file] = (await upload(token, "old.txt")).body;
    await upload(token, "other.txt");

    const res = await api
      .patch(`/api/files/${file.id}`)
      .set(auth(token))
      .send({ name: "new.txt", is_starred: true });
    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({ name: "new.txt", is_starred: true });

    // Only the starred file comes back with ?starred=true
    const starred = await api.get("/api/files?starred=true").set(auth(token));
    expect(starred.body.map((f) => f.name)).toEqual(["new.txt"]);
  });

  test("deletes a file from the list and from storage", async () => {
    const [file] = (await upload(token, "bye.txt")).body;
    const res = await api.delete(`/api/files/${file.id}`).set(auth(token));
    expect(res.status).toBe(204);

    const list = await api.get("/api/files").set(auth(token));
    expect(list.body).toEqual([]);

    // The link is still signed correctly, but the file itself is gone
    const download = await api.get(downloadPath(file.url));
    expect(download.status).toBe(404);
  });

  test("a user cannot see, change or delete someone else's file", async () => {
    const [file] = (await upload(token, "private.txt")).body;
    const other = await registerUser();

    const list = await api.get("/api/files").set(auth(other.token));
    expect(list.body).toEqual([]);

    // 404, not 403, so other users can't even tell the file exists
    const patch = await api
      .patch(`/api/files/${file.id}`)
      .set(auth(other.token))
      .send({ is_starred: true });
    const del = await api
      .delete(`/api/files/${file.id}`)
      .set(auth(other.token));
    expect(patch.status).toBe(404);
    expect(del.status).toBe(404);
  });

  test("the signed url downloads the file, and a changed url is refused", async () => {
    const [file] = (await upload(token, "download.txt", "file contents")).body;

    const res = await api.get(downloadPath(file.url));
    expect(res.status).toBe(200);
    expect(res.text).toBe("file contents");
    // "attachment" makes the browser download the file instead of opening it,
    // so an uploaded HTML file can't run scripts on the API's domain
    expect(res.headers["content-disposition"]).toContain("attachment");

    // Changing the signature breaks it (see isValidSignature in utils/signedUrl.js)
    const tampered = await api.get(
      downloadPath(file.url).replace(/signature=\w/, "signature=x"),
    );
    expect(tampered.status).toBe(403);
  });
});
