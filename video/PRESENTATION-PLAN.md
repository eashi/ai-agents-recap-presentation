# Demystifying AI Agents — presentation plan

## Working agreement

- Build one slide at a time, then pause for your review before moving on unless you explicitly request multiple slides without review pauses.
- Mark completed implementation tasks **done**; review and approval remain separate.
- Use short labels and concrete examples rather than paragraphs.
- Slides are manually advanced: each animation plays once and holds until the presenter moves on. Provide clickable controls and keyboard navigation.
- Design for readability: large, clear sans-serif type; high-contrast text and controls; generous spacing; visible focus; meaning not conveyed by colour alone. Keep motion gentle and support reduced motion.
- Keep the story approachable without implying that every implementation works the same way.

## Foundation

- [x] **done** — Presentation shell: responsive Remotion player, manual previous/next controls, keyboard navigation, and reduced-motion support. Slides are added after review.
- [x] **done** — Shared visual language and slide layout.
- [x] **done** — Document how to run and present the deck.
- [x] **done** — Add click-triggered animation steps to all 12 slides in the presentation player; retain slide navigation, restart, and reduced-motion behavior; document the controls in README.md; render and inspect initial, in-progress, and final frames for each slide; run lint and build. Interactive browser controls could not be exercised here. **Awaiting review.**

## Slides

- [x] **done** — Across slides with moving circles, replace the signals with initially hidden arrows that fade in along their direction at each exchange and hold afterward. Repeated exchanges reveal again. Inspected representative initial, in-progress, repeated-exchange, and held final frames, including horizontal and vertical paths; lint and build pass. Navigation and reduced-motion behavior were reviewed in code; interactive browser checks and individual previews of every slide remain outstanding. **Awaiting review.**

- [x] **done** — Replace the remaining directional connectors on slides 7–12 with integrated arrows and align their animated signals, including return paths on Session and Agents. Inspected initial, in-progress, and held final frames; lint and build pass. Navigation and reduced-motion behavior were reviewed in code; interactive browser checks remain outstanding. **Awaiting review.**

1. **Model** — A black box accepts input tokens and produces output tokens. Animate a simple example, then show that the same prompt can produce different answers (depending on sampling/settings). **Implementation: done. Approved to proceed.**
    - [x] **done** — Turn the connectors into directional arrows, align the moving signals, and fade them on arrival so the arrowheads remain visible. Inspect initial, in-progress, and held final frames; run lint and build. Navigation and reduced-motion behavior were reviewed in code; interactive browser checks remain outstanding. **Awaiting review before revising another slide.**
    - [x] **done** — Move the model to the right; show the user's prompt travelling right and possible outputs returning left to the user. Update the accessible description; render and inspect initial, in-progress, and final frames; run lint and build. Navigation and reduced-motion behavior remain integrated; interactive browser controls were not exercised.
    - [x] **done** — Reveal possible outputs only as the second, return arrow reaches the user; render and inspect the initial, first-trigger, in-progress return, second-trigger, and final states; run lint and build. Navigation and reduced-motion behavior remain integrated; interactive browser controls were not exercised.
2. **Context** — Visualize a finite context window filling with a single input; explain that relevant details can be harder to use in long inputs and that the window has limits. **Implementation: done. Approved to proceed.**
    - [x] **done** — Fix playback to hold the final frame instead of resetting.
   - [x] **done** — Revise the example and accessible description to focus on input without introducing conversation history; restore automatic playback on navigation.
