// logger.js
import { getContext } from "./context.js";

export function logInfo(message) {
  const ctx = getContext();
  const prefix = ctx ? `[${ctx.requestId}]` : "[no-context]";
  console.log(`${prefix} ${message}`);
}