import assert from "node:assert/strict";
import test from "node:test";

import worker from "../src/worker";

const invoke = (path: string, method = "GET") =>
  worker.fetch(new Request(`https://esign.etzhayyim.com${path}`, { method }));

test("health identifies the actor", async () => {
  const response = await invoke("/health");
  assert.equal(response.status, 200);
  const body = (await response.json()) as Record<string, unknown>;
  assert.equal(body.actor, "etzhayyim-esign");
  assert.equal(body.did, "did:web:esign.etzhayyim.com");
});

test("known procedures are operator-scaffolded and POST-only", async () => {
  const path = "/xrpc/com.etzhayyim.esign.requestEnvelope";
  assert.equal((await invoke(path)).status, 405);
  const response = await invoke(path, "POST");
  assert.equal(response.status, 501);
  const body = (await response.json()) as Record<string, unknown>;
  assert.equal(body.error, "NotYetImplemented");
});

test("unknown procedures are refused", async () => {
  const response = await invoke("/xrpc/com.etzhayyim.esign.unknown", "POST");
  assert.equal(response.status, 404);
});