3. **Harness** — User ↔ harness ↔ model; show an old message sent first, then resent with a new message. **Implementation: done. Approved to proceed.**
    - [x] **done** — Show the model replying “Got it” to the first message before the harness resends the old and new messages; update the accessible description, inspect initial/follow-up/final frames, and run lint and build. Existing navigation and reduced-motion integration is unchanged; interactive browser controls remain untested. **Awaiting review.**
   - [x] **done** — Keep old-message arrows visible when follow-up arrows appear, and reveal each label with its associated arrow. Inspected initial, follow-up, and held final frames; lint and build pass. Navigation and reduced motion were reviewed in code; interactive browser checks remain outstanding. **Awaiting review.**
   - [x] **done** — Add directional connector arrows aligned with the message and answer signals. Inspect initial, in-progress, and held final frames; run lint and build. Navigation and reduced-motion behavior were reviewed in code; interactive browser checks remain outstanding. **Awaiting review before revising another slide.**
    - [x] **done** — Show the old message sent to the model first; then show the harness resending it with the new message, with the answer returning through the harness.
    - [x] **done** — Keep the example focused on old and new chat messages, with no unrelated context.
    - [x] **done** — Update the accessible description; verify animation, navigation, reduced motion, lint, and build.
    - [x] **done** — Revise the second harness send and Model input to include the old message, the Model’s first reply, and the new message; update the accessible description; inspect follow-up and held final frames; run lint and build. Existing navigation and reduced-motion integration is unchanged; interactive browser controls remain untested. **Awaiting review.**
    - [x] **done** — Make each of the eight message/arrow exchanges advance on its own click; add a keyboard-accessible Continue button and restart control; preserve slide navigation and reduced-motion behaviour; render and inspect the initial, eight step endpoints, and held final frame; run lint and build. Interactive browser controls could not be exercised here. **Awaiting review.**
4. **System Prompt** — The harness sends a higher-priority instruction, such as “You are a weather assistant. Answer weather questions only.” It guides behaviour, but is not a guarantee of accuracy or compliance. **Implementation: done. Awaiting review.**
    - [x] **done** — Reduce six click triggers to three, removing the no-op step: show the outgoing “Instruction + Request” label with its arrow, then reveal the model response and guidance together. Rendered and inspected initial, first-step, second-step, and final frames; lint and build pass. Browser interaction was not exercised. **Awaiting review.**
    - [x] **done** — Reveal the User Request box together with the incoming arrow on the first trigger. Inspected the initial, first-trigger, and final frames; existing navigation and reduced-motion behavior remains unchanged. Lint and build pass; the build reports bundle-size/module-directive warnings.
    - [x] **done** — Align the moving signals with directional connector arrows. Inspect initial, in-progress, and held final frames; run lint and build. Navigation and reduced-motion behavior were reviewed in code; interactive browser checks remain outstanding. **Awaiting review before revising another slide.**
    - [x] **done** — Show the harness combining the higher-priority system instruction with a user request before sending both to the model.
    - [x] **done** — Include a concise example and make clear the instruction guides behaviour, but does not guarantee accuracy or compliance.
    - [x] **done** — Register the slide in Remotion Studio and the presentation player with an accessible description; review click/keyboard navigation and reduced-motion integration, and run lint and build.
    - [x] **done** — Add separate animated return steps: reveal the model response arriving at the harness, then show the harness relaying it to the user; update the accessible description and inspect both return states plus the held final frame. Lint and build pass; interactive browser controls were not exercised. **Awaiting review.**
5. **Instructions** — Reusable Markdown instructions replace repeated prompt text, with a small example and a variable user request. **Implementation: done. Approved to proceed.**
    - [x] **done** — Replace the three box connectors with directional arrows and preserve the animated signals. Inspect initial, in-progress, and held final frames; run lint and build. Navigation and reduced-motion behavior were reviewed in code; interactive browser checks remain outstanding. **Awaiting review before revising another slide.**
    - [x] **done** — Create a reusable Markdown instruction example and show it paired with a changeable user request.
    - [x] **done** — Register the slide in Remotion Studio and the presentation player with an accessible description; verify navigation and reduced-motion integration.
    - [x] **done** — Preview the initial, animated, and final frames; run lint and build checks. Interactive browser controls could not be exercised here. Pause for review.
6. **RAG** — The harness retrieves relevant external content (for example a SharePoint article) and adds it to the context before asking the model. In this example retrieval is harness-driven on each request; RAG implementations can vary. **Implementation: done. Approved to proceed.**
     - [x] **done** — Move the User Question card above the SharePoint box and realign the flow arrows; inspect initial, in-progress, and final frames. Lint and build pass; Vite reports its existing bundle-size and `use client` warnings.
     - [x] **done** — Label the handoff “HARNESS SENDS QUESTION + EXCERPT → MODEL”; preview the final frame and run lint and build. Checks pass; Vite reports its existing bundle-size and `use client` warnings.
    - [x] **done** — Replace the box connectors with directional arrows, showing the retrieval request and returned excerpt in opposite directions. Inspect initial, in-progress, and held final frames; run lint and build. Navigation and reduced-motion behavior were reviewed in code; interactive browser checks remain outstanding. **Awaiting review before revising another slide.**
    - [x] **done** — Create a concrete example showing a user request, retrieval of a relevant SharePoint article, and the retrieved excerpt added to the model context.
    - [x] **done** — Register the slide in Remotion Studio and the presentation player with an accessible description; the player uses the existing manual navigation and reduced-motion behavior. Interactive browser controls could not be exercised here.
    - [x] **done** — Preview the initial, animated, and final frames; run lint and build checks. Pause for review.
