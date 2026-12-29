// ─── Project Manifest ───
// To add a new visualization, just add an entry here.
// The hub page reads this automatically — no HTML editing needed.
// "lesson" is the one idea its picture teaches (public/<category>/<folder>/preview.png, drawn by tools/previews.html).

const PROJECTS = [
  {
    id: "complex-curve-3d",
    title: "Complex Curve 3D",
    lesson: "One complex curve holds two waves: its shadows are cos t and sin t.",
    category: "math",
    emoji: "\u{1F300}",
    folder: "complex-curve-3d"
  },
  {
    id: "inversion",
    title: "Geometric Inversion",
    lesson: "The closer a point is to O, the farther out its image lands.",
    category: "math",
    emoji: "🔄",
    folder: "inversion"
  },
  {
    id: "wave-packet",
    title: "Wave Interference & Packet",
    lesson: "Double the spread of wave numbers and the packet gets half as wide.",
    category: "physics",
    emoji: "\u{1F30A}",
    folder: "wave-packet"
  },
  {
    id: "matter-wave",
    title: "Matter Wave Packet",
    lesson: "Many waves agree at one spot and cancel elsewhere, leaving one packet.",
    category: "physics",
    emoji: "\u269B",
    folder: "matter-wave"
  },
  {
    id: "quantum-photon",
    title: "Photon Accumulation",
    lesson: "Each photon lands at random. The pattern only shows after many.",
    category: "physics",
    emoji: "\u{1F4A1}",
    folder: "quantum-photon"
  },
  {
    id: "quantum-wave-particle",
    title: "Wave-Particle Duality",
    lesson: "Photons land one by one, yet their counts follow the wave’s fringes.",
    category: "physics",
    emoji: "\u27E8\u03C8\u27E9",
    folder: "quantum-wave-particle"
  },
  {
    id: "em-plane-wave",
    title: "EM Plane Wave",
    lesson: "E and B peak together, at right angles to each other and to the motion.",
    category: "physics",
    emoji: "\u223F",
    folder: "em-plane-wave"
  },
  {
    id: "characteristic-lines",
    title: "Characteristic Lines",
    lesson: "Each line carries its starting value of u along, unchanged.",
    category: "math",
    emoji: "〰️",
    folder: "characteristic-lines"
  },
  {
    id: "matrix-transform",
    title: "2×2 Matrix Transform",
    lesson: "Most arrows turn when a matrix acts on them. Eigenvectors stay on their line.",
    category: "math",
    emoji: "📐",
    folder: "matrix-transform"
  },
  {
    id: "finite-differences",
    title: "Finite Differences",
    lesson: "The slope between two neighbours estimates the derivative in the middle.",
    category: "math",
    emoji: "▦",
    folder: "finite-differences"
  },
  {
    id: "fourier-series",
    title: "Fourier Series",
    lesson: "More sine waves sharpen the step, but the overshoot never goes away.",
    category: "math",
    emoji: "\u{1D4BB}",
    folder: "fourier-series"
  },
  {
    id: "discrete-distributions",
    title: "Discrete Distributions",
    lesson: "Each bar is the chance of getting exactly that many successes.",
    category: "math",
    emoji: "🎲",
    folder: "discrete-distributions"
  },
  {
    id: "silicon-crystal",
    title: "Silicon Crystal",
    lesson: "Every silicon atom bonds to four others, all at the same distance and angle.",
    category: "chemistry",
    emoji: "💎",
    folder: "silicon"
  }
];
