/**
 * Section definitions and hardcoded prompt library.
 * Add prompts into INITIAL_PROMPTS using this shape:
 * {
 *   id: 'unique-id',
 *   sectionId:
 *     | 'vanta'
 *     | 'security'
 *     | 'ui-design'
 *     | 'effects'
 *     | 'animation-principles'
 *     | 'accessibility'
 *     | 'performance'
 *     | 'architecture'
 *     | 'ux-writing'
 *     | 'testing',
 *   title: 'Short descriptive title',
 *   note: 'Optional one-line note on when to use it',
 *   content: 'Full prompt text...',
 * }
 */
export const VANTA_EFFECTS = [
  {
    id: 'fog',
    label: 'Fog',
    description: 'Soft sky, aqua, and mint GLSL gradient shader.',
  },
  {
    id: 'waves',
    label: 'Waves',
    description: 'Calm low-contrast 3D vertex wave surface.',
  },
  {
    id: 'net',
    label: 'Net',
    description: 'Light architectural wireframe points and links.',
  },
  {
    id: 'birds',
    label: 'Birds',
    description: 'Subtle drifting boids silhouette flock.',
  },
  {
    id: 'off',
    label: 'Static',
    description: 'Pure CSS light gradient with zero WebGL.',
  },
]

export const SECTIONS = [
  {
    id: 'vanta',
    label: 'Vanta.js',
    heading: 'Vanta.js animations',
    description:
      'Live WebGL background switcher (Fog, Waves, Net, Birds) and copy-ready React + Vite prompts.',
  },
  {
    id: 'security',
    label: 'Security',
    heading: 'Security prompts',
    description:
      'Threat modeling, authentication audits, input validation, and code review checks.',
  },
  {
    id: 'ui-design',
    label: 'UI design',
    heading: 'UI design prompts',
    description:
      'Layout systems, visual direction, typography, design tokens, and responsive grids.',
  },
  {
    id: 'effects',
    label: 'Effects',
    heading: 'Effect prompts',
    description:
      'Surface treatments, lighting, shaders, textures, and restrained visual depth.',
  },
  {
    id: 'animation-principles',
    label: 'Animation principles',
    heading: 'Animation principles',
    description:
      'Smooth scroll (Lenis), timing curves, choreography, state transitions, and reduced-motion rules.',
  },
  {
    id: 'accessibility',
    label: 'Accessibility',
    heading: 'Accessibility prompts',
    description:
      'WCAG checks, keyboard navigation, focus management, ARIA semantics, and contrast.',
  },
  {
    id: 'performance',
    label: 'Performance',
    heading: 'Performance prompts',
    description:
      'Core Web Vitals (LCP, INP, CLS), bundle size, image loading, and rendering speed.',
  },
  {
    id: 'architecture',
    label: 'Architecture',
    heading: 'Architecture prompts',
    description:
      'Component structure, state management, API boundaries, schemas, and type safety.',
  },
  {
    id: 'ux-writing',
    label: 'UX writing',
    heading: 'UX writing prompts',
    description:
      'Clear interface copy, button labels, empty states, and actionable error messages.',
  },
  {
    id: 'testing',
    label: 'Testing',
    heading: 'Testing and review prompts',
    description:
      'Unit, integration, and end-to-end tests, debugging workflows, and code reviews.',
  },
]