7. **Tools** — Keep the Model on the right, show the user request and final reply, and make the full Model exchange explicit: user request in, tool call out, conversation so far (original request, prior tool call, and tool result) in, final answer out. The harness checks access and executes the tool. Also note that tools can wrap shell commands or external resources, with appropriate permissions. **Implementation: done. Awaiting your review.**
     - [x] **done** — Correct the tool-availability example: remove the standalone announcement step and show the available tool list with each harness-to-model request, including the full-conversation follow-up. Update the accessible description and restore five-step timing; render and inspect the initial, both model-input, tool-call, result, and final frames. Lint and build pass. Browser interaction was not exercised. **Awaiting review.**
    - [x] **done** — Keep the established layout with the Model on the right; show the user's request and the final reply.
    - [x] **done** — Show the original user request, prior tool call, and tool result together in the Model's second input and accessible description.
    - [x] **done** — Show both Model outputs (tool call, final answer), in sequence through the harness.
    - [x] **done** — Note that tools can wrap functions, shell commands, or external services, and access should be permissioned.
    - [x] **done** — Preserve Remotion Studio and player registration, accessible description, manual navigation, keyboard controls, and reduced-motion behavior.
    - [x] **done** — Preview the revised initial, in-progress, and final frames; run lint and build checks. Pause for review.
8. **MCP** — Show the model requesting a tool, the harness connecting to a third-party MCP server that exposes tools, and the complete conversation so far returning to the model after the tool runs. Include HTTP (remote) or local-process connection options, and clarify that authentication is not mandatory for every MCP server. **Implementation: done. Awaiting your review.**
    - [x] **done** — Show each model input as the complete conversation so far: input 1 with the full user request, and input 2 with the user request, prior tool call, and tool result.
    - [x] **done** — Add the Model as an explicit node and show its tool request and returned result flowing through the harness.
    - [x] **done** — Create a concrete example showing a harness MCP client discovering and calling a tool exposed by a third-party server.
    - [x] **done** — Show HTTP (remote) and local-process connection options, and label authentication as conditional.
    - [x] **done** — Register the slide in Remotion Studio and the presentation player with an accessible description; preserve manual navigation and reduced-motion behavior.
    - [x] **done** — Render and review initial, in-progress, and held final frames; verify navigation and reduced-motion integration; run lint and build checks. Interactive browser controls could not be exercised here. Pause for review.
9. **Session** — Show how related turns, history and state are grouped into a session and may persist between interactions. The harness selects relevant session context for the model; storage and retention vary by system. **Implementation: done. Approved to proceed.**
    - [x] **done** — Build a concrete two-turn example showing a session grouping related exchanges and carrying a relevant detail forward.
    - [x] **done** — Make clear that session history/state may persist, but the harness chooses what context to send and persistence varies by system.
    - [x] **done** — Register the slide in Remotion Studio and the player with an accessible description; preserve manual navigation and reduced-motion behavior.
    - [x] **done** — Preview the initial, in-progress, and held final frames; run lint and build checks. Interactive browser controls could not be exercised here. Pause for review.
10. **Agents** — Combine role, instructions, tools and context into an agent; show one agent delegating to another, each with its own context. Packaging and orchestration vary by system. **Implementation: done. Awaiting your review.**
    - [x] **done** — Build a concrete Trip Planner example combining role, instructions, map/itinerary tools, and trip context, then show it delegating a scoped forecast task to a Weather Scout with its own role, instructions, tool, and context.
    - [x] **done** — Show the returned forecast informing the trip plan; clarify that agent contexts may differ and packaging/orchestration vary.
    - [x] **done** — Register the slide in Remotion Studio and the presentation player with an accessible description; preserve manual navigation and reduced-motion behavior.
    - [x] **done** — Render and inspect initial, in-progress, result, and held final frames; run lint and build checks. Interactive browser controls could not be exercised here. Pause for review.
