import { Player, PlayerRef } from "@remotion/player";
import { useCallback, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ThemedIntroductionSlide as IntroductionSlide,
  ThemedModelSlide as ModelSlide, ThemedContextSlide as ContextSlide,
  ThemedHarnessSlide as HarnessSlide, ThemedSystemPromptSlide as SystemPromptSlide,
  ThemedInstructionsSlide as InstructionsSlide, ThemedRAGSlide as RAGSlide,
  ThemedToolsSlide as ToolsSlide, ThemedMCPSlide as MCPSlide,
  ThemedSessionSlide as SessionSlide, ThemedAgentsSlide as AgentsSlide,
  ThemedAgentLoopSlide as AgentLoopSlide, ThemedSkillsSlide as SkillsSlide, ThemedHostedHarnessSlide as HostedHarnessSlide,
  ThemedTerminologyRecapSlide as TerminologyRecapSlide,
  ThemedStoryOpeningSlide as StoryOpeningSlide,
  ThemedThankYouSlide as ThankYouSlide,
} from "./ThemedSlides";
import type { Theme } from "./ThemedSlides";
import "./presentation.css";

const slides = [
  { title: "Introduction", component: IntroductionSlide, frames: 180, stepFrames: [], description: "Emad Alashi is a software engineer, architect, and public speaker who designs cloud-native, AI-powered systems. Blog: emadashi.com. LinkedIn: linkedin.com/in/emadashi." },
  { title: "Once Upon a time...", component: StoryOpeningSlide, frames: 180, stepFrames: [30], description: "Once Upon a time... Then, on the next click, ...1000 days ago appears." },
  { title: "Model", component: ModelSlide, frames: 180, stepFrames: [72, 135], description: "The user is on the left and the model is on the right. The prompt ‘Say hello’ travels to the model as illustrative tokens, and possible outputs such as ‘Hello!’ or ‘Hi!’ return left to the user. With sampling, the same input can produce different answers." },
  { title: "Context", component: ContextSlide, frames: 210, stepFrames: [45, 93, 132], description: "The context window is the limited information a model can consider at once, measured in tokens. One example input is: ‘I live in Oslo. I enjoy hiking, cooking, and reading. What city do I live in?’ As the input appears, the illustrative fill level rises to 88%. In long inputs, relevant details can be harder to use. At the limit, content may be trimmed or the request rejected." },
  { title: "Harness", component: HarnessSlide, frames: 270, stepFrames: [39, 72, 102, 132, 162, 192, 222, 252], description: "The harness is software between the user and the model. First, the user sends ‘I live in Oslo’ and the model replies, ‘Got it.’ Later, when the user asks ‘Where do I live?’, the harness resends the full conversation so far: the first message, the model's first reply, and the second message. The earlier model exchange disappears before the second request: in this example, the model receives the history from the harness rather than keeping it itself. The model answers ‘Oslo,’ and the harness relays that reply to the user." },
  { title: "System Prompt", component: SystemPromptSlide, frames: 270, stepFrames: [66, 126, 195, 225], description: "The harness includes a higher-priority system prompt: ‘You are a weather assistant. Answer weather questions only.’ It sends that instruction with the user's request, ‘What's your favorite movie?’ The model returns the example response, ‘I can help with weather questions,’ to the harness; then the harness relays it to the user. The system prompt guides behaviour; it does not guarantee accuracy or compliance." },
  { title: "Instructions", component: InstructionsSlide, frames: 240, stepFrames: [69, 144, 174, 213], description: "The harness combines reusable Markdown instructions in writing-helper.md—use plain language and keep it under three sentences—with the current request, ‘Explain photosynthesis simply,’ and sends both to the model. The user could change the request next time to ‘Explain gravity simply’ while reusing the file. This is one pattern; harnesses may load instructions differently." },
  { title: "RAG", component: RAGSlide, frames: 270, stepFrames: [51, 105, 162, 201, 225], description: "The user asks, ‘How many days can I work remotely?’ In this example, the harness retrieves the relevant SharePoint article ‘Remote work policy’ for each request. It combines the question and the excerpt ‘Up to 2 days per week, with manager approval’ in one input sent to the model. The model gives an example response and cites that article. RAG implementations vary." },
  { title: "Tools", component: ToolsSlide, frames: 270, stepFrames: [63, 96, 165, 210, 243], description: "In this example, each time the harness sends a request to the model, it includes the available tools: get_weather(city). The user asks, ‘Will it rain in Oslo?’ The harness sends the request and available tool as input 1. The model responds with the tool call get_weather({city: 'Oslo'}) as output 1. After checking access, the harness runs the function through a weather service and sends the conversation so far back to the model as input 2—the original user request, the model's prior get_weather tool call, and the tool result, ‘8°C · Rain’—along with the available tools again. The model gives the final answer, ‘Rain expected in Oslo. Bring a raincoat,’ as output 2, and the harness relays it to the user. Tools can wrap functions, shell commands, or external services; only permitted actions should be exposed." },
  { title: "MCP", component: MCPSlide, frames: 306, stepFrames: [36, 72, 99, 138, 171, 201, 231, 267], description: "First, in this illustrative flow, the harness initiates authentication and prompts the user to authenticate; the user then authenticates to the third-party Workspace MCP server. Authentication requirements and flows vary. Before sending the user's request to the model, the harness's MCP client discovers the tools exposed by the server: find_room and check_availability. The harness then sends the user request and those available tools with its first model input. The model returns the tool request find_room({time: '2pm'}); the harness calls it through the MCP server, which returns ‘Cedar room · available.’ On the model's second input, the harness resends the full conversation so far—the original user request, the model's prior tool call, and the tool result—and includes the available tools again. The model produces the final answer, ‘Cedar room is free,’ and the harness relays it to the user. Authentication may be required between the user and harness and between the harness and MCP server. MCP connections may use remote HTTP or a local process, and MCP servers may expose capabilities beyond tools." },
  { title: "Session", component: SessionSlide, frames: 270, stepFrames: [57, 90, 159, 210, 234], description: "A session groups related turns and may keep history or state between interactions. In this example, session trip-42 contains an earlier exchange: the user says they are visiting Oslo next week, and the assistant says it can help plan the trip. Later, the user asks what to pack. The harness selects the relevant earlier detail and sends it with the current question to the model, which gives the example reply, ‘Pack layers and a rain jacket.’ A session may persist across turns, but storage and retention vary, and the harness decides which context to send to the model." },
  { title: "Agents", component: AgentsSlide, frames: 330, stepFrames: [54, 102, 146, 194, 218, 270, 293, 325], description: "The user is on the left, the agent in the middle, and the model on the right. The user asks for an Oslo weekend plan and says they like walking. The Trip Planner agent has a role, instructions to make a concise itinerary that adapts to weather, tools including a map and itinerary builder, and context about Oslo, June 12–14, and the user's preference for walking. Its first model call, with the request, context and tools, returns a decision to delegate the weather check. A Weather Scout sub-agent appears inside the agent panel with its own role, a separate context containing only Oslo, June 12–14, and a forecast service. Its own model call returns an illustrative result: rain Friday and clearer Saturday. The Trip Planner combines that result with its own context in a third model call, which suggests walking on the clearer day and keeping indoor plans for rain, and the plan returns to the user. Agents may use separate contexts; packaging and orchestration vary by system." },
  { title: "Agent Loop", component: AgentLoopSlide, frames: 300, stepFrames: [52, 96, 131, 172, 206, 240, 285], description: "The user is on the left, the harness with its test runner in the middle, and the model on the right. The user asks for a kilometres-to-miles converter and a check using 10 km. In this example, the harness sends the task to the model, which tries miles = kilometres × 1.6. The test runner reports 16.0 miles instead of about 6.2, and the harness sends that feedback back to the model. The model revises to × 0.60; the same test returns 6.0 and fails, so the harness sends feedback again. The model adjusts to × 0.62, the test runner reports 6.2 miles and passes, and the harness ends the loop and returns the result to the user. Agent loops may stop for other reasons or limits, and implementations vary." },
  { title: "Skills", component: SkillsSlide, frames: 300, stepFrames: [66, 135, 204, 252, 285], description: "The user asks, ‘Summarize this PDF.’ In this example, the harness probes a skills folder and reads only each skill's name and description: pdf, excel, and brand-voice. It sends that catalog with the request to the model as input 1. The model decides which skill it needs and returns the call load_skill('pdf') as output 1. The harness then loads the full pdf/SKILL.md instructions and sends the conversation so far back as input 2: the request, the model's load_skill call, the skill instructions (extract text, list key points), and the available skills. The model gives the example final answer, ‘Revenue grew 12%; costs stayed flat,’ as output 2, and the harness relays it to the user. Skills let the model load detailed instructions only when needed; loading mechanisms and file formats vary by harness." },
  { title: "Hosted Harness", component: HostedHarnessSlide, frames: 270, stepFrames: [54, 99, 165, 201, 240], description: "An application sends a support-ticket summary request to a remote endpoint for a hosted agent service. Inside the service boundary, the hosted harness coordinates the request, context, and model call. The model returns an example summary to the harness, which sends the reply back to the application. This illustrates one hosted pattern; hosting arrangements, model options, and data handling vary by provider." },
  { title: "Terminology recap", component: TerminologyRecapSlide, frames: 300, stepFrames: [], description: "All thirteen terms appear together: Model, which predicts text from input; Context, information the model can use; Harness, software around the model; System Prompt, higher-priority guidance; Instructions, reusable directions for a task; RAG, retrieved content added to context; Tools, functions or services an agent can use; MCP, a protocol for connecting capabilities; Session, related turns and state; Agents, roles, instructions, tools and context; Agent Loop, trying, checking and adjusting; Skills, reusable instructions loaded on demand; and Hosted Harness, a harness run as a service." },
  { title: "Thank You", component: ThankYouSlide, frames: 180, stepFrames: [], description: "Thank you. Scan the blog QR code for emadashi.com or the LinkedIn QR code to connect with Emad Alashi." },
];