export const INITIAL_PROMPTS = [
  {
    id: 'vanta-react-vite-setup',
    sectionId: 'vanta',
    title: 'Vanta.js setup in React and Vite',
    note: 'Use when adding any Three.js-powered Vanta background to a Vite + React app without breaking StrictMode or bundling.',
    content: `Add a reusable Vanta.js background component to a React + Vite app.

Requirements:
- Install vanta@0.5.24 and three@0.134.0 (do not use newer Three.js releases that break Vanta's shaders).
- Lazy-load Three.js and the selected vanta/dist/vanta.<effect>.min module with dynamic import() so the first paint stays fast.
- Unwrap Vite's nested UMD default export (mod?.default?.default ?? mod?.default ?? mod) before invoking the factory.
- Pass THREE directly in the Vanta config object instead of relying on a global window.THREE mutation.
- Keep only one WebGL context mounted at a time and call instance.destroy() cleanly inside useEffect cleanup (safe under React StrictMode double mounts).
- Wrap initialization in try/catch and fall back cleanly to a matching static CSS gradient if WebGL is unavailable.
- Mark the canvas wrapper aria-hidden="true", place it behind content (position: fixed; inset: 0; pointer-events: none), and hide it under @media (forced-colors: active).`,
  },
  {
    id: 'vanta-light-fog',
    sectionId: 'vanta',
    title: 'Soft light-gradient Fog background',
    note: 'Best default for calm, readable light-mode pages that want slow painterly motion without neon glare.',
    content: `Configure a Vanta.js FOG background tailored for a light, calm reading interface.

Palette and parameters:
- highlightColor: 0xfbf6e4 (soft sunlit cream)
- midtoneColor: 0xc2e4f4 (pale sky blue)
- lowlightColor: 0xb7e4d3 (soft seafoam mint)
- baseColor: 0xdfeff6 (airy aqua mist)
- blurFactor: 0.62, speed: 0.7, zoom: 0.85
- mouseControls: true, touchControls: true, gyroControls: false

Readability constraints:
- Add a faint translucent veil over the canvas (around 20% opacity in the midtone color) so dark slate text keeps >= 7:1 contrast across the whole viewport.
- Avoid dark purple glows, harsh saturation, or white card boxes sitting directly on top of the gradient.`,
  },
  {
    id: 'vanta-light-waves',
    sectionId: 'vanta',
    title: 'Calm 3D Waves surface background',
    note: 'Creates subtle depth across a full-viewport background while keeping headlines and prose legible.',
    content: `Build a restrained Vanta.js WAVES background suitable for a modern light UI.

Parameters:
- color: 0xa9d2e4 (light sky-teal surface)
- shininess: 18 (keep specular highlights soft so foreground text stays readable)
- waveHeight: 11, waveSpeed: 0.45, zoom: 0.85
- mouseControls: true, touchControls: true, gyroControls: false

Integration rules:
- Use a subtle translucent surface veil between the WebGL canvas and the page content to stabilize text contrast where wave crests cross.
- Keep all UI sections open with hairline dividers and lightly tinted controls rather than heavy solid white boxes.`,
  },
  {
    id: 'vanta-light-net',
    sectionId: 'vanta',
    title: 'Minimal architectural Net background',
    note: 'Good fit for technical docs, security dashboards, and prompt libraries needing geometric motion.',
    content: `Create a light-mode Vanta.js NET background that feels technical and quiet instead of flashy.

Parameters:
- color: 0x4c87a1 (muted slate-teal lines and nodes)
- backgroundColor: 0xd9edf4 (soft aqua-sky canvas)
- points: 9, maxDistance: 21, spacing: 19, showDots: true
- mouseControls: true, touchControls: true, gyroControls: false

Quality checks:
- Keep density low enough that connected lines never compete with body copy or code blocks.
- Place a soft translucent scrim above the canvas so monospace text and thin divider lines remain easy to scan.`,
  },
  {
    id: 'vanta-light-birds',
    sectionId: 'vanta',
    title: 'Drifting Birds boids background',
    note: 'Uses a lightweight flocking simulation for gentle directional motion over a bright sky backdrop.',
    content: `Integrate a Vanta.js BIRDS flocking animation as a subtle ambient background in a light interface.

Parameters:
- backgroundColor: 0xd9edf4, backgroundAlpha: 1
- color1: 0x1a5670, color2: 0x5ca6a2, colorMode: 'lerpGradient'
- birdSize: 0.95, wingSpan: 22, speedLimit: 3
- separation: 48, alignment: 42, cohesion: 36, quantity: 3
- mouseControls: true, touchControls: true, gyroControls: false

Guardrails:
- Cap quantity and speed so motion feels ambient rather than busy.
- Add a translucent veil above the canvas so dark slate text stays readable whenever silhouettes pass behind it.`,
  },
  {
    id: 'vanta-accessible-controls',
    sectionId: 'vanta',
    title: 'Accessible motion and Pause/Play controls',
    note: 'Required whenever an animated WebGL background runs continuously for more than 5 seconds.',
    content: `Make a Vanta.js background compliant with reduced-motion and pause/stop accessibility requirements.

Checklist:
- Default to a static CSS gradient matching the Vanta palette when window.matchMedia('(prefers-reduced-motion: reduce)').matches is true.
- Provide a visible, keyboard-accessible button that toggles between "Pause background" and "Play background" (do not add aria-pressed when the label itself switches state).
- Freeze playback cleanly by canceling instance.req via cancelAnimationFrame and clearing instance.prevNow, then resume via instance.animationLoop() without destroying the WebGL context.
- Keep the background strictly decorative (aria-hidden="true") and disable the canvas inside @media (forced-colors: active).`,
  },
  {
    id: 'lenis-react-setup',
    sectionId: 'animation-principles',
    title: 'Lenis smooth scroll setup in React',
    note: 'Uses the official darkroomengineering/lenis package and CSS stylesheet instead of the deprecated @studio-freight/lenis package.',
    content: `Add Lenis smooth scrolling to a React + Vite app using the official lenis package.

Requirements:
- Install lenis (do not use deprecated @studio-freight/lenis).
- Import { ReactLenis, useLenis } from 'lenis/react' and import 'lenis/dist/lenis.css' once at the app entry point so height, scroll-behavior, nested scroll containment, and iframe pointer events work correctly.
- Wrap the root layout with <ReactLenis root options={{ autoRaf: true, lerp: 0.1 }}> (use lerp for continuous damping, or duration + easing for fixed-time scrolls; set autoRaf: false when syncing with an external ticker).
- Use useLenis((lenis) => ...) when reading scroll position or velocity, and avoid leaving CSS scroll-behavior: smooth enabled on html.`,
  },
  {
    id: 'lenis-gsap-scrolltrigger',
    sectionId: 'animation-principles',
    title: 'Sync Lenis with GSAP ScrollTrigger',
    note: 'Prevents pin jitter and 1-frame drift by running both Lenis and ScrollTrigger on GSAP’s single ticker clock.',
    content: `Synchronize Lenis (lenis/react) with GSAP and ScrollTrigger on a single requestAnimationFrame loop.

Implementation rules:
- Set options={{ autoRaf: false, lerp: 0.1, syncTouch: false }} on <ReactLenis root ref={lenisRef}> so Lenis does not run its own separate rAF loop and touch devices keep native momentum.
- Inside ReactLenis, call ScrollTrigger.update() from useLenis() (or lenis.on('scroll', ScrollTrigger.update) in vanilla JS).
- Drive Lenis from gsap.ticker: const update = (time) => lenisRef.current?.lenis?.raf(time * 1000) (GSAP passes seconds; Lenis expects milliseconds).
- Call gsap.ticker.lagSmoothing(0) to prevent catch-up stutter, and remove the ticker listener (plus restore default lagSmoothing(500, 33)) on unmount.
- Call ScrollTrigger.refresh() after dynamic content changes page height.`,
  },
  {
    id: 'lenis-motion-sync',
    sectionId: 'animation-principles',
    title: 'Sync Lenis with Motion / Framer Motion',
    note: 'Keeps scroll-linked Motion animations aligned to the exact same frame tick as Lenis.',
    content: `Drive Lenis from Motion's frame scheduler so useScroll() and scroll-linked transforms never lag by one frame.

Implementation rules:
- Import { ReactLenis } from 'lenis/react' and { frame, cancelFrame } from 'motion/react' (or 'framer-motion').
- Pass options={{ autoRaf: false }} and ref={lenisRef} to <ReactLenis root>.
- Inside useEffect, define function update(data) { lenisRef.current?.lenis?.raf(data.timestamp) }, register it with frame.update(update, true), and remove it on cleanup with cancelFrame(update).
- Animate only GPU-composited properties (transform and opacity) in scroll-linked elements.`,
  },
  {
    id: 'lenis-modals-nested-anchors',
    sectionId: 'animation-principles',
    title: 'Lenis modals, nested scroll, and anchor links',
    note: 'Prevents smooth scrolling from hijacking inner scroll containers, dialogs, or in-page hash navigation.',
    content: `Handle nested scroll areas, modals, and anchor links properly with Lenis.

Rules:
- Add data-lenis-prevent (or axis/input variants data-lenis-prevent-wheel / data-lenis-prevent-touch) on any scrollable dropdown, drawer, textarea, code panel, or modal body so inner scrolling stays native.
- For programmatic exclusions, pass prevent: (node) => node.classList.contains('no-lenis') in Lenis options.
- Call lenis.stop() when opening a blocking modal dialog and lenis.start() when closing it.
- Enable smooth hash navigation with anchors: true (or a ScrollToOptions object with offset and duration), and use lenis.scrollTo('#section-id') for programmatic jumps.`,
  },
  {
    id: 'lenis-accessibility-performance',
    sectionId: 'animation-principles',
    title: 'Accessible Lenis and reduced-motion guard',
    note: 'Ensures smooth scrolling never breaks keyboard users, motion-sensitive users, or mobile scrolling performance.',
    content: `Configure Lenis so it respects user motion preferences and keeps mobile scrolling responsive.

Guardrails:
- Current Lenis releases (1.3.26+) honor prefers-reduced-motion by default (forcing lerp to 1, ignoring duration/easing, making scrollTo() and anchors instant, and reacting to live OS setting changes); read lenis.prefersReducedMotion to sync your own animations and leave respectReducedMotion enabled.
- If supporting older Lenis releases or skipping smooth scroll entirely under reduced motion, check window.matchMedia('(prefers-reduced-motion: reduce)').matches instead of setting wheelMultiplier: 0 (which breaks mouse-wheel scrolling).
- Keep syncTouch: false on mobile/touch viewports so iOS and Android keep native inertial scrolling without WebKit jank.
- Do not override focus behavior or disable native keyboard scrolling (Arrow keys, Space, Page Down/Up, Home/End).
- Pair lenis/dist/lenis.css with overflow/overscroll containment on dialogs so scroll gestures cannot leak into the background page.`,
  },
]
