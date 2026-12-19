import { describe, expect, it } from "vitest";

import { Message } from "../src/messages.ts";
import type { Role, ToolCall } from "../src/messages.ts";

describe("Message", () => {
  it("creates a message with role and content", () => {
    const message = new Message("user", "hello");

    expect(message).toBeInstanceOf(Message);
    expect(message.role).toBe("user");
    expect(message.content).toBe("hello");
  });

  it("defaults toolCalls to an empty array and callId to null", () => {
    const message = new Message("assistant", "answer");

    expect(message.toolCalls).toEqual([]);
    expect(message.callId).toBeNull();
  });

  it("keeps tool calls asked by an assistant message", () => {
    const toolCalls: readonly ToolCall[] = [
      { id: "call_1", name: "read_file", args: { path: "README.md" } },
      { id: "call_2", name: "list_dir", args: {} },
    ];

    const message = new Message("assistant", "", toolCalls);

    expect(message.role).toBe("assistant");
    expect(message.content).toBe("");
    expect(message.toolCalls).toBe(toolCalls);
    expect(message.toolCalls).toEqual(toolCalls);
  });

  it("keeps the callId answered by a tool message", () => {
    const message = new Message("tool", "file contents", [], "call_1");

    expect(message.role).toBe("tool");
    expect(message.callId).toBe("call_1");
    expect(message.toolCalls).toEqual([]);
  });

  it("accepts every role", () => {
    const roles: Role[] = ["user", "assistant", "tool"];

    for (const role of roles) {
      expect(new Message(role, "content").role).toBe(role);
    }
  });

  it("is frozen against property changes, additions, and deletions", () => {
    const message = new Message("user", "hello");

    expect(Object.isFrozen(message)).toBe(true);
    expect(() => {
      (message as { content: string }).content = "changed";
    }).toThrow(TypeError);
    expect(() => {
      (message as unknown as Record<string, unknown>).extra = true;
    }).toThrow(TypeError);
    expect(() => {
      delete (message as unknown as Record<string, unknown>).content;
    }).toThrow(TypeError);

    expect(message.content).toBe("hello");
    expect("extra" in message).toBe(false);
  });

  it("gives each message its own default toolCalls array", () => {
    const first = new Message("user", "one");
    const second = new Message("user", "two");

    expect(first.toolCalls).not.toBe(second.toolCalls);
  });
});