11. **Agent Loop** — Show an iterative try → check → feedback → adjust cycle with a code example: two unit-conversion attempts fail, the agent revises again, and a passing test ends the loop. Note that loops may also stop for other reasons. **Implementation: done. Awaiting your review.**
    - [x] **done** — Show three attempts, with each failed test feeding back to the agent and a passing validation ending the loop.
    - [x] **done** — Update the accessible description; preserve Remotion Studio/player registration, manual navigation, and reduced-motion behavior.
    - [x] **done** — Inspect initial, in-progress, and held final frames; run lint and build checks. Interactive browser controls could not be exercised here. Pause for review.
12. **Hosted Harness** — Use a platform-neutral example to show an application connecting to a hosted agent endpoint, the managed harness coordinating a model call, and the reply returning to the application. Clarify that the service manages the harness runtime, while hosting details and capabilities vary by provider. **Implementation: done. Awaiting your review.**
    - [x] **done** — Show the application request and response flowing over a remote connection to a hosted service.
    - [x] **done** — Show the hosted harness coordinating a model call inside a clearly marked service boundary; avoid implying a specific platform or universal hosting arrangement.
    - [x] **done** — Add a concise caveat that hosting, model options, and data handling vary by provider.
    - [x] **done** — Register the slide in Remotion Studio and the presentation player with an accessible description; preserve manual navigation and reduced-motion behavior.
    - [x] **done** — Render and inspect the initial, in-progress, and held final frames; verify navigation and reduced-motion integration in the player code; run lint and build checks. Interactive browser controls could not be exercised here. Pause for review.

## Verification per slide

- [ ] Check each slide in the browser, including its initial, animated and held states.
- [ ] Check readability, contrast, keyboard controls and reduced-motion behaviour.
- [x] **done for Slide 1** — Run the project checks; invite review before starting the next slide.
- [x] **done for Slide 2** — Check animated and final frames, browser navigation and reduced-motion behaviour; run lint and build checks.
- [x] **done for Slide 3** — Check the old-message send, follow-up send, held final frame, browser navigation and reduced-motion behaviour; run lint and build checks. Awaiting review.
- [x] **done for Slide 4** — After revision, inspect the model-to-harness and harness-to-user return states and held final frame; review navigation and reduced-motion integration; run lint and build checks. Interactive browser controls could not be exercised here. Awaiting review.
- [x] **done for Slide 7** — After review revisions, render and inspect the initial, both model-input, tool-call, tool-result, and final frames; verify that each model input includes the available tool, the five-step exchange, Model-right layout, player registration, accessible description, and existing navigation/reduced-motion integration; run lint and build checks. Interactive browser controls could not be exercised here. Awaiting review.
- [x] **done for Slide 8** — After review revisions, render and inspect the initial, in-progress, and final frames; verify each Model input shows the full conversation so far (including the original request, prior tool call, and result on input 2), plus the MCP client/server flow, connection options, conditional authentication, player registration, accessible description, and existing navigation/reduced-motion integration; run lint and build checks. Interactive browser controls could not be exercised here. Awaiting review.
- [x] **done for Slide 9** — Verify the two-turn session example, selected session context, accurate persistence caveat, Studio/player registration, accessible description, and existing navigation/reduced-motion integration; render and inspect initial, in-progress, and held final frames; run lint and build checks. Interactive browser controls could not be exercised here. Awaiting review.
- [x] **done for Slide 10** — Verify the agent role/instructions/tools/context and scoped delegation example, returned result, separate-context and variable-orchestration caveat, Studio/player registration, accessible description, and existing navigation/reduced-motion integration; render and inspect initial, delegation, result, and held final frames; run lint and build checks. Interactive browser controls could not be exercised here. Awaiting review.
- [x] **done for Slide 11** — After review revision, verify three iterative converter attempts, failed-test feedback returning to the agent, the passing result and stopping note, Studio/player registration, accessible description, and existing navigation/reduced-motion integration; render and inspect initial, in-progress, and held final frames; run lint and build checks. Interactive browser controls could not be exercised here. Awaiting review.
- [x] **done for Slide 12** — Verify the remote application request/reply, hosted service boundary, harness-to-model round trip, provider-variation caveat, Studio/player registration, accessible description, and existing navigation/reduced-motion integration; render and inspect initial, in-progress, and held final frames; run lint and build checks. Interactive browser controls could not be exercised here. Awaiting review.
