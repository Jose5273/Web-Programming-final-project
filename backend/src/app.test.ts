import assert from "node:assert/strict";
import type { AddressInfo } from "node:net";
import { after, before, describe, it } from "node:test";
import type { Server } from "node:http";
import { createApp } from "./app";

describe("API", () => {
  let server: Server;
  let baseUrl: string;

  before(async () => {
    server = createApp(["http://localhost:3000"]).listen(0);
    await new Promise((resolve) => server.once("listening", resolve));
    baseUrl = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  });

  after(() => {
    server.close();
  });

  it("reports health", async () => {
    const res = await fetch(`${baseUrl}/health`);
    assert.equal(res.status, 200);
    assert.deepEqual(await res.json(), { status: "UP" });
  });

  it("lists grades and attendance", async () => {
    const grades = await fetch(`${baseUrl}/api/grades`);
    assert.equal(grades.status, 200);
    assert.ok(Array.isArray(await grades.json()));

    const attendance = await fetch(`${baseUrl}/api/attendance`);
    assert.equal(attendance.status, 200);
    assert.ok(Array.isArray(await attendance.json()));
  });

  it("creates a valid grade", async () => {
    const res = await fetch(`${baseUrl}/api/grades`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ studentId: "s9", courseId: "c1", value: 9.5 }),
    });
    assert.equal(res.status, 201);
    const created = (await res.json()) as { id: string; value: number };
    assert.equal(created.value, 9.5);
    assert.ok(created.id);
  });

  it("rejects an out-of-range grade", async () => {
    const res = await fetch(`${baseUrl}/api/grades`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ studentId: "s9", courseId: "c1", value: 11 }),
    });
    assert.equal(res.status, 400);
  });

  it("rejects malformed JSON", async () => {
    const res = await fetch(`${baseUrl}/api/grades`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{not json",
    });
    assert.equal(res.status, 400);
    assert.deepEqual(await res.json(), { error: "Invalid JSON body." });
  });

  it("allows the configured CORS origin only", async () => {
    const allowed = await fetch(`${baseUrl}/api/grades`, {
      headers: { Origin: "http://localhost:3000" },
    });
    assert.equal(allowed.headers.get("access-control-allow-origin"), "http://localhost:3000");

    const blocked = await fetch(`${baseUrl}/api/grades`, {
      headers: { Origin: "https://evil.example" },
    });
    assert.equal(blocked.headers.get("access-control-allow-origin"), null);
  });
});
