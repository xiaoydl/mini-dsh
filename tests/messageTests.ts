import assert from "node:assert/strict";
import { test } from "node:test";

import { Message } from "../src/messages.ts";
import type { Role, ToolCall } from "../src/messages.ts";

test("creates a message with role and content", () => {
  const message = new Message("user", "hello");

  assert.ok(message instanceof Message);
  assert.equal(message.role, "user");
  assert.equal(message.content, "hello");
});

test("defaults toolCalls to an empty array and callId to null", () => {
  const message = new Message("assistant", "answer");

  assert.deepEqual(message.toolCalls, []);
  assert.equal(message.callId, null);
});

test("keeps tool calls asked by an assistant message", () => {
  const toolCalls: readonly ToolCall[] = [
    { id: "call_1", name: "read_file", args: { path: "README.md" } },
    { id: "call_2", name: "list_dir", args: {} },
  ];

  const message = new Message("assistant", "", toolCalls);

  assert.equal(message.role, "assistant");
  assert.equal(message.content, "");
  assert.equal(message.toolCalls, toolCalls);
  assert.deepEqual(message.toolCalls, toolCalls);
});

test("keeps the callId answered by a tool message", () => {
  const message = new Message("tool", "file contents", [], "call_1");

  assert.equal(message.role, "tool");
  assert.equal(message.callId, "call_1");
  assert.deepEqual(message.toolCalls, []);
});

test("accepts every role", () => {
  const roles: Role[] = ["user", "assistant", "tool"];

  for (const role of roles) {
    assert.equal(new Message(role, "content").role, role);
  }
});

test("is frozen against property changes, additions, and deletions", () => {
  const message = new Message("user", "hello");

  assert.equal(Object.isFrozen(message), true);
  assert.throws(() => {
    (message as { content: string }).content = "changed";
  }, TypeError);
  assert.throws(() => {
    (message as unknown as Record<string, unknown>).extra = true;
  }, TypeError);
  assert.throws(() => {
    delete (message as unknown as Record<string, unknown>).content;
  }, TypeError);

  assert.equal(message.content, "hello");
  assert.equal("extra" in message, false);
});

test("gives each message its own default toolCalls array", () => {
  const first = new Message("user", "one");
  const second = new Message("user", "two");

  assert.notEqual(first.toolCalls, second.toolCalls);
});
