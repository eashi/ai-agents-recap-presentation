# Remotion video

## Presenting: Demystifying AI Agents

The slide-by-slide plan and progress are in [PRESENTATION-PLAN.md](PRESENTATION-PLAN.md).
To run the interactive presentation locally:

```console
npm install
npm run present
```

Open the local URL printed by Vite. Each slide pauses between animation steps.
Click the slide or **Continue** to play the next step; Continue is keyboard
accessible. **Restart steps** returns to the first step. A presenter clicker's
Forward button (Right Arrow or Page Down) reveals the next step, then advances
to the next slide; its Backward button (Left Arrow or Page Up) rewinds one step,
then returns to the previous slide with all its steps shown. The Previous and
Next buttons jump directly between slides. With reduced motion enabled in the
operating system, slides open on their final frame and step playback is disabled.
The deck includes 12 concept slides, a final terminology recap, and a Thank You
slide with blog and LinkedIn QR codes.
Use the **Theme** button to switch all slides and controls between dark and light.
The player starts in dark mode each time it is opened.

For editing the slide animation directly, run `npm run dev` to open Remotion Studio.
Each Studio composition has a `theme` default prop in `src/Root.tsx`; change it
from `"dark"` to `"light"` to preview that slide in light mode. Shared palette
values for both themes are defined in `src/theme.css`.

<p align="center">
  <a href="https://github.com/remotion-dev/logo">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://github.com/remotion-dev/logo/raw/main/animated-logo-banner-dark.apng">
      <img alt="Animated Remotion Logo" src="https://github.com/remotion-dev/logo/raw/main/animated-logo-banner-light.gif">
    </picture>
  </a>
</p>

Welcome to your Remotion project!

## Commands

**Install Dependencies**

```console
npm i --loglevel=error
```

**Start Preview**

```console
npm run dev
```

**Render video**

```console
npx remotion render
```

**Upgrade Remotion**

```console
npx remotion upgrade
```

## Docs

Get started with Remotion by reading the [fundamentals page](https://www.remotion.dev/docs/the-fundamentals).

## Help

We provide help on our [Discord server](https://discord.gg/6VzzNDwUwV).

## Issues

Found an issue with Remotion? [File an issue here](https://github.com/remotion-dev/remotion/issues/new).

## License

Note that for some entities a company license is needed. [Read the terms here](https://github.com/remotion-dev/remotion/blob/main/LICENSE.md).
