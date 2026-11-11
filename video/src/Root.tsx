import { Composition } from "remotion";
import { ModelSlide } from "./Composition";
import { ContextSlide } from "./ContextSlide";
import { HarnessSlide } from "./HarnessSlide";
import { SystemPromptSlide } from "./SystemPromptSlide";
import { InstructionsSlide } from "./InstructionsSlide";
import { RAGSlide } from "./RAGSlide";
import { ToolsSlide } from "./ToolsSlide";
import { MCPSlide } from "./MCPSlide";
import { SessionSlide } from "./SessionSlide";
import { AgentsSlide } from "./AgentsSlide";
import { AgentLoopSlide } from "./AgentLoopSlide";
import { HostedHarnessSlide } from "./HostedHarnessSlide";
import { TerminologyRecapSlide } from "./TerminologyRecapSlide";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="01-Model"
        component={ModelSlide}
        durationInFrames={180}
        fps={30}
        width={1600}
        height={900}
      />
      <Composition
        id="02-Context"
        component={ContextSlide}
        durationInFrames={210}
        fps={30}
        width={1600}
        height={900}
      />
      <Composition
        id="03-Harness"
        component={HarnessSlide}
        durationInFrames={270}
        fps={30}
        width={1600}
        height={900}
      />
      <Composition
        id="04-System-Prompt"
        component={SystemPromptSlide}
        durationInFrames={270}
        fps={30}
        width={1600}
        height={900}
      />
      <Composition
        id="05-Instructions"
        component={InstructionsSlide}
        durationInFrames={240}
        fps={30}
        width={1600}
        height={900}
      />
      <Composition
        id="06-RAG"
        component={RAGSlide}
        durationInFrames={270}
        fps={30}
        width={1600}
        height={900}
      />
      <Composition
        id="07-Tools"
        component={ToolsSlide}
        durationInFrames={270}
        fps={30}
        width={1600}
        height={900}
      />
      <Composition
        id="08-MCP"
        component={MCPSlide}
        durationInFrames={306}
        fps={30}
        width={1600}
        height={900}
      />
      <Composition
        id="09-Session"
        component={SessionSlide}
        durationInFrames={270}
        fps={30}
        width={1600}
        height={900}
      />
      <Composition
        id="10-Agents"
        component={AgentsSlide}
        durationInFrames={270}
        fps={30}
        width={1600}
        height={900}
      />
      <Composition
        id="11-Agent-Loop"
        component={AgentLoopSlide}
        durationInFrames={270}
        fps={30}
        width={1600}
        height={900}
      />
      <Composition
        id="12-Hosted-Harness"
        component={HostedHarnessSlide}
        durationInFrames={270}
        fps={30}
        width={1600}
        height={900}
      />
      <Composition
        id="13-Terminology-Recap"
        component={TerminologyRecapSlide}
        durationInFrames={300}
        fps={30}
        width={1600}
        height={900}
      />
    </>
  );
};
