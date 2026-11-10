import { Player, PlayerRef } from "@remotion/player";
import { useCallback, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { ModelSlide } from "./Composition";
import { ContextSlide } from "./ContextSlide";
import { HarnessSlide } from "./HarnessSlide";
import { SystemPromptSlide } from "./SystemPromptSlide";
import { InstructionsSlide } from "./InstructionsSlide";
import { RAGSlide } from "./RAGSlide";
import { ToolsSlide } from "./ToolsSlide";
import { MCPSlide } from "./MCPSlide";
import "./presentation.css";

const slides = [
  { title: "Model", component: ModelSlide, frames: 180, description: "A model is a black box. The input ‘Say hello’ is split into illustrative tokens. With sampling, the model may produce different outputs, such as ‘Hello!’ or ‘Hi!’" },
  { title: "Context", component: ContextSlide, frames: 210, description: "The context window is the limited information a model can consider at once, measured in tokens. One example input is: ‘I live in Oslo. I enjoy hiking, cooking, and reading. What city do I live in?’ As the input appears, it fills part of the window; the fill level is illustrative. In long inputs, relevant details can be harder to use. At the limit, content may be trimmed or the request rejected." },
  { title: "Harness", component: HarnessSlide, frames: 270, description: "The harness is software between the user and the model. First, the old message ‘I live in Oslo’ is sent to the model. Later, when the user asks ‘Where do I live?’, the harness resends the old message together with the new one. The model answers ‘Oslo,’ and the harness relays the answer to the user." },
  { title: "System Prompt", component: SystemPromptSlide, frames: 240, description: "The harness includes a higher-priority system prompt: ‘You are a weather assistant. Answer weather questions only.’ It sends that instruction with the user's request, ‘What's your favorite movie?’ An example response is, ‘I can help with weather questions.’ The system prompt guides behaviour; it does not guarantee accuracy or compliance." },
  { title: "Instructions", component: InstructionsSlide, frames: 240, description: "The harness combines reusable Markdown instructions in writing-helper.md—use plain language and keep it under three sentences—with the current request, ‘Explain photosynthesis simply,’ and sends both to the model. The user could change the request next time to ‘Explain gravity simply’ while reusing the file. This is one pattern; harnesses may load instructions differently." },
  { title: "RAG", component: RAGSlide, frames: 270, description: "The user asks, ‘How many days can I work remotely?’ In this example, the harness retrieves the relevant SharePoint article ‘Remote work policy’ for each request and adds the excerpt ‘Up to 2 days per week, with manager approval’ to the context before asking the model. The model gives an example response and cites that article. RAG implementations vary." },
  { title: "Tools", component: ToolsSlide, frames: 270, description: "The user asks, ‘Will it rain in Oslo?’ The harness sends this request to the model as input 1. The model responds with the tool call get_weather({city: 'Oslo'}) as output 1. After checking access, the harness runs the function through a weather service and sends the conversation so far back to the model as input 2: the original user request, the model's prior get_weather tool call, and the tool result, ‘8°C · Rain.’ The model gives the final answer, ‘Rain expected in Oslo. Bring a raincoat,’ as output 2, and the harness relays it to the user. Tools can wrap functions, shell commands, or external services; only permitted actions should be exposed." },
  { title: "MCP", component: MCPSlide, frames: 270, description: "The user asks, ‘Find a free room at 2pm.’ The harness sends the request to the model. The model returns the tool request find_room({time: '2pm'}); the harness's MCP client discovers the tools exposed by a third-party Workspace MCP server and calls find_room. The server also exposes check_availability. The harness sends the result, ‘Cedar room · available,’ back to the model, which produces the final answer, ‘Cedar room is free.’ The harness relays it to the user. MCP connections may use remote HTTP or a local process. Authentication is used when required, not for every server. MCP servers may expose capabilities beyond tools." },
];

const Presentation = () => {
  const [index, setIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const player = useRef<PlayerRef>(null);
  const slide = slides[index];

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(preference.matches);
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  const move = useCallback((direction: number) => {
    setIndex((current) => Math.min(slides.length - 1, Math.max(0, current + direction)));
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) return;
      if (event.key === "ArrowRight") { event.preventDefault(); move(1); }
      if (event.key === "ArrowLeft") { event.preventDefault(); move(-1); }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [move]);

  const replay = () => {
    player.current?.seekTo(0);
    player.current?.play();
  };

  return (
    <main className="presentation">
      <header className="topbar"><span>AI AGENTS <span className="topbar-muted">/ THE BASICS</span></span><span>AN INTERACTIVE PRESENTATION</span></header>
      <section aria-label={`Slide ${index + 1}: ${slide.title}`} className="stage">
        <div aria-hidden="true"><Player key={`${index}-${reducedMotion}`} ref={player} component={slide.component} durationInFrames={slide.frames} compositionWidth={1600} compositionHeight={900} fps={30} autoPlay={!reducedMotion} initialFrame={reducedMotion ? slide.frames - 1 : 0} moveToBeginningWhenEnded={false} style={{ width: "100%", aspectRatio: "16 / 9" }} /></div>
        <p className="sr-only">{slide.description}</p>
      </section>
      <nav className="controls" aria-label="Slide navigation">
        <div className="slide-status" aria-live="polite"><strong>{String(index + 1).padStart(2, "0")}</strong><span> / 12</span><span className="status-title">{slide.title}</span></div>
        <div className="buttons">
          <button type="button" onClick={replay} disabled={reducedMotion}>Replay animation</button>
          <button type="button" onClick={() => move(-1)} disabled={index === 0}>← Previous</button>
          <button className="next" type="button" onClick={() => move(1)} disabled={index === slides.length - 1}>Next →</button>
        </div>
      </nav>
      <p className="hint">Use the arrow keys to navigate. More slides will be added after review.</p>
    </main>
  );
};

const root = document.getElementById("root");
if (!root) throw new Error("Presentation root not found");
createRoot(root).render(<Presentation />);
