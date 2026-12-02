# Demystifying AI Agents

An interactive presentation that explains the main ideas and terminology behind AI agent systems. It starts with the model itself, then builds up the surrounding pieces—context, instructions, tools, and orchestration—using short examples and animated diagrams. The goal is to make the concepts approachable without implying that every AI system works in exactly the same way.

## Main slides

1. **Introduction** — Introduces the presenter and the topic.
2. **Once Upon a Time…** — Opens the story of how the pieces of an AI agent system fit together.
3. **Model** — Shows how a model takes input and produces output, and why the same prompt can have different answers.
4. **Context** — Explains the limited information a model can consider at once.
5. **Harness** — Shows how software passes messages between a user and a model, including conversation history.
6. **System Prompt** — Demonstrates how higher-priority guidance can steer a model's responses.
7. **Instructions** — Shows how reusable directions can be kept separate from a changing user request.
8. **RAG** — Explains how relevant material, such as a policy article, can be retrieved and included with a request.
9. **Tools** — Follows a model requesting a tool, the harness running it, and the result returning to the model.
10. **MCP** — Introduces connecting a harness to tools exposed by an MCP server.
11. **Session** — Shows how related turns can be grouped and relevant details carried forward.
12. **Agents** — Combines roles, instructions, tools, and context, with an example of one agent delegating work.
13. **Agent Loop** — Illustrates trying a solution, checking it, and adjusting it based on feedback.
14. **Skills** — Shows reusable instructions being loaded when a task needs them.
15. **Hosted Harness** — Follows a request through an agent service hosted remotely for an application.
16. **Terminology Recap** — Brings the key concepts together in one overview.
17. **Thank You** — Closes with links to connect with the presenter.

## Run the presentation

You need Node.js 20.19 or later. From the repository root, install the dependencies and start the local presentation server:

```bash
cd video
npm install
npm run present
```

Open the local address printed in the terminal. Use **Next** and **Previous** or the arrow/Page Up/Page Down keys to navigate. Click the slide or choose **Continue** to reveal animation steps; **Restart steps** replays them. The presentation also supports a light/dark theme switch and respects the operating system's reduced-motion preference.

## Use a development container

Install Docker and the Visual Studio Code **Dev Containers** extension, then open the repository folder in VS Code. Choose **Reopen in Container** from the Command Palette (or the prompt VS Code shows). The container uses Node.js 22 and runs `npm ci` in `video` when it is created.

Once the container is ready, start the presentation from its integrated terminal:

```bash
cd video
npm run present
```

Open the forwarded **Presentation** port (5173) when VS Code prompts you. To edit compositions in Remotion Studio instead, run `npm run dev` from `video`; open its forwarded **Remotion Studio** port (3000).
