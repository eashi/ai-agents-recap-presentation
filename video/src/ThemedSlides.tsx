import { AbsoluteFill } from "remotion";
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
import { SkillsSlide } from "./SkillsSlide";
import { HostedHarnessSlide } from "./HostedHarnessSlide";
import { TerminologyRecapSlide } from "./TerminologyRecapSlide";
import { IntroductionSlide } from "./IntroductionSlide";
import { StoryOpeningSlide } from "./StoryOpeningSlide";
import { ThankYouSlide } from "./ThankYouSlide";
import "./theme.css";

export type Theme = "dark" | "light";

const withTheme = (Slide: React.FC): React.FC<{ theme: Theme }> => {
  const ThemedSlide: React.FC<{ theme: Theme }> = ({ theme }) => (
    <AbsoluteFill data-theme={theme}>
      <Slide />
    </AbsoluteFill>
  );
  return ThemedSlide;
};

export const ThemedModelSlide = withTheme(ModelSlide);
export const ThemedContextSlide = withTheme(ContextSlide);
export const ThemedHarnessSlide = withTheme(HarnessSlide);
export const ThemedSystemPromptSlide = withTheme(SystemPromptSlide);
export const ThemedInstructionsSlide = withTheme(InstructionsSlide);
export const ThemedRAGSlide = withTheme(RAGSlide);
export const ThemedToolsSlide = withTheme(ToolsSlide);
export const ThemedMCPSlide = withTheme(MCPSlide);
export const ThemedSessionSlide = withTheme(SessionSlide);
export const ThemedAgentsSlide = withTheme(AgentsSlide);
export const ThemedAgentLoopSlide = withTheme(AgentLoopSlide);
export const ThemedSkillsSlide = withTheme(SkillsSlide);
export const ThemedHostedHarnessSlide = withTheme(HostedHarnessSlide);
export const ThemedTerminologyRecapSlide = withTheme(TerminologyRecapSlide);
export const ThemedIntroductionSlide = withTheme(IntroductionSlide);
export const ThemedStoryOpeningSlide = withTheme(StoryOpeningSlide);
export const ThemedThankYouSlide = withTheme(ThankYouSlide);
