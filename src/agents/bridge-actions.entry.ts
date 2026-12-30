// Reads shared with other agentic websites through the action bridge (no page, no website_* tools there).
import { makeRegister } from "./actions.ts";
export const registerActions = makeRegister(true);
