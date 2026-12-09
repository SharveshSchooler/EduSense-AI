import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  FlaskConical,
  Atom,
  Play,
  RotateCcw,
  Sparkles,
  Flame,
  CheckCircle2,
  Gauge,
  Activity,
  Sliders,
  ChevronRight,
  Info,
  Award,
  Zap,
  Target,
  HelpCircle,
  TrendingUp,
  RefreshCw,
  Layers,
  ArrowLeft,
  Terminal,
  Database,
  Code,
  FileCode,
  TerminalSquare,
  Table,
  DatabaseZap,
  Copy,
  Check,
  Trophy,
  Medal,
  Star,
  Crown,
  X,
  Lock,
} from "lucide-react";

interface PracticalsLabProps {
  onBackToDash?: () => void;
  onOpenAiTutor?: (prompt: string) => void;
}

const BADGE_DETAILS: Record<
  string,
  {
    badgeTitle: string;
    badgeIcon: string;
    subject: "PHY" | "CHE" | "CS";
    color: string;
    bgGradient: string;
    borderColor: string;
    desc: string;
  }
> = {
  "phy-projectile": {
    badgeTitle: "Javelin Ballistics Medal",
    badgeIcon: "🏹",
    subject: "PHY",
    color: "text-amber-500",
    bgGradient: "from-amber-500 via-orange-500 to-yellow-400",
    borderColor: "border-amber-400",
    desc: "Mastered 2D trajectory kinematics, initial velocity vectors, and gravity parabolas!",
  },
  "phy-pendulum": {
    badgeTitle: "Harmonic Oscillator Badge",
    badgeIcon: "⏱️",
    subject: "PHY",
    color: "text-indigo-500",
    bgGradient: "from-indigo-600 via-purple-600 to-violet-500",
    borderColor: "border-indigo-400",
    desc: "Demonstrated conservation of mechanical energy (KE + PE) and pendulum frequency!",
  },
  "phy-optics": {
    badgeTitle: "Optics Ray Tracer Master",
    badgeIcon: "🔍",
    subject: "PHY",
    color: "text-sky-500",
    bgGradient: "from-sky-500 via-blue-600 to-cyan-400",
    borderColor: "border-sky-400",
    desc: "Accurately calculated focal lengths, real vs virtual magnification, and thin lens formulas!",
  },
  "phy-orbit": {
    badgeTitle: "Kepler Gravitas Insignia",
    badgeIcon: "🪐",
    subject: "PHY",
    color: "text-blue-500",
    bgGradient: "from-blue-600 via-[#2563EB] to-cyan-500",
    borderColor: "border-blue-400",
    desc: "Stabilized orbital trajectories using Newton's Universal Law of Gravitation!",
  },
  "phy-gas-law": {
    badgeTitle: "Thermodynamics Star",
    badgeIcon: "🌡️",
    subject: "PHY",
    color: "text-[#2563EB]",
    bgGradient: "from-[#2563EB] via-blue-600 to-sky-500",
    borderColor: "border-blue-400",
    desc: "Balanced gas state variables (PV = nRT) under varying thermodynamic conditions!",
  },
  "phy-ohms-law": {
    badgeTitle: "Circuit Electricity Award",
    badgeIcon: "⚡",
    subject: "PHY",
    color: "text-yellow-500",
    bgGradient: "from-yellow-500 via-amber-500 to-orange-400",
    borderColor: "border-amber-300",
    desc: "Analyzed Ohm's Law (V = IR), resistor load current, and electrical fuse limits!",
  },
  "che-bohr-atom": {
    badgeTitle: "Quantum Atomic Builder",
    badgeIcon: "⚛️",
    subject: "CHE",
    color: "text-emerald-500",
    bgGradient: "from-emerald-500 via-teal-600 to-green-400",
    borderColor: "border-emerald-400",
    desc: "Constructed subatomic configurations (p⁺, n⁰, e⁻) and electron orbital shells!",
  },
  "che-flame-test": {
    badgeTitle: "Spectral Spectroscopy Badge",
    badgeIcon: "🔥",
    subject: "CHE",
    color: "text-rose-500",
    bgGradient: "from-rose-500 via-pink-600 to-orange-500",
    borderColor: "border-rose-400",
    desc: "Identified metal cations via unique atomic emission spectra wavelength photons!",
  },
  "che-collision": {
    badgeTitle: "Kinetics Collision Medal",
    badgeIcon: "💥",
    subject: "CHE",
    color: "text-orange-500",
    bgGradient: "from-orange-500 via-amber-600 to-red-500",
    borderColor: "border-orange-400",
    desc: "Optimized reaction kinetics through temperature, catalyst, and activation energy!",
  },
  "che-galvanic": {
    badgeTitle: "Voltaic Electrochemical Pioneer",
    badgeIcon: "🔋",
    subject: "CHE",
    color: "text-teal-500",
    bgGradient: "from-teal-500 via-emerald-600 to-cyan-500",
    borderColor: "border-teal-400",
    desc: "Measured standard cell potential (E°cell = E°cat - E°an) and redox electron migration!",
  },
  "che-titration": {
    badgeTitle: "Equivalence Neutralizer Star",
    badgeIcon: "🧪",
    subject: "CHE",
    color: "text-pink-500",
    bgGradient: "from-pink-500 via-rose-600 to-purple-500",
    borderColor: "border-pink-400",
    desc: "Achieved exact pH 7.0 neutralization point during acid-base phenolphthalein titration!",
  },
  "che-balancing": {
    badgeTitle: "Conservation Mass Hero",
    badgeIcon: "⚖️",
    subject: "CHE",
    color: "text-emerald-600",
    bgGradient: "from-emerald-600 via-green-600 to-teal-500",
    borderColor: "border-emerald-300",
    desc: "Balanced chemical stoichiometry according to the Law of Conservation of Mass!",
  },
  "cs-python": {
    badgeTitle: "Python Code Sentinel",
    badgeIcon: "🐍",
    subject: "CS",
    color: "text-sky-500",
    bgGradient: "from-sky-500 via-blue-600 to-indigo-500",
    borderColor: "border-sky-400",
    desc: "Executed Python scripts, handled control logic, functions, and list comprehensions!",
  },
  "cs-sql": {
    badgeTitle: "SQL Relational Architect",
    badgeIcon: "🗄️",
    subject: "CS",
    color: "text-blue-500",
    bgGradient: "from-blue-600 via-cyan-600 to-teal-500",
    borderColor: "border-blue-400",
    desc: "Mastered ANSI SQL queries: JOINs, GROUP BY aggregations, INSERTs & UPDATEs!",
  },
};

