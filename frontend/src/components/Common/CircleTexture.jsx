export const THEMES = {
  grape: ["#9d00ff", "#d100d1", "#ff007a"],   // jamun masala
  mirchi: ["#ff003c", "#ff3d00", "#ff7a00"],  // laal mirch
  candy: ["#ff0a8a", "#c026ff", "#5b2bff"],   // candy pop
  electric: ["#0066ff", "#5a00ff", "#b100ff"], // electric blue
  aqua: ["#00a6d6", "#0072ff", "#7a00ff"],    // neon samundar
  imli: ["#e6007e", "#ff2d55", "#ff6a00"],    // imli chutney
  pudina: ["#00a86b", "#00968f", "#0061ff"],  // pudina fresh
  mango: ["#ff8a00", "#ff4d00", "#e8005a"],   // aam panna
};

const NAMES = Object.keys(THEMES);
// Yellow random rotation me nahi aata, sirf theme="yellow" dene par
THEMES.yellow = ["#ffdd45", "#fbbf24", "#f59e0b"];

// File load hote hi ek baar chalta hai: poore app me same rang, refresh par naya
function pickTheme() {
  let last = null;
  try {
    last = sessionStorage.getItem("texture");
  } catch {
    // storage band ho to bhi chalega
  }
  const choices = NAMES.filter((name) => name !== last); // pichla rang repeat nahi
  const pick = choices[Math.floor(Math.random() * choices.length)];
  try {
    sessionStorage.setItem("texture", pick);
  } catch {
    // ignore
  }
  return pick;
}

const CURRENT = pickTheme();

// "lg" badi screen/card ke liye, "sm" patli bar/button ke liye
const CIRCLES = {
  lg: [
    "-right-24 -top-40 size-[420px] border-[55px] border-white/15",
    "-right-10 -top-24 size-[280px] bg-white/10",
    "-bottom-64 -left-32 size-[480px] border-[65px] border-white/15",
    "-bottom-40 left-20 size-[260px] bg-white/10",
    "left-[48%] top-1/2 size-40 -translate-y-1/2 border-[25px] border-white/10",
  ],
  sm: [
    "-right-12 -top-20 size-52 border-[28px] border-white/15",
    "-right-5 -top-12 size-32 bg-white/10",
    "-bottom-28 -left-12 size-56 border-[32px] border-white/15",
    "-bottom-20 left-16 size-32 bg-white/10",
  ],
};

// theme doge to fixed rang, nahi doge to app ka current rang
export default function CircleTexture({ theme, size = "lg" }) {
  const colors = THEMES[theme] ?? THEMES[CURRENT];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[inherit]"
      style={{ background: `linear-gradient(to bottom right, ${colors.join(", ")})` }}
    >
      {CIRCLES[size].map((circle) => (
        <div key={circle} className={`absolute rounded-full ${circle}`} />
      ))}
    </div>
  );
}