import type { ChatEventPayload } from "./controllers/chat.ts";

export function shouldReloadHistoryForFinalEvent(
  payload?: ChatEventPayload,
  activeRunId?: string | null,
): boolean {
  if (!payload || payload.state !== "final") {
    return false;
  }
  const runId = typeof payload.runId === "string" ? payload.runId.trim() : "";
  if (!activeRunId || (runId && runId !== activeRunId)) {
    return true;
  }
  if (!payload.message || typeof payload.message !== "object") {
    return true;
  }
  const message = payload.message as Record<string, unknown>;
  const role = typeof message.role === "string" ? message.role.toLowerCase() : "";
  if (role && role !== "assistant") {
    return true;
  }
  return false;
}