export const PracticalsLab: React.FC<PracticalsLabProps> = ({
  onBackToDash,
  onOpenAiTutor,
}) => {
  const [activeSubject, setActiveSubject] = useState<"PHY" | "CHE" | "CS">("PHY");
  const [selectedGameId, setSelectedGameId] = useState<string>("phy-projectile");
  const [completedGames, setCompletedGames] = useState<Record<string, boolean>>({});

  const [latestBadgeModal, setLatestBadgeModal] = useState<{
    gameId: string;
    gameTitle: string;
    subject: "PHY" | "CHE" | "CS";
    xpEarned: number;
    badgeTitle: string;
    badgeIcon: string;
    bgGradient: string;
    borderColor: string;
    desc: string;
  } | null>(null);

  const triggerExperimentCompletion = (gameId: string) => {
    setCompletedGames((prev) => ({ ...prev, [gameId]: true }));

    const badgeInfo = BADGE_DETAILS[gameId] || {
      badgeTitle: "STEM Excellence Badge",
      badgeIcon: "🏆",
      subject: activeSubject,
      color: "text-[#2563EB]",
      bgGradient: "from-[#2563EB] to-blue-600",
      borderColor: "border-blue-400",
      desc: "Completed virtual practical laboratory module!",
    };

    const gameObj = [...phyGames, ...cheGames, ...csGames].find((g) => g.id === gameId);

    setLatestBadgeModal({
      gameId,
      gameTitle: gameObj?.title || "Practical Exercise",
      subject: badgeInfo.subject,
      xpEarned: 50,
      badgeTitle: badgeInfo.badgeTitle,
      badgeIcon: badgeInfo.badgeIcon,
      bgGradient: badgeInfo.bgGradient,
      borderColor: badgeInfo.borderColor,
      desc: badgeInfo.desc,
    });
  };

  // Physics Game 1 State: Ideal Gas Law PV = nRT
  const [gasP, setGasP] = useState<number>(2.0); // atm
  const [gasV, setGasV] = useState<number>(4.0); // L
  const [gasN, setGasN] = useState<number>(1.0); // mol
  const [gasT, setGasT] = useState<number>(300); // K
  const [gasSparked, setGasSparked] = useState<boolean>(false);
  const [gasReactionBurst, setGasReactionBurst] = useState<boolean>(false);

  // Physics Game 2 State: Javelin Throw Projectile Motion
  const [projAngle, setProjAngle] = useState<number>(35);
  const [projVelocity, setProjVelocity] = useState<number>(32);
  const [projHeight, setProjHeight] = useState<number>(2.2); // Release height in meters
  const [projGravity] = useState<number>(9.8);
  const [projThrowing, setProjThrowing] = useState<boolean>(false);
  const [projTargetDist] = useState<number>(90);

  // Physics Game 3 State: Ohm's Law
  const [ohmV, setOhmV] = useState<number>(12);
  const [ohmR, setOhmR] = useState<number>(6);
  const ohmI = (ohmV / ohmR).toFixed(2);
  const ohmFuseBlown = parseFloat(ohmI) > 5.0;

  // Physics Game 4 State: Pendulum Energy
  const [pendLength, setPendLength] = useState<number>(1.5);
  const [pendMass, setPendMass] = useState<number>(1.0);
  const [pendAngle, setPendAngle] = useState<number>(30);
  const pendPeriod = (2 * Math.PI * Math.sqrt(pendLength / 9.8)).toFixed(2);

  // Physics Game 5 State: Optics Ray Tracer (Lenses & Mirrors)
  const [opticsType, setOpticsType] = useState<"convex-lens" | "concave-lens" | "concave-mirror" | "convex-mirror">("convex-lens");
  const [opticsF, setOpticsF] = useState<number>(15);
  const [opticsDo, setOpticsDo] = useState<number>(30);

  const getOpticsStats = () => {
    let effF = opticsF;
    if (opticsType === "concave-lens" || opticsType === "convex-mirror") {
      effF = -opticsF;
    }
    if (opticsDo === effF) {
      return { di: "∞", mag: "∞", nature: "Image at Infinity (Parallel Rays)" };
    }
    const diVal = (effF * opticsDo) / (opticsDo - effF);
    const magVal = -diVal / opticsDo;
    const isMirror = opticsType.includes("mirror");
    const isReal = isMirror ? diVal > 0 : diVal > 0;

    return {
      di: `${Math.round(diVal)}`,
      mag: magVal.toFixed(2),
      nature: `${isReal ? "Real" : "Virtual"}, ${magVal < 0 ? "Inverted" : "Upright"}`
    };
  };

  const opticsStats = getOpticsStats();
  const opticsDi = opticsStats.di;
  const opticsMag = opticsStats.mag;

  // Physics Game 6 State: Orbital Gravity Well
  const [orbStarMass, setOrbStarMass] = useState<number>(100);
  const [orbRadius, setOrbRadius] = useState<number>(150);
  const orbVelocity = Math.round(Math.sqrt((6.67 * orbStarMass * 100) / orbRadius));

  // Chemistry Game 1 State: Acid-Base Titration
  const [titrantDrops, setTitrantDrops] = useState<number>(0);
  const maxTitrantDrops = 50;
  const calcPH = Math.max(1.0, (14 - (titrantDrops / 25) * 7).toFixed(1) as any);
  const isNeutralized = titrantDrops >= 23 && titrantDrops <= 27;

  // Chemistry Game 2 State: Reaction Rate & Collision Theory
  const [chemConc, setChemConc] = useState<number>(2.0);
  const [chemTemp, setChemTemp] = useState<number>(45);
  const [chemCatalyst, setChemCatalyst] = useState<boolean>(false);
  const chemYield = Math.min(100, Math.round(chemConc * chemTemp * (chemCatalyst ? 1.5 : 1.0) * 0.5));

  // Chemistry Game 3 State: Atomic Bohr Model Builder
  const elementTable: Record<number, { symbol: string; name: string; neutrons: number; category: string }> = {
    1:  { symbol: "H",  name: "Hydrogen",  neutrons: 0,  category: "Nonmetal" },
    2:  { symbol: "He", name: "Helium",    neutrons: 2,  category: "Noble Gas" },
    3:  { symbol: "Li", name: "Lithium",   neutrons: 4,  category: "Alkali Metal" },
    4:  { symbol: "Be", name: "Beryllium", neutrons: 5,  category: "Alkaline Earth" },
    5:  { symbol: "B",  name: "Boron",     neutrons: 6,  category: "Metalloid" },
    6:  { symbol: "C",  name: "Carbon",    neutrons: 6,  category: "Nonmetal" },
    7:  { symbol: "N",  name: "Nitrogen",  neutrons: 7,  category: "Nonmetal" },
    8:  { symbol: "O",  name: "Oxygen",    neutrons: 8,  category: "Nonmetal" },
    9:  { symbol: "F",  name: "Fluorine",  neutrons: 10, category: "Halogen" },
    10: { symbol: "Ne", name: "Neon",      neutrons: 10, category: "Noble Gas" },
    11: { symbol: "Na", name: "Sodium",    neutrons: 12, category: "Alkali Metal" },
    12: { symbol: "Mg", name: "Magnesium", neutrons: 12, category: "Alkaline Earth" },
    13: { symbol: "Al", name: "Aluminum",  neutrons: 14, category: "Post-Transition Metal" },
    14: { symbol: "Si", name: "Silicon",   neutrons: 14, category: "Metalloid" },
    15: { symbol: "P",  name: "Phosphorus",neutrons: 16, category: "Nonmetal" },
    16: { symbol: "S",  name: "Sulfur",    neutrons: 16, category: "Nonmetal" },
    17: { symbol: "Cl", name: "Chlorine",  neutrons: 18, category: "Halogen" },
    18: { symbol: "Ar", name: "Argon",     neutrons: 22, category: "Noble Gas" },
  };

  const [protons, setProtons] = useState<number>(12); // Default to Mg Z=12
  const [neutrons, setNeutrons] = useState<number>(12);
  const [electrons, setElectrons] = useState<number>(12);

  const setProtonCount = (pNew: number) => {
    const p = Math.max(1, Math.min(18, pNew));
    setProtons(p);
    setNeutrons(elementTable[p]?.neutrons ?? p);
    setElectrons(p);
  };

  const getElementSymbol = (p: number) => elementTable[p]?.symbol || `Z=${p}`;
  const getElementName = (p: number) => elementTable[p]?.name || `Element ${p}`;
  const getElementCategory = (p: number) => elementTable[p]?.category || "Element";

  const getElectronConfigStr = (numE: number) => {
    const k = Math.min(2, numE);
    const l = Math.min(8, Math.max(0, numE - 2));
    const m = Math.min(8, Math.max(0, numE - 10));
    const n = Math.min(2, Math.max(0, numE - 18));
    const shells = [k, l, m, n].filter((c) => c > 0);
    return shells.length > 0 ? shells.join(", ") : "0";
  };

  // Chemistry Game 4 State: Galvanic Cell
  const [anodeMetal, setAnodeMetal] = useState<string>("Zn");
  const [cathodeMetal, setCathodeMetal] = useState<string>("Cu");
  const [saltBridgeIn, setSaltBridgeIn] = useState<boolean>(true);

  const potentials: Record<string, number> = {
    Zn: -0.76,
    Fe: -0.44,
    Cu: 0.34,
    Ag: 0.80,
  };
  const cellE0 = saltBridgeIn
    ? (potentials[cathodeMetal] - potentials[anodeMetal]).toFixed(2)
    : "0.00 (Circuit Open)";

  // Chemistry Game 5 State: Chemical Equation Balancing Puzzle
  const [eqLevel, setEqLevel] = useState<number>(0);
  const equations = [
    {
      prompt: "H₂ + O₂ → H₂O",
      ans: [2, 1, 2],
      reactants: ["H₂", "O₂"],
      products: ["H₂O"],
    },
    {
      prompt: "CH₄ + O₂ → CO₂ + H₂O",
      ans: [1, 2, 1, 2],
      reactants: ["CH₄", "O₂"],
      products: ["CO₂", "H₂O"],
    },
    {
      prompt: "Fe + O₂ → Fe₂O₃",
      ans: [4, 3, 2],
      reactants: ["Fe", "O₂"],
      products: ["Fe₂O₃"],
    },
  ];
  const [eqCoeffs, setEqCoeffs] = useState<number[]>([1, 1, 1, 1]);
  const [eqSuccess, setEqSuccess] = useState<boolean>(false);

  const checkEquation = () => {
    const currentEq = equations[eqLevel];
    const isCorrect = currentEq.ans.every((val, idx) => val === eqCoeffs[idx]);
    if (isCorrect) {
      setEqSuccess(true);
      setCompletedGames((prev) => ({ ...prev, "che-balancing": true }));
    } else {
      setEqSuccess(false);
      alert("Coefficients not balanced yet! Check atom counts on both sides.");
    }
  };

  // Chemistry Game 6 State: Flame Test Emission Spectra
  const [selectedFlameSalt, setSelectedFlameSalt] = useState<string>("Na");

  const flameData: Record<string, { name: string; color: string; flameBg: string; wavelength: string; lines: number[] }> = {
    Na: { name: "Sodium (Na⁺)", color: "text-amber-500", flameBg: "from-amber-400 to-yellow-500", wavelength: "589 nm (D-lines)", lines: [589, 589.6] },
    K: { name: "Potassium (K⁺)", color: "text-purple-500", flameBg: "from-purple-400 to-indigo-500", wavelength: "404 nm & 766 nm", lines: [404, 766] },
    Cu: { name: "Copper (Cu²⁺)", color: "text-emerald-500", flameBg: "from-emerald-400 to-teal-500", wavelength: "510 nm & 522 nm", lines: [510, 522, 578] },
    Sr: { name: "Strontium (Sr²⁺)", color: "text-rose-500", flameBg: "from-rose-500 to-red-600", wavelength: "640 nm - 680 nm", lines: [640, 650, 668, 680] },
    Ba: { name: "Barium (Ba²⁺)", color: "text-lime-500", flameBg: "from-lime-400 to-emerald-400", wavelength: "524 nm & 553 nm", lines: [513, 524, 553] },
    Li: { name: "Lithium (Li⁺)", color: "text-pink-500", flameBg: "from-pink-500 to-rose-500", wavelength: "670.8 nm", lines: [610, 670.8] },
  };

  // Computer Science State: Python Interpreter
  const pyTemplates: Record<string, { title: string; desc: string; code: string }> = {
    hello: {
      title: "Hello World & Variables",
      desc: "Variable assignment, string formatting, and console output.",
      code: `student_name = "Aarav Sharma"\nage = 17\ncourse = "Computer Science Grade 12"\ngpa = 3.92\n\nprint("=== Student Info Card ===")\nprint(f"Name   : {student_name}")\nprint(f"Age    : {age} years")\nprint(f"Course : {course}")\nprint(f"GPA    : {gpa}")\nprint("Status : Active Enrolled")`,
    },
    loop: {
      title: "Lists & For Loops",
      desc: "Iterate over lists, compute sums/averages, and filter elements.",
      code: `marks = [85, 92, 78, 90, 88, 96]\ntotal = sum(marks)\navg = total / len(marks)\n\nprint(f"Marks List   : {marks}")\nprint(f"Total Score  : {total} / 600")\nprint(f"Average Score: {avg:.2f}%")\n\nprint("\\nDistinction Scores (>= 90):")\nfor m in marks:\n    if m >= 90:\n        print(f" -> High Achievement: {m}")`,
    },
    func: {
      title: "Functions & Recursion",
      desc: "Define custom functions and calculate factorials recursively.",
      code: `def factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)\n\nprint("Calculating Factorials (n!):")\nfor i in range(1, 8):\n    ans = factorial(i)\n    print(f"  {i}! = {ans}")`,
    },
    fizzbuzz: {
      title: "Control Flow & Conditionals",
      desc: "FizzBuzz problem using if/elif/else conditions.",
      code: `print("Running FizzBuzz for numbers 1 to 15:")\nfor i in range(1, 16):\n    if i % 3 == 0 and i % 5 == 0:\n        print(f"{i}: FizzBuzz")\n    elif i % 3 == 0:\n        print(f"{i}: Fizz")\n    elif i % 5 == 0:\n        print(f"{i}: Buzz")\n    else:\n        print(f"{i}")`,
    },
    list_comp: {
      title: "List Comprehensions",
      desc: "Filter and transform sequences in concise Python style.",
      code: `numbers = list(range(1, 16))\nevens = [x for x in numbers if x % 2 == 0]\nsquares = [x**2 for x in evens]\n\nprint(f"Original Range : {numbers}")\nprint(f"Filtered Evens : {evens}")\nprint(f"Even Squares   : {squares}")`,
    },
  };

  const [pyActiveTemplate, setPyActiveTemplate] = useState<string>("hello");
  const [pyCode, setPyCode] = useState<string>(pyTemplates["hello"].code);
  const [pyConsoleOutput, setPyConsoleOutput] = useState<string[]>([
    "=== Student Info Card ===",
    "Name   : Aarav Sharma",
    "Age    : 17 years",
    "Course : Computer Science Grade 12",
    "GPA    : 3.92",
    "Status : Active Enrolled",
  ]);
  const [pyError, setPyError] = useState<string | null>(null);
  const [pyExecTime, setPyExecTime] = useState<number>(0.18);

  const runPythonInterpreter = (codeToRun: string) => {
    const startTime = performance.now();
    const logs: string[] = [];
    setPyError(null);

    try {
      const scope: Record<string, any> = {
        print: (...args: any[]) => {
          const str = args.map((a) => (typeof a === "object" ? JSON.stringify(a) : String(a))).join(" ");
          logs.push(str);
        },
        range: (a: number, b?: number, step?: number) => {
          if (b === undefined) {
            return Array.from({ length: a }, (_, i) => i);
          }
          const res = [];
          const s = step || 1;
          for (let i = a; i < b; i += s) res.push(i);
          return res;
        },
        len: (obj: any) => (obj && obj.length !== undefined ? obj.length : 0),
        sum: (arr: number[]) => (Array.isArray(arr) ? arr.reduce((a, b) => a + b, 0) : 0),
        max: (...args: any[]) => (Array.isArray(args[0]) ? Math.max(...args[0]) : Math.max(...args)),
        min: (...args: any[]) => (Array.isArray(args[0]) ? Math.min(...args[0]) : Math.min(...args)),
        abs: (x: number) => Math.abs(x),
        list: (x: any) => (Array.isArray(x) ? x : Array.from(x)),
      };

      const lines = codeToRun.split("\n");
      const transformedLines: string[] = [];
      let indentStack: number[] = [];

      lines.forEach((line) => {
        const raw = line.replace(/#.*$/, "");
        if (!raw.trim()) return;

        const indent = line.search(/\S/);
        while (indentStack.length > 0 && indent < indentStack[indentStack.length - 1]) {
          indentStack.pop();
          transformedLines.push("}");
        }

        let l = raw.trim();
        if (l.endsWith(":")) {
          indentStack.push(indent >= 0 ? indent : 0);
          if (l.startsWith("def ")) {
            l = l.replace(/^def\s+([a-zA-Z0-9_]+)\((.*?)\):/, "function $1($2) {");
          } else if (l.startsWith("for ")) {
            if (l.includes(" in range(")) {
              l = l.replace(/^for\s+([a-zA-Z0-9_]+)\s+in\s+range\((.*?)\):/, "for (let $1 of range($2)) {");
            } else {
              l = l.replace(/^for\s+([a-zA-Z0-9_]+)\s+in\s+(.*?):/, "for (let $1 of $2) {");
            }
          } else if (l.startsWith("if ")) {
            l = l.replace(/^if\s+(.*?):/, "if ($1) {");
          } else if (l.startsWith("elif ")) {
            l = l.replace(/^elif\s+(.*?):/, "} else if ($1) {");
          } else if (l.startsWith("else:")) {
            l = "} else {";
          } else if (l.startsWith("while ")) {
            l = l.replace(/^while\s+(.*?):/, "while ($1) {");
          }
        } else {
          if (l.startsWith("print(")) {
            l = l.replace(/print\(\s*f(["'])(.*?)\1\s*\)/g, (m, q, c) => {
              const parsed = c.replace(/\{([^}]+)\}/g, '"+($1)+"');
              return `print("${parsed}")`;
            });
          } else if (l.includes(" = ") && !l.startsWith("let ") && !l.startsWith("var ") && !l.startsWith("return ")) {
            const varName = l.split(" = ")[0].trim();
            if (/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(varName)) {
              l = `let ${l}`;
            }
          }
        }
        l = l.replace(/\bTrue\b/g, "true").replace(/\bFalse\b/g, "false").replace(/\bNone\b/g, "null");
        transformedLines.push(l);
      });

      while (indentStack.length > 0) {
        indentStack.pop();
        transformedLines.push("}");
      }

      const finalJs = transformedLines.join("\n");
      const runFn = new Function(...Object.keys(scope), finalJs);
      runFn(...Object.values(scope));

      setPyConsoleOutput(logs.length > 0 ? logs : ["(Program executed successfully with 0 output logs)"]);
      setCompletedGames((prev) => ({ ...prev, "cs-python": true }));
    } catch (err: any) {
      setPyError(`Python Interpreter Traceback:\n  ${err.message || String(err)}`);
      setPyConsoleOutput(logs);
    }

    const duration = performance.now() - startTime;
    setPyExecTime(parseFloat(duration.toFixed(2)));
  };

  // Computer Science State: SQL Query Engine
  const defaultSqlDb = {
    students: [
      { student_id: 101, name: "Rahul Verma", age: 17, gender: "M", grade: "A", dept_id: 1 },
      { student_id: 102, name: "Priya Sharma", age: 18, gender: "F", grade: "A+", dept_id: 1 },
      { student_id: 103, name: "Aman Gupta", age: 16, gender: "M", grade: "B", dept_id: 2 },
      { student_id: 104, name: "Sneha Patel", age: 17, gender: "F", grade: "A", dept_id: 3 },
      { student_id: 105, name: "Rohan Das", age: 18, gender: "M", grade: "C", dept_id: 2 },
      { student_id: 106, name: "Ananya Roy", age: 17, gender: "F", grade: "A+", dept_id: 1 },
    ],
    marks: [
      { mark_id: 1, student_id: 101, subject: "Python", score: 92 },
      { mark_id: 2, student_id: 101, subject: "SQL", score: 88 },
      { mark_id: 3, student_id: 102, subject: "Python", score: 98 },
      { mark_id: 4, student_id: 102, subject: "SQL", score: 95 },
      { mark_id: 5, student_id: 103, subject: "Python", score: 75 },
      { mark_id: 6, student_id: 104, subject: "Physics", score: 85 },
      { mark_id: 7, student_id: 105, subject: "SQL", score: 64 },
      { mark_id: 8, student_id: 106, subject: "Python", score: 96 },
    ],
    departments: [
      { dept_id: 1, dept_name: "Computer Science", head_name: "Dr. K. S. Rao" },
      { dept_id: 2, dept_name: "Information Tech", head_name: "Dr. M. Roy" },
      { dept_id: 3, dept_name: "Electronics", head_name: "Dr. V. Menon" },
    ],
  };

  const [sqlDb, setSqlDb] = useState(defaultSqlDb);
  const [activeTableTab, setActiveTableTab] = useState<"students" | "marks" | "departments">("students");
  const [sqlQuery, setSqlQuery] = useState<string>("SELECT * FROM students WHERE age >= 17 ORDER BY student_id ASC;");
  const [sqlResult, setSqlResult] = useState<{ columns: string[]; rows: any[][]; rowCount: number; timeMs: number } | null>({
    columns: ["student_id", "name", "age", "gender", "grade", "dept_id"],
    rows: [
      [101, "Rahul Verma", 17, "M", "A", 1],
      [102, "Priya Sharma", 18, "F", "A+", 1],
      [104, "Sneha Patel", 17, "F", "A", 3],
      [105, "Rohan Das", 18, "M", "C", 2],
      [106, "Ananya Roy", 17, "F", "A+", 1],
    ],
    rowCount: 5,
    timeMs: 0.35,
  });
  const [sqlError, setSqlError] = useState<string | null>(null);

  const sampleSqlQueries = [
    { title: "Select All Students (age >= 17)", query: "SELECT * FROM students WHERE age >= 17 ORDER BY student_id ASC;" },
    { title: "Join Students & Departments", query: "SELECT students.name, students.grade, departments.dept_name FROM students JOIN departments ON students.dept_id = departments.dept_id;" },
    { title: "Top Python Performers (Score >= 90)", query: "SELECT students.name, marks.subject, marks.score FROM students JOIN marks ON students.student_id = marks.student_id WHERE marks.score >= 90;" },
    { title: "Average Score per Subject", query: "SELECT subject, AVG(score) as avg_score, COUNT(*) as total_students FROM marks GROUP BY subject;" },
    { title: "Insert New Student Record", query: "INSERT INTO students (student_id, name, age, gender, grade, dept_id) VALUES (107, 'Kavya Nair', 17, 'F', 'A', 1);" },
    { title: "Update Student Grade", query: "UPDATE students SET grade = 'A+' WHERE student_id = 101;" },
  ];

  const executeSQLQuery = (rawQuery: string) => {
    const startTime = performance.now();
    const q = rawQuery.trim().replace(/;$/, "");
    if (!q) return;

    setSqlError(null);

    try {
      const upperQ = q.toUpperCase();

      if (upperQ.startsWith("SELECT")) {
        let fromTable = "students";
        if (upperQ.includes("FROM MARKS")) fromTable = "marks";
        else if (upperQ.includes("FROM DEPARTMENTS")) fromTable = "departments";
        else if (upperQ.includes("FROM STUDENTS")) fromTable = "students";

        let sourceData: any[] = [];

        if (upperQ.includes("JOIN DEPARTMENTS")) {
          sourceData = sqlDb.students.map((st) => {
            const dept = sqlDb.departments.find((d) => d.dept_id === st.dept_id);
            return {
              "students.student_id": st.student_id,
              "students.name": st.name,
              "students.grade": st.grade,
              "departments.dept_name": dept?.dept_name || "N/A",
              "departments.head_name": dept?.head_name || "N/A",
            };
          });
        } else if (upperQ.includes("JOIN MARKS")) {
          sourceData = sqlDb.marks.map((m) => {
            const st = sqlDb.students.find((s) => s.student_id === m.student_id);
            return {
              "students.name": st?.name || "Unknown",
              "students.grade": st?.grade || "N/A",
              "marks.subject": m.subject,
              "marks.score": m.score,
            };
          });
        } else {
          sourceData = (sqlDb as any)[fromTable] || [];
        }

        let filtered = [...sourceData];
        if (upperQ.includes("WHERE")) {
          const whereClause = q.substring(upperQ.indexOf("WHERE") + 5).split(/ORDER BY|GROUP BY|LIMIT/i)[0].trim();
          if (whereClause.includes(">=")) {
            const [col, val] = whereClause.split(">=").map((s) => s.trim().replace(/['"]/g, ""));
            filtered = filtered.filter((row) => (row[col] ?? row[col.toLowerCase()]) >= Number(val));
          } else if (whereClause.includes("<=")) {
            const [col, val] = whereClause.split("<=").map((s) => s.trim().replace(/['"]/g, ""));
            filtered = filtered.filter((row) => (row[col] ?? row[col.toLowerCase()]) <= Number(val));
          } else if (whereClause.includes("=")) {
            const [col, val] = whereClause.split("=").map((s) => s.trim().replace(/['"]/g, ""));
            filtered = filtered.filter((row) => String(row[col] ?? row[col.toLowerCase()]).toLowerCase() === val.toLowerCase());
          }
        }

        if (upperQ.includes("GROUP BY")) {
          const groupCol = q.substring(upperQ.indexOf("GROUP BY") + 8).trim().split(" ")[0].toLowerCase();
          const groups: Record<string, any[]> = {};
          filtered.forEach((r) => {
            const key = String(r[groupCol] || "Other");
            if (!groups[key]) groups[key] = [];
            groups[key].push(r);
          });

          const groupRows: any[] = [];
          Object.entries(groups).forEach(([key, items]) => {
            const avgScore = items.reduce((acc, curr) => acc + (curr.score || 0), 0) / items.length;
            groupRows.push({
              [groupCol]: key,
              avg_score: parseFloat(avgScore.toFixed(2)),
              total_count: items.length,
            });
          });
          filtered = groupRows;
        }

        if (filtered.length === 0) {
          setSqlResult({ columns: ["Message"], rows: [["0 records returned for this query condition."]], rowCount: 0, timeMs: parseFloat((performance.now() - startTime).toFixed(2)) });
          return;
        }

        const cols = Object.keys(filtered[0]);
        const rowVals = filtered.map((item) => Object.values(item));

        setSqlResult({
          columns: cols,
          rows: rowVals,
          rowCount: filtered.length,
          timeMs: parseFloat((performance.now() - startTime).toFixed(2)),
        });
        setCompletedGames((prev) => ({ ...prev, "cs-sql": true }));
      } else if (upperQ.startsWith("INSERT INTO")) {
        const match = q.match(/INSERT INTO\s+(\w+)\s*\((.*?)\)\s*VALUES\s*\((.*?)\)/i);
        if (match) {
          const tableName = match[1].toLowerCase() as "students" | "marks" | "departments";
          const cols = match[2].split(",").map((s) => s.trim());
          const vals = match[3].split(",").map((s) => s.trim().replace(/^['"]|['"]$/g, ""));

          const newObj: any = {};
          cols.forEach((col, idx) => {
            const val = vals[idx];
            newObj[col] = !isNaN(Number(val)) ? Number(val) : val;
          });

          setSqlDb((prev) => ({
            ...prev,
            [tableName]: [...(prev[tableName] || []), newObj],
          }));

          setSqlResult({
            columns: ["Status", "Affected Table", "Inserted Record"],
            rows: [["Query OK, 1 row inserted", tableName, JSON.stringify(newObj)]],
            rowCount: 1,
            timeMs: parseFloat((performance.now() - startTime).toFixed(2)),
          });
          setCompletedGames((prev) => ({ ...prev, "cs-sql": true }));
        } else {
          throw new Error("Syntax Error in INSERT statement. Required format: INSERT INTO table (col1, col2) VALUES (val1, val2)");
        }
      } else if (upperQ.startsWith("UPDATE")) {
        const match = q.match(/UPDATE\s+(\w+)\s+SET\s+(.*?)\s+WHERE\s+(.*)/i);
        if (match) {
          const tableName = match[1].toLowerCase() as "students" | "marks" | "departments";
          const [setCol, setValRaw] = match[2].split("=").map((s) => s.trim());
          const setVal = setValRaw.replace(/^['"]|['"]$/g, "");
          const [whereCol, whereValRaw] = match[3].split("=").map((s) => s.trim());
          const whereVal = whereValRaw.replace(/^['"]|['"]$/g, "");

          let updatedCount = 0;
          setSqlDb((prev) => {
            const list = (prev[tableName] || []).map((item: any) => {
              if (String(item[whereCol]) === whereVal) {
                updatedCount++;
                return { ...item, [setCol]: setVal };
              }
              return item;
            });
            return { ...prev, [tableName]: list };
          });

          setSqlResult({
            columns: ["Status", "Table", "Updated Rows"],
            rows: [["Query OK", tableName, `${updatedCount} row(s) updated`]],
            rowCount: updatedCount,
            timeMs: parseFloat((performance.now() - startTime).toFixed(2)),
          });
          setCompletedGames((prev) => ({ ...prev, "cs-sql": true }));
        } else {
          throw new Error("Syntax Error in UPDATE statement. Required format: UPDATE table SET col = val WHERE col = val");
        }
      } else {
        throw new Error("Supported SQL statements in this interactive practical: SELECT, INSERT INTO, UPDATE");
      }
    } catch (err: any) {
      setSqlError(err.message || String(err));
      setSqlResult(null);
    }
  };

  // Auto calculate T if user changes P, V, n or vice versa with PV = nRT (R = 0.0821)
  const R_CONST = 0.0821;
  const calculatedT = Math.round((gasP * gasV) / (gasN * R_CONST));

  // Canvas ref for animated gas particles
  const gasCanvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (selectedGameId !== "phy-gas-law") return;
    const canvas = gasCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    const numParticles = Math.min(Math.round(gasN * 25), 100);
    const speedFactor = Math.sqrt(gasT / 300) * (gasSparked ? 2.5 : 1.0);

    const particles = Array.from({ length: numParticles }, () => ({
      x: Math.random() * (canvas.width - 20) + 10,
      y: Math.random() * (canvas.height - 20) + 10,
      vx: (Math.random() - 0.5) * 4 * speedFactor,
      vy: (Math.random() - 0.5) * 4 * speedFactor,
      color: gasSparked ? "#EF4444" : "#2563EB",
    }));

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw container boundary based on volume
      const containerHeight = Math.max(100, Math.min(220, gasV * 22));
      const topY = canvas.height - containerHeight;

      // Container background
      ctx.fillStyle = gasSparked ? "rgba(239, 68, 68, 0.08)" : "rgba(37, 99, 235, 0.05)";
      ctx.fillRect(10, topY, canvas.width - 20, containerHeight);

      // Piston top
      ctx.fillStyle = "#4B5563";
      ctx.fillRect(5, topY - 10, canvas.width - 10, 10);

      // Piston handle
      ctx.fillStyle = "#9CA3AF";
      ctx.fillRect(canvas.width / 2 - 8, 10, 16, topY - 20);

      // Draw particles
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x <= 15 || p.x >= canvas.width - 15) p.vx *= -1;
        if (p.y <= topY + 5 || p.y >= canvas.height - 10) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, gasSparked ? 4.5 : 3.5, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = gasSparked ? 10 : 4;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [selectedGameId, gasP, gasV, gasN, gasT, gasSparked]);

  const handleTriggerGasReaction = () => {
    setGasSparked(true);
    if (gasP > 3.5) {
      setGasReactionBurst(true);
    }
    setTimeout(() => setGasSparked(false), 2500);
  };

  // Physics Game 2 State: Javelin Throw Projectile Motion
  const javelinCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // Math with release height h0
  const projRad = (projAngle * Math.PI) / 180;
  const v0x = projVelocity * Math.cos(projRad);
  const v0y = projVelocity * Math.sin(projRad);
  // Time of flight T = (v0y + sqrt(v0y^2 + 2*g*h0)) / g
  const flightTimeVal = (v0y + Math.sqrt(v0y ** 2 + 2 * projGravity * projHeight)) / projGravity;
  const projRangeVal = v0x * flightTimeVal;
  const projMaxHeightVal = projHeight + (v0y ** 2) / (2 * projGravity);

  const projRange = projRangeVal.toFixed(1);
  const projMaxHeight = projMaxHeightVal.toFixed(1);
  const projFlightTime = flightTimeVal.toFixed(1);
  const projHit = Math.abs(projRangeVal - projTargetDist) <= 8;

  // Javelin Animation Canvas Effect
  useEffect(() => {
    if (selectedGameId !== "phy-projectile") return;
    const canvas = javelinCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let t = 0;
    const g = projGravity;
    const h0 = projHeight;
    const v0 = projVelocity;
    const theta = (projAngle * Math.PI) / 180;
    const vx = v0 * Math.cos(theta);
    const vy0 = v0 * Math.sin(theta);
    const totalT = (vy0 + Math.sqrt(vy0 ** 2 + 2 * g * h0)) / g;

    // Determine scale: max range or 120m mapped to canvas width
    const maxDistanceMeters = Math.max(120, projRangeVal * 1.15);
    const scaleX = (canvas.width - 90) / maxDistanceMeters; // px per meter
    const scaleY = (canvas.height - 70) / Math.max(25, projMaxHeightVal * 1.25); // px per meter

    const groundY = canvas.height - 35;
    const originX = 55;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Sky background
      const skyGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
      skyGrad.addColorStop(0, "#0F172A");
      skyGrad.addColorStop(1, "#1E293B");
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Stadium field ground
      ctx.fillStyle = "#10B981";
      ctx.fillRect(0, groundY, canvas.width, canvas.height - groundY);

      // White yard lines on field
      ctx.strokeStyle = "rgba(255,255,255,0.3)";
      ctx.fillStyle = "rgba(255,255,255,0.7)";
      ctx.font = "9px sans-serif";
      for (let m = 0; m <= maxDistanceMeters; m += 20) {
        const mx = originX + m * scaleX;
        ctx.beginPath();
        ctx.moveTo(mx, groundY);
        ctx.lineTo(mx, groundY + 6);
        ctx.stroke();
        ctx.fillText(`${m}m`, mx - 8, groundY + 18);
      }

      // Target Marker Flag
      const targetPx = originX + projTargetDist * scaleX;
      ctx.fillStyle = "#F59E0B";
      ctx.beginPath();
      ctx.arc(targetPx, groundY, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#F59E0B";
      ctx.font = "bold 9px font-mono";
      ctx.fillText(`TARGET ${projTargetDist}m 🎯`, targetPx - 24, groundY - 10);

      // Athlete Release Position & Elevated Platform (if h0 elevated)
      const athletePxY = groundY - h0 * scaleY;

      if (h0 > 2.0) {
        ctx.fillStyle = "#334155";
        ctx.fillRect(originX - 16, athletePxY + 24, 32, groundY - (athletePxY + 24));
        ctx.strokeStyle = "#64748B";
        ctx.strokeRect(originX - 16, athletePxY + 24, 32, groundY - (athletePxY + 24));
      }

      // Stick-figure Man Athlete throwing javelin
      ctx.strokeStyle = "#FFFFFF";
      ctx.lineWidth = 3;
      ctx.beginPath();
      // Head
      ctx.arc(originX - 6, athletePxY - 18, 5, 0, Math.PI * 2);
      // Spine
      ctx.moveTo(originX - 6, athletePxY - 13);
      ctx.lineTo(originX - 6, athletePxY + 8);
      // Legs (athletic stance)
      ctx.lineTo(originX - 14, athletePxY + 24);
      ctx.moveTo(originX - 6, athletePxY + 8);
      ctx.lineTo(originX + 2, athletePxY + 24);
      // Front throwing arm
      ctx.moveTo(originX - 6, athletePxY - 8);
      const armLength = 14;
      const throwPhase = projThrowing ? Math.min(1, t / (totalT * 0.3)) : 0;
      const currentArmAngle = theta - (1 - throwPhase) * 0.4;
      const handX = originX - 6 + Math.cos(currentArmAngle) * armLength;
      const handY = athletePxY - 8 - Math.sin(currentArmAngle) * armLength;
      ctx.lineTo(handX, handY);
      ctx.stroke();

      // Release Height Ruler & Text Label
      ctx.strokeStyle = "#2563EB";
      ctx.lineWidth = 1.5;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(originX - 24, groundY);
      ctx.lineTo(originX - 24, athletePxY);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = "#3B82F6";
      ctx.font = "bold 10px font-mono";
      ctx.fillText(`h₀=${h0}m`, originX - 50, (groundY + athletePxY) / 2 + 3);

      // Parabolic Trajectory Path (Dotted Arc)
      ctx.strokeStyle = "rgba(124, 108, 247, 0.45)";
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      const steps = 60;
      for (let s = 0; s <= steps; s++) {
        const stepT = (totalT * s) / steps;
        const xM = vx * stepT;
        const yM = h0 + vy0 * stepT - 0.5 * g * stepT * stepT;
        const px = originX + xM * scaleX;
        const py = groundY - yM * scaleY;
        if (s === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      // Peak Height Marker Dot & Label
      const tPeak = vy0 / g;
      if (tPeak > 0 && tPeak < totalT) {
        const peakXM = vx * tPeak;
        const peakPxX = originX + peakXM * scaleX;
        const peakPxY = groundY - projMaxHeightVal * scaleY;
        ctx.fillStyle = "#3B82F6";
        ctx.beginPath();
        ctx.arc(peakPxX, peakPxY, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = "bold 9px sans-serif";
        ctx.fillText(`Peak: ${projMaxHeight}m`, peakPxX - 25, peakPxY - 8);
      }

      // Current Animated Javelin Position
      let currentT = projThrowing ? t : totalT; // show landed spear when idle
      if (currentT > totalT) currentT = totalT;

      const currXM = vx * currentT;
      const currYM = Math.max(0, h0 + vy0 * currentT - 0.5 * g * currentT * currentT);
      const javPxX = originX + currXM * scaleX;
      const javPxY = groundY - currYM * scaleY;

      // Javelin angle based on velocity vector
      const currVy = vy0 - g * currentT;
      const javAngle = Math.atan2(-currVy * scaleY, vx * scaleX);

      // Render Javelin Spear
      const javLen = 30;
      ctx.save();
      ctx.translate(javPxX, javPxY);
      ctx.rotate(javAngle);

      // Shaft
      ctx.strokeStyle = "#F59E0B";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-javLen / 2, 0);
      ctx.lineTo(javLen / 2, 0);
      ctx.stroke();

      // Sharp Red Tip
      ctx.fillStyle = "#EF4444";
      ctx.beginPath();
      ctx.moveTo(javLen / 2, 0);
      ctx.lineTo(javLen / 2 - 6, -3);
      ctx.lineTo(javLen / 2 - 6, 3);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Range Marker Flag at Landing Point
      const landPxX = originX + projRangeVal * scaleX;
      ctx.fillStyle = "#10B981";
      ctx.fillRect(landPxX - 1, groundY - 26, 3, 26);
      ctx.beginPath();
      ctx.moveTo(landPxX + 2, groundY - 26);
      ctx.lineTo(landPxX + 20, groundY - 19);
      ctx.lineTo(landPxX + 2, groundY - 12);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "#10B981";
      ctx.font = "bold 11px font-mono";
      ctx.fillText(`Range: ${projRange}m`, landPxX - 25, groundY - 30);

      if (projThrowing) {
        t += 0.035;
        if (t <= totalT + 0.05) {
          animId = requestAnimationFrame(render);
        } else {
          setProjThrowing(false);
        }
      }
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [selectedGameId, projAngle, projVelocity, projHeight, projThrowing, projRangeVal, projMaxHeightVal, projGravity, projTargetDist]);

  // Canvas Refs for all practical simulations
  const ohmsCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const pendulumCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const opticsCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const orbCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const titrationCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const collisionCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const bohrCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const galvanicCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const balancingCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const flameCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // Physics Game 3: Ohm's Law Rectangular Loop Circuit Animation
  useEffect(() => {
    if (selectedGameId !== "phy-ohms-law") return;
    const canvas = ohmsCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let chargeOffset = 0;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#0F172A";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const left = 100, right = 540, top = 50, bottom = 200;
      const currentI = parseFloat(ohmI);

      // Rectangular Wire Loop
      ctx.strokeStyle = ohmFuseBlown ? "#EF4444" : "#38BDF8";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.strokeRect(left, top, right - left, bottom - top);

      // Battery on Left wire (100, 125)
      ctx.fillStyle = "#0F172A";
      ctx.fillRect(left - 8, top + 45, 16, 60);
      ctx.fillStyle = "#3B82F6";
      ctx.fillRect(left - 18, top + 52, 36, 12);
      ctx.fillStyle = "#EF4444";
      ctx.font = "bold 11px font-mono";
      ctx.fillText("+", left + 22, top + 58);
      ctx.fillStyle = "#38BDF8";
      ctx.fillText("-", left + 22, top + 96);
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "bold 10px font-mono";
      ctx.fillText(`${ohmV}V`, left - 14, top + 85);

      // Resistor on Right wire (540, 125)
      ctx.fillStyle = "#0F172A";
      ctx.fillRect(right - 8, top + 45, 16, 60);
      ctx.strokeStyle = "#10B981";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(right, top + 45);
      ctx.lineTo(right - 10, top + 55);
      ctx.lineTo(right + 10, top + 65);
      ctx.lineTo(right - 10, top + 75);
      ctx.lineTo(right + 10, top + 85);
      ctx.lineTo(right - 10, top + 95);
      ctx.lineTo(right, top + 105);
      ctx.stroke();
      ctx.fillStyle = "#10B981";
      ctx.font = "bold 10px font-mono";
      ctx.fillText(`${ohmR}Ω`, right + 15, top + 78);

      // Light Bulb on Top wire (320, 50)
      ctx.fillStyle = "#0F172A";
      ctx.fillRect(290, top - 8, 60, 16);
      const bulbGlow = Math.min(1.0, currentI / 4.0);
      if (!ohmFuseBlown && currentI > 0) {
        const grad = ctx.createRadialGradient(320, top, 4, 320, top, 25 + bulbGlow * 15);
        grad.addColorStop(0, `rgba(251, 191, 36, ${0.4 + bulbGlow * 0.6})`);
        grad.addColorStop(1, "rgba(251, 191, 36, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(320, top, 30 + bulbGlow * 15, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = ohmFuseBlown ? "#EF4444" : "#F59E0B";
      ctx.beginPath();
      ctx.arc(320, top, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#FFFFFF";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Ammeter on Bottom wire (320, 200)
      ctx.fillStyle = "#0F172A";
      ctx.fillRect(290, bottom - 8, 60, 16);
      ctx.fillStyle = "#1E293B";
      ctx.strokeStyle = "#2563EB";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(320, bottom, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#3B82F6";
      ctx.font = "bold 9px font-mono";
      ctx.fillText(`${ohmI}A`, 306, bottom + 4);

      if (ohmFuseBlown) {
        ctx.fillStyle = "#EF4444";
        ctx.font = "bold 12px sans-serif";
        ctx.fillText("⚠️ FUSE BLOWN! Current > 5.0A", 210, 130);
      } else {
        // Moving Charge Dots around rectangular loop
        chargeOffset = (chargeOffset + currentI * 1.2) % 40;
        ctx.fillStyle = "#FACC15";
        const w = right - left; // 440
        const h = bottom - top; // 150
        const totalLen = 2 * (w + h); // 1180

        for (let pos = chargeOffset; pos < totalLen; pos += 40) {
          let px = 0, py = 0;
          if (pos < w) { px = left + pos; py = top; }
          else if (pos < w + h) { px = right; py = top + (pos - w); }
          else if (pos < 2 * w + h) { px = right - (pos - (w + h)); py = bottom; }
          else { px = left; py = bottom - (pos - (2 * w + h)); }

          ctx.beginPath();
          ctx.arc(px, py, 3.5, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = "#38BDF8";
        ctx.font = "bold 10px font-mono";
        ctx.fillText("Current Flow (I) ➔", 210, top - 15);
        ctx.fillText("Electron Flow ", 210, bottom + 25);
      }

      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [selectedGameId, ohmV, ohmR, ohmI, ohmFuseBlown]);

  // Physics Game 4: Pendulum Energy Conservation
  useEffect(() => {
    if (selectedGameId !== "phy-pendulum") return;
    const canvas = pendulumCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let t = 0;
    const pivotX = 240;
    const pivotY = 30;
    const lengthPx = pendLength * 55;
    const initialRad = (pendAngle * Math.PI) / 180;
    const omega = Math.sqrt(9.8 / pendLength);

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#0F172A";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const theta = initialRad * Math.cos(omega * t);
      const bobX = pivotX + lengthPx * Math.sin(theta);
      const bobY = pivotY + lengthPx * Math.cos(theta);

      // Support
      ctx.fillStyle = "#475569";
      ctx.fillRect(pivotX - 50, pivotY - 10, 100, 10);

      // String
      ctx.strokeStyle = "#94A3B8";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(pivotX, pivotY);
      ctx.lineTo(bobX, bobY);
      ctx.stroke();

      // Metallic Bob
      const grad = ctx.createRadialGradient(bobX - 3, bobY - 3, 2, bobX, bobY, 14);
      grad.addColorStop(0, "#2563EB");
      grad.addColorStop(1, "#1D4ED8");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(bobX, bobY, 14, 0, Math.PI * 2);
      ctx.fill();

      // Energy Bar Gauges
      const height = pendLength * (1 - Math.cos(theta));
      const maxH = pendLength * (1 - Math.cos(initialRad));
      const pe = 9.8 * height;
      const totalE = Math.max(0.01, 9.8 * maxH);
      const ke = Math.max(0, totalE - pe);

      ctx.fillStyle = "#1E293B";
      ctx.fillRect(410, 30, 200, 190);
      ctx.strokeStyle = "#334155";
      ctx.strokeRect(410, 30, 200, 190);

      ctx.fillStyle = "#FFFFFF";
      ctx.font = "bold 11px sans-serif";
      ctx.fillText("Energy Conservation Bar", 435, 52);

      const maxBarH = 110;
      const peBarH = (pe / totalE) * maxBarH;
      const keBarH = (ke / totalE) * maxBarH;

      ctx.fillStyle = "#10B981";
      ctx.fillRect(445, 180 - peBarH, 35, peBarH);
      ctx.font = "bold 9px font-mono";
      ctx.fillText("PE", 456, 198);

      ctx.fillStyle = "#3B82F6";
      ctx.fillRect(505, 180 - keBarH, 35, keBarH);
      ctx.fillText("KE", 516, 198);

      ctx.strokeStyle = "#A78BFA";
      ctx.lineWidth = 2;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(435, 180 - maxBarH);
      ctx.lineTo(555, 180 - maxBarH);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = "#A78BFA";
      ctx.fillText("E_tot", 560, 183 - maxBarH);

      t += 0.03;
      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [selectedGameId, pendLength, pendAngle]);

  // Physics Game 5: Optics Ray Tracer (Lenses & Mirrors)
  useEffect(() => {
    if (selectedGameId !== "phy-optics") return;
    const canvas = opticsCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#0F172A";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const centerX = 320;
      const centerY = 125;
      const scale = 5.2;
      const fVal = opticsF;
      const doVal = opticsDo;
      const objHeightPx = 42;

      // Principal Axis
      ctx.strokeStyle = "rgba(255,255,255,0.25)";
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(15, centerY);
      ctx.lineTo(canvas.width - 15, centerY);
      ctx.stroke();
      ctx.setLineDash([]);

      const isMirror = opticsType.includes("mirror");
      const isConcaveMirror = opticsType === "concave-mirror";
      const isConvexMirror = opticsType === "convex-mirror";
      const isConvexLens = opticsType === "convex-lens";
      const isConcaveLens = opticsType === "concave-lens";

      // Signed focal length
      let focalSigned = fVal;
      if (isConcaveLens || isConvexMirror) {
        focalSigned = -fVal;
      }

      // Optical Component Drawing at Center
      if (isConvexLens) {
        // Biconvex Lens
        ctx.fillStyle = "rgba(59, 130, 246, 0.25)";
        ctx.strokeStyle = "#60A5FA";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(centerX, centerY, 14, 80, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#60A5FA";
        ctx.beginPath();
        ctx.moveTo(centerX, centerY - 82);
        ctx.lineTo(centerX - 6, centerY - 72);
        ctx.lineTo(centerX + 6, centerY - 72);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(centerX, centerY + 82);
        ctx.lineTo(centerX - 6, centerY + 72);
        ctx.lineTo(centerX + 6, centerY + 72);
        ctx.fill();
      } else if (isConcaveLens) {
        // Biconcave Lens
        ctx.fillStyle = "rgba(168, 85, 247, 0.25)";
        ctx.strokeStyle = "#C084FC";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(centerX - 16, centerY - 80);
        ctx.lineTo(centerX + 16, centerY - 80);
        ctx.quadraticCurveTo(centerX + 4, centerY, centerX + 16, centerY + 80);
        ctx.lineTo(centerX - 16, centerY + 80);
        ctx.quadraticCurveTo(centerX - 4, centerY, centerX - 16, centerY - 80);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else if (isConcaveMirror) {
        // Concave Mirror (')' facing left object)
        ctx.strokeStyle = "#38BDF8";
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(centerX + 80, centerY, 95, Math.PI - 0.9, Math.PI + 0.9);
        ctx.stroke();

        // Hatch marks on back (right side)
        ctx.strokeStyle = "rgba(148, 163, 184, 0.5)";
        ctx.lineWidth = 1.5;
        for (let y = centerY - 75; y <= centerY + 75; y += 12) {
          ctx.beginPath();
          ctx.moveTo(centerX + 2, y);
          ctx.lineTo(centerX + 12, y - 6);
          ctx.stroke();
        }
      } else if (isConvexMirror) {
        // Convex Mirror ('(' bulging towards left object)
        ctx.strokeStyle = "#F43F5E";
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(centerX - 80, centerY, 95, -0.9, 0.9);
        ctx.stroke();

        // Hatch marks on back (right side)
        ctx.strokeStyle = "rgba(148, 163, 184, 0.5)";
        ctx.lineWidth = 1.5;
        for (let y = centerY - 75; y <= centerY + 75; y += 12) {
          ctx.beginPath();
          ctx.moveTo(centerX - 2, y);
          ctx.lineTo(centerX + 8, y - 6);
          ctx.stroke();
        }
      }

      // Draw Focal Points and Labels
      ctx.fillStyle = "#F59E0B";
      ctx.font = "bold 9px font-mono";

      if (!isMirror) {
        const f1Px = centerX - fVal * scale;
        const f21Px = centerX - 2 * fVal * scale;
        const f2Px = centerX + fVal * scale;
        const f22Px = centerX + 2 * fVal * scale;

        [f1Px, f21Px, f2Px, f22Px].forEach((px) => {
          if (px > 20 && px < canvas.width - 20) {
            ctx.beginPath();
            ctx.arc(px, centerY, 3.5, 0, Math.PI * 2);
            ctx.fill();
          }
        });
        ctx.fillText("F₁", f1Px - 5, centerY + 15);
        ctx.fillText("2F₁", f21Px - 8, centerY + 15);
        ctx.fillText("F₂", f2Px - 5, centerY + 15);
        ctx.fillText("2F₂", f22Px - 8, centerY + 15);
      } else if (isConcaveMirror) {
        const fPx = centerX - fVal * scale;
        const cPx = centerX - 2 * fVal * scale;
        [fPx, cPx].forEach((px) => {
          if (px > 20 && px < canvas.width - 20) {
            ctx.beginPath();
            ctx.arc(px, centerY, 3.5, 0, Math.PI * 2);
            ctx.fill();
          }
        });
        ctx.fillText("F", fPx - 4, centerY + 15);
        ctx.fillText("C (2F)", cPx - 14, centerY + 15);
      } else if (isConvexMirror) {
        const fPx = centerX + fVal * scale;
        const cPx = centerX + 2 * fVal * scale;
        [fPx, cPx].forEach((px) => {
          if (px > 20 && px < canvas.width - 20) {
            ctx.beginPath();
            ctx.arc(px, centerY, 3.5, 0, Math.PI * 2);
            ctx.fill();
          }
        });
        ctx.fillText("F (Virt)", fPx - 16, centerY + 15);
        ctx.fillText("C", cPx - 4, centerY + 15);
      }

      // Draw Object Arrow
      const objPxX = centerX - doVal * scale;
      const objTipY = centerY - objHeightPx;

      ctx.strokeStyle = "#2563EB";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(objPxX, centerY);
      ctx.lineTo(objPxX, objTipY);
      ctx.stroke();

      ctx.fillStyle = "#2563EB";
      ctx.beginPath();
      ctx.moveTo(objPxX, objTipY - 6);
      ctx.lineTo(objPxX - 5, objTipY + 4);
      ctx.lineTo(objPxX + 5, objTipY + 4);
      ctx.closePath();
      ctx.fill();

      ctx.fillText(`Object (${doVal}cm)`, objPxX - 22, objTipY - 10);

      // Check if Object is at Focus
      const isAtFocus = doVal === focalSigned;

      if (isAtFocus) {
        ctx.strokeStyle = "#EF4444";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(objPxX, objTipY);
        ctx.lineTo(centerX, objTipY);
        ctx.lineTo(10, centerY + (centerX - 10) * (objHeightPx / (fVal * scale)));
        ctx.stroke();

        ctx.fillStyle = "#EF4444";
        ctx.font = "bold 11px sans-serif";
        ctx.fillText("Rays emerge parallel ➔ Image at ∞", 380, 30);
      } else {
        const diVal = (focalSigned * doVal) / (doVal - focalSigned);
        const magVal = -diVal / doVal;
        const imgHeightPx = magVal * objHeightPx;
        const imgTipY = centerY + imgHeightPx;

        let imgPxX = centerX + diVal * scale;
        if (isMirror) {
          imgPxX = centerX - diVal * scale;
        }

        const isReal = isMirror ? diVal > 0 : diVal > 0;
        const isVirtual = !isReal;

        // Ray 1: Parallel Ray (Red)
        ctx.strokeStyle = "#EF4444";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(objPxX, objTipY);
        ctx.lineTo(centerX, objTipY);

        if (isConvexLens) {
          if (isReal) {
            ctx.lineTo(imgPxX, imgTipY);
          } else {
            ctx.lineTo(canvas.width - 20, objTipY + (canvas.width - 20 - centerX) * ((centerY - objTipY) / (fVal * scale)));
            ctx.stroke();
            ctx.setLineDash([4, 4]);
            ctx.strokeStyle = "#F59E0B";
            ctx.beginPath();
            ctx.moveTo(centerX, objTipY);
            ctx.lineTo(imgPxX, imgTipY);
          }
        } else if (isConcaveLens) {
          const f1Px = centerX - fVal * scale;
          const slope = (objTipY - centerY) / (centerX - f1Px);
          ctx.lineTo(canvas.width - 10, objTipY + slope * (canvas.width - 10 - centerX));
          ctx.stroke();
          ctx.setLineDash([4, 4]);
          ctx.strokeStyle = "#F59E0B";
          ctx.beginPath();
          ctx.moveTo(centerX, objTipY);
          ctx.lineTo(f1Px, centerY);
        } else if (isConcaveMirror) {
          if (isReal) {
            ctx.lineTo(imgPxX, imgTipY);
          } else {
            const fPx = centerX - fVal * scale;
            ctx.lineTo(fPx, centerY);
            ctx.stroke();
            ctx.setLineDash([4, 4]);
            ctx.strokeStyle = "#F59E0B";
            ctx.beginPath();
            ctx.moveTo(centerX, objTipY);
            ctx.lineTo(imgPxX, imgTipY);
          }
        } else if (isConvexMirror) {
          const fPx = centerX + fVal * scale;
          const slope = (objTipY - centerY) / (centerX - fPx);
          ctx.lineTo(10, objTipY - slope * (centerX - 10));
          ctx.stroke();
          ctx.setLineDash([4, 4]);
          ctx.strokeStyle = "#F59E0B";
          ctx.beginPath();
          ctx.moveTo(centerX, objTipY);
          ctx.lineTo(fPx, centerY);
        }
        ctx.stroke();
        ctx.setLineDash([]);

        // Ray 2: Central / Pole Ray (Blue)
        ctx.strokeStyle = "#3B82F6";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(objPxX, objTipY);

        if (!isMirror) {
          const slope = (centerY - objTipY) / (centerX - objPxX);
          ctx.lineTo(canvas.width - 10, centerY + slope * (canvas.width - 10 - centerX));
          ctx.stroke();
          if (isVirtual) {
            ctx.setLineDash([4, 4]);
            ctx.strokeStyle = "#3B82F6";
            ctx.beginPath();
            ctx.moveTo(centerX, centerY);
            ctx.lineTo(imgPxX, imgTipY);
            ctx.stroke();
            ctx.setLineDash([]);
          }
        } else {
          ctx.lineTo(centerX, centerY);
          const slope = (centerY - objTipY) / (centerX - objPxX);
          ctx.lineTo(10, centerY + slope * (centerX - 10));
          ctx.stroke();

          if (isVirtual) {
            ctx.setLineDash([4, 4]);
            ctx.strokeStyle = "#3B82F6";
            ctx.beginPath();
            ctx.moveTo(centerX, centerY);
            ctx.lineTo(imgPxX, imgTipY);
            ctx.stroke();
            ctx.setLineDash([]);
          }
        }

        // Draw Image Arrow
        if (imgPxX > 10 && imgPxX < canvas.width - 10 && Math.abs(imgHeightPx) < 160) {
          ctx.strokeStyle = isVirtual ? "#F59E0B" : "#10B981";
          ctx.lineWidth = 3;
          if (isVirtual) ctx.setLineDash([5, 5]);
          ctx.beginPath();
          ctx.moveTo(imgPxX, centerY);
          ctx.lineTo(imgPxX, imgTipY);
          ctx.stroke();
          ctx.setLineDash([]);

          ctx.fillStyle = isVirtual ? "#F59E0B" : "#10B981";
          ctx.beginPath();
          const tipDirection = imgTipY > centerY ? 1 : -1;
          ctx.moveTo(imgPxX, imgTipY + tipDirection * 6);
          ctx.lineTo(imgPxX - 5, imgTipY - tipDirection * 4);
          ctx.lineTo(imgPxX + 5, imgTipY - tipDirection * 4);
          ctx.closePath();
          ctx.fill();

          ctx.font = "bold 9px font-mono";
          ctx.fillText(
            `${isVirtual ? "Virtual" : "Real"} Img (${Math.abs(Math.round(diVal))}cm)`,
            imgPxX - 25,
            imgTipY + tipDirection * 15
          );
        }
      }
    };

    render();
  }, [selectedGameId, opticsType, opticsF, opticsDo]);

  // Physics Game 6: Orbital Gravity Well
  useEffect(() => {
    if (selectedGameId !== "phy-gravity") return;
    const canvas = orbCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let angle = 0;
    const centerX = 320;
    const centerY = 130;
    const orbitR = orbRadius * 0.7;
    const omega = 0.015 * Math.sqrt(orbStarMass / 100);
    const trail: { x: number; y: number }[] = [];

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#0F172A";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const starGrad = ctx.createRadialGradient(centerX, centerY, 5, centerX, centerY, 30);
      starGrad.addColorStop(0, "#FBBF24");
      starGrad.addColorStop(1, "rgba(245, 158, 11, 0)");
      ctx.fillStyle = starGrad;
      ctx.beginPath();
      ctx.arc(centerX, centerY, 30, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#F59E0B";
      ctx.beginPath();
      ctx.arc(centerX, centerY, 14, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "rgba(255,255,255,0.15)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(centerX, centerY, orbitR, 0, Math.PI * 2);
      ctx.stroke();

      const px = centerX + orbitR * Math.cos(angle);
      const py = centerY + orbitR * Math.sin(angle);

      trail.push({ x: px, y: py });
      if (trail.length > 35) trail.shift();

      ctx.strokeStyle = "rgba(59, 130, 246, 0.4)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      trail.forEach((p, i) => {
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      });
      ctx.stroke();

      ctx.fillStyle = "#3B82F6";
      ctx.beginPath();
      ctx.arc(px, py, 7, 0, Math.PI * 2);
      ctx.fill();

      // Velocity Vector (Green)
      const vx = -Math.sin(angle) * 28;
      const vy = Math.cos(angle) * 28;
      ctx.strokeStyle = "#10B981";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px + vx, py + vy);
      ctx.stroke();

      // Gravity Vector (Red)
      const fx = (centerX - px) * 0.2;
      const fy = (centerY - py) * 0.2;
      ctx.strokeStyle = "#EF4444";
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px + fx, py + fy);
      ctx.stroke();

      angle += omega;
      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [selectedGameId, orbStarMass, orbRadius]);

  // Chemistry Game 1: Acid-Base Titration
  useEffect(() => {
    if (selectedGameId !== "che-titration") return;
    const canvas = titrationCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let dropY = 85;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#0F172A";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Buret
      ctx.fillStyle = "rgba(255,255,255,0.15)";
      ctx.fillRect(300, 15, 40, 75);
      ctx.strokeStyle = "#64748B";
      ctx.strokeRect(300, 15, 40, 75);

      const buretFill = Math.max(5, 70 - titrantDrops * 1.2);
      ctx.fillStyle = "rgba(59, 130, 246, 0.6)";
      ctx.fillRect(303, 15 + (70 - buretFill), 34, buretFill);

      ctx.fillStyle = "#334155";
      ctx.fillRect(315, 90, 10, 12);

      // Erlenmeyer Flask
      ctx.strokeStyle = "#94A3B8";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(310, 102);
      ctx.lineTo(260, 210);
      ctx.lineTo(380, 210);
      ctx.lineTo(330, 102);
      ctx.closePath();
      ctx.stroke();

      let solutionColor = "rgba(226, 232, 240, 0.35)";
      if (titrantDrops >= 20 && titrantDrops < 23) solutionColor = "rgba(244, 114, 182, 0.4)";
      if (titrantDrops >= 23) solutionColor = "rgba(236, 72, 153, 0.85)";

      ctx.fillStyle = solutionColor;
      ctx.beginPath();
      ctx.moveTo(280, 160);
      ctx.lineTo(262, 208);
      ctx.lineTo(378, 208);
      ctx.lineTo(360, 160);
      ctx.closePath();
      ctx.fill();

      dropY += 3;
      if (dropY > 160) dropY = 102;

      ctx.fillStyle = "#3B82F6";
      ctx.beginPath();
      ctx.arc(320, dropY, 3.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = isNeutralized ? "#10B981" : "#A78BFA";
      ctx.font = "bold 12px font-mono";
      ctx.fillText(`pH = ${calcPH} ${isNeutralized ? "(ENDPOINT REACHED! 🎯)" : ""}`, 410, 140);

      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [selectedGameId, titrantDrops, calcPH, isNeutralized]);

  // Chemistry Game 2: Collision Rates
  useEffect(() => {
    if (selectedGameId !== "che-collision") return;
    const canvas = collisionCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    const speed = (chemTemp / 35) * (chemCatalyst ? 1.4 : 1.0);
    const count = Math.min(26, Math.round(chemConc * 7));

    const mols = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * 520 + 50,
      y: Math.random() * 160 + 40,
      vx: (Math.random() - 0.5) * 3 * speed,
      vy: (Math.random() - 0.5) * 3 * speed,
      type: i % 2 === 0 ? "A" : "B",
    }));

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#0F172A";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.strokeStyle = "#334155";
      ctx.lineWidth = 2;
      ctx.strokeRect(30, 20, 580, 200);

      mols.forEach((m) => {
        m.x += m.vx;
        m.y += m.vy;
        if (m.x <= 40 || m.x >= 590) m.vx *= -1;
        if (m.y <= 30 || m.y >= 210) m.vy *= -1;

        ctx.fillStyle = m.type === "A" ? "#EF4444" : "#3B82F6";
        ctx.beginPath();
        ctx.arc(m.x, m.y, 6, 0, Math.PI * 2);
        ctx.fill();
      });

      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [selectedGameId, chemConc, chemTemp, chemCatalyst]);

  // Chemistry Game 3: Bohr Model
  useEffect(() => {
    if (selectedGameId !== "che-bohr-atom") return;
    const canvas = bohrCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let angle = 0;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#0F172A";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const cx = 320;
      const cy = 120;

      // Nucleus (Protons + Neutrons clustered)
      const totalNucleons = protons + neutrons;
      const nucleonRadius = Math.max(3.2, 5.5 - totalNucleons * 0.08);

      for (let i = 0; i < totalNucleons; i++) {
        const isProton = (i % 2 === 0 && Math.floor(i / 2) < protons) || (i >= 2 * neutrons);
        const phi = i * 2.39996; // Golden ratio packing
        const r = Math.sqrt(i + 1) * (nucleonRadius * 1.35);
        const nx = cx + r * Math.cos(phi);
        const ny = cy + r * Math.sin(phi);

        ctx.fillStyle = isProton ? "#EF4444" : "#64748B"; // Red = Proton, Slate = Neutron
        ctx.beginPath();
        ctx.arc(nx, ny, nucleonRadius, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "rgba(0, 0, 0, 0.4)";
        ctx.lineWidth = 0.8;
        ctx.stroke();

        if (isProton && nucleonRadius >= 4) {
          ctx.strokeStyle = "#FFFFFF";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(nx - 2, ny);
          ctx.lineTo(nx + 2, ny);
          ctx.moveTo(nx, ny - 2);
          ctx.lineTo(nx, ny + 2);
          ctx.stroke();
        }
      }

      // Electron Shells
      const shellRadii = [38, 68, 98, 125];
      const eCounts = [
        Math.min(2, electrons),
        Math.min(8, Math.max(0, electrons - 2)),
        Math.min(8, Math.max(0, electrons - 10)),
        Math.min(2, Math.max(0, electrons - 18)),
      ];

      shellRadii.forEach((r, idx) => {
        const count = eCounts[idx];
        if (count <= 0 && idx > 0 && eCounts.slice(idx).every((c) => c === 0)) return;

        ctx.strokeStyle = "rgba(255, 255, 255, 0.18)";
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        for (let e = 0; e < count; e++) {
          const eAngle = angle * (idx % 2 === 0 ? 1 : -1) + (e * 2 * Math.PI) / count;
          const ex = cx + r * Math.cos(eAngle);
          const ey = cy + r * Math.sin(eAngle);

          ctx.fillStyle = "rgba(56, 189, 248, 0.25)";
          ctx.beginPath();
          ctx.arc(ex, ey, 7, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = "#38BDF8";
          ctx.beginPath();
          ctx.arc(ex, ey, 4.5, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = "#FFFFFF";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(ex - 2, ey);
          ctx.lineTo(ex + 2, ey);
          ctx.stroke();
        }
      });

      ctx.fillStyle = "#FFFFFF";
      ctx.font = "bold 13px sans-serif";
      ctx.fillText(`${getElementName(protons)} (${getElementSymbol(protons)})`, cx - 50, 22);

      angle += 0.02;
      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [selectedGameId, protons, neutrons, electrons]);

  // Chemistry Game 4: Galvanic Cell
  useEffect(() => {
    if (selectedGameId !== "che-galvanic") return;
    const canvas = galvanicCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let eOffset = 0;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#0F172A";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.strokeStyle = "#64748B";
      ctx.lineWidth = 2;
      ctx.strokeRect(120, 110, 110, 120);
      ctx.strokeRect(410, 110, 110, 120);

      ctx.fillStyle = "rgba(148, 163, 184, 0.3)";
      ctx.fillRect(122, 140, 106, 88);
      ctx.fillStyle = "rgba(59, 130, 246, 0.4)";
      ctx.fillRect(412, 140, 106, 88);

      ctx.fillStyle = "#94A3B8";
      ctx.fillRect(165, 80, 20, 110);
      ctx.fillStyle = "#F59E0B";
      ctx.fillRect(455, 80, 20, 110);

      if (saltBridgeIn) {
        ctx.strokeStyle = "rgba(255,255,255,0.4)";
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.moveTo(200, 150);
        ctx.lineTo(200, 95);
        ctx.lineTo(440, 95);
        ctx.lineTo(440, 150);
        ctx.stroke();
      }

      ctx.strokeStyle = "#FACC15";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(175, 80);
      ctx.lineTo(175, 45);
      ctx.lineTo(465, 45);
      ctx.lineTo(465, 80);
      ctx.stroke();

      ctx.fillStyle = "#1E293B";
      ctx.fillRect(285, 25, 70, 36);
      ctx.strokeStyle = "#2563EB";
      ctx.strokeRect(285, 25, 70, 36);
      ctx.fillStyle = "#10B981";
      ctx.font = "bold 11px font-mono";
      ctx.fillText(`${cellE0}`, 292, 47);

      if (saltBridgeIn) {
        eOffset = (eOffset + 1.5) % 30;
        ctx.fillStyle = "#FACC15";
        for (let x = 175 + eOffset; x < 465; x += 30) {
          ctx.beginPath();
          ctx.arc(x, 45, 3, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [selectedGameId, anodeMetal, cathodeMetal, saltBridgeIn, cellE0]);

  // Chemistry Game 5: Equation Balancing Scale
  useEffect(() => {
    if (selectedGameId !== "che-balancing") return;
    const canvas = balancingCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#0F172A";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const cx = 320;
      const cy = 170;

      ctx.fillStyle = "#64748B";
      ctx.beginPath();
      ctx.moveTo(cx, cy - 35);
      ctx.lineTo(cx - 20, cy);
      ctx.lineTo(cx + 20, cy);
      ctx.closePath();
      ctx.fill();

      const tilt = eqSuccess ? 0 : 0.08;
      ctx.save();
      ctx.translate(cx, cy - 35);
      ctx.rotate(tilt);

      ctx.strokeStyle = eqSuccess ? "#10B981" : "#2563EB";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(-170, 0);
      ctx.lineTo(170, 0);
      ctx.stroke();

      ctx.fillStyle = "#334155";
      ctx.fillRect(-200, 0, 60, 10);
      ctx.fillRect(140, 0, 60, 10);

      ctx.restore();

      ctx.fillStyle = eqSuccess ? "#10B981" : "#A78BFA";
      ctx.font = "bold 13px sans-serif";
      ctx.fillText(eqSuccess ? "BALANCED! MASS CONSERVED ⚖️" : "UNBALANCED ATOMS", cx - 85, 35);
    };

    render();
  }, [selectedGameId, eqCoeffs, eqSuccess, eqLevel]);

  // Chemistry Game 6: Flame Test Emission
  useEffect(() => {
    if (selectedGameId !== "che-flame-test") return;
    const canvas = flameCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let flick = 0;
    const saltInfo = flameData[selectedFlameSalt] || flameData.Na;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#0F172A";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = "#475569";
      ctx.fillRect(290, 200, 60, 30);
      ctx.fillRect(310, 140, 20, 60);

      const flameH = 85 + Math.sin(flick) * 6;
      const flameGrad = ctx.createRadialGradient(320, 140 - flameH / 2, 5, 320, 140 - flameH / 2, 40);

      if (selectedFlameSalt === "Na") { flameGrad.addColorStop(0, "#FBBF24"); flameGrad.addColorStop(1, "rgba(245, 158, 11, 0)"); }
      else if (selectedFlameSalt === "K") { flameGrad.addColorStop(0, "#C084FC"); flameGrad.addColorStop(1, "rgba(168, 85, 247, 0)"); }
      else if (selectedFlameSalt === "Cu") { flameGrad.addColorStop(0, "#34D399"); flameGrad.addColorStop(1, "rgba(16, 185, 129, 0)"); }
      else if (selectedFlameSalt === "Sr") { flameGrad.addColorStop(0, "#F43F5E"); flameGrad.addColorStop(1, "rgba(225, 29, 72, 0)"); }
      else if (selectedFlameSalt === "Ba") { flameGrad.addColorStop(0, "#A3E635"); flameGrad.addColorStop(1, "rgba(132, 204, 22, 0)"); }
      else { flameGrad.addColorStop(0, "#F472B6"); flameGrad.addColorStop(1, "rgba(236, 72, 153, 0)"); }

      ctx.fillStyle = flameGrad;
      ctx.beginPath();
      ctx.ellipse(320, 140 - flameH / 2, 25, flameH / 2, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#1E293B";
      ctx.fillRect(100, 215, 440, 30);
      ctx.strokeStyle = "#475569";
      ctx.strokeRect(100, 215, 440, 30);

      saltInfo.lines.forEach((lineNm) => {
        const lineX = 100 + ((lineNm - 400) / 400) * 440;
        ctx.strokeStyle = "#FACC15";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(lineX, 215);
        ctx.lineTo(lineX, 245);
        ctx.stroke();
      });

      flick += 0.2;
      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [selectedGameId, selectedFlameSalt]);

  const phyGames = [
    {
      id: "phy-projectile",
      title: "Javelin Throw Projectile Kinematics",
      equation: "y = h₀ + v₀y·t - ½g·t²",
      desc: "Adjust athlete release height, launch angle, and speed to measure range & peak height.",
      tag: "Kinematics",
    },
    {
      id: "phy-pendulum",
      title: "Pendulum Energy Conservation",
      equation: "E_tot = KE + PE",
      desc: "Simulate gravity, string length, and energy dissipation.",
      tag: "Mechanics",
    },
    {
      id: "phy-optics",
      title: "Convex Lens Ray Optics Tracer",
      equation: "1/f = 1/d_o + 1/d_i",
      desc: "Explore focal length, real vs virtual inverted images.",
      tag: "Optics",
    },
    {
      id: "phy-gravity",
      title: "Gravitational Orbit Simulator",
      equation: "F = G(m₁m₂)/r²",
      desc: "Control central mass and velocity to prevent orbital collapse.",
      tag: "Astrophysics",
    },
    {
      id: "phy-gas-law",
      title: "Ideal Gas Law Simulator",
      equation: "PV = nRT",
      desc: "Alter pressure, volume, temperature & moles in a sealed piston container.",
      tag: "Thermodynamics",
    },
    {
      id: "phy-ohms-law",
      title: "Ohm's Law Circuit Lab",
      equation: "V = I × R",
      desc: "Change voltage & resistance, observe bulb glow & fuse limits.",
      tag: "Electricity",
    },
  ];

  const cheGames = [
    {
      id: "che-bohr-atom",
      title: "Bohr Model Atomic Builder",
      equation: "Atomic Structure (Z, A, e⁻)",
      desc: "Build atoms by adding protons, neutrons, and electron shells.",
      tag: "Atomic Chem",
    },
    {
      id: "che-flame-test",
      title: "Flame Test & Line Emission Spectra",
      equation: "E = hν = hc/λ",
      desc: "Test metal salts in Bunsen burner flame and analyze spectral barcode.",
      tag: "Spectroscopy",
    },
    {
      id: "che-collision",
      title: "Collision Theory & Reaction Rates",
      equation: "Rate = k[A]ᵃ[B]ᵇ",
      desc: "Adjust concentration, heat & catalysts to boost product yield.",
      tag: "Kinetics",
    },
    {
      id: "che-galvanic",
      title: "Galvanic Voltaic Cell",
      equation: "E°cell = E°cat - E°an",
      desc: "Pair anode/cathode metals to measure voltage & electron flow.",
      tag: "Electrochem",
    },
    {
      id: "che-titration",
      title: "Acid-Base Titration Lab",
      equation: "HCl + NaOH → NaCl + H₂O",
      desc: "Drip acid into base to hit color-changing pH neutralization endpoint.",
      tag: "Analytical Chem",
    },
    {
      id: "che-balancing",
      title: "Chemical Equation Balancing Puzzle",
      equation: "Law of Conservation of Mass",
      desc: "Balance reactant and product coefficients step by step.",
      tag: "Stoichiometry",
    },
  ];

  const csGames = [
    {
      id: "cs-python",
      title: "Python Code Interpreter & Playground",
      equation: "Python 3.x Execution Sandbox",
      desc: "Interactive Python IDE with stdout console, execution metrics, and practice challenges.",
      tag: "Programming",
    },
    {
      id: "cs-sql",
      title: "SQL Query Engine & Relational Lab",
      equation: "ANSI SQL (Relational Engine)",
      desc: "Execute SELECT, JOIN, GROUP BY, INSERT queries against real student databases.",
      tag: "Database Systems",
    },
  ];

  const currentGamesList =
    activeSubject === "PHY" ? phyGames : activeSubject === "CHE" ? cheGames : csGames;

  const phyGamesList = ["phy-projectile", "phy-pendulum", "phy-optics", "phy-gravity", "phy-gas-law", "phy-ohms-law"];
  const cheGamesList = ["che-bohr-atom", "che-flame-test", "che-collision", "che-galvanic", "che-titration", "che-balancing"];
  const csGamesList = ["cs-python", "cs-sql"];

  const phyCompletedCount = phyGamesList.filter((id) => completedGames[id]).length;
  const cheCompletedCount = cheGamesList.filter((id) => completedGames[id]).length;
  const csCompletedCount = csGamesList.filter((id) => completedGames[id]).length;

  const totalCompletedCount = phyCompletedCount + cheCompletedCount + csCompletedCount;
  const totalGamesCount = 14;
  const totalXp = totalCompletedCount * 50;
  const overallPercent = Math.round((totalCompletedCount / totalGamesCount) * 100);

  const phyPercent = Math.round((phyCompletedCount / phyGamesList.length) * 100);
  const chePercent = Math.round((cheCompletedCount / cheGamesList.length) * 100);
  const csPercent = Math.round((csCompletedCount / csGamesList.length) * 100);

  let researcherLevel = "Novice Lab Assistant 🧪";
  if (totalXp >= 600) researcherLevel = "Master STEM Alchemist 👑";
  else if (totalXp >= 400) researcherLevel = "Senior STEM Scientist ⚛️";
  else if (totalXp >= 200) researcherLevel = "Apprentice Researcher 🔬";
  else if (totalXp >= 50) researcherLevel = "Lab Explorer 🧪";

  return (
    <div className="min-h-screen bg-[#F7F8FC] dark:bg-slate-950 text-[#1F2937] dark:text-slate-100 py-6 px-4 sm:px-6 lg:px-8 space-y-7 font-sans transition-colors">
      {/* Top Header Banner */}
      <div className="max-w-7xl mx-auto bg-white dark:bg-slate-900 rounded-[28px] p-6 sm:p-7 border border-[#ECECEC] dark:border-slate-800 shadow-[0_10px_30px_-5px_rgba(37,99,235,0.07)] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center space-x-4">
          {onBackToDash && (
            <button
              onClick={onBackToDash}
              className="p-2.5 rounded-2xl bg-[#F7F8FC] dark:bg-slate-800 border border-[#ECECEC] hover:bg-[#EFF6FF] transition text-slate-600 dark:text-slate-300 cursor-pointer"
              title="Return to Dashboard"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          )}
          <div className="w-14 h-14 rounded-2xl bg-[#2563EB] text-white flex items-center justify-center font-bold shadow-md shadow-blue-500/20 shrink-0">
            {activeSubject === "PHY" ? (
              <Atom className="w-7 h-7" />
            ) : activeSubject === "CHE" ? (
              <FlaskConical className="w-7 h-7" />
            ) : (
              <Terminal className="w-7 h-7" />
            )}
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold px-3 py-0.5 rounded-full bg-[#EFF6FF] text-[#2563EB] dark:bg-blue-950 dark:text-blue-300">
                Interactive Virtual STEM Lab
              </span>
              <span className="text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950 px-2.5 py-0.5 rounded-full border border-emerald-200">
                14+ Practicals Active
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-[#1F2937] dark:text-white tracking-tight mt-1">
              Practicals Virtual Laboratory
            </h1>
            <p className="text-xs text-[#6B7280] dark:text-slate-400 mt-0.5">
              Hands-on interactive physics, chemistry & computer science simulations with real-time feedback
            </p>
          </div>
        </div>

        {/* Subject Segmented Switcher (PHY vs CHE vs CS) */}
        <div className="flex items-center space-x-1.5 p-1.5 bg-[#F7F8FC] dark:bg-slate-800 rounded-full border border-[#ECECEC] dark:border-slate-700 w-full sm:w-auto overflow-x-auto">
          <button
            onClick={() => {
              setActiveSubject("PHY");
              setSelectedGameId("phy-projectile");
            }}
            className={`flex-1 sm:flex-initial px-5 py-2 rounded-full text-xs font-bold transition-all flex items-center justify-center space-x-1.5 whitespace-nowrap cursor-pointer ${
              activeSubject === "PHY"
                ? "bg-[#2563EB] text-white shadow-md shadow-blue-500/20"
                : "text-[#6B7280] dark:text-slate-400 hover:text-[#1F2937]"
            }`}
          >
            <Atom className="w-4 h-4" />
            <span>Physics (PHY)</span>
            <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-white/20">6 Games</span>
          </button>

          <button
            onClick={() => {
              setActiveSubject("CHE");
              setSelectedGameId("che-bohr-atom");
            }}
            className={`flex-1 sm:flex-initial px-5 py-2 rounded-full text-xs font-bold transition-all flex items-center justify-center space-x-1.5 whitespace-nowrap cursor-pointer ${
              activeSubject === "CHE"
                ? "bg-[#10B981] text-white shadow-md shadow-emerald-500/20"
                : "text-[#6B7280] dark:text-slate-400 hover:text-[#1F2937]"
            }`}
          >
            <FlaskConical className="w-4 h-4" />
            <span>Chemistry (CHE)</span>
            <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-white/20">6 Games</span>
          </button>

          <button
            onClick={() => {
              setActiveSubject("CS");
              setSelectedGameId("cs-python");
            }}
            className={`flex-1 sm:flex-initial px-5 py-2 rounded-full text-xs font-bold transition-all flex items-center justify-center space-x-1.5 whitespace-nowrap cursor-pointer ${
              activeSubject === "CS"
                ? "bg-[#0EA5E9] text-white shadow-md shadow-sky-500/20"
                : "text-[#6B7280] dark:text-slate-400 hover:text-[#1F2937]"
            }`}
          >
            <Terminal className="w-4 h-4" />
            <span>Computer Sci (CS)</span>
            <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-white/20">2 Labs</span>
          </button>
        </div>
      </div>

      {/* Gamification Visual Progress Tracker & Badge Trophy Case */}
      <div className="max-w-7xl mx-auto bg-white/95 dark:bg-slate-900 rounded-[28px] p-5 sm:p-6 border border-slate-200/80 dark:border-slate-800 shadow-xl shadow-indigo-100/40 dark:shadow-none space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-3 border-b border-slate-200/80 dark:border-slate-800">
          {/* Researcher Level & XP Stats */}
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-400 via-orange-500 to-yellow-300 p-0.5 shadow-md shadow-amber-500/20 shrink-0">
              <div className="w-full h-full rounded-[14px] bg-slate-900 flex items-center justify-center text-amber-400 font-bold">
                <Trophy className="w-6 h-6" />
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-black text-amber-600 dark:text-amber-400 uppercase tracking-wide">
                  {researcherLevel}
                </span>
                <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                  • {totalCompletedCount} of 14 Practicals Mastered
                </span>
              </div>
              <h3 className="text-lg font-black text-slate-900 dark:text-white flex items-center space-x-2">
                <span>{totalXp} STEM XP</span>
                <span className="text-xs font-bold text-emerald-700 bg-emerald-100/80 dark:bg-emerald-950 px-2.5 py-0.5 rounded-full border border-emerald-300 dark:border-emerald-800">
                  {overallPercent}% Complete
                </span>
              </h3>
            </div>
          </div>

          {/* Subject Breakdown Progress Bars */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 flex-1 lg:max-w-xl">
            {/* Physics Bar */}
            <div className="p-3 rounded-2xl bg-indigo-50/60 dark:bg-slate-800 border border-indigo-100 dark:border-slate-700/80 space-y-1.5 shadow-xs">
              <div className="flex items-center justify-between text-[11px] font-bold">
                <span className="flex items-center space-x-1 text-indigo-700 dark:text-indigo-400">
                  <Atom className="w-3.5 h-3.5" />
                  <span>Physics</span>
                </span>
                <span className="text-slate-700 dark:text-slate-300">{phyCompletedCount}/6</span>
              </div>
              <div className="w-full h-2 rounded-full bg-indigo-200/70 dark:bg-slate-700 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-600 transition-all duration-500"
                  style={{ width: `${phyPercent}%` }}
                />
              </div>
            </div>

            {/* Chemistry Bar */}
            <div className="p-3 rounded-2xl bg-emerald-50/60 dark:bg-slate-800 border border-emerald-100 dark:border-slate-700/80 space-y-1.5 shadow-xs">
              <div className="flex items-center justify-between text-[11px] font-bold">
                <span className="flex items-center space-x-1 text-emerald-700 dark:text-emerald-400">
                  <FlaskConical className="w-3.5 h-3.5" />
                  <span>Chemistry</span>
                </span>
                <span className="text-slate-700 dark:text-slate-300">{cheCompletedCount}/6</span>
              </div>
              <div className="w-full h-2 rounded-full bg-emerald-200/70 dark:bg-slate-700 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-500"
                  style={{ width: `${chePercent}%` }}
                />
              </div>
            </div>

            {/* CS Bar */}
            <div className="p-3 rounded-2xl bg-sky-50/60 dark:bg-slate-800 border border-sky-100 dark:border-slate-700/80 space-y-1.5 shadow-xs">
              <div className="flex items-center justify-between text-[11px] font-bold">
                <span className="flex items-center space-x-1 text-sky-700 dark:text-sky-400">
                  <Terminal className="w-3.5 h-3.5" />
                  <span>CS Labs</span>
                </span>
                <span className="text-slate-700 dark:text-slate-300">{csCompletedCount}/2</span>
              </div>
              <div className="w-full h-2 rounded-full bg-sky-200/70 dark:bg-slate-700 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-sky-500 to-blue-600 transition-all duration-500"
                  style={{ width: `${csPercent}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Badges Trophy Case */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-800 dark:text-slate-300 flex items-center space-x-1.5">
              <Award className="w-4 h-4 text-amber-500" />
              <span>Practical Badge Trophy Case (Click any unlocked badge to view)</span>
            </span>
            <span className="text-[11px] font-bold text-amber-700 dark:text-amber-400 bg-amber-100/80 dark:bg-amber-950/60 px-2.5 py-0.5 rounded-full border border-amber-300 dark:border-amber-800">
              {totalCompletedCount}/14 Badges Unlocked
            </span>
          </div>

          <div className="grid grid-cols-4 sm:grid-cols-7 lg:grid-cols-14 gap-2">
            {Object.entries(BADGE_DETAILS).map(([gId, info]) => {
              const isDone = completedGames[gId];
              return (
                <button
                  key={gId}
                  onClick={() => {
                    if (isDone) triggerExperimentCompletion(gId);
                  }}
                  title={isDone ? `${info.badgeTitle} (Click to View)` : `${info.badgeTitle} (Locked - Complete Practical)`}
                  className={`p-2 rounded-2xl border transition flex flex-col items-center justify-center text-center space-y-1 ${
                    isDone
                      ? "bg-gradient-to-b from-amber-100/90 to-orange-100/50 dark:from-amber-950/40 dark:to-orange-950/20 border-amber-400 dark:border-amber-600 shadow-md shadow-amber-200/50 hover:scale-105 cursor-pointer"
                      : "bg-slate-100/70 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 opacity-50 cursor-not-allowed"
                  }`}
                >
                  <span className="text-xl filter drop-shadow-xs">{isDone ? info.badgeIcon : "🔒"}</span>
                  <span className="text-[9px] font-bold text-slate-800 dark:text-slate-300 line-clamp-1">
                    {info.badgeTitle.split(" ")[0]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Grid: Game Selection Drawer (Left) + Interactive Lab Workspace (Right) */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-7">
        {/* Left Side: Games List */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white/95 dark:bg-slate-900 rounded-[28px] p-5 border border-slate-200/80 dark:border-slate-800 shadow-xl shadow-indigo-100/40 dark:shadow-none space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-200/80 dark:border-slate-800">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center space-x-2">
                <Layers className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <span>
                  {activeSubject === "PHY"
                    ? "Physics"
                    : activeSubject === "CHE"
                    ? "Chemistry"
                    : "Computer Science"}{" "}
                  Practicals
                </span>
              </h3>
              <span className="text-[11px] font-bold text-slate-500">
                {currentGamesList.length} Practical Games
              </span>
            </div>

            <div className="space-y-2.5">
              {currentGamesList.map((game, idx) => {
                const isSelected = selectedGameId === game.id;
                const isCompleted = completedGames[game.id];
                return (
                  <div
                    key={game.id}
                    onClick={() => setSelectedGameId(game.id)}
                    className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-start justify-between space-x-3 ${
                      isSelected
                        ? activeSubject === "PHY"
                          ? "bg-indigo-50/90 dark:bg-indigo-950/90 border-2 border-indigo-600 dark:border-indigo-500 shadow-sm"
                          : activeSubject === "CHE"
                          ? "bg-emerald-50/90 dark:bg-emerald-950/90 border-2 border-emerald-600 dark:border-emerald-500 shadow-sm"
                          : "bg-sky-50/90 dark:bg-sky-950/90 border-2 border-sky-600 dark:border-sky-500 shadow-sm"
                        : "bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 hover:border-indigo-300 dark:hover:border-indigo-600"
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300">
                          Exp #{idx + 1}
                        </span>
                        <h4 className="text-xs font-black text-slate-900 dark:text-white leading-tight">
                          {game.title}
                        </h4>
                      </div>
                      <p className="text-[11px] font-medium text-slate-600 dark:text-slate-300 line-clamp-2">
                        {game.desc}
                      </p>
                      <span className="inline-block text-[10px] font-mono font-bold text-indigo-800 dark:text-indigo-200 bg-indigo-100 dark:bg-indigo-950/80 px-2 py-0.5 rounded-md border border-indigo-200 dark:border-indigo-800">
                        {game.equation}
                      </span>
                    </div>

                    <div className="flex flex-col items-end space-y-2 shrink-0">
                      {isCompleted ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                      ) : (
                        <div className="w-5 h-5 rounded-full border-2 border-slate-300 dark:border-slate-600" />
                      )}
                      <ChevronRight
                        className={`w-4 h-4 transition-transform ${isSelected ? "translate-x-1 text-indigo-600" : "text-slate-400"}`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* AI Tutor Assistant Hint Card */}
          <div className="bg-gradient-to-br from-blue-50/90 via-sky-50/70 to-white dark:bg-blue-950/40 rounded-[28px] p-5 border border-blue-200 dark:border-blue-800 shadow-md shadow-blue-100/40 space-y-3">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-blue-600" />
              <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                Stuck on a practical concept?
              </h4>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              Ask PIXO to explain the derivation of {selectedGameId.includes("gas") ? "Ideal Gas Law" : "Titration neutralisation pH formula"}.
            </p>
            <button
              onClick={() =>
                onOpenAiTutor &&
                onOpenAiTutor(
                  `Explain the mathematical theory and formulas behind the ${
                    currentGamesList.find((g) => g.id === selectedGameId)?.title || "simulation"
                  }.`
                )
              }
              className="w-full py-2.5 rounded-full bg-gradient-to-r from-blue-600 to-sky-600 hover:from-blue-700 hover:to-sky-700 text-white text-xs font-bold shadow-md shadow-blue-500/25 transition cursor-pointer"
            >
              Ask AI Tutor
            </button>
          </div>
        </div>

        {/* Right Side: Active Interactive Game Workspace */}
        <div className="lg:col-span-8">
          <div className="bg-white/95 dark:bg-slate-900 rounded-[28px] p-6 sm:p-7 border border-slate-200/80 dark:border-slate-800 shadow-xl shadow-blue-100/40 dark:shadow-none space-y-6">
            {/* Active Game Header */}
            <div className="flex items-start justify-between pb-4 border-b border-slate-200/80 dark:border-slate-800 gap-4">
              <div>
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-blue-100/90 text-blue-700 dark:bg-blue-950 dark:text-blue-300 border border-blue-200">
                    {currentGamesList.find((g) => g.id === selectedGameId)?.tag || "Physics"}
                  </span>
                  <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-100/80 dark:bg-emerald-950/80 dark:text-emerald-300 px-3 py-1 rounded-full border border-emerald-300 dark:border-emerald-800">
                    {currentGamesList.find((g) => g.id === selectedGameId)?.equation}
                  </span>
                </div>
                <h2 className="text-xl font-extrabold text-slate-900 dark:text-white mt-1.5">
                  {currentGamesList.find((g) => g.id === selectedGameId)?.title}
                </h2>
              </div>

              <button
                onClick={() => triggerExperimentCompletion(selectedGameId)}
                className={`px-4 py-2.5 rounded-full text-xs font-bold transition flex items-center space-x-1.5 shadow-sm active:scale-95 cursor-pointer ${
                  completedGames[selectedGameId]
                    ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700"
                    : "bg-gradient-to-r from-blue-600 to-sky-600 hover:from-blue-700 hover:to-sky-700 text-white shadow-md shadow-blue-500/25"
                }`}
              >
                <Award className="w-4 h-4 text-amber-300" />
                <span>
                  {completedGames[selectedGameId] ? "Badge Earned! (+50 XP)" : "Complete & Claim +50 XP"}
                </span>
              </button>
            </div>

            {/* SIMULATION 1: Ideal Gas Law PV = nRT */}
            {selectedGameId === "phy-gas-law" && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Canvas Container & Controls */}
                  <div className="space-y-3">
                    <div className="relative rounded-2xl bg-[#1E293B] p-4 flex flex-col items-center justify-center overflow-hidden border border-slate-700">
                      <canvas
                        ref={gasCanvasRef}
                        width={300}
                        height={240}
                        className="w-full max-w-[300px] h-[240px]"
                      />

                      {/* Gas Gauge overlays */}
                      <div className="absolute top-3 left-3 bg-slate-900/80 text-white text-[11px] p-2 rounded-xl border border-slate-700 font-mono">
                        Pressure: <span className="text-indigo-400 font-bold">{gasP} atm</span>
                      </div>
                      <div className="absolute top-3 right-3 bg-slate-900/80 text-white text-[11px] p-2 rounded-xl border border-slate-700 font-mono">
                        Temp: <span className="text-amber-400 font-bold">{gasT} K</span>
                      </div>

                      {gasReactionBurst && (
                        <div className="absolute inset-0 bg-rose-600/30 backdrop-blur-xs flex items-center justify-center p-4 text-center">
                          <div className="bg-slate-900 p-4 rounded-2xl border border-rose-500 shadow-xl space-y-2">
                            <Flame className="w-8 h-8 text-rose-500 mx-auto animate-bounce" />
                            <p className="text-xs font-bold text-white">
                              High Pressure Reaction Burst!
                            </p>
                            <p className="text-[10px] text-slate-300">
                              Safety relief valve released pressure to prevent piston explosion.
                            </p>
                            <button
                              onClick={() => setGasReactionBurst(false)}
                              className="px-3 py-1 rounded-full bg-rose-500 text-white text-[11px] font-bold"
                            >
                              Reset Valve
                            </button>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between">
                      <button
                        onClick={handleTriggerGasReaction}
                        className="w-full py-2.5 rounded-2xl bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-600 hover:to-rose-600 text-white font-bold text-xs shadow-md transition flex items-center justify-center space-x-2"
                      >
                        <Flame className="w-4 h-4" />
                        <span>Spark Reaction Ignition</span>
                      </button>
                    </div>
                  </div>

                  {/* Sliders Panel */}
                  <div className="p-5 rounded-2xl bg-slate-50/90 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700 space-y-4 shadow-sm">
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white flex items-center space-x-2">
                      <Sliders className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                      <span>Adjust Gas Variables ($PV = nRT$)</span>
                    </h4>

                    {/* Pressure Slider */}
                    <div>
                      <div className="flex justify-between text-xs font-bold mb-1">
                        <span>Pressure (P)</span>
                        <span className="text-indigo-600 dark:text-indigo-400">{gasP} atm</span>
                      </div>
                      <input
                        type="range"
                        min={0.5}
                        max={5.0}
                        step={0.1}
                        value={gasP}
                        onChange={(e) => setGasP(parseFloat(e.target.value))}
                        className="w-full accent-indigo-600"
                      />
                    </div>

                    {/* Volume Slider */}
                    <div>
                      <div className="flex justify-between text-xs font-bold mb-1">
                        <span>Container Volume (V)</span>
                        <span className="text-blue-600 dark:text-blue-400">{gasV} L</span>
                      </div>
                      <input
                        type="range"
                        min={1.0}
                        max={10.0}
                        step={0.5}
                        value={gasV}
                        onChange={(e) => setGasV(parseFloat(e.target.value))}
                        className="w-full accent-blue-600"
                      />
                    </div>

                    {/* Moles Slider */}
                    <div>
                      <div className="flex justify-between text-xs font-bold mb-1">
                        <span>Moles (n)</span>
                        <span className="text-emerald-600 dark:text-emerald-400">{gasN} mol</span>
                      </div>
                      <input
                        type="range"
                        min={0.5}
                        max={4.0}
                        step={0.25}
                        value={gasN}
                        onChange={(e) => setGasN(parseFloat(e.target.value))}
                        className="w-full accent-emerald-600"
                      />
                    </div>

                    {/* Temperature Slider */}
                    <div>
                      <div className="flex justify-between text-xs font-bold mb-1">
                        <span>Temperature (T)</span>
                        <span className="text-amber-600 dark:text-amber-400">{gasT} K</span>
                      </div>
                      <input
                        type="range"
                        min={100}
                        max={800}
                        step={25}
                        value={gasT}
                        onChange={(e) => setGasT(parseInt(e.target.value))}
                        className="w-full accent-amber-500"
                      />
                    </div>

                    {/* Calculated Outcome */}
                    <div className="pt-2 border-t border-slate-200 dark:border-slate-700 text-xs space-y-1">
                      <div className="flex justify-between">
                        <span>PV Product:</span>
                        <strong className="font-mono text-slate-900 dark:text-white">
                          {(gasP * gasV).toFixed(2)} atm·L
                        </strong>
                      </div>
                      <div className="flex justify-between">
                        <span>nRT Product:</span>
                        <strong className="font-mono text-indigo-600 dark:text-indigo-400">
                          {(gasN * R_CONST * gasT).toFixed(2)} atm·L
                        </strong>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* SIMULATION 2: Javelin Throw Projectile Motion */}
            {selectedGameId === "phy-projectile" && (
              <div className="space-y-6">
                {/* Canvas Container */}
                <div className="relative rounded-2xl overflow-hidden border border-slate-800 shadow-xl bg-slate-950">
                  <div className="absolute top-3 left-3 z-10 flex items-center space-x-2">
                    <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-md bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 backdrop-blur-md">
                      Javelin Kinetic Simulation
                    </span>
                    <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 backdrop-blur-md">
                      g = 9.8 m/s²
                    </span>
                  </div>

                  <canvas
                    ref={javelinCanvasRef}
                    width={640}
                    height={280}
                    className="w-full h-auto block"
                  />

                  {/* Throw Button overlay */}
                  <div className="absolute bottom-4 right-4 z-10">
                    <button
                      onClick={() => setProjThrowing(true)}
                      disabled={projThrowing}
                      className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white font-extrabold text-xs shadow-lg transition-all hover:scale-105 active:scale-95 disabled:opacity-50 flex items-center space-x-2"
                    >
                      <Zap className="w-4 h-4 text-amber-300 fill-amber-300" />
                      <span>{projThrowing ? "Javelin in Flight..." : "Throw Javelin 🚀"}</span>
                    </button>
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-slate-50/90 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/60 space-y-4 shadow-sm">
                  {/* Results Display Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center">
                    <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200/80 dark:border-slate-700 shadow-xs">
                      <span className="text-[11px] font-bold text-slate-500">Calculated Range</span>
                      <p className="text-xl font-extrabold text-indigo-600 dark:text-indigo-400">{projRange} m</p>
                    </div>
                    <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200/80 dark:border-slate-700 shadow-xs">
                      <span className="text-[11px] font-bold text-slate-500">Peak Height</span>
                      <p className="text-xl font-extrabold text-blue-600 dark:text-blue-400">{projMaxHeight} m</p>
                    </div>
                    <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200/80 dark:border-slate-700 shadow-xs">
                      <span className="text-[11px] font-bold text-slate-500">Flight Time</span>
                      <p className="text-xl font-extrabold text-emerald-600 dark:text-emerald-400">{projFlightTime} s</p>
                    </div>
                    <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200/80 dark:border-slate-700 shadow-xs">
                      <span className="text-[11px] font-bold text-slate-500">Target ({projTargetDist}m)</span>
                      <p className={`text-sm font-black mt-1 ${projHit ? "text-emerald-600 dark:text-emerald-400" : "text-amber-600 dark:text-amber-400"}`}>
                        {projHit ? "BULLSEYE! 🎯" : `${Math.abs(parseFloat(projRange) - projTargetDist).toFixed(1)}m off`}
                      </p>
                    </div>
                  </div>

                  {/* Adjustable Parameters Sliders */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                    {/* Release Height Slider */}
                    <div className="bg-white dark:bg-slate-900 p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-700 shadow-xs">
                      <div className="flex justify-between text-xs font-bold mb-1.5">
                        <span className="text-slate-700 dark:text-slate-200">Release Height (h₀)</span>
                        <span className="text-indigo-600 dark:text-indigo-400 font-mono">{projHeight} m</span>
                      </div>
                      <input
                        type="range"
                        min={1.0}
                        max={10.0}
                        step={0.1}
                        value={projHeight}
                        onChange={(e) => setProjHeight(parseFloat(e.target.value))}
                        className="w-full accent-indigo-600"
                      />
                      <span className="text-[10px] text-slate-400 block mt-1">Adjust athlete platform height</span>
                    </div>

                    {/* Launch Angle Slider */}
                    <div className="bg-white dark:bg-slate-900 p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-700 shadow-xs">
                      <div className="flex justify-between text-xs font-bold mb-1.5">
                        <span className="text-slate-700 dark:text-slate-200">Launch Angle (θ)</span>
                        <span className="text-blue-600 dark:text-blue-400 font-mono">{projAngle}°</span>
                      </div>
                      <input
                        type="range"
                        min={10}
                        max={75}
                        step={1}
                        value={projAngle}
                        onChange={(e) => setProjAngle(parseInt(e.target.value))}
                        className="w-full accent-blue-600"
                      />
                      <span className="text-[10px] text-slate-400 block mt-1">Optimal angle ~35°-45°</span>
                    </div>

                    {/* Initial Velocity Slider */}
                    <div className="bg-white dark:bg-slate-900 p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-700 shadow-xs">
                      <div className="flex justify-between text-xs font-bold mb-1.5">
                        <span className="text-slate-700 dark:text-slate-200">Release Velocity (v₀)</span>
                        <span className="text-emerald-600 dark:text-emerald-400 font-mono">{projVelocity} m/s</span>
                      </div>
                      <input
                        type="range"
                        min={10}
                        max={45}
                        step={1}
                        value={projVelocity}
                        onChange={(e) => setProjVelocity(parseInt(e.target.value))}
                        className="w-full accent-emerald-600"
                      />
                      <span className="text-[10px] text-slate-400 block mt-1">Speed at release</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* SIMULATION 3: Ohm's Law Circuit */}
            {selectedGameId === "phy-ohms-law" && (
              <div className="space-y-6">
                <div className="p-4 sm:p-5 rounded-2xl bg-[#F7F8FC] dark:bg-slate-800/80 border border-[#ECECEC] dark:border-slate-700 space-y-5">
                  <div className="relative rounded-2xl bg-[#0F172A] p-3 flex items-center justify-center overflow-hidden border border-slate-700">
                    <canvas
                      ref={ohmsCanvasRef}
                      width={640}
                      height={240}
                      className="w-full h-[240px] block"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <div className="flex justify-between text-xs font-bold mb-1">
                        <span>Voltage (V)</span>
                        <span className="text-[#3B82F6]">{ohmV} V</span>
                      </div>
                      <input
                        type="range"
                        min={1}
                        max={24}
                        value={ohmV}
                        onChange={(e) => setOhmV(parseInt(e.target.value))}
                        className="w-full accent-[#3B82F6]"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-bold mb-1">
                        <span>Resistance (R)</span>
                        <span className="text-[#10B981]">{ohmR} Ω</span>
                      </div>
                      <input
                        type="range"
                        min={1}
                        max={30}
                        value={ohmR}
                        onChange={(e) => setOhmR(parseInt(e.target.value))}
                        className="w-full accent-[#10B981]"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* SIMULATION 4: Pendulum Energy Conservation */}
            {selectedGameId === "phy-pendulum" && (
              <div className="p-4 sm:p-5 rounded-2xl bg-[#F7F8FC] dark:bg-slate-800/80 border border-[#ECECEC] dark:border-slate-700 space-y-5">
                <div className="relative rounded-2xl bg-[#0F172A] p-3 flex items-center justify-center overflow-hidden border border-slate-700">
                  <canvas
                    ref={pendulumCanvasRef}
                    width={640}
                    height={240}
                    className="w-full h-[240px] block"
                  />
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  <div className="p-3 bg-white dark:bg-slate-900 rounded-xl text-center border border-slate-200 dark:border-slate-700">
                    <span className="text-[11px] text-[#6B7280]">Pendulum Period (T)</span>
                    <p className="text-xl font-black text-[#2563EB]">{pendPeriod} s</p>
                  </div>
                  <div className="p-3 bg-white dark:bg-slate-900 rounded-xl text-center border border-slate-200 dark:border-slate-700">
                    <span className="text-[11px] text-[#6B7280]">String Length</span>
                    <p className="text-xl font-black text-[#3B82F6]">{pendLength} m</p>
                  </div>
                  <div className="p-3 bg-white dark:bg-slate-900 rounded-xl text-center border border-slate-200 dark:border-slate-700 col-span-2 sm:col-span-1">
                    <span className="text-[11px] text-[#6B7280]">Release Angle</span>
                    <p className="text-xl font-black text-[#10B981]">{pendAngle}°</p>
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <div>
                    <div className="flex justify-between text-xs font-bold mb-1">
                      <span>Length (L)</span>
                      <span className="text-[#3B82F6]">{pendLength} m</span>
                    </div>
                    <input
                      type="range"
                      min={0.5}
                      max={3.0}
                      step={0.1}
                      value={pendLength}
                      onChange={(e) => setPendLength(parseFloat(e.target.value))}
                      className="w-full accent-[#3B82F6]"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* SIMULATION 5: Optics Ray Tracer */}
            {selectedGameId === "phy-optics" && (
              <div className="p-4 sm:p-5 rounded-2xl bg-[#F7F8FC] dark:bg-slate-800/80 border border-[#ECECEC] dark:border-slate-700 space-y-5">
                {/* Device Selector */}
                <div className="space-y-1.5">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Select Optical Device:</span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[
                      { id: "convex-lens", label: "Convex Lens", icon: "🔍", badge: "Converging" },
                      { id: "concave-lens", label: "Concave Lens", icon: "🔎", badge: "Diverging" },
                      { id: "concave-mirror", label: "Concave Mirror", icon: "🪞", badge: "Converging" },
                      { id: "convex-mirror", label: "Convex Mirror", icon: "🪞", badge: "Diverging" },
                    ].map((item) => (
                      <button
                        key={item.id}
                        onClick={() => setOpticsType(item.id as any)}
                        className={`p-2.5 rounded-xl text-left border transition-all flex flex-col justify-between cursor-pointer ${
                          opticsType === item.id
                            ? "bg-[#2563EB] text-white border-[#2563EB] shadow-md"
                            : "bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-[#2563EB]"
                        }`}
                      >
                        <div className="flex items-center space-x-1.5">
                          <span className="text-sm">{item.icon}</span>
                          <span className="text-xs font-bold leading-tight">{item.label}</span>
                        </div>
                        <span className={`text-[10px] mt-1 font-mono ${opticsType === item.id ? "text-blue-100" : "text-slate-500"}`}>
                          {item.badge}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="relative rounded-2xl bg-[#0F172A] p-3 flex items-center justify-center overflow-hidden border border-slate-700">
                  <canvas
                    ref={opticsCanvasRef}
                    width={640}
                    height={240}
                    className="w-full h-[240px] block"
                  />
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="p-3 bg-white dark:bg-slate-900 rounded-xl text-center border border-slate-200 dark:border-slate-700">
                    <span className="text-[11px] text-[#6B7280]">Image Distance (dᵢ)</span>
                    <p className="text-lg font-black text-[#2563EB]">{opticsDi} cm</p>
                  </div>
                  <div className="p-3 bg-white dark:bg-slate-900 rounded-xl text-center border border-slate-200 dark:border-slate-700">
                    <span className="text-[11px] text-[#6B7280]">Magnification (M)</span>
                    <p className="text-lg font-black text-[#10B981]">{opticsMag}x</p>
                  </div>
                  <div className="p-3 bg-white dark:bg-slate-900 rounded-xl text-center border border-slate-200 dark:border-slate-700">
                    <span className="text-[11px] text-[#6B7280]">Image Nature</span>
                    <p className="text-xs font-bold text-[#F59E0B] leading-tight mt-1">{opticsStats.nature}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-xs font-bold mb-1">
                      <span>Focal Length (|f|)</span>
                      <span className="text-[#2563EB]">{opticsF} cm</span>
                    </div>
                    <input
                      type="range"
                      min={5}
                      max={30}
                      value={opticsF}
                      onChange={(e) => setOpticsF(parseInt(e.target.value))}
                      className="w-full accent-[#2563EB]"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-bold mb-1">
                      <span>Object Distance (dₒ)</span>
                      <span className="text-[#3B82F6]">{opticsDo} cm</span>
                    </div>
                    <input
                      type="range"
                      min={10}
                      max={60}
                      value={opticsDo}
                      onChange={(e) => setOpticsDo(parseInt(e.target.value))}
                      className="w-full accent-[#3B82F6]"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* SIMULATION 6: Orbital Gravity Well */}
            {selectedGameId === "phy-gravity" && (
              <div className="p-4 sm:p-5 rounded-2xl bg-[#F7F8FC] dark:bg-slate-800/80 border border-[#ECECEC] dark:border-slate-700 space-y-5">
                <div className="relative rounded-2xl bg-[#0F172A] p-3 flex items-center justify-center overflow-hidden border border-slate-700">
                  <canvas
                    ref={orbCanvasRef}
                    width={640}
                    height={240}
                    className="w-full h-[240px] block"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 bg-white dark:bg-slate-900 rounded-xl text-center border border-slate-200 dark:border-slate-700">
                    <span className="text-[11px] text-[#6B7280]">Central Star Mass</span>
                    <p className="text-xl font-black text-[#F59E0B]">{orbStarMass} M☉</p>
                  </div>
                  <div className="p-3 bg-white dark:bg-slate-900 rounded-xl text-center border border-slate-200 dark:border-slate-700">
                    <span className="text-[11px] text-[#6B7280]">Orbital Velocity</span>
                    <p className="text-xl font-black text-[#2563EB]">{orbVelocity} km/s</p>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span>Orbital Radius (r)</span>
                    <span className="text-[#3B82F6]">{orbRadius} AU</span>
                  </div>
                  <input
                    type="range"
                    min={50}
                    max={300}
                    value={orbRadius}
                    onChange={(e) => setOrbRadius(parseInt(e.target.value))}
                    className="w-full accent-[#3B82F6]"
                  />
                </div>
              </div>
            )}

            {/* CHEMISTRY SIMULATION 1: Titration */}
            {selectedGameId === "che-titration" && (
              <div className="space-y-6">
                <div className="p-4 sm:p-5 rounded-2xl bg-[#F7F8FC] dark:bg-slate-800/80 border border-[#ECECEC] dark:border-slate-700 space-y-5">
                  <div className="relative rounded-2xl bg-[#0F172A] p-3 flex items-center justify-center overflow-hidden border border-slate-700">
                    <canvas
                      ref={titrationCanvasRef}
                      width={640}
                      height={240}
                      className="w-full h-[240px] block"
                    />
                  </div>

                  <div className="flex space-x-3">
                    <button
                      onClick={() => setTitrantDrops((d) => Math.min(d + 1, maxTitrantDrops))}
                      className="flex-1 py-3 rounded-full bg-[#10B981] hover:bg-emerald-600 text-white font-bold text-xs shadow-md transition"
                    >
                      + Add 1 Drop HCl
                    </button>
                    <button
                      onClick={() => setTitrantDrops(0)}
                      className="px-5 py-3 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-xs"
                    >
                      Reset Flask
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* CHEMISTRY SIMULATION 2: Reaction Rate */}
            {selectedGameId === "che-collision" && (
              <div className="p-4 sm:p-5 rounded-2xl bg-[#F7F8FC] dark:bg-slate-800/80 border border-[#ECECEC] dark:border-slate-700 space-y-5">
                <div className="relative rounded-2xl bg-[#0F172A] p-3 flex items-center justify-center overflow-hidden border border-slate-700">
                  <canvas
                    ref={collisionCanvasRef}
                    width={640}
                    height={230}
                    className="w-full h-[230px] block"
                  />
                </div>

                <div className="p-4 bg-white dark:bg-slate-900 rounded-xl text-center border border-slate-200 dark:border-slate-700">
                  <span className="text-xs text-[#6B7280]">Reaction Product Yield (C)</span>
                  <p className="text-2xl font-black text-[#10B981]">{chemYield}%</p>
                </div>

                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-xs font-bold mb-1">
                      <span>Concentration [A]</span>
                      <span className="text-[#2563EB]">{chemConc} M</span>
                    </div>
                    <input
                      type="range"
                      min={0.5}
                      max={5.0}
                      step={0.5}
                      value={chemConc}
                      onChange={(e) => setChemConc(parseFloat(e.target.value))}
                      className="w-full accent-[#2563EB]"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-bold mb-1">
                      <span>Temperature</span>
                      <span className="text-[#F59E0B]">{chemTemp} °C</span>
                    </div>
                    <input
                      type="range"
                      min={10}
                      max={100}
                      value={chemTemp}
                      onChange={(e) => setChemTemp(parseInt(e.target.value))}
                      className="w-full accent-[#F59E0B]"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* CHEMISTRY SIMULATION 3: Atomic Bohr Builder */}
            {selectedGameId === "che-bohr-atom" && (
              <div className="p-4 sm:p-5 rounded-2xl bg-[#F7F8FC] dark:bg-slate-800/80 border border-[#ECECEC] dark:border-slate-700 space-y-5">
                {/* Element Picker Quick Buttons */}
                <div className="space-y-1.5">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Quick Element Select (Z=1 to 18):</span>
                  <div className="flex flex-wrap gap-1.5">
                    {Object.entries(elementTable).map(([zStr, el]) => {
                      const z = parseInt(zStr);
                      const active = z === protons;
                      return (
                        <button
                          key={z}
                          onClick={() => setProtonCount(z)}
                          className={`px-2.5 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                            active
                              ? "bg-[#2563EB] text-white shadow"
                              : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-[#2563EB]"
                          }`}
                        >
                          <span className="text-[10px] opacity-75 mr-1">{z}</span>
                          {el.symbol}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="relative rounded-2xl bg-[#0F172A] p-3 flex items-center justify-center overflow-hidden border border-slate-700">
                  <canvas
                    ref={bohrCanvasRef}
                    width={640}
                    height={240}
                    className="w-full h-[240px] block"
                  />
                </div>

                <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center items-center">
                  <div className="flex flex-col items-center justify-center">
                    <span className="text-4xl font-black text-[#2563EB]">{getElementSymbol(protons)}</span>
                    <p className="text-sm font-bold text-slate-800 dark:text-white mt-1">{getElementName(protons)}</p>
                    <span className="text-[10px] px-2 py-0.5 mt-1 rounded-full bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300 font-medium">
                      {getElementCategory(protons)}
                    </span>
                  </div>

                  <div className="text-left text-xs space-y-1.5 border-t sm:border-t-0 sm:border-l border-slate-200 dark:border-slate-700 pt-2 sm:pt-0 sm:pl-4">
                    <p className="text-slate-600 dark:text-slate-400">
                      Atomic Number (<span className="text-red-500 font-bold">Protons Z</span>): <strong className="text-slate-900 dark:text-white">{protons}</strong>
                    </p>
                    <p className="text-slate-600 dark:text-slate-400">
                      Neutrons (<span className="text-slate-500 font-bold">N</span>): <strong className="text-slate-900 dark:text-white">{neutrons}</strong>
                    </p>
                    <p className="text-slate-600 dark:text-slate-400">
                      Electrons (<span className="text-sky-500 font-bold">e⁻</span>): <strong className="text-slate-900 dark:text-white">{electrons}</strong>
                    </p>
                  </div>

                  <div className="text-left text-xs space-y-1.5 border-t sm:border-t-0 sm:border-l border-slate-200 dark:border-slate-700 pt-2 sm:pt-0 sm:pl-4">
                    <p className="text-slate-600 dark:text-slate-400">
                      Mass Number (<span className="font-bold">A = Z + N</span>): <strong className="text-slate-900 dark:text-white">{protons + neutrons} u</strong>
                    </p>
                    <p className="text-slate-600 dark:text-slate-400">
                      e⁻ Config: <strong className="text-[#10B981] font-mono">{getElectronConfigStr(electrons)}</strong>
                    </p>
                    <p className="text-slate-600 dark:text-slate-400">
                      Net Charge:{" "}
                      <strong
                        className={`font-bold ${
                          protons === electrons
                            ? "text-emerald-500"
                            : protons > electrons
                            ? "text-amber-500"
                            : "text-sky-500"
                        }`}
                      >
                        {protons === electrons
                          ? "0 (Neutral)"
                          : protons > electrons
                          ? `+${protons - electrons} (Cation)`
                          : `-${electrons - protons} (Anion)`}
                      </strong>
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex flex-col items-center">
                    <span className="text-[11px] font-bold text-red-500 mb-1">Protons (Z)</span>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => setProtonCount(protons - 1)}
                        className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-bold hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200"
                      >
                        -
                      </button>
                      <span className="text-sm font-black w-6 text-center text-slate-900 dark:text-white">{protons}</span>
                      <button
                        onClick={() => setProtonCount(protons + 1)}
                        className="px-2.5 py-1 rounded-lg bg-[#2563EB] text-white text-xs font-bold hover:bg-blue-700 cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex flex-col items-center">
                    <span className="text-[11px] font-bold text-slate-500 mb-1">Neutrons (Isotope)</span>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => setNeutrons((n) => Math.max(0, n - 1))}
                        className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-bold hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200"
                      >
                        -
                      </button>
                      <span className="text-sm font-black w-6 text-center text-slate-900 dark:text-white">{neutrons}</span>
                      <button
                        onClick={() => setNeutrons((n) => n + 1)}
                        className="px-2.5 py-1 rounded-lg bg-slate-600 text-white text-xs font-bold hover:bg-slate-700"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex flex-col items-center">
                    <span className="text-[11px] font-bold text-sky-500 mb-1">Electrons (Ionization)</span>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => setElectrons((e) => Math.max(0, e - 1))}
                        className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-bold hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200"
                      >
                        -
                      </button>
                      <span className="text-sm font-black w-6 text-center text-slate-900 dark:text-white">{electrons}</span>
                      <button
                        onClick={() => setElectrons((e) => Math.min(20, e + 1))}
                        className="px-2.5 py-1 rounded-lg bg-sky-500 text-white text-xs font-bold hover:bg-sky-600"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    onClick={() => setProtonCount(protons)}
                    className="text-xs text-[#2563EB] hover:underline font-bold cursor-pointer"
                  >
                    ↺ Reset to Neutral Stable Isotope
                  </button>
                </div>
              </div>
            )}

            {/* CHEMISTRY SIMULATION 4: Galvanic Cell */}
            {selectedGameId === "che-galvanic" && (
              <div className="p-4 sm:p-5 rounded-2xl bg-[#F7F8FC] dark:bg-slate-800/80 border border-[#ECECEC] dark:border-slate-700 space-y-5">
                <div className="relative rounded-2xl bg-[#0F172A] p-3 flex items-center justify-center overflow-hidden border border-slate-700">
                  <canvas
                    ref={galvanicCanvasRef}
                    width={640}
                    height={240}
                    className="w-full h-[240px] block"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold block mb-1">Anode Metal (-)</label>
                    <select
                      value={anodeMetal}
                      onChange={(e) => setAnodeMetal(e.target.value)}
                      className="w-full p-2 text-xs rounded-xl border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700"
                    >
                      <option value="Zn">Zinc (Zn)</option>
                      <option value="Fe">Iron (Fe)</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-bold block mb-1">Cathode Metal (+)</label>
                    <select
                      value={cathodeMetal}
                      onChange={(e) => setCathodeMetal(e.target.value)}
                      className="w-full p-2 text-xs rounded-xl border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700"
                    >
                      <option value="Cu">Copper (Cu)</option>
                      <option value="Ag">Silver (Ag)</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* CHEMISTRY SIMULATION 5: Chemical Balancing Puzzle */}
            {selectedGameId === "che-balancing" && (
              <div className="p-4 sm:p-5 rounded-2xl bg-[#F7F8FC] dark:bg-slate-800/80 border border-[#ECECEC] dark:border-slate-700 space-y-5">
                <div className="relative rounded-2xl bg-[#0F172A] p-3 flex items-center justify-center overflow-hidden border border-slate-700">
                  <canvas
                    ref={balancingCanvasRef}
                    width={640}
                    height={220}
                    className="w-full h-[220px] block"
                  />
                </div>

                <div className="p-4 bg-white dark:bg-slate-900 rounded-xl text-center border border-slate-200 dark:border-slate-700">
                  <span className="text-xs text-[#6B7280]">Chemical Equation Challenge</span>
                  <p className="text-xl font-mono font-extrabold text-[#2563EB] mt-1">
                    {equations[eqLevel].prompt}
                  </p>
                </div>

                <div className="flex items-center justify-center space-x-3">
                  <button
                    onClick={checkEquation}
                    className="px-6 py-2.5 rounded-full bg-[#10B981] hover:bg-emerald-600 text-white text-xs font-bold shadow-md transition"
                  >
                    Check Balance
                  </button>
                  {eqSuccess && (
                    <span className="text-xs font-bold text-emerald-600">Correctly Balanced! 🎉</span>
                  )}
                </div>
              </div>
            )}

            {/* CHEMISTRY SIMULATION 6: Flame Test */}
            {selectedGameId === "che-flame-test" && (
              <div className="p-4 sm:p-5 rounded-2xl bg-[#F7F8FC] dark:bg-slate-800/80 border border-[#ECECEC] dark:border-slate-700 space-y-5">
                <div className="relative rounded-2xl bg-[#0F172A] p-3 flex items-center justify-center overflow-hidden border border-slate-700">
                  <canvas
                    ref={flameCanvasRef}
                    width={640}
                    height={240}
                    className="w-full h-[240px] block"
                  />
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {Object.keys(flameData).map((key) => (
                    <button
                      key={key}
                      onClick={() => setSelectedFlameSalt(key)}
                      className={`p-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                        selectedFlameSalt === key
                          ? "bg-[#2563EB] text-white border-[#2563EB]"
                          : "bg-white dark:bg-slate-900 text-[#1F2937] dark:text-slate-200 border-[#ECECEC] dark:border-slate-700"
                      }`}
                    >
                      {flameData[key].name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* COMPUTER SCIENCE SIMULATION 1: Python Interpreter & Playground */}
            {selectedGameId === "cs-python" && (
              <div className="p-4 sm:p-5 rounded-2xl bg-[#F7F8FC] dark:bg-slate-800/80 border border-[#ECECEC] dark:border-slate-700 space-y-5">
                {/* Header & Quick Code Templates */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
                  <div>
                    <h4 className="text-xs font-bold text-[#6B7280] uppercase tracking-wider">Practice Template</h4>
                    <p className="text-sm font-bold text-slate-800 dark:text-slate-100">{pyTemplates[pyActiveTemplate].title}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {Object.keys(pyTemplates).map((key) => (
                      <button
                        key={key}
                        onClick={() => {
                          setPyActiveTemplate(key);
                          setPyCode(pyTemplates[key].code);
                          runPythonInterpreter(pyTemplates[key].code);
                        }}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                          pyActiveTemplate === key
                            ? "bg-[#0EA5E9] text-white shadow"
                            : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
                        }`}
                      >
                        {pyTemplates[key].title.split(" ")[0]}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Main Code Editor & Console Workspace */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                  {/* Left: Code Editor (7 Cols) */}
                  <div className="lg:col-span-7 space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center space-x-1.5">
                        <FileCode className="w-4 h-4 text-sky-500" />
                        <span>Python 3 Source Code Editor</span>
                      </label>
                      <button
                        onClick={() => {
                          setPyCode(pyTemplates[pyActiveTemplate].code);
                          runPythonInterpreter(pyTemplates[pyActiveTemplate].code);
                        }}
                        className="text-[11px] font-bold text-sky-600 hover:underline flex items-center space-x-1"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>Reset Editor</span>
                      </button>
                    </div>

                    <div className="relative rounded-2xl bg-[#0F172A] border border-slate-700 overflow-hidden shadow-inner">
                      <div className="bg-[#1E293B] px-4 py-2 border-b border-slate-700 flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block"></span>
                          <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block"></span>
                          <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block"></span>
                          <span className="text-xs font-mono text-slate-400 ml-2">main.py</span>
                        </div>
                        <span className="text-[10px] font-mono text-sky-400 bg-sky-950 px-2 py-0.5 rounded border border-sky-800">
                          UTF-8 | Python 3.11
                        </span>
                      </div>

                      <textarea
                        value={pyCode}
                        onChange={(e) => setPyCode(e.target.value)}
                        rows={12}
                        className="w-full p-4 bg-transparent font-mono text-xs text-sky-200 focus:outline-none resize-y leading-relaxed"
                        spellCheck={false}
                      />
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <button
                        onClick={() => runPythonInterpreter(pyCode)}
                        className="px-6 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-xs font-bold shadow-md shadow-sky-500/20 flex items-center space-x-2 transition"
                      >
                        <Play className="w-4 h-4 fill-white" />
                        <span>Run Python Code</span>
                      </button>
                      <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                        Exec Time: <strong className="text-emerald-500">{pyExecTime} ms</strong>
                      </span>
                    </div>
                  </div>

                  {/* Right: Stdout Terminal Output (5 Cols) */}
                  <div className="lg:col-span-5 space-y-2">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center space-x-1.5">
                      <TerminalSquare className="w-4 h-4 text-emerald-500" />
                      <span>Console Stdout & Terminal</span>
                    </label>

                    <div className="rounded-2xl bg-[#090D16] p-4 border border-slate-800 font-mono text-xs h-[300px] overflow-y-auto space-y-1.5 shadow-inner">
                      <div className="text-slate-500 text-[10px] pb-1 border-b border-slate-800 flex items-center justify-between">
                        <span>Python Interactive Console v3.11</span>
                        <span className="text-emerald-400 font-bold">READY</span>
                      </div>

                      {pyError ? (
                        <div className="p-2.5 rounded-lg bg-rose-950/50 border border-rose-800/80 text-rose-300 whitespace-pre-wrap leading-normal text-[11px]">
                          {pyError}
                        </div>
                      ) : (
                        pyConsoleOutput.map((line, idx) => (
                          <div key={idx} className="flex items-start space-x-2 text-slate-200">
                            <span className="text-sky-500 select-none">&gt;&gt;&gt;</span>
                            <span className="text-emerald-300 font-mono whitespace-pre-wrap leading-relaxed">{line}</span>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </div>

                {/* Practical Learning Outcomes */}
                <div className="p-4 rounded-xl bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800 flex items-start space-x-3">
                  <Info className="w-5 h-5 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" />
                  <div className="text-xs space-y-1 text-sky-900 dark:text-sky-200">
                    <p className="font-bold">Student Practice Key Takeaway:</p>
                    <p>
                      Python uses clean indentation for block scope, dynamic typing for variables, and built-in function abstractions like <code className="font-mono font-bold bg-sky-200 dark:bg-sky-900 px-1 rounded">range()</code>, <code className="font-mono font-bold bg-sky-200 dark:bg-sky-900 px-1 rounded">len()</code>, and <code className="font-mono font-bold bg-sky-200 dark:bg-sky-900 px-1 rounded">sum()</code> to simplify data manipulation.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* COMPUTER SCIENCE SIMULATION 2: SQL Query Engine & Relational Lab */}
            {selectedGameId === "cs-sql" && (
              <div className="p-4 sm:p-5 rounded-2xl bg-[#F7F8FC] dark:bg-slate-800/80 border border-[#ECECEC] dark:border-slate-700 space-y-5">
                {/* Database Schema Viewer Tabs */}
                <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-700 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
                    <div className="flex items-center space-x-2">
                      <Database className="w-4 h-4 text-emerald-500" />
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-200">School Database Schema Viewer</span>
                    </div>
                    <div className="flex items-center space-x-1.5">
                      {(["students", "marks", "departments"] as const).map((tbl) => (
                        <button
                          key={tbl}
                          onClick={() => setActiveTableTab(tbl)}
                          className={`px-3 py-1 rounded-lg text-xs font-bold capitalize transition ${
                            activeTableTab === tbl
                              ? "bg-emerald-500 text-white shadow-sm"
                              : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
                          }`}
                        >
                          {tbl} ({sqlDb[tbl].length})
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Schema Table Mini Preview */}
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs font-mono">
                      <thead>
                        <tr className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                          {Object.keys(sqlDb[activeTableTab][0] || {}).map((col) => (
                            <th key={col} className="p-2 font-bold border-b border-slate-200 dark:border-slate-700">
                              {col}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {sqlDb[activeTableTab].slice(0, 4).map((row: any, rIdx) => (
                          <tr key={rIdx} className="border-b border-slate-100 dark:border-slate-800/60 hover:bg-slate-50 dark:hover:bg-slate-800/40">
                            {Object.values(row).map((val: any, cIdx) => (
                              <td key={cIdx} className="p-2 text-slate-700 dark:text-slate-300">
                                {String(val)}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Pre-made Query Quick Chips */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center space-x-1.5">
                    <DatabaseZap className="w-4 h-4 text-emerald-500" />
                    <span>Sample Practice SQL Queries (Click to load)</span>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {sampleSqlQueries.map((item, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          setSqlQuery(item.query);
                          executeSQLQuery(item.query);
                        }}
                        className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-emerald-500 text-[11px] font-bold text-slate-700 dark:text-slate-300 hover:text-emerald-600 transition shadow-sm"
                      >
                        ⚡ {item.title}
                      </button>
                    ))}
                  </div>
                </div>

                {/* SQL Editor */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">ANSI SQL Query Console</label>
                    <button
                      onClick={() => executeSQLQuery(sqlQuery)}
                      className="px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold shadow-md shadow-emerald-500/20 flex items-center space-x-2 transition"
                    >
                      <Play className="w-3.5 h-3.5 fill-white" />
                      <span>Execute Query</span>
                    </button>
                  </div>

                  <div className="relative rounded-2xl bg-[#0F172A] border border-slate-700 overflow-hidden shadow-inner">
                    <textarea
                      value={sqlQuery}
                      onChange={(e) => setSqlQuery(e.target.value)}
                      rows={3}
                      className="w-full p-4 bg-transparent font-mono text-xs text-emerald-300 focus:outline-none leading-relaxed resize-y"
                      spellCheck={false}
                    />
                  </div>
                </div>

                {/* Query Result Grid */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center space-x-1.5">
                      <Table className="w-4 h-4 text-sky-500" />
                      <span>Query Output Results Table</span>
                    </span>
                    {sqlResult && (
                      <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">
                        Query OK ({sqlResult.rowCount} rows in {sqlResult.timeMs} ms)
                      </span>
                    )}
                  </div>

                  {sqlError ? (
                    <div className="p-3 rounded-xl bg-rose-950/60 border border-rose-800 text-rose-300 text-xs font-mono">
                      ❌ SQL Error: {sqlError}
                    </div>
                  ) : sqlResult ? (
                    <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
                      <div className="overflow-x-auto max-h-[260px]">
                        <table className="w-full text-left text-xs font-mono">
                          <thead>
                            <tr className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 sticky top-0 border-b border-slate-200 dark:border-slate-700">
                              <th className="p-2.5 w-10 text-center font-bold text-slate-400">#</th>
                              {sqlResult.columns.map((col, idx) => (
                                <th key={idx} className="p-2.5 font-bold uppercase tracking-wider text-[#2563EB]">
                                  {col}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {sqlResult.rows.map((row, rIdx) => (
                              <tr
                                key={rIdx}
                                className="border-b border-slate-100 dark:border-slate-800/60 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition"
                              >
                                <td className="p-2.5 text-center text-slate-400 font-mono text-[10px]">{rIdx + 1}</td>
                                {row.map((val: any, cIdx: number) => (
                                  <td key={cIdx} className="p-2.5 text-slate-800 dark:text-slate-200">
                                    {String(val)}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  ) : null}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Experiment Completion Badge Modal Animation */}
      <AnimatePresence>
        {latestBadgeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md"
            onClick={() => setLatestBadgeModal(null)}
          >
            <motion.div
              initial={{ scale: 0.5, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.7, y: 20, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-[32px] p-6 sm:p-8 border-2 border-amber-400 dark:border-amber-500 shadow-[0_0_50px_rgba(245,158,11,0.35)] text-center space-y-5 overflow-hidden"
            >
              {/* Confetti Glow Background */}
              <div className="absolute inset-0 bg-gradient-to-b from-amber-500/10 via-transparent to-purple-500/10 pointer-events-none" />

              {/* Close Button */}
              <button
                onClick={() => setLatestBadgeModal(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-800 dark:hover:text-white transition"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Badge Header */}
              <div className="space-y-1">
                <span className="text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300 border border-amber-300">
                  🎉 EXPERIMENT COMPLETED!
                </span>
                <h3 className="text-xl font-black text-slate-900 dark:text-white mt-2">
                  Practical Badge Unlocked!
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {latestBadgeModal.gameTitle}
                </p>
              </div>

              {/* Animated Shiny Badge Icon */}
              <div className="relative my-3 flex justify-center">
                <motion.div
                  animate={{ rotate: [0, 5, -5, 0], scale: [1, 1.05, 1] }}
                  transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                  className={`w-28 h-28 rounded-full bg-gradient-to-tr ${latestBadgeModal.bgGradient} p-1 shadow-xl shadow-amber-500/20 flex items-center justify-center relative`}
                >
                  <div className="w-full h-full rounded-full bg-slate-900/90 flex flex-col items-center justify-center p-2 text-center border-2 border-white/30">
                    <span className="text-4xl filter drop-shadow">{latestBadgeModal.badgeIcon}</span>
                    <span className="text-[9px] font-black text-amber-300 tracking-wider uppercase mt-1 line-clamp-1">
                      {latestBadgeModal.subject} BADGE
                    </span>
                  </div>

                  {/* Pulsing Aura */}
                  <div className="absolute -inset-2 rounded-full bg-gradient-to-r from-amber-400 via-purple-500 to-emerald-400 blur-md opacity-40 -z-10 animate-pulse" />
                </motion.div>
              </div>

              {/* Badge Details Box */}
              <div className="space-y-1.5 bg-slate-50 dark:bg-slate-800/80 p-4 rounded-2xl border border-slate-200 dark:border-slate-700">
                <h4 className="text-base font-black text-amber-600 dark:text-amber-400 flex items-center justify-center space-x-1.5">
                  <Trophy className="w-4 h-4 text-amber-500" />
                  <span>{latestBadgeModal.badgeTitle}</span>
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {latestBadgeModal.desc}
                </p>
              </div>

              {/* XP Reward Banner */}
              <div className="flex items-center justify-center space-x-3 bg-emerald-50 dark:bg-emerald-950/60 p-3 rounded-xl border border-emerald-200 dark:border-emerald-800">
                <Sparkles className="w-5 h-5 text-emerald-500 animate-bounce" />
                <span className="text-xs font-black text-emerald-700 dark:text-emerald-300">
                  +{latestBadgeModal.xpEarned} STEM XP EARNED!
                </span>
                <span className="text-[10px] font-bold text-emerald-600 bg-emerald-200/50 dark:bg-emerald-900 px-2 py-0.5 rounded-full">
                  OFFICIAL BADGE
                </span>
              </div>

              {/* Action Button */}
              <button
                onClick={() => setLatestBadgeModal(null)}
                className={`w-full py-3.5 rounded-2xl bg-gradient-to-r ${latestBadgeModal.bgGradient} text-white font-black text-xs uppercase tracking-wider shadow-lg shadow-amber-500/25 hover:opacity-95 transition transform active:scale-95`}
              >
                Claim Badge & Continue
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