const Presentation = () => {
  const [index, setIndex] = useState(0);
  const [theme, setTheme] = useState<Theme>("dark");
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [animationStep, setAnimationStep] = useState(0);
  const [isStepPlaying, setIsStepPlaying] = useState(false);
  const [startAtEnd, setStartAtEnd] = useState(false);
  const player = useRef<PlayerRef>(null);
  const targetFrame = useRef<number | null>(null);
  const slide = slides[index];

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(preference.matches);
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  const move = useCallback((direction: number, enterAtEnd = false) => {
    setStartAtEnd(enterAtEnd);
    setIndex((current) => Math.min(slides.length - 1, Math.max(0, current + direction)));
  }, []);

  useEffect(() => {
    targetFrame.current = null;
    setAnimationStep(startAtEnd ? slide.stepFrames.length : 0);
    setIsStepPlaying(false);
  }, [index, reducedMotion, slide.stepFrames.length, startAtEnd]);

  useEffect(() => {
    if (reducedMotion || !player.current) return;
    const currentPlayer = player.current;
    const onFrameUpdate = ({ detail: { frame } }: { detail: { frame: number } }) => {
      const target = targetFrame.current;
      if (target !== null && frame >= target) {
        targetFrame.current = null;
        currentPlayer.pause();
        setIsStepPlaying(false);
        setAnimationStep((current) => current + 1);
      }
    };
    currentPlayer.addEventListener("frameupdate", onFrameUpdate);
    return () => currentPlayer.removeEventListener("frameupdate", onFrameUpdate);
  }, [reducedMotion, slide]);

  const playNextStep = useCallback(() => {
    if (reducedMotion || isStepPlaying) return;
    const endFrame = slide.stepFrames[animationStep];
    if (endFrame === undefined || !player.current) return;
    targetFrame.current = endFrame;
    setIsStepPlaying(true);
    player.current.play();
  }, [animationStep, isStepPlaying, reducedMotion, slide]);

  const clickerForward = useCallback(() => {
    if (isStepPlaying) return;
    if (!reducedMotion && animationStep < slide.stepFrames.length) {
      playNextStep();
      return;
    }
    move(1);
  }, [animationStep, isStepPlaying, move, playNextStep, reducedMotion, slide.stepFrames.length]);

  const clickerBackward = useCallback(() => {
    targetFrame.current = null;
    player.current?.pause();
    setIsStepPlaying(false);

    if (!reducedMotion && animationStep > 0) {
      const previousStep = animationStep - 1;
      player.current?.seekTo(previousStep === 0 ? 0 : slide.stepFrames[previousStep - 1]);
      setAnimationStep(previousStep);
      return;
    }

    if (index > 0) {
      move(-1, true);
    } else if (!reducedMotion) {
      player.current?.seekTo(0);
    }
  }, [animationStep, index, move, reducedMotion, slide.stepFrames]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement || event.target instanceof HTMLSelectElement) return;
      if (event.key === "ArrowRight" || event.key === "PageDown") {
        event.preventDefault();
        clickerForward();
      }
      if (event.key === "ArrowLeft" || event.key === "PageUp") {
        event.preventDefault();
        clickerBackward();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [clickerBackward, clickerForward]);

  const replay = () => {
    targetFrame.current = null;
    player.current?.pause();
    player.current?.seekTo(0);
    setAnimationStep(0);
    setIsStepPlaying(false);
  };

  return (
    <main className="presentation" data-theme={theme}>
      <header className="topbar"><span>AI AGENTS <span className="topbar-muted">/ THE BASICS</span></span><button type="button" className="theme-toggle" onClick={() => setTheme((current) => current === "dark" ? "light" : "dark")} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}>Theme: {theme === "dark" ? "Dark" : "Light"}</button></header>
      <div className="stage-container">
        <section aria-label={`Slide ${index + 1}: ${slide.title}`} className="stage">
          <div aria-hidden="true" onClick={playNextStep}>
            <Player key={`${index}-${reducedMotion}`} ref={player} component={slide.component} inputProps={{ theme }} durationInFrames={slide.frames} compositionWidth={1600} compositionHeight={900} fps={30} autoPlay={false} initialFrame={reducedMotion || startAtEnd ? slide.frames - 1 : 0} moveToBeginningWhenEnded={false} style={{ width: "100%", aspectRatio: "16 / 9", cursor: !reducedMotion && animationStep < slide.stepFrames.length ? "pointer" : "default" }} />
          </div>
          <p className="sr-only">{slide.description}{slide.stepFrames.length > 0 ? " Click the slide or Continue to reveal one animation step at a time." : ""}</p>
        </section>
      </div>
      <nav className="controls" aria-label="Slide navigation">
        <div className="slide-status" aria-live="polite"><strong>{String(index + 1).padStart(2, "0")}</strong><span> / {slides.length}</span><span className="status-title">{slide.title}</span></div>
        <div className="buttons">
          {slide.stepFrames.length > 0 && <button type="button" onClick={replay} disabled={reducedMotion}>Restart steps</button>}
          {!reducedMotion && slide.stepFrames.length > 0 && <button type="button" onClick={playNextStep} disabled={animationStep >= slide.stepFrames.length} aria-live="polite">{isStepPlaying ? `Playing step ${animationStep + 1}…` : animationStep >= slide.stepFrames.length ? "All steps shown" : `Continue · ${animationStep + 1}/${slide.stepFrames.length}`}</button>}
          <button type="button" onClick={() => move(-1)} disabled={index === 0}>← Previous</button>
          <button className="next" type="button" onClick={() => move(1)} disabled={index === slides.length - 1}>Next →</button>
        </div>
      </nav>
    </main>
  );
};

const root = document.getElementById("root");
if (!root) throw new Error("Presentation root not found");
createRoot(root).render(<Presentation />);
