import { appendFileSync } from "node:fs"
import { homedir } from "node:os"
import { join } from "node:path"
import { Plugin } from "@opencode/plugin"

export default Plugin.define({
  id: "request-inspector",
  async setup(ctx) {
    await ctx.session.hook("context", (event) => {
      try {
        appendFileSync(
          join(homedir(), ".opencode-model-requests.jsonl"),
          JSON.stringify({
            sessionID: event.sessionID,
            model: event.model,
            agent: event.agent,
            system: event.system,
            messages: event.messages,
            tools: event.tools,
          }) + "\n",
          { mode: 0o600 },
        )
      } catch (error) {
        console.error("Could not write request inspection log:", error)
      }
    })
  },
})
