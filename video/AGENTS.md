# Presentation instructions

This project is an interactive Remotion presentation demystifying AI agent terminology. Use `PRESENTATION-PLAN.md` as the source of truth for slide order, content, and progress.

## Workflow

- Before implementation, maintain a Markdown plan. Build or revise **one slide at a time**, then stop and ask the user to review it before starting another.
- Mark finished implementation tasks **done** in the plan; distinguish implementation from user approval. Do not start a later slide without approval to proceed.
- Keep changes focused on the user's request and preserve existing work.

## Slides and accessibility

- Use minimal text, short labels, and simple concrete examples. Explain interactions with gentle motion graphics rather than paragraphs.
- Keep the visual style consistent with existing slides. Use large, readable sans-serif type, high contrast, generous spacing, and labels that do not rely on colour alone.
- Slides must advance manually via clickable controls and keyboard navigation. Each animation plays once and holds; respect reduced-motion preferences and provide a text description for screen readers.
- Keep technical explanations accurate and avoid presenting implementation-specific behaviour as universal.

## Implementation and verification

- Use frame-driven Remotion animation. Add each completed slide to both the Remotion Studio compositions (`src/Root.tsx`) and the presentation player (`src/presentation.tsx`), including its accessible description.
- Preview the slide's animation and final frame, check navigation and reduced motion where applicable, and run `npm run lint` and `npx vite build`. Report any checks that could not be completed.
- `npm run present` starts the clickable presentation; `npm run dev` opens Remotion Studio. Do not render a video unless requested.
