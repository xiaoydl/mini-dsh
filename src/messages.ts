/**
 * Mini-dsh's own message shape. Provider agnostic.
 * 
 */

export type Role = "user" | "assistant" | "tool";

/** a single tool call asked by model, with arguments */
export interface ToolCall{
    readonly id: string;
    readonly name: string;
    readonly args: Record<string, any>;
}

export class Message{
    readonly role: Role;
    readonly content: string;
    readonly toolCalls: readonly ToolCall[]; // assistant only: the calls this message asks
    readonly callId: string | null; // tool only: the call this message answers

    constructor(
        role: Role,
        content: string,
        toolCalls: readonly ToolCall[] = [],
        callId: string | null = null
    )
    {
        this.role = role;
        this.content = content;
        this.toolCalls = toolCalls;
        this.callId = callId;
        Object.freeze(this); // frozen: 
    }
}

