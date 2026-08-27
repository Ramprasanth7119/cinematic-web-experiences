export type Control = { keys: string; action: string };

export type Experience = {
  slug: string;
  index: string;
  title: string;
  kicker: string;
  tagline: string;
  description: string;
  /** File served from /public/experiences — a fully self-contained HTML document. */
  file: string;
  thumb: string;
  year: string;
  weight: string;
  stack: string[];
  highlights: string[];
  controls: Control[];
  /** Accent colour, used for glows, borders and the viewer chrome. */
  accent: string;
  accentSoft: string;
};

export const experiences: Experience[] = [
  {
    slug: "glorious-purpose",
    index: "01",
    title: "Glorious Purpose",
    kicker: "Interactive film",
    tagline: "The God of Stories, in 260 seconds of real time.",
    description:
      "A cinematic short that plays out entirely in the browser: a TVA observation deck boots up, the Temporal Loom spins and fails, timelines die into dark ropes, and a figure walks a bridge of light to a throne where he holds the branches together until a World Tree blooms. Every set, figure and particle is generated from a seed — no image or video assets are loaded.",
    file: "/experiences/glorious-purpose.html",
    thumb: "/thumbs/glorious-purpose.jpg",
    year: "2026",
    weight: "139 KB",
    stack: ["Three.js r170", "GLSL", "Post-FX", "Web Audio", "2D fallback"],
    highlights: [
      "Ten scenes on one scrubbable timeline, from VOID to FINAL",
      "Procedural Temporal Loom: coaxial rings, cable web, iridescent plumes",
      "Rigged figures with a shader-deformed cape, built from primitives",
      "UnrealBloom + chromatic aberration, lens distortion and vignette pass",
    ],
    controls: [
      { keys: "Scroll", action: "Scrub through time" },
      { keys: "1–9 / 0", action: "Jump to a scene" },
      { keys: "Drag", action: "Orbit (free mode)" },
      { keys: "Click", action: "Select a branch or leaf" },
      { keys: "Space", action: "Pause" },
      { keys: "M / S / H", action: "Mode · sound · hint" },
    ],
    accent: "#f0b429",
    accentSoft: "#6ee7a0",
  },
  {
    slug: "infinity-portfolio",
    index: "02",
    title: "Infinity Portfolio",
    kicker: "3D portfolio",
    tagline: "Six stones. Six facets of an engineer.",
    description:
      "A JARVIS-styled portfolio built as a constellation of six original shader gems. Each stone routes to a part of the story — AI and ML, projects, full-stack work, skills, the timeline, and the person behind it. A command line accepts free text and flies the camera to whichever stone answers it, and a standard accessible page carries the same content for anyone who would rather just read.",
    file: "/experiences/infinity-portfolio.html",
    thumb: "/thumbs/infinity-portfolio.jpg",
    year: "2026",
    weight: "457 KB",
    stack: ["Three.js r170", "GLSL", "Command line", "Standard mode", "2D fallback"],
    highlights: [
      "Six routes — mind, space, reality, power, time, soul",
      "Natural-language command line with regex routing to a stone",
      "Résumé embedded in the document itself and downloadable offline",
      "Accessible standard mode and a Canvas-2D fallback when WebGL is absent",
    ],
    controls: [
      { keys: "Click", action: "Enter a stone" },
      { keys: "Type", action: "Ask the command line" },
      { keys: "Drag", action: "Orbit the constellation" },
      { keys: "Esc", action: "Back to the constellation" },
    ],
    accent: "#b07cff",
    accentSoft: "#6ab7ff",
  },
  {
    slug: "timeline-tree",
    index: "03",
    title: "Timeline Tree",
    kicker: "Generative sculpture",
    tagline: "A universe branching out of a single seed.",
    description:
      "A cosmic tree that grows through seven stages, from an empty void to a fully formed canopy. The whole structure comes out of one seeded random number generator, and every branch carries its own birth time baked into its vertex data — so growing, rewinding and scrubbing are pure shader work, and the tree never stutters no matter how fast you scroll.",
    file: "/experiences/timeline-tree.html",
    thumb: "/thumbs/timeline-tree.jpg",
    year: "2026",
    weight: "67 KB",
    stack: ["Three.js r170", "GLSL", "Instanced leaves", "2D fallback"],
    highlights: [
      "Seven stages: void, awakening, branching, growing, expanding, maturing, complete",
      "Growth baked into vertex attributes — scrubbing costs nothing",
      "Dark silhouette limbs, an emerald heart and a luminous cloud canopy",
      "Click any branch or leaf to inspect the timeline it belongs to",
    ],
    controls: [
      { keys: "Scroll", action: "Scrub growth" },
      { keys: "Click", action: "Select a branch or leaf" },
      { keys: "Space / R", action: "Pause · reset" },
      { keys: "M / F / G", action: "Mode · focus · burst" },
    ],
    accent: "#38e8b0",
    accentSoft: "#4fd8ff",
  },
  {
    slug: "jarvis-ui",
    index: "04",
    title: "JARVIS Interface",
    kicker: "AI console",
    tagline: "Watch a thought travel through a neural web.",
    description:
      "A cinematic AI console that visualises its own thinking. Ask it something and the energy core spins up, the neural web lights along the path the query takes, the camera dives into the cluster that holds the answer, and the response assembles itself in the HUD. It runs on Canvas 2D alone — no libraries, no CDN, no network — so it starts instantly anywhere.",
    file: "/experiences/jarvis-ui.html",
    thumb: "/thumbs/jarvis-ui.jpg",
    year: "2026",
    weight: "78 KB",
    stack: ["Canvas 2D", "Vanilla JS", "Web Audio", "Web Speech API"],
    highlights: [
      "Eight-state machine from idle through searching to responding",
      "Energy core, neural web and a search-and-zoom camera sequence",
      "Voice input where the browser supports it, typed commands everywhere else",
      "Procedural audio synthesised in the browser — no sound files",
    ],
    controls: [
      { keys: "Type", action: "Send a query" },
      { keys: "Mic", action: "Speak instead (where supported)" },
      { keys: "Click", action: "Wake the core" },
      { keys: "?", action: "Open help" },
    ],
    accent: "#4fd8ff",
    accentSoft: "#7ab8ff",
  },
];

export function getExperience(slug: string): Experience | undefined {
  return experiences.find((e) => e.slug === slug);
}
