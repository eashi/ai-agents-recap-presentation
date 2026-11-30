import { Composition } from "remotion";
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

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="00-Introduction"
        component={IntroductionSlide}
        defaultProps={{ theme: "dark" }}
        durationInFrames={180}
        fps={30}
        width={1600}
        height={900}
      />
      <Composition
        id="00-Story-Opening"
        component={StoryOpeningSlide}
        defaultProps={{ theme: "dark" }}
        durationInFrames={180}
        fps={30}
        width={1600}
        height={900}
      />
      <Composition
        id="01-Model"
        component={ModelSlide}
        defaultProps={{ theme: "dark" }}
        durationInFrames={180}
        fps={30}
        width={1600}
        height={900}
      />
      <Composition
        id="02-Context"
        component={ContextSlide}
        defaultProps={{ theme: "dark" }}
        durationInFrames={210}
        fps={30}
        width={1600}
        height={900}
      />
      <Composition
        id="03-Harness"
        component={HarnessSlide}
        defaultProps={{ theme: "dark" }}
        durationInFrames={270}
        fps={30}
        width={1600}
        height={900}
      />
      <Composition
        id="04-System-Prompt"
        component={SystemPromptSlide}
        defaultProps={{ theme: "dark" }}
        durationInFrames={270}
        fps={30}
        width={1600}
        height={900}
      />
      <Composition
        id="05-Instructions"
        component={InstructionsSlide}
        defaultProps={{ theme: "dark" }}
        durationInFrames={240}
        fps={30}
        width={1600}
        height={900}
      />
      <Composition
        id="06-RAG"
        component={RAGSlide}
        defaultProps={{ theme: "dark" }}
        durationInFrames={270}
        fps={30}
        width={1600}
        height={900}
      />
      <Composition
        id="07-Tools"
        component={ToolsSlide}
        defaultProps={{ theme: "dark" }}
        durationInFrames={270}
        fps={30}
        width={1600}
        height={900}
      />
      <Composition
        id="08-MCP"
        component={MCPSlide}
        defaultProps={{ theme: "dark" }}
        durationInFrames={306}
        fps={30}
        width={1600}
        height={900}
      />
      <Composition
        id="09-Session"
        component={SessionSlide}
        defaultProps={{ theme: "dark" }}
        durationInFrames={270}
        fps={30}
        width={1600}
        height={900}
      />
      <Composition
        id="10-Agents"
        component={AgentsSlide}
        defaultProps={{ theme: "dark" }}
        durationInFrames={330}
        fps={30}
        width={1600}
        height={900}
      />
      <Composition
        id="11-Agent-Loop"
        component={AgentLoopSlide}
        defaultProps={{ theme: "dark" }}
        durationInFrames={300}
        fps={30}
        width={1600}
        height={900}
      />
      <Composition
        id="12-Skills"
        component={SkillsSlide}
        defaultProps={{ theme: "dark" }}
        durationInFrames={300}
        fps={30}
        width={1600}
        height={900}
      />
      <Composition
        id="13-Hosted-Harness"
        component={HostedHarnessSlide}
        defaultProps={{ theme: "dark" }}
        durationInFrames={270}
        fps={30}
        width={1600}
        height={900}
      />
      <Composition
        id="14-Terminology-Recap"
        component={TerminologyRecapSlide}
        defaultProps={{ theme: "dark" }}
        durationInFrames={300}
        fps={30}
        width={1600}
        height={900}
      />
      <Composition
        id="15-Thank-You"
        component={ThankYouSlide}
        defaultProps={{ theme: "dark" }}
        durationInFrames={180}
        fps={30}
        width={1600}
        height={900}
      />
    </>
  );
};
