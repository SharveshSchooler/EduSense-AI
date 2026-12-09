import { SubjectPortion } from "../types";

export const DEFAULT_SUBJECT_PORTIONS: Record<string, SubjectPortion[]> = {
  Mathematics: [
    {
      id: "p-math-1",
      topicName: "Relations and Functions (Equivalence Relations & One-One/Onto)",
      chapter: "Chapter 1",
      status: "Completed",
      masteryScore: 94,
      completedDate: "2026-06-15",
      notes: "Equivalence relations require Reflexive, Symmetric, and Transitive conditions. Bijection requires both Injective (1-1) and Surjective (Onto) mappings.",
      detailedNotes: {
        summary: "Mastered set-theoretic mappings, domain/codomain conditions, and composite functions. Equivalence classes partition a set into mutually disjoint subsets.",
        keyPoints: [
          "Reflexive: (a, a) ∈ R for every a ∈ A.",
          "Symmetric: If (a, b) ∈ R, then (b, a) ∈ R.",
          "Transitive: If (a, b) ∈ R and (b, c) ∈ R, then (a, c) ∈ R.",
          "Injective (One-One): f(x1) = f(x2) ⇒ x1 = x2.",
          "Surjective (Onto): For every y ∈ Y, there exists x ∈ X such that f(x) = y.",
        ],
        formulasOrDefinitions: [
          "Number of relations from set A (n elements) to B (m elements) = 2^(n*m)",
          "Number of bijective functions on set A (n elements) = n!",
          "Composite function: (g ∘ f)(x) = g(f(x))",
        ],
        examTips: "In 4-mark questions, always show explicit steps for proving reflexivity, symmetry, and transitivity before concluding equivalence.",
        practiceQuestions: [
          "Prove that the relation R on Z defined by R = {(a,b) : 2 divides (a-b)} is an equivalence relation.",
          "Check if f: R → R given by f(x) = x^3 is bijective.",
        ],
      },
    },
    {
      id: "p-math-2",
      topicName: "Inverse Trigonometric Functions (Principal Value Branches)",
      chapter: "Chapter 2",
      status: "Completed",
      masteryScore: 90,
      completedDate: "2026-06-22",
      notes: "Strict principal value branch constraints: sin⁻¹(x) ∈ [-π/2, π/2], cos⁻¹(x) ∈ [0, π], tan⁻¹(x) ∈ (-π/2, π/2).",
      detailedNotes: {
        summary: "Inverse trigonometric functions are defined only when domain restrictions ensure bijective properties. Simplification of trig expressions using identity substitutions.",
        keyPoints: [
          "sin⁻¹(x) domain [-1, 1], range [-π/2, π/2]",
          "cos⁻¹(x) domain [-1, 1], range [0, π]",
          "tan⁻¹(x) domain R, range (-π/2, π/2)",
          "sin⁻¹(-x) = -sin⁻¹(x) whereas cos⁻¹(-x) = π - cos⁻¹(x)",
        ],
        formulasOrDefinitions: [
          "sin⁻¹(x) + cos⁻¹(x) = π/2 for x ∈ [-1, 1]",
          "tan⁻¹(x) + tan⁻¹(y) = tan⁻¹((x+y)/(1-xy)) when xy < 1",
          "2tan⁻¹(x) = sin⁻¹(2x/(1+x²)) = cos⁻¹((1-x²)/(1+x²)) = tan⁻¹(2x/(1-x²))",
        ],
        examTips: "Always adjust angles outside principal ranges into the principal interval before taking inverse functions.",
        practiceQuestions: [
          "Evaluate cos⁻¹(cos(13π/6)).",
          "Solve for x: tan⁻¹(2x) + tan⁻¹(3x) = π/4.",
        ],
      },
    },
    {
      id: "p-math-3",
      topicName: "Matrices (Operations, Transpose & Symmetric Matrices)",
      chapter: "Chapter 3",
      status: "Completed",
      masteryScore: 92,
      completedDate: "2026-07-02",
      notes: "Matrix multiplication is non-commutative (AB ≠ BA in general). Every square matrix can be uniquely expressed as sum of symmetric and skew-symmetric matrices.",
      detailedNotes: {
        summary: "Operations on matrices, order compatibility for addition and multiplication, transpose rules, and elementary row operations.",
        keyPoints: [
          "Symmetric Matrix: Aᵀ = A",
          "Skew-Symmetric Matrix: Aᵀ = -A (All diagonal elements are zero)",
          "A = 1/2(A + Aᵀ) + 1/2(A - Aᵀ)",
          "(AB)ᵀ = Bᵀ Aᵀ (Reversal law for transpose)",
        ],
        formulasOrDefinitions: [
          "Matrix multiplication order: (m × n) * (n × p) = (m × p)",
          "A * I = I * A = A where I is identity matrix",
        ],
        examTips: "Be careful with sign changes in skew-symmetric matrices and non-commutativity in matrix algebraic expansions.",
        practiceQuestions: [
          "Express matrix A = [[3, 5], [1, -1]] as the sum of a symmetric and skew-symmetric matrix.",
          "If A and B are symmetric matrices of same order, prove that AB - BA is skew-symmetric.",
        ],
      },
    },
    {
      id: "p-math-4",
      topicName: "Determinants & System of Linear Equations (Matrix Method)",
      chapter: "Chapter 4",
      status: "Completed",
      masteryScore: 88,
      completedDate: "2026-07-12",
      notes: "Solving AX = B using inverse matrix X = A⁻¹ B where A⁻¹ = (1/|A|) adj(A). |A| ≠ 0 guarantees a unique solution.",
      detailedNotes: {
        summary: "Evaluation of 3x3 determinants, minorm cofactors, adjoint matrices, and solving consistent/inconsistent systems of linear equations.",
        keyPoints: [
          "|A| = 0 ⇒ Matrix is Singular; |A| ≠ 0 ⇒ Non-Singular.",
          "A * adj(A) = adj(A) * A = |A| I",
          "|adj(A)| = |A|^(n-1) for order n",
          "Consistency test: If |A| = 0 and adj(A)*B = 0 ⇒ Infinitely many solutions; if adj(A)*B ≠ 0 ⇒ No solution.",
        ],
        formulasOrDefinitions: [
          "A⁻¹ = (1 / |A|) * adj(A)",
          "|kA| = kⁿ |A| for n × n matrix",
        ],
        examTips: "Check determinant calculation double sign errors carefully. Matrix method 6-mark questions require step-by-step cofactor verification.",
        practiceQuestions: [
          "Solve using matrix method: 2x - 3y + 5z = 11, 3x + 2y - 4z = -5, x + y - 2z = -3.",
          "If A is a square matrix of order 3 with |A| = 5, find |adj(A)|.",
        ],
      },
    },
    {
      id: "p-math-5",
      topicName: "Continuity & Differentiability (Chain Rule & Parametric Derivatives)",
      chapter: "Chapter 5",
      status: "Completed",
      masteryScore: 85,
      completedDate: "2026-07-22",
      notes: "Continuity condition: lim_{x→c} f(x) = f(c). Parametric dy/dx = (dy/dt) / (dx/dt). Second derivative d²y/dx² = d/dt(dy/dx) * (dt/dx).",
      detailedNotes: {
        summary: "Limits continuity, differentiability tests, implicit function derivatives, logarithmic differentiation, and parametric differentiation.",
        keyPoints: [
          "LHL = RHL = f(c) at x = c implies continuity.",
          "Differentiability implies continuity, but continuous functions may not be differentiable (e.g. |x| at x=0).",
          "Logarithmic differentiation useful for y = [f(x)]^(g(x)).",
        ],
        formulasOrDefinitions: [
          "d/dx (u * v) = u v' + v u'",
          "d/dx (u / v) = (v u' - u v') / v²",
          "Parametric second derivative: d²y/dx² = [d/dt(dy/dx)] / (dx/dt)",
        ],
        examTips: "In parametric second-order derivatives, don't forget to multiply by (dt/dx) at the end!",
        practiceQuestions: [
          "If y = (sin x)^(x) + sin⁻¹(√x), find dy/dx.",
          "Find d²y/dx² if x = a(θ + sin θ) and y = a(1 - cos θ) at θ = π/2.",
        ],
      },
    },
    {
      id: "p-math-6",
      topicName: "Applications of Derivatives (Rate of Change, Tangents, Maxima & Minima)",
      chapter: "Chapter 6",
      status: "In Progress",
      targetDate: "2026-08-08",
      estimatedHours: 6,
      notes: "AI Diagnostic: Speed drops during multi-step rate of change optimization & word problems. Maxima/Minima requires First or Second Derivative Test.",
      detailedNotes: {
        summary: "Increasing/decreasing functions (f'(x) > 0 or < 0), rate of change of quantities, critical points, and word problem optimization for maxima and minima.",
        keyPoints: [
          "f(x) strictly increasing on (a,b) if f'(x) > 0 for all x ∈ (a,b).",
          "Critical points: f'(x) = 0 or f'(x) is undefined.",
          "Second derivative test: f'(c) = 0 and f''(c) < 0 ⇒ Local Maximum; f''(c) > 0 ⇒ Local Minimum.",
        ],
        formulasOrDefinitions: [
          "Rate of change: dy/dt = (dy/dx) * (dx/dt)",
          "Volume of cylinder = π r² h, Surface area = 2π r h + 2π r²",
          "Volume of cone = (1/3) π r² h",
        ],
        examTips: "In 6-mark word problems (e.g. cone inscribed in sphere), clearly write the single-variable function before differentiating.",
        practiceQuestions: [
          "Find the volume of the largest cylinder that can be inscribed in a sphere of radius R.",
          "A ladder 5 m long is leaning against a wall. The bottom of the ladder is pulled along the ground away from the wall at 2 cm/s. How fast is its height decreasing when the foot is 4 m away?",
        ],
      },
    },
    {
      id: "p-math-7",
      topicName: "Integrals (Indefinite, Definite & Partial Fractions)",
      chapter: "Chapter 7",
      status: "In Progress",
      targetDate: "2026-08-20",
      estimatedHours: 8,
      notes: "Integration by parts formula: ∫ u v dx = u ∫ v dx - ∫ [ u' (∫ v dx) ] dx. Definite integral property: ∫₀ᵃ f(x)dx = ∫₀ᵃ f(a-x)dx.",
      detailedNotes: {
        summary: "Indefinite integration techniques (substitution, partial fractions, integration by parts), standard forms, and properties of definite integrals.",
        keyPoints: [
          "ILATE rule for choosing first function u in integration by parts (Inverse, Logarithmic, Algebraic, Trigonometric, Exponential).",
          "King's property: ∫ₐᵇ f(x) dx = ∫ₐᵇ f(a + b - x) dx",
          "Odd function property: ∫₋ₐᵃ f(x) dx = 0 if f(-x) = -f(x)",
        ],
        formulasOrDefinitions: [
          "∫ (dx / (x² + a²)) = (1/a) tan⁻¹(x/a) + C",
          "∫ eˣ [f(x) + f'(x)] dx = eˣ f(x) + C",
          "∫ √(a² - x²) dx = (x/2)√(a² - x²) + (a²/2) sin⁻¹(x/a) + C",
        ],
        examTips: "For eˣ [f(x) + f'(x)] integration questions, clearly identify f(x) and f'(x) to write the direct answer in 1-2 steps.",
        practiceQuestions: [
          "Evaluate ∫₀^(π/2) (√sin x / (√sin x + √cos x)) dx.",
          "Find ∫ (x² + 1) / (x⁴ + 1) dx.",
        ],
      },
    },
    {
      id: "p-math-8",
      topicName: "Applications of Integrals (Area Under Simple Curves & Regions)",
      chapter: "Chapter 8",
      status: "Yet to Complete",
      targetDate: "2026-08-30",
      estimatedHours: 4,
      notes: "Area enclosed between curves: A = ∫ₐᵇ [f_upper(x) - g_lower(x)] dx. Sketching the region first is mandatory.",
      detailedNotes: {
        summary: "Evaluating bounded areas using vertical or horizontal strips. Areas bounded by parabolas, circles, ellipses, and straight lines.",
        keyPoints: [
          "Area bounded by curve y = f(x), x-axis and x=a to x=b is A = ∫ₐᵇ |y| dx.",
          "Identify points of intersection of two curves before setting integration limits.",
        ],
        formulasOrDefinitions: [
          "Standard Circle: x² + y² = r²",
          "Standard Ellipse: x²/a² + y²/b² = 1 (Area = π a b)",
          "Standard Parabola: y² = 4ax or x² = 4ay",
        ],
        examTips: "Always draw a labeled neat diagram showing the bounded region and shade the area before writing integration integrals.",
        practiceQuestions: [
          "Find the area bounded by the circle x² + y² = 16 and the parabola y² = 6x.",
          "Find the area of the region bounded by y = x² and y = x.",
        ],
      },
    },
    {
      id: "p-math-9",
      topicName: "Differential Equations (Variable Separable & Homogeneous DEs)",
      chapter: "Chapter 9",
      status: "Yet to Complete",
      targetDate: "2026-09-10",
      estimatedHours: 6,
      notes: "Linear DE form dy/dx + P y = Q has Integrating Factor I.F. = e^(∫ P dx). Solution: y * I.F. = ∫ (Q * I.F.) dx + C.",
      detailedNotes: {
        summary: "Order and degree determination, variable separable method, homogeneous differential equations (y = v x substitution), and linear first-order differential equations.",
        keyPoints: [
          "Order = highest derivative present; Degree = power of highest derivative when DE is polynomial in derivatives.",
          "Homogeneous DE: dy/dx = f(x,y)/g(x,y) where both are same degree. Substitute y = vx.",
          "First order linear DE: dy/dx + Py = Q, I.F. = e^(∫P dx).",
        ],
        formulasOrDefinitions: [
          "Integrating Factor I.F. = e^(∫ P dx)",
          "General solution: y * I.F. = ∫ (Q * I.F.) dx + C",
        ],
        examTips: "When solving dx/dy + Px = Q, I.F. becomes e^(∫ P dy) and solution is x * I.F. = ∫ (Q * I.F.) dy + C.",
        practiceQuestions: [
          "Find the general solution of x dy/dx + 2y = x² log x.",
          "Solve the differential equation: (x² + y²) dx + 2xy dy = 0.",
        ],
      },
    },
    {
      id: "p-math-10",
      topicName: "Vector Algebra (Scalar Dot Product & Vector Cross Product)",
      chapter: "Chapter 10",
      status: "Yet to Complete",
      targetDate: "2026-09-20",
      estimatedHours: 5,
      notes: "Dot product: a · b = |a||b| cos θ. Cross product: a × b = |a||b| sin θ n̂. Perpendicular vectors ⇒ a · b = 0. Parallel vectors ⇒ a × b = 0.",
      detailedNotes: {
        summary: "Vector addition, magnitude, unit vectors, direction cosines/ratios, scalar product, vector product, and projection of vectors.",
        keyPoints: [
          "Unit vector in direction of vector a: â = a / |a|",
          "Projection of vector a on vector b = (a · b) / |b|",
          "Area of parallelogram with adjacent vectors a and b = |a × b|",
          "Area of triangle with adjacent vectors a and b = 1/2 |a × b|",
        ],
        formulasOrDefinitions: [
          "a · b = a1 b1 + a2 b2 + a3 b3",
          "a × b = determinant matrix [[i, j, k], [a1, a2, a3], [b1, b2, b3]]",
          "Cos θ = (a · b) / (|a| |b|)",
        ],
        examTips: "Remember scalar projection gives a number, whereas vector projection multiplies scalar projection by the unit vector b̂.",
        practiceQuestions: [
          "Find the unit vector perpendicular to both a = 2i + j + k and b = i - j + 2k.",
          "Find the projection of vector a = i + 3j + 7k on vector b = 7i - j + 8k.",
        ],
      },
    },
    {
      id: "p-math-11",
      topicName: "Three Dimensional Geometry (Lines, Planes & Shortest Distance)",
      chapter: "Chapter 11",
      status: "Yet to Complete",
      targetDate: "2026-09-30",
      estimatedHours: 6,
      notes: "Vector equation of line: r = a + λ b. Shortest distance between skew lines r1 = a1 + λ b1 and r2 = a2 + μ b2 is d = |(a2 - a1) · (b1 × b2)| / |b1 × b2|.",
      detailedNotes: {
        summary: "Direction cosines and ratios of lines in 3D, vector and Cartesian equations of lines, angle between lines, and shortest distance between skew lines.",
        keyPoints: [
          "Direction cosines l, m, n satisfy l² + m² + n² = 1.",
          "Skew lines are non-parallel, non-intersecting lines in 3D space.",
          "If d = 0, lines intersect.",
        ],
        formulasOrDefinitions: [
          "Line through point a parallel to b: r = a + λ b",
          "Cartesian line form: (x - x1)/a = (y - y1)/b = (z - z1)/c",
          "Shortest Distance d = |(a2 - a1) · (b1 × b2)| / |b1 × b2|",
        ],
        examTips: "Convert Cartesian line equations into standard form (x - x1)/a with positive coefficient 1 for x, y, z before extracting direction ratios.",
        practiceQuestions: [
          "Find the shortest distance between lines r = (i+2j+k) + λ(i-j+k) and r = (2i-j-k) + μ(2i+j+2k).",
          "Find vector equation of line passing through (1,2,-4) and perpendicular to lines (x-8)/3 = (y+19)/-16 = (z-10)/7 and (x-15)/3 = (y-29)/8 = (z-5)/-5.",
        ],
      },
    },
    {
      id: "p-math-12",
      topicName: "Linear Programming (Graphical Feasible Region & Corner Point Method)",
      chapter: "Chapter 12",
      status: "Yet to Complete",
      targetDate: "2026-10-10",
      estimatedHours: 3,
      notes: "Maximize/Minimize Z = ax + by subject to linear inequalities. Optimal value occurs at one of the corner points of the feasible region.",
      detailedNotes: {
        summary: "Formulating LPP models, plotting feasible regions for system of linear inequalities, corner point theorem, and bounded vs unbounded feasible regions.",
        keyPoints: [
          "Feasible region is the common region determined by all constraints including non-negativity (x ≥ 0, y ≥ 0).",
          "Corner point method evaluates Z at all vertex coordinates.",
          "If region is unbounded, test if open half plane ax + by > M (or < m) has any common points with feasible region.",
        ],
        formulasOrDefinitions: [
          "Objective function: Z = ax + by",
          "Non-negativity constraints: x ≥ 0, y ≥ 0",
        ],
        examTips: "Always shade the correct half-plane by testing point (0,0) and clearly label all corner points with coordinates.",
        practiceQuestions: [
          "Solve graphically: Maximize Z = 4x + y subject to x + y ≤ 50, 3x + y ≤ 90, x ≥ 0, y ≥ 0.",
          "Minimize Z = 3x + 5y subject to x + 3y ≥ 3, x + y ≥ 2, x, y ≥ 0.",
        ],
      },
    },
    {
      id: "p-math-13",
      topicName: "Probability (Conditional Probability, Bayes' Theorem & Random Variables)",
      chapter: "Chapter 13",
      status: "Yet to Complete",
      targetDate: "2026-10-20",
      estimatedHours: 5,
      notes: "Bayes' Theorem: P(Ei|A) = [P(Ei) P(A|Ei)] / [Σ P(Ek) P(A|Ek)]. Multiplication theorem: P(A ∩ B) = P(A) P(B|A).",
      detailedNotes: {
        summary: "Conditional probability P(A|B) = P(A∩B)/P(B), independent events, law of total probability, and Bayes' theorem applications.",
        keyPoints: [
          "Independent events: P(A ∩ B) = P(A) * P(B).",
          "Partition of sample space: E1, E2, ... En are mutually exclusive and exhaustive.",
          "Bayes' Theorem updates prior probabilities with experimental evidence.",
        ],
        formulasOrDefinitions: [
          "P(A|B) = P(A ∩ B) / P(B)",
          "Bayes' formula: P(E1|A) = [P(E1) P(A|E1)] / [P(E1)P(A|E1) + P(E2)P(A|E2)]",
          "Mean of Random Variable E(X) = Σ xi pi",
        ],
        examTips: "In 6-mark Bayes' theorem problems, explicitly define event A (the observed outcome) and events E1, E2, E3 (the mutually exclusive causes).",
        practiceQuestions: [
          "Bag I contains 3 red and 4 black balls, Bag II contains 5 red and 6 black balls. One ball is drawn at random and found red. Find the probability it was drawn from Bag II.",
          "A speaker speaks truth in 80% cases. A die is thrown and he reports it is a six. Find probability it is actually a six.",
        ],
      },
    },
  ],

  Physics: [
    {
      id: "p-phys-1",
      topicName: "Electric Charges and Fields (Coulomb's Law & Gauss's Theorem)",
      chapter: "Chapter 1",
      status: "Completed",
      masteryScore: 95,
      completedDate: "2026-06-14",
      notes: "Coulomb's Law F = k q1 q2 / r². Electric flux Φ = ∮ E · dA = q_enclosed / ε₀. Field due to infinitely long wire E = λ / (2πε₀r).",
      detailedNotes: {
        summary: "Quantization and conservation of electric charge, dipole electric field calculations, electric flux, and Gauss's law derivations for wire, sheet, and shell.",
        keyPoints: [
          "Quantization of charge: Q = ± ne (e = 1.6 × 10⁻¹⁹ C).",
          "Electric dipole moment p = q * 2a (directed from -q to +q).",
          "Axial field of dipole E_axial = 2kp / r³; Equatorial field E_equatorial = kp / r³.",
          "Gauss's Law: Total flux Φ = q_in / ε₀.",
        ],
        formulasOrDefinitions: [
          "Coulomb's Force: F = (1 / 4πε₀) * (q1 q2 / r²)",
          "Field of infinite plane sheet: E = σ / (2ε₀)",
          "Torque on dipole in uniform field: τ = p × E = p E sin θ",
        ],
        examTips: "Draw field line diagrams cleanly. Ensure vector arrows on electric dipole fields point in the correct direction.",
        practiceQuestions: [
          "Derive electric field due to an infinitely long thin straight charged wire using Gauss's law.",
          "An electric dipole of moment 4 × 10⁻⁹ C m is aligned at 30° with uniform field of 5 × 10⁴ N/C. Calculate torque.",
        ],
      },
    },
    {
      id: "p-phys-2",
      topicName: "Electrostatic Potential and Capacitance (Dielectrics & Energy Stored)",
      chapter: "Chapter 2",
      status: "Completed",
      masteryScore: 91,
      completedDate: "2026-06-25",
      notes: "Potential V = k q / r. Capacitance of parallel plate C = Aε₀ / d. With dielectric slab C' = K C. Energy stored U = 1/2 C V².",
      detailedNotes: {
        summary: "Electric potential difference, equipotential surfaces, potential energy of charge systems, parallel plate capacitor with and without dielectric slab.",
        keyPoints: [
          "Equipotential surfaces are always perpendicular to electric field lines. Work done moving charge on equipotential surface = 0.",
          "Capacitors in series: 1/C_eq = 1/C1 + 1/C2; Capacitors in parallel: C_eq = C1 + C2.",
          "Dielectric constant K increases capacitance while reducing internal field E = E₀ / K.",
        ],
        formulasOrDefinitions: [
          "Potential due to point charge: V = q / (4πε₀r)",
          "Parallel plate capacitance: C = ε₀A / d",
          "Energy density in electric field: u = 1/2 ε₀ E²",
        ],
        examTips: "Distinguish between battery connected vs battery disconnected when inserting dielectric slab in capacitor conceptual numericals.",
        practiceQuestions: [
          "Derive capacitance of parallel plate capacitor with dielectric slab of thickness t < d inserted between plates.",
          "Three capacitors of capacitance 2 pF, 3 pF, and 4 pF are connected in parallel. Determine total capacitance and charge on each if connected to 100 V supply.",
        ],
      },
    },
    {
      id: "p-phys-3",
      topicName: "Current Electricity (Ohm's Law, Drift Velocity & Kirchhoff's Rules)",
      chapter: "Chapter 3",
      status: "Completed",
      masteryScore: 89,
      completedDate: "2026-07-05",
      notes: "Drift velocity vd = -e E τ / m. Current density J = n e vd = σ E. Kirchhoff's Junction Rule (Σ I = 0) & Loop Rule (Σ ΔV = 0).",
      detailedNotes: {
        summary: "Mechanism of conduction in metals, temperature dependence of resistance, internal resistance of cells, and Wheatstone bridge balancing condition.",
        keyPoints: [
          "Drift velocity vd is directly proportional to relaxation time τ and electric field E.",
          "Ohm's law microscopic form: J = σ E.",
          "Temperature coefficient α: R_t = R₀(1 + α ΔT). Semiconductors have negative α.",
          "Wheatstone Bridge balanced condition: P/Q = R/S.",
        ],
        formulasOrDefinitions: [
          "Drift velocity: vd = (e V τ) / (m L)",
          "Resistance: R = ρ L / A",
          "Terminal voltage V = E - I r (during discharge) or V = E + I r (during charging)",
        ],
        examTips: "In Kirchhoff's loop rule equations, strictly adhere to your chosen sign convention for potential drops across resistors and EMFs.",
        practiceQuestions: [
          "Derive expression for drift velocity of free electrons in a conductor in terms of relaxation time.",
          "State Kirchhoff's rules and derive balanced condition of Wheatstone bridge.",
        ],
      },
    },
    {
      id: "p-phys-4",
      topicName: "Moving Charges and Magnetism (Biot-Savart & Ampere's Circuital Law)",
      chapter: "Chapter 4",
      status: "Completed",
      masteryScore: 87,
      completedDate: "2026-07-16",
      notes: "Biot-Savart Law dB = (μ₀/4π) (I dl × r̂) / r². Magnetic field at center of circular loop B = μ₀ I / (2R). Lorentz force F = q(v × B).",
      detailedNotes: {
        summary: "Magnetic force on moving charges and current wires, Biot-Savart applications, Ampere's circuital law for solenoid/toroid, and moving coil galvanometer.",
        keyPoints: [
          "Force on current wire F = I (L × B) = I L B sin θ.",
          "Path of charged particle in magnetic field: Circular if θ=90° (r = mv/qB), Helical if θ≠90°.",
          "Galvanometer conversion: To Ammeter connect low shunt resistor S in parallel; To Voltmeter connect high resistor R in series.",
        ],
        formulasOrDefinitions: [
          "Biot-Savart Law: dB = (μ₀/4π) (I dl sin θ) / r²",
          "Ampere's Law: ∮ B · dl = μ₀ I_enclosed",
          "Force between parallel currents: F/L = (μ₀ I1 I2) / (2π d)",
        ],
        examTips: "Clearly state Fleming's Left Hand Rule or Right Hand Thumb Rule when indicating direction of magnetic force and field.",
        practiceQuestions: [
          "Derive expression for magnetic field on axis of a circular current carrying loop.",
          "Explain principle and working of a moving coil galvanometer. How is it converted into an ammeter?",
        ],
      },
    },
    {
      id: "p-phys-5",
      topicName: "Magnetism and Matter (Bar Magnets, Earth's Field & Magnetic Materials)",
      chapter: "Chapter 5",
      status: "Completed",
      masteryScore: 85,
      completedDate: "2026-07-25",
      notes: "Magnetic dipole moment M = m * 2l. Earth's magnetic elements: Declination, Dip Angle δ, and Horizontal Intensity BH = B cos δ.",
      detailedNotes: {
        summary: "Bar magnet as equivalent solenoid, magnetic field lines, Earth's magnetic field components, and paramagnetic, diamagnetic, ferromagnetic substances.",
        keyPoints: [
          "Gauss's Law in Magnetism: ∮ B · dA = 0 (No isolated magnetic monopoles exist).",
          "Diamagnetic: Susceptibility χ is small and negative (e.g. Bismuth, Water).",
          "Paramagnetic: Susceptibility χ is small and positive (e.g. Aluminium, Oxygen).",
          "Ferromagnetic: Susceptibility χ is very large and positive (e.g. Iron, Nickel, Cobalt).",
        ],
        formulasOrDefinitions: [
          "Horizontal component of Earth's field: BH = B cos δ",
          "Vertical component: BV = B sin δ, tan δ = BV / BH",
          "Magnetic susceptibility: χ = M / H",
        ],
        examTips: "Memorize comparison table of Dia, Para, and Ferro materials regarding relative permeability μr and response to non-uniform magnetic fields.",
        practiceQuestions: [
          "Distinguish between diamagnetic, paramagnetic, and ferromagnetic materials on basis of susceptibility and behavior in magnetic fields.",
          "At a place, horizontal component of Earth's magnetic field is 0.3 G and total field is 0.5 G. Find angle of dip.",
        ],
      },
    },
    {
      id: "p-phys-6",
      topicName: "Electromagnetic Induction (Faraday's & Lenz's Laws, Self/Mutual Inductance)",
      chapter: "Chapter 6",
      status: "In Progress",
      targetDate: "2026-08-10",
      estimatedHours: 5,
      notes: "Faraday's Law e = -dΦ/dt. Lenz's Law gives direction obeying energy conservation. Motional EMF e = B L v. Self inductance flux Φ = L I.",
      detailedNotes: {
        summary: "Magnetic flux changes, induced EMF generation mechanisms, motional EMF derivation, eddy currents, and self/mutual inductance coefficients.",
        keyPoints: [
          "Lenz's law enforces law of conservation of energy: induced current opposes cause of flux change.",
          "Motional EMF e = B L v across rod moving with velocity v in field B.",
          "Self-inductance of long solenoid: L = μ₀ N² A / L.",
          "Mutual inductance between two coaxial solenoids: M = μ₀ N1 N2 A / L.",
        ],
        formulasOrDefinitions: [
          "Induced EMF: e = -N (dΦ / dt)",
          "Energy stored in inductor: U = 1/2 L I²",
          "Mutual inductance coefficient: M = e / (dI / dt)",
        ],
        examTips: "In Lenz's law questions, clearly describe whether induced current is clockwise or counter-clockwise as seen from the viewer's position.",
        practiceQuestions: [
          "State Faraday's laws of electromagnetic induction and Lenz's law. Show how Lenz's law obeys conservation of energy.",
          "Derive expression for self-inductance of a long air-cored solenoid.",
        ],
      },
    },
    {
      id: "p-phys-7",
      topicName: "Alternating Current (LCR Series Circuits, Resonance & Transformers)",
      chapter: "Chapter 7",
      status: "In Progress",
      targetDate: "2026-08-20",
      estimatedHours: 6,
      notes: "LCR Impedance Z = √[R² + (XL - XC)²]. Resonant frequency fr = 1 / (2π√LC). Transformer voltage ratio Vs/Vp = Ns/Np = Ip/Is.",
      detailedNotes: {
        summary: "AC voltage across R, L, C elements, phasor diagrams, LCR series circuit impedance, quality factor Q, power factor cos φ, and step-up/step-down transformers.",
        keyPoints: [
          "Capacitive reactance XC = 1 / (2π f C); Inductive reactance XL = 2π f L.",
          "At resonance: XL = XC ⇒ Z = R (minimum impedance), current I = V/R is maximum.",
          "Power in AC circuit: P_avg = V_rms I_rms cos φ.",
          "Power factor cos φ = R / Z. Pure L or C has cos φ = 0 (Wattless Current).",
        ],
        formulasOrDefinitions: [
          "Impedance: Z = √[R² + (XL - XC)²]",
          "Resonant Frequency: ω₀ = 1 / √(LC)",
          "Quality Factor: Q = (ω₀ L) / R = (1 / R) √(L / C)",
        ],
        examTips: "Always draw the clear vector phasor diagram showing V_R, V_L, and V_C before writing the impedance formula derivation.",
        practiceQuestions: [
          "Derive expression for impedance and phase angle in a series LCR circuit using phasor diagram.",
          "A series LCR circuit with R = 20 Ω, L = 1.5 H, and C = 35 μF is connected to a 200 V, 50 Hz AC supply. Calculate impedance and current at resonance.",
        ],
      },
    },
    {
      id: "p-phys-8",
      topicName: "Electromagnetic Waves (Displacement Current & EM Spectrum)",
      chapter: "Chapter 8",
      status: "Yet to Complete",
      targetDate: "2026-08-30",
      estimatedHours: 3,
      notes: "Maxwell's displacement current ID = ε₀ (dΦE/dt). Speed of EM waves c = 1 / √(μ₀ε₀) = E₀ / B₀ = 3 × 10⁸ m/s.",
      detailedNotes: {
        summary: "Inconsistency in Ampere's law, displacement current introduction, transverse nature of EM waves, and complete spectrum application range.",
        keyPoints: [
          "Transverse wave: Electric field E and Magnetic field B are perpendicular to each other and to wave propagation direction.",
          "Radio waves: Communication (300 GHz - 3 kHz).",
          "Microwaves: Radar & Microwave ovens (1 - 300 GHz).",
          "Infrared: Thermal imaging & Remote controls.",
          "Ultraviolet: Water purification & Sterilization.",
          "X-Rays: Medical bone fracture detection.",
          "Gamma Rays: Cancer radiation therapy.",
        ],
        formulasOrDefinitions: [
          "Displacement Current: ID = ε₀ (dΦE / dt)",
          "Wave Speed: c = 1 / √(μ₀ ε₀)",
          "Energy Density: u = 1/2 ε₀ E² + 1/2 (B² / μ₀)",
        ],
        examTips: "Remember EM wave frequency remains unchanged when entering different media, but speed and wavelength change.",
        practiceQuestions: [
          "What is displacement current? Why did Maxwell introduce it? Express modified Ampere-Maxwell law.",
          "Arrange Radio waves, X-rays, Micro waves, and Gamma rays in increasing order of frequency. State one application of each.",
        ],
      },
    },
    {
      id: "p-phys-9",
      topicName: "Ray Optics and Optical Instruments (Refraction, Lenses, Prism & Telescopes)",
      chapter: "Chapter 9",
      status: "Yet to Complete",
      targetDate: "2026-09-12",
      estimatedHours: 8,
      notes: "Lens Maker's Formula 1/f = (μ - 1)(1/R1 - 1/R2). Refraction at spherical surface (μ2/v - μ1/u = (μ2-μ1)/R). Telescope magnification M = -fo / fe.",
      detailedNotes: {
        summary: "Laws of reflection and refraction, total internal reflection (TIR), thin lens formula, prism deviation angle formula, compound microscope, and astronomical telescope.",
        keyPoints: [
          "Total Internal Reflection condition: Light travels from denser to rarer medium and angle of incidence i > Critical angle ic (sin ic = 1/μ).",
          "Prism formula: μ = sin((A + Dm)/2) / sin(A/2).",
          "Astronomical Telescope in normal adjustment: Length L = fo + fe, Magnification M = -fo / fe.",
          "Compound Microscope Magnification: M = (-L / fo) * (1 + D / fe).",
        ],
        formulasOrDefinitions: [
          "Lens Maker's Formula: 1/f = (μ - 1) [1/R1 - 1/R2]",
          "Power of Lens P = 1 / f (meters), Units: Dioptres (D)",
          "Combined Lens Power: P = P1 + P2",
        ],
        examTips: "Draw ray diagrams with arrowheads on every ray! Missing arrows in ray diagrams leads to mark deductions.",
        practiceQuestions: [
          "Derive Lens Maker's formula for a thin convex lens.",
          "Draw a neat labeled ray diagram of a astronomical telescope in normal adjustment and write its magnifying power formula.",
        ],
      },
    },
    {
      id: "p-phys-10",
      topicName: "Wave Optics (Huygens Principle, YDSE Interference & Diffraction)",
      chapter: "Chapter 10",
      status: "Yet to Complete",
      targetDate: "2026-09-22",
      estimatedHours: 6,
      notes: "Huygens wavelets principle. Interference fringe width β = λ D / d. Constructive condition Δx = nλ; Destructive Δx = (2n-1)λ/2.",
      detailedNotes: {
        summary: "Wavefronts, Huygens' construction for reflection and refraction, coherent sources, Young's Double Slit Experiment (YDSE), and single slit diffraction.",
        keyPoints: [
          "Spherical wavefront from point source; Plane wavefront from distant source.",
          "YDSE Fringe Width: β = λ D / d (independent of fringe order n).",
          "Central maximum in diffraction has width 2λD / a (double the width of secondary maxima).",
          "Difference: Interference has bright fringes of equal intensity; Diffraction maxima decrease rapidly in intensity.",
        ],
        formulasOrDefinitions: [
          "Fringe Width: β = (λ D) / d",
          "Intensity I = I1 + I2 + 2√(I1 I2) cos φ",
          "Single Slit Angular Width = 2λ / a",
        ],
        examTips: "In YDSE numericals, ensure units of λ (nm), d (mm), and D (m) are converted into standard meters before calculating β.",
        practiceQuestions: [
          "State Huygens' principle. Using it, prove laws of refraction of light at a plane interface.",
          "In Young's double slit experiment using monochromatic light of wavelength 600 nm, fringe width is 2.0 mm. What will be fringe width if screen is moved to double distance?",
        ],
      },
    },
    {
      id: "p-phys-11",
      topicName: "Dual Nature of Radiation and Matter (Photoelectric Effect & de Broglie)",
      chapter: "Chapter 11",
      status: "Yet to Complete",
      targetDate: "2026-10-02",
      estimatedHours: 4,
      notes: "Einstein Photoelectric Equation E = hν = W₀ + K_max = hν₀ + e V₀. de Broglie wavelength λ = h / p = h / √(2m e V).",
      detailedNotes: {
        summary: "Photoelectric emission characteristics, stopping potential, work function, failure of wave theory, Einstein's photon hypothesis, and matter waves.",
        keyPoints: [
          "Work function W₀ = h ν₀ (minimum energy needed to eject electron).",
          "Stopping potential V₀ is independent of intensity, but increases linearly with frequency ν.",
          "Photoelectric current is directly proportional to light intensity.",
          "de Broglie Wavelength for electron accelerated by voltage V: λ = 1.227 / √V nm.",
        ],
        formulasOrDefinitions: [
          "Einstein Photoelectric Equation: h ν = h ν₀ + e V₀",
          "de Broglie Wavelength: λ = h / (m v) = h / √(2m E)",
          "Electron Wavelength: λ = 12.27 / √V Å",
        ],
        examTips: "Draw the stopping potential vs frequency graph clearly showing threshold frequency intercept on the frequency axis.",
        practiceQuestions: [
          "Plot graph showing variation of stopping potential with frequency of incident radiation. How can Planck's constant be determined from this graph?",
          "Calculate de Broglie wavelength associated with an electron accelerated through a potential difference of 100 V.",
        ],
      },
    },
    {
      id: "p-phys-12",
      topicName: "Atoms (Alpha Scattering Experiment & Bohr's Hydrogen Model)",
      chapter: "Chapter 12",
      status: "Yet to Complete",
      targetDate: "2026-10-12",
      estimatedHours: 4,
      notes: "Bohr Quantization Postulate m v r = n h / (2π). Radius rn = r1 n². Energy En = -13.6 / n² eV. Rydberg formula 1/λ = R (1/n1² - 1/n2²).",
      detailedNotes: {
        summary: "Rutherford alpha scattering, distance of closest approach, Bohr's postulates, energy levels of hydrogen atom, and spectral series (Lyman, Balmer, Paschen, Brackett, Pfund).",
        keyPoints: [
          "Rutherford conclusion: Entire positive charge and mass concentrated in tiny nucleus (~10⁻¹⁵ m).",
          "Bohr Postulate 1: Centripetal force provided by Coulomb attraction: m v² / r = k e² / r².",
          "Bohr Postulate 2: Angular momentum L = m v r = n h / (2π).",
          "Spectral Series: Lyman (UV, n1=1), Balmer (Visible, n1=2), Paschen (Infrared, n1=3).",
        ],
        formulasOrDefinitions: [
          "Bohr Orbit Radius: rn = (ε₀ n² h²) / (π m e²)",
          "Total Energy: En = -13.6 / n² eV",
          "Rydberg Constant R = 1.097 × 10⁷ m⁻¹",
        ],
        examTips: "Identify whether ground state to excited state transition involves absorption or emission of radiation.",
        practiceQuestions: [
          "State Bohr's postulates for hydrogen atom. Derive expression for total energy of electron in nth orbit.",
          "Calculate shortest and longest wavelength in Balmer series of hydrogen atom.",
        ],
      },
    },
    {
      id: "p-phys-13",
      topicName: "Nuclei (Binding Energy Curve, Mass Defect & Fission/Fusion)",
      chapter: "Chapter 13",
      status: "Yet to Complete",
      targetDate: "2026-10-22",
      estimatedHours: 5,
      notes: "Mass defect Δm = [Z mp + (A-Z) mn] - M_nucleus. Binding Energy BE = Δm c² = Δm × 931.5 MeV. Peak BE/nucleon at A=56 (Fe) (~8.75 MeV).",
      detailedNotes: {
        summary: "Nuclear composition, radius R = R₀ A^(1/3), nuclear force properties, binding energy per nucleon curve, nuclear fission and nuclear fusion.",
        keyPoints: [
          "Nuclear density is constant (~2.3 × 10¹⁷ kg/m³) independent of mass number A.",
          "Nuclear Force: Short range (~1 fm), extremely strong, charge-independent, saturating force.",
          "Nuclear Fission: Heavy nucleus splits into lighter fragments releasing ~200 MeV energy.",
          "Nuclear Fusion: Light nuclei combine at ultra-high temperatures releasing high energy per unit mass.",
        ],
        formulasOrDefinitions: [
          "Nuclear Radius: R = R₀ A^(1/3) where R₀ = 1.2 fm",
          "Mass Defect: Δm = Z mp + (A - Z) mn - M",
          "Binding Energy: BE = Δm × 931.5 MeV",
        ],
        examTips: "Draw the Binding Energy per Nucleon vs Mass Number curve showing flat plateau (~8.5 MeV) for 30 < A < 170.",
        practiceQuestions: [
          "Draw graph showing variation of binding energy per nucleon with mass number A. Explain why energy is released in both nuclear fission and fusion.",
          "Calculate mass defect and binding energy of an alpha particle (2He4) given masses of proton = 1.007276 u, neutron = 1.008665 u, and alpha particle = 4.001506 u.",
        ],
      },
    },
    {
      id: "p-phys-14",
      topicName: "Semiconductor Electronics (p-n Junction Diodes, Rectifiers & Logic Gates)",
      chapter: "Chapter 14",
      status: "Yet to Complete",
      targetDate: "2026-11-02",
      estimatedHours: 6,
      notes: "Intrinsic (pure) vs Extrinsic (n-type doped with pentavalent, p-type doped with trivalent). Forward bias narrows depletion layer; Reverse bias widens it.",
      detailedNotes: {
        summary: "Energy bands in solids (valence band, conduction band, energy gap Eg), p-n junction formation, diffusion and drift currents, full-wave rectifier circuit, and logic gates.",
        keyPoints: [
          "Insulators: Eg > 3 eV; Semiconductors: Eg ≈ 1 eV (Si = 1.1 eV, Ge = 0.7 eV); Conductors: Eg = 0.",
          "n-type semiconductor: Majority carriers = Electrons, Donor impurity (As, P, Sb).",
          "p-type semiconductor: Majority carriers = Holes, Acceptor impurity (B, Al, In).",
          "Full-wave rectifier uses 2 diodes with center-tapped transformer, converting AC to DC at efficiency up to 81.2%.",
        ],
        formulasOrDefinitions: [
          "Charge neutrality: ne * nh = ni²",
          "Half-wave ripple frequency = f; Full-wave ripple frequency = 2f",
          "Logic Gates: AND, OR, NOT, NAND, NOR",
        ],
        examTips: "When drawing full-wave rectifier circuit, clearly show transformer center tap connection and output load resistor RL.",
        practiceQuestions: [
          "Explain formation of depletion layer and potential barrier in a p-n junction. Draw V-I characteristics in forward and reverse bias.",
          "Draw circuit diagram of full-wave rectifier using p-n junction diodes. Explain its working principle with input and output waveforms.",
        ],
      },
    },
  ],

  Chemistry: [
    {
      id: "p-chem-1",
      topicName: "Solutions (Raoult's Law, Henry's Law & Colligative Properties)",
      chapter: "Chapter 1",
      status: "Completed",
      masteryScore: 92,
      completedDate: "2026-06-18",
      notes: "Henry's Law p = KH x. Raoult's Law pA = pA° xA. Colligative properties depend on number of solute particles. van 't Hoff factor i = normal MW / abnormal MW.",
      detailedNotes: {
        summary: "Expressing concentration, ideal vs non-ideal solutions, positive/negative deviations, azeotropes, and 4 colligative properties (RLVP, ΔTb, ΔTf, Osmotic pressure π).",
        keyPoints: [
          "Henry's Law: Gas solubility increases with pressure. KH increases with temperature.",
          "Ideal solution: ΔH_mix = 0, ΔV_mix = 0, obeys Raoult's law at all concentrations.",
          "Positive deviation: A-B interactions weaker than A-A and B-B (e.g. Ethanol + Acetone).",
          "Negative deviation: A-B interactions stronger (e.g. Chloroform + Acetone).",
          "van 't Hoff factor i > 1 for dissociation (NaCl), i < 1 for association (Acetic acid in benzene).",
        ],
        formulasOrDefinitions: [
          "Relative Lowering of Vapor Pressure: (pA° - pA) / pA° = i xB",
          "Boiling Point Elevation: ΔTb = i Kb m",
          "Freezing Point Depression: ΔTf = i Kf m",
          "Osmotic Pressure: π = i C R T",
        ],
        examTips: "Always include van 't Hoff factor i in colligative property formulas when solute undergoes dissociation or association.",
        practiceQuestions: [
          "Differentiate between ideal and non-ideal solutions with positive and negative deviations giving one example of each.",
          "Calculate freezing point of solution containing 0.5 g KCl dissolved in 100 g water assuming 85% dissociation (Kf = 1.86 K kg/mol, M = 74.5 g/mol).",
        ],
      },
    },
    {
      id: "p-chem-2",
      topicName: "Electrochemistry (Nernst Equation, Kohlrausch Law & Fuel Cells)",
      chapter: "Chapter 2",
      status: "Completed",
      masteryScore: 88,
      completedDate: "2026-06-28",
      notes: "Nernst Equation E_cell = E°_cell - (0.0591/n) log Q. Kohlrausch Law Λ°m = ν+ λ°+ + ν- λ°-. Primary (Dry cell) vs Secondary batteries (Lead storage).",
      detailedNotes: {
        summary: "Galvanic cells, standard electrode potentials, cell EMF, molar conductivity variations with dilution, Kohlrausch law of independent migration, and corrosion mechanism.",
        keyPoints: [
          "Standard Cell Potential: E°_cell = E°_cathode - E°_anode.",
          "Relationship with Free Energy: ΔG° = -n F E°_cell.",
          "Molar conductivity Λm = (κ × 1000) / C.",
          "Strong electrolytes: Λm increases slightly with dilution; Weak electrolytes: Λm increases steeply due to increased degree of dissociation α = Λm / Λ°m.",
        ],
        formulasOrDefinitions: [
          "Nernst Equation at 298 K: E = E° - (0.0591 / n) log ([Anode] / [Cathode])",
          "Gibbs Free Energy: ΔG° = -n F E°_cell",
          "Kohlrausch Law: Λ°m = Σ νi λ°i",
        ],
        examTips: "Check the reaction stoichiometry for power exponents in Nernst equation reaction quotient Q = [Products]ᵃ / [Reactants]ᵇ.",
        practiceQuestions: [
          "Calculate EMF of cell: Mg(s) | Mg²+(0.001 M) || Cu²+(0.0001 M) | Cu(s) given E°_cell = 2.71 V.",
          "State Kohlrausch law of independent migration of ions. How is it used to determine molar conductivity at infinite dilution for weak electrolytes?",
        ],
      },
    },
    {
      id: "p-chem-3",
      topicName: "Chemical Kinetics (Order of Reaction, Integrated Rate Laws & Arrhenius Equation)",
      chapter: "Chapter 3",
      status: "Completed",
      masteryScore: 90,
      completedDate: "2026-07-08",
      notes: "Zero order k = ([A]₀ - [A]) / t, t_1/2 = [A]₀ / 2k. First order k = (2.303/t) log([A]₀/[A]), t_1/2 = 0.693 / k. Arrhenius k = A e^(-Ea/RT).",
      detailedNotes: {
        summary: "Rate of reaction, factors influencing rate, order vs molecularity, integrated rate equations for zero and first order, pseudo-first order reactions, and activation energy.",
        keyPoints: [
          "Order of reaction can be zero, fractional, or integer (experimentally determined).",
          "Molecularity is whole number sum of reacting species in elementary step (cannot be zero or fractional).",
          "First order half-life t_1/2 is independent of initial reactant concentration [A]₀.",
          "Arrhenius equation log(k2/k1) = (Ea / 2.303R) [(T2 - T1) / (T1 T2)].",
        ],
        formulasOrDefinitions: [
          "First order rate constant: k = (2.303 / t) log ([A]₀ / [A])",
          "First order half life: t_1/2 = 0.693 / k",
          "Arrhenius equation: log k = log A - Ea / (2.303 R T)",
        ],
        examTips: "When given table data of initial rates vs concentrations, take ratios of two trials to deduce order with respect to each reactant.",
        practiceQuestions: [
          "Show that for a first order reaction, time required for 99% completion is twice the time required for 90% completion.",
          "The rate constants of a reaction at 500 K and 700 K are 0.02 s⁻¹ and 0.07 s⁻¹ respectively. Calculate activation energy Ea (R = 8.314 J/K/mol).",
        ],
      },
    },
    {
      id: "p-chem-4",
      topicName: "The d- and f-Block Elements (Transition Metal Trends & Lanthanoids)",
      chapter: "Chapter 4",
      status: "Completed",
      masteryScore: 86,
      completedDate: "2026-07-20",
      notes: "Lanthanoid Contraction causes 4d and 5d series elements (e.g. Zr and Hf) to have nearly identical atomic radii. Spin-only magnetic moment μ = √[n(n+2)] BM.",
      detailedNotes: {
        summary: "Transition metal electronic configurations, variable oxidation states, catalytic properties, formation of colored ions, interstitial compounds, and preparation/properties of KMnO4 and K2Cr2O7.",
        keyPoints: [
          "Transition metals form colored ions due to d-d electron transitions.",
          "High melting points due to strong metallic bonding involving both (n-1)d and ns electrons.",
          "Lanthanoid contraction is steady decrease in atomic/ionic radii from La to Lu due to poor shielding by 4f electrons.",
          "KMnO4 acts as powerful oxidizing agent in acidic (Mn⁺7 → Mn⁺2), neutral (Mn⁺7 → MnO2), and alkaline medium.",
        ],
        formulasOrDefinitions: [
          "Spin-only magnetic moment: μ = √[n(n+2)] BM (where n = number of unpaired electrons)",
          "Acidic dichromate reaction: Cr2O7²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H2O",
        ],
        examTips: "In magnetic moment numericals, count unpaired d-electrons carefully after removing ns electrons first.",
        practiceQuestions: [
          "What is Lanthanoid contraction? What are its two important consequences?",
          "Calculate the spin-only magnetic moment of Fe²⁺ ion (Atomic number of Fe = 26).",
        ],
      },
    },
    {
      id: "p-chem-5",
      topicName: "Coordination Compounds (IUPAC Nomenclature, VBT & Crystal Field Theory)",
      chapter: "Chapter 5",
      status: "In Progress",
      targetDate: "2026-08-11",
      estimatedHours: 5,
      notes: "IUPAC naming rules. Valence Bond Theory (VBT) hybridization (d²sp³ inner orbital vs sp³d² outer orbital). Crystal Field Theory (CFT) octahedral d-orbital splitting t2g and eg.",
      detailedNotes: {
        summary: "Types of ligands (unidentate, didentate, ambidentate, chelating), coordination number, IUPAC naming, structural and stereoisomerism, VBT magnetic behavior, and CFT crystal field splitting.",
        keyPoints: [
          "Ambidentate ligands can attach through two different donor atoms (e.g. NO2⁻/ONO⁻, SCN⁻/NCS⁻).",
          "Strong field ligands (CN⁻, CO, en, NH3) cause electron pairing and low spin complexes.",
          "Weak field ligands (F⁻, Cl⁻, H2O) do not cause pairing and form high spin complexes.",
          "Octahedral splitting Δo: lower 3 t2g orbitals and upper 2 eg orbitals.",
        ],
        formulasOrDefinitions: [
          "CFT Octahedral Splitting Energy: Δo",
          "Pairing Energy P vs Δo: If Δo > P (Strong ligand ⇒ Low spin t2g⁶ eg⁰); If Δo < P (Weak ligand ⇒ High spin t2g⁴ eg²)",
        ],
        examTips: "Always indicate oxidation state of central metal atom in Roman numerals in parentheses immediately after metal name in IUPAC nomenclature.",
        practiceQuestions: [
          "Write IUPAC names of: (i) [Co(NH3)5(CO3)]Cl (ii) K3[Fe(CN)6].",
          "On basis of Crystal Field Theory, write electronic configuration of d⁴ ion if Δo > P and if Δo < P.",
        ],
      },
    },
    {
      id: "p-chem-6",
      topicName: "Haloalkanes and Haloarenes (SN1 & SN2 Substitution Mechanisms)",
      chapter: "Chapter 6",
      status: "In Progress",
      targetDate: "2026-08-22",
      estimatedHours: 6,
      notes: "SN1 mechanism: Two steps, carbocation intermediate, 3° > 2° > 1°, leads to racemization. SN2 mechanism: Single step, transition state, 1° > 2° > 3°, inversion of configuration (Walden inversion).",
      detailedNotes: {
        summary: "Classification, C-X bond nature, methods of preparation, physical properties, nucleophilic substitution mechanisms (SN1 vs SN2), Wurtz reaction, Fittig reaction, and environmental effects of polyhalogen compounds.",
        keyPoints: [
          "SN1 favored by polar protic solvents (H2O, EtOH) and stable carbocations (3°, allylic, benzylic).",
          "SN2 favored by polar aprotic solvents (acetone, DMSO) and steric unhindered primary halides.",
          "Haloarenes are extremely unreactive towards nucleophilic substitution due to resonance stabilization and sp² hybrid C-X bond.",
          "Grignard reagent R-MgX reacts violently with active hydrogen sources to form alkanes.",
        ],
        formulasOrDefinitions: [
          "SN1 Rate = k [Substrate] (First order)",
          "SN2 Rate = k [Substrate] [Nucleophile] (Second order)",
          "Wurtz Reaction: 2 R-X + 2 Na → R-R + 2 NaX",
        ],
        examTips: "Allylic and benzylic halides undergo SN1 reaction very rapidly because allylic/benzylic carbocations are stabilized by resonance.",
        practiceQuestions: [
          "Which compound in each pair will react faster in SN2 reaction with OH⁻? (i) CH3Br or CH3I (ii) (CH3)3CCl or CH3Cl.",
          "Give chemical test to distinguish between Chlorobenzene and Benzyl chloride.",
        ],
      },
    },
    {
      id: "p-chem-7",
      topicName: "Alcohols, Phenols and Ethers (Preparation, Acidity & Reimer-Tiemann Reaction)",
      chapter: "Chapter 7",
      status: "Yet to Complete",
      targetDate: "2026-09-05",
      estimatedHours: 6,
      notes: "Lucas Test (1°, 2°, 3° alcohol distinction). Acidity: Phenol > Water > Alcohol. Reimer-Tiemann reaction converts phenol to salicylaldehyde using CHCl3 + NaOH.",
      detailedNotes: {
        summary: "Classification, preparation methods (hydration, hydroboration-oxidation, Grignard), acidic character of phenols due to phenoxide resonance, Kolbe's reaction, Williamson ether synthesis.",
        keyPoints: [
          "Hydroboration-oxidation yields anti-Markovnikov alcohol.",
          "Lucas reagent (conc. HCl + ZnCl2): 3° alcohol gives immediate cloudiness; 2° in 5 mins; 1° does not give cloudiness at room temperature.",
          "Phenol is more acidic than alcohol because phenoxide ion is resonance stabilized.",
          "Williamson Synthesis: R-X + R'-ONa → R-O-R' + NaX (Best for 1° R-X).",
        ],
        formulasOrDefinitions: [
          "Reimer-Tiemann Reaction: Phenol + CHCl3 + 3 NaOH → Salicylaldehyde + 3 NaCl + 2 H2O",
          "Kolbe's Reaction: Phenol + NaOH + CO2 + H⁺ → Salicylic acid",
        ],
        examTips: "In Williamson synthesis, using a 3° alkyl halide with sodium alkoxide yields an alkene (elimination product) instead of an ether!",
        practiceQuestions: [
          "Explain Reimer-Tiemann reaction and Kolbe's reaction with chemical equations.",
          "How will you distinguish between 1°, 2°, and 3° alcohols using Lucas reagent?",
        ],
      },
    },
    {
      id: "p-chem-8",
      topicName: "Aldehydes, Ketones and Carboxylic Acids (Aldol, Cannizzaro & Tollens Test)",
      chapter: "Chapter 8",
      status: "Yet to Complete",
      targetDate: "2026-09-18",
      estimatedHours: 7,
      notes: "Aldol Condensation requires α-hydrogen. Cannizzaro reaction occurs in aldehydes lacking α-hydrogen using conc. NaOH. Tollens test gives silver mirror for aldehydes.",
      detailedNotes: {
        summary: "Nomenclature, carbonyl group structure, nucleophilic addition reactions, oxidation and reduction, tests for distinguishing aldehydes and ketones, carboxylic acid acidity, and HVZ reaction.",
        keyPoints: [
          "Tollens' reagent [Ag(NH3)2]⁺ oxidizes all aldehydes to carboxylate ions, forming silver mirror.",
          "Fehling's test gives red precipitate of Cu2O with aliphatic aldehydes.",
          "Aldol Condensation: Aldehydes/ketones with α-H form β-hydroxyaldehydes when treated with dilute alkali.",
          "Cannizzaro Reaction: Aldehydes without α-H undergo self oxidation-reduction to form alcohol + carboxylate salt.",
          "Carboxylic acids are more acidic than phenols due to resonance stabilization of carboxylate ion.",
        ],
        formulasOrDefinitions: [
          "Aldol Condensation: 2 CH3CHO (dil. NaOH) → CH3-CH(OH)-CH2-CHO (Δ) → CH3-CH=CH-CHO + H2O",
          "Cannizzaro Reaction: 2 HCHO (conc. NaOH) → CH3OH + HCOONa",
          "HVZ Reaction: R-CH2-COOH + X2/Red P → R-CH(X)-COOH",
        ],
        examTips: "Benzaldehyde undergoes Cannizzaro reaction (no α-H) and does not reduce Fehling's solution.",
        practiceQuestions: [
          "Illustrate Aldol condensation and Cannizzaro reaction with suitable chemical equations.",
          "Give simple chemical tests to distinguish between: (i) Propanal and Propanone (ii) Benzoic acid and Phenol.",
        ],
      },
    },
    {
      id: "p-chem-9",
      topicName: "Amines & Diazonium Salts (Basic Character, Gabriel Phthalimide & Coupling)",
      chapter: "Chapter 9",
      status: "Yet to Complete",
      targetDate: "2026-10-01",
      estimatedHours: 5,
      notes: "Basic strength order in aqueous medium: (CH3)2NH (2°) > CH3NH2 (1°) > (CH3)3N (3°) > NH3. Gabriel Phthalimide synthesis yields purely 1° aliphatic amines.",
      detailedNotes: {
        summary: "Classification of amines, physical properties, basic character, Hoffmann bromamide degradation, Hinsberg test, diazonium salt reactions (Sandmeyer, Gattermann, coupling).",
        keyPoints: [
          "Gabriel Phthalimide synthesis cannot be used to prepare aromatic primary amines because aryl halides do not undergo nucleophilic substitution with phthalimide anion.",
          "Hoffmann Bromamide Degradation converts amide R-CONH2 to primary amine R-NH2 with one fewer carbon atom using Br2 + NaOH.",
          "Carbylamine Test: 1° amine + CHCl3 + 3 KOH → Foul smelling Isocyanide R-NC.",
          "Diazonium Coupling with phenol gives orange dye; with aniline gives yellow dye.",
        ],
        formulasOrDefinitions: [
          "Hoffmann Bromamide: R-CONH2 + Br2 + 4 NaOH → R-NH2 + Na2CO3 + 2 NaBr + 2 H2O",
          "Sandmeyer Reaction: Ar-N2⁺Cl⁻ (Cu2Cl2/HCl) → Ar-Cl + N2",
        ],
        examTips: "Remember Hoffmann bromamide reaction steps down the carbon chain by 1 carbon atom, extremely important for multi-step organic conversions.",
        practiceQuestions: [
          "Arrange the following in increasing order of basic strength in aqueous solution: C6H5NH2, (CH3)2NH, CH3NH2, (CH3)3N.",
          "How will you convert: (i) Ethanamide to Methanamide (ii) Aniline to Chlorobenzene.",
        ],
      },
    },
    {
      id: "p-chem-10",
      topicName: "Biomolecules (Carbohydrates, Proteins, Enzymes & Nucleic Acids DNA/RNA)",
      chapter: "Chapter 10",
      status: "Yet to Complete",
      targetDate: "2026-10-15",
      estimatedHours: 5,
      notes: "Glucose structures (open chain & cyclic pyranose), Peptide bond -CO-NH- in proteins, Primary/Secondary/Tertiary structure, Denaturation of proteins, DNA vs RNA bases.",
      detailedNotes: {
        summary: "Classification of carbohydrates (monosaccharides, disaccharides, polysaccharides), reducing vs non-reducing sugars, amino acids, Zwitterion form, essential vs non-essential amino acids, nucleic acid composition (sugar + base + phosphate).",
        keyPoints: [
          "Reducing sugars contain free aldehyde or ketone group (all monosaccharides, maltose, lactose). Sucrose is non-reducing.",
          "Invert sugar is equimolar mixture of glucose and fructose obtained by hydrolysis of sucrose, showing change in optical rotation from (+66.5°) to (-39.9°).",
          "Amino acids exist as dipolar Zwitterions +H3N-CHR-COO⁻ in neutral solution.",
          "Denaturation disrupts secondary and tertiary structures of proteins (e.g. boiling of egg, curdling of milk) without affecting primary structure.",
          "DNA contains Adenine, Guanine, Cytosine, Thymine; RNA contains Uracil instead of Thymine.",
        ],
        formulasOrDefinitions: [
          "Peptide Bond: -CO-NH- linkage between amino acids",
          "Nucleoside = Base + Sugar; Nucleotide = Base + Sugar + Phosphate",
        ],
        examTips: "Explicitly state that protein denaturation leaves primary structure (amino acid sequence) intact while destroying higher structures.",
        practiceQuestions: [
          "What is invert sugar? Why is it called so?",
          "Differentiate between Keratin (fibrous) and Insulin (globular) proteins. What happens during denaturation of proteins?",
        ],
      },
    },
  ],

  "Computer Science": [
    {
      id: "p-cs-1",
      topicName: "Python Revision Tour (Control Flow, Functions, Recursion & Scope Rules)",
      chapter: "Chapter 1",
      status: "Completed",
      masteryScore: 96,
      completedDate: "2026-06-12",
      notes: "LEGB Rule: Local -> Enclosing -> Global -> Built-in scope resolution. Mutable vs Immutable data types. Default arguments must follow non-default arguments.",
      detailedNotes: {
        summary: "Data types in Python (tuples, lists, dictionaries, sets), function definitions, positional vs keyword arguments, default parameters, variable scope, and recursion stack behavior.",
        keyPoints: [
          "Immutable types: int, float, string, tuple. Mutable types: list, dict, set.",
          "LEGB Rule determines order Python searches for variable names.",
          "Global keyword allows modifying global variables inside function scope.",
          "Recursive base case is essential to prevent RecursionError maximum depth exceeded.",
        ],
        formulasOrDefinitions: [
          "Function syntax: def function_name(param1, param2=default_val):",
          "Lambda function: lambda x: x ** 2",
        ],
        examTips: "Trace code output questions carefully step-by-step for mutable list pass-by-reference side effects inside functions.",
        practiceQuestions: [
          "Predict output of code involving global and local scope variables with list parameter modifications.",
          "Write a recursive function in Python to calculate factorial of a non-negative integer.",
        ],
      },
    },
    {
      id: "p-cs-2",
      topicName: "File Handling in Python (Text, Binary Pickling & CSV File I/O)",
      chapter: "Chapter 2",
      status: "Completed",
      masteryScore: 92,
      completedDate: "2026-06-24",
      notes: "Text files: open(), read(), readline(), readlines(), write(), writelines(). Binary files: pickle.dump(), pickle.load(). CSV files: csv.reader(), csv.writer(), writerow().",
      detailedNotes: {
        summary: "File modes ('r', 'w', 'a', 'rb', 'wb', 'ab', 'r+'), absolute vs relative file paths, handling line endings, serialization using pickle module, and structured tabular file read/write using csv module.",
        keyPoints: [
          "open('file.txt', 'r') raises FileNotFoundError if file does not exist.",
          "read(n) reads n characters; readline() reads one line; readlines() returns list of lines.",
          "Binary file pickling converts Python objects to byte streams; requires EOFError exception handling during read loop.",
          "CSV module handles delimiters like commas or tabs automatically.",
        ],
        formulasOrDefinitions: [
          "Pickle dump: pickle.dump(object, file_handle)",
          "Pickle load: object = pickle.load(file_handle)",
          "CSV Writer: writer = csv.writer(file_handle); writer.writerow(['ID', 'Name'])",
        ],
        examTips: "Always handle closing files using with open(...) as f: context manager to ensure automatic resource cleanup.",
        practiceQuestions: [
          "Write a Python function to count and display total number of words starting with uppercase letter in a text file 'STORY.TXT'.",
          "Write a program to search for a record based on Roll Number in a binary file 'STUDENT.DAT' using pickle.",
        ],
      },
    },
    {
      id: "p-cs-3",
      topicName: "Data Structures: Stacks using Lists (Push & Pop Operations)",
      chapter: "Chapter 3",
      status: "Completed",
      masteryScore: 89,
      completedDate: "2026-07-06",
      notes: "Stack operates on LIFO (Last In First Out) principle. Push uses list.append(). Pop uses list.pop() with Underflow check len(stack) == 0. Peek inspects top item stack[-1].",
      detailedNotes: {
        summary: "Linear data structures, stack concept, array/list implementation of stacks, operations (Push, Pop, Peek, Display), stack overflow and underflow conditions, and practical applications.",
        keyPoints: [
          "LIFO: Element inserted last is extracted first.",
          "Push: Adds element at top of stack.",
          "Pop: Removes and returns top element. Check for empty stack (Underflow) first!",
          "Applications: Function call stack, undo mechanism in editors, expression evaluation.",
        ],
        formulasOrDefinitions: [
          "Stack Push: stack.append(item)",
          "Stack Pop: if len(stack) > 0: item = stack.pop() else: print('Underflow')",
          "Stack Top: stack[-1]",
        ],
        examTips: "In 3-mark stack board questions, write complete modular functions for Push(stk, item) and Pop(stk) with proper underflow messages.",
        practiceQuestions: [
          "Write Push(stk, item) and Pop(stk) functions in Python to perform insertion and deletion operations on a Stack containing customer dictionary records.",
          "Trace the status of stack after executing a series of push and pop operations.",
        ],
      },
    },
    {
      id: "p-cs-4",
      topicName: "Computer Networks Fundamentals (Topologies, Transmission Media & IP/MAC)",
      chapter: "Chapter 4",
      status: "Completed",
      masteryScore: 94,
      completedDate: "2026-07-18",
      notes: "Star Topology uses central Hub/Switch. Guided media: Twisted Pair, Coaxial, Optical Fiber. Unguided media: Radio waves, Microwaves, Infrared. MAC address (48-bit physical) vs IP address (32-bit logical).",
      detailedNotes: {
        summary: "Types of networks (PAN, LAN, MAN, WAN), network topologies (Bus, Star, Tree), guided vs unguided communication channels, network devices (Hub, Switch, Router, Gateway, Repeater), and addressing schemes.",
        keyPoints: [
          "Optical Fiber provides maximum speed and bandwidth, immune to electromagnetic interference.",
          "Star topology is easy to fault diagnose; central switch failure downs entire network.",
          "Repeater regenerates signals for distance > 70-100m; Gateway connects heterogeneous networks.",
          "MAC address is 6-byte hex physical address burned into NIC.",
        ],
        formulasOrDefinitions: [
          "IPv4: 32 bits (4 octets, e.g. 192.168.1.1)",
          "IPv6: 128 bits (8 hex groups)",
          "MAC Address: 48 bits (6 hex pairs, e.g. 00:1A:2B:3C:4D:5E)",
        ],
        examTips: "In 5-mark layout case studies, place the Server in the block with maximum number of computers, and suggest Repeater if distance between blocks > 70m.",
        practiceQuestions: [
          "A school wants to connect 4 buildings. Suggest best block to host Server, cable layout, and placement of Repeater and Hub/Switch.",
          "Differentiate between MAC address and IP address with examples.",
        ],
      },
    },
    {
      id: "p-cs-5",
      topicName: "Network Protocols & Cyber Security (HTTP/S, FTP, TCP/IP, DNS & Firewalls)",
      chapter: "Chapter 5",
      status: "Completed",
      masteryScore: 91,
      completedDate: "2026-07-26",
      notes: "HTTP vs HTTPS (SSL/TLS encrypted). TCP (connection-oriented, reliable) vs UDP (connectionless, fast). DNS resolves Domain Name to IP address. Firewall filters network traffic.",
      detailedNotes: {
        summary: "Application layer protocols (HTTP, HTTPS, FTP, SMTP, POP3, TELNET, VoIP), transmission control protocols, domain name resolution process, web hosting, and cyber security threats.",
        keyPoints: [
          "SMTP sends email; POP3/IMAP receives email.",
          "DNS acts as internet phonebook translating google.com to 142.250.183.206.",
          "Firewalls can be hardware or software filtering packets based on security rules.",
          "Cyber threats: Malware, Virus, Worm, Trojan Horse, Phishing, Ransomware, Sprying.",
        ],
        formulasOrDefinitions: [
          "HTTP Port 80, HTTPS Port 443",
          "FTP Port 21, SMTP Port 25",
        ],
        examTips: "Distinguish clearly between Virus (requires host program) and Worm (self-replicating standalone network threat).",
        practiceQuestions: [
          "Explain the role of DNS server in web communication.",
          "What is Phishing? State two security precautions to protect sensitive online banking information.",
        ],
      },
    },
    {
      id: "p-cs-6",
      topicName: "Database Concepts & Relational Model (Keys, Normalization & Constraints)",
      chapter: "Chapter 6",
      status: "In Progress",
      targetDate: "2026-08-09",
      estimatedHours: 4,
      notes: "Relation = Table, Tuple = Row, Attribute = Column, Degree = Number of columns, Cardinality = Number of rows. Candidate Key, Primary Key, Alternate Key, Foreign Key.",
      detailedNotes: {
        summary: "Relational database concepts, advantages over file processing, terminology (degree, cardinality, domain), key constraints for entity and referential integrity.",
        keyPoints: [
          "Degree = total number of attributes (columns).",
          "Cardinality = total number of tuples (rows).",
          "Primary Key uniquely identifies each tuple, cannot contain NULL values.",
          "Candidate Keys = all minimal super keys capable of being primary key.",
          "Alternate Keys = Candidate Keys not selected as Primary Key.",
          "Foreign Key establishes link between two tables enforcing referential integrity.",
        ],
        formulasOrDefinitions: [
          "Degree = Count of Columns",
          "Cardinality = Count of Rows",
          "Cartesian Product of R(degree m, card n) and S(degree p, card q) = Degree (m+p), Cardinality (n*q)",
        ],
        examTips: "When asked for Cartesian product degree and cardinality, ADD the degrees and MULTIPLY the cardinalities!",
        practiceQuestions: [
          "Table STUDENT has 5 columns and 20 rows. Table MARKS has 4 columns and 20 rows. Find Degree and Cardinality of Cartesian product STUDENT × MARKS.",
          "Differentiate between Primary Key and Candidate Key with suitable table example.",
        ],
      },
    },
    {
      id: "p-cs-7",
      topicName: "Structured Query Language (SQL) - DDL & DML Commands (GROUP BY & JOINs)",
      chapter: "Chapter 7",
      status: "In Progress",
      targetDate: "2026-08-18",
      estimatedHours: 6,
      notes: "DDL: CREATE, ALTER, DROP. DML: SELECT, INSERT, UPDATE, DELETE. Aggregate functions: COUNT(), SUM(), AVG(), MIN(), MAX(). GROUP BY filters with HAVING, not WHERE.",
      detailedNotes: {
        summary: "SQL syntax, data types (INT, VARCHAR, CHAR, DATE), constraints (PRIMARY KEY, NOT NULL, UNIQUE, CHECK, DEFAULT), querying data, pattern matching (LIKE '%a_'), sorting (ORDER BY), aggregation, and multi-table joins.",
        keyPoints: [
          "WHERE clause filters individual rows before grouping; HAVING clause filters aggregated groups after GROUP BY.",
          "COUNT(*) counts all rows including NULLs; COUNT(column_name) ignores NULL values.",
          "LIKE '%A%' matches any string containing A; LIKE '_B%' matches string with B as second character.",
          "Equi-Join links tables on equal foreign key match: SELECT * FROM T1, T2 WHERE T1.id = T2.id.",
        ],
        formulasOrDefinitions: [
          "GROUP BY Syntax: SELECT Dept, COUNT(*) FROM Employee GROUP BY Dept HAVING COUNT(*) > 5;",
          "Update Query: UPDATE Student SET Grade = 'A' WHERE Marks >= 90;",
          "Alter Table: ALTER TABLE Student ADD Phone VARCHAR(10);",
        ],
        examTips: "Never write WHERE clause after GROUP BY. The sequence is always SELECT -> FROM -> WHERE -> GROUP BY -> HAVING -> ORDER BY.",
        practiceQuestions: [
          "Write SQL query to display Department-wise average salary for departments having more than 3 employees.",
          "Differentiate between WHERE and HAVING clause in SQL with query examples.",
        ],
      },
    },
    {
      id: "p-cs-8",
      topicName: "Interface Python with SQL Database (mysql.connector & Cursor Object)",
      chapter: "Chapter 8",
      status: "Yet to Complete",
      targetDate: "2026-09-02",
      estimatedHours: 5,
      notes: "Steps: mysql.connector.connect(), cursor = db.cursor(), cursor.execute(query), cursor.fetchall() or fetchone(), db.commit() for DML changes, db.close().",
      detailedNotes: {
        summary: "Connecting Python application to MySQL database server, executing DDL and DML statements, retrieving records using fetchone(), fetchall(), fetchmany(n), and committing database updates.",
        keyPoints: [
          "mysql.connector.connect(host='localhost', user='root', password='...', database='...') creates connection object.",
          "cursor.execute(sql_query) sends query to MySQL engine.",
          "fetchall() returns list of tuples containing all result rows.",
          "fetchone() returns next single row tuple or None if no more rows exist.",
          "db.commit() must be invoked after INSERT, UPDATE, or DELETE to persist changes to disk.",
        ],
        formulasOrDefinitions: [
          "Connection: con = mysql.connector.connect(...)",
          "Cursor: cur = con.cursor()",
          "Fetch: data = cur.fetchall(); row_count = cur.rowcount",
        ],
        examTips: "Remember db.commit() is mandatory after INSERT/UPDATE/DELETE queries, otherwise database changes will revert upon closing.",
        practiceQuestions: [
          "Write Python code to connect to MySQL database 'SCHOOL' and display all records of students who scored above 90 marks.",
          "Explain the difference between fetchone() and fetchall() methods of cursor object.",
        ],
      },
    },
    {
      id: "p-cs-9",
      topicName: "Data Handling using Pandas (Series & DataFrame Manipulations)",
      chapter: "Chapter 9",
      status: "Yet to Complete",
      targetDate: "2026-09-15",
      estimatedHours: 6,
      notes: "Series: 1D labelled array. DataFrame: 2D labelled tabular structure. Accessing data: df.loc[] (label-based) vs df.iloc[] (integer index-based). Filtering df[df['Score'] > 80].",
      detailedNotes: {
        summary: "Pandas library overview, Series creation from list, ndarray, dictionary, DataFrame creation, index manipulation, row/column addition and deletion (drop), head(), tail(), and boolean indexing.",
        keyPoints: [
          "Series is 1-Dimensional; DataFrame is 2-Dimensional with aligned index and columns.",
          "df.head(n) returns first n rows (default 5); df.tail(n) returns last n rows.",
          "df.loc['row_label', 'col_label'] uses explicit labels.",
          "df.iloc[0:3, 1:4] uses positional integer slicing.",
          "Adding column: df['NewCol'] = values; Dropping column: df.drop('ColName', axis=1, inplace=True).",
        ],
        formulasOrDefinitions: [
          "Series creation: s = pd.Series([10, 20, 30], index=['a', 'b', 'c'])",
          "DataFrame creation: df = pd.DataFrame(data_dict)",
          "Filter rows: filtered_df = df[df['Age'] >= 18]",
        ],
        examTips: "Remember axis=0 refers to rows while axis=1 refers to columns in drop() and general DataFrame functions.",
        practiceQuestions: [
          "Given DataFrame 'df', write commands to: (i) Display first 3 rows (ii) Add a new column 'Percentage' (iii) Delete column 'Address'.",
          "Differentiate between loc and iloc indexing methods in Pandas DataFrame.",
        ],
      },
    },
    {
      id: "p-cs-10",
      topicName: "Data Visualization using Matplotlib (Line, Bar & Histogram Charts)",
      chapter: "Chapter 10",
      status: "Yet to Complete",
      targetDate: "2026-09-28",
      estimatedHours: 4,
      notes: "import matplotlib.pyplot as plt. Line chart plt.plot(x, y). Bar chart plt.bar(x, height). Histogram plt.hist(data, bins). Customize: plt.title(), plt.xlabel(), plt.ylabel(), plt.legend(), plt.show().",
      detailedNotes: {
        summary: "Plotting line graphs, bar charts, horizontal bar charts, histograms, custom styling (line style, color, marker), grid display, axis limits, legend configuration, and saving figures.",
        keyPoints: [
          "plt.plot() creates line plot for trends over time.",
          "plt.bar() creates vertical bar chart for categorical frequency comparisons.",
          "plt.hist() creates histogram showing continuous numerical frequency distributions divided into bins.",
          "plt.savefig('chart.png') saves chart as image file before plt.show().",
        ],
        formulasOrDefinitions: [
          "Line Plot: plt.plot(x, y, color='blue', linestyle='--', marker='o')",
          "Bar Chart: plt.bar(categories, values, color='teal')",
          "Histogram: plt.hist(scores, bins=5, edgecolor='black')",
        ],
        examTips: "Always include plt.show() at the end of plotting code snippets to display chart figure on screen.",
        practiceQuestions: [
          "Write Python code using matplotlib to plot a labeled line chart showing monthly test scores of a student.",
          "Differentiate between bar chart and histogram in data visualization.",
        ],
      },
    },
    {
      id: "p-cs-11",
      topicName: "Society, Law and Ethics (Digital Footprint, IPR, Open Source & IT Act)",
      chapter: "Chapter 11",
      status: "Yet to Complete",
      targetDate: "2026-10-10",
      estimatedHours: 3,
      notes: "Digital Footprint (Passive vs Active online trails). Intellectual Property Rights (Patents, Copyrights, Trademarks). Open Source (FOSS, GPL, Creative Commons). E-Waste management & IT Act 2000.",
      detailedNotes: {
        summary: "Digital footprint management, online privacy, net etiquette, cyber crime prevention, copyright infringement, plagiarism, open source licensing, e-waste hazards, and Indian IT Act provisions.",
        keyPoints: [
          "Active digital footprint: Data intentionally shared online (e.g. posts, emails).",
          "Passive digital footprint: Data collected without direct user action (e.g. IP address logs, browsing history cookies).",
          "Plagiarism is copying someone else's work without giving due credit.",
          "FOSS (Free and Open Source Software) grants users freedom to run, copy, distribute, study, and change software source code.",
          "E-waste recycling prevents heavy metal contamination (lead, mercury, cadmium) in landfills.",
        ],
        formulasOrDefinitions: [
          "IPR Types: Copyright (literary/artistic), Patent (inventions), Trademark (brand logo)",
          "IT Act 2000 Section 66: Cyber crime penalties",
        ],
        examTips: "Be prepared to give 2 practical steps to minimize digital footprints (e.g. clearing cookies, using private browsing, limiting social media public posts).",
        practiceQuestions: [
          "What is a digital footprint? Distinguish between active and passive digital footprints with examples.",
          "Define Plagiarism. State two ways to avoid plagiarizing content when writing an academic research report.",
        ],
      },
    },
  ],

  "English Literature": [
    {
      id: "p-eng-1",
      topicName: "The Last Lesson (Alphonse Daudet - Linguistic Chauvinism & Patriotism)",
      chapter: "Chapter 1",
      status: "Completed",
      masteryScore: 94,
      completedDate: "2026-06-16",
      notes: "Franz's regret for ignoring studies. M. Hamel's final French lesson in Alsace after Prussian decree. 'Vive La France!'. Theme of freedom of language and cultural identity.",
      detailedNotes: {
        summary: "Set during Franco-Prussian War (1870-1871). Alsace and Lorraine districts fall to Prussia. Berlin orders only German to be taught in schools. Impact of linguistic chauvinism on villagers and school teacher M. Hamel.",
        keyPoints: [
          "Franz represents students who procrastinate learning until it is taken away.",
          "M. Hamel dresses in his Sunday finest green coat and frilled shirt out of respect for his 40-year dedicated service.",
          "Elderly villagers (Hauser, former mayor, postmaster) attend class on back benches to show honor for their native language.",
          "Language as key to prison: M. Hamel calls French the most beautiful, clearest, and logical language in the world.",
        ],
        formulasOrDefinitions: [
          "Linguistic Chauvinism: Aggressive or fanatical devotion to one's own language and imposing it on conquered communities.",
          "Key Quote: 'When a people are enslaved, as long as they hold fast to their language it is as if they had the key to their prison.'",
        ],
        examTips: "Focus on character transformation of Franz from careless boy to attentive, empathetic admirer of M. Hamel.",
        practiceQuestions: [
          "What changes did the order from Berlin cause in school that day in 'The Last Lesson'?",
          "How does M. Hamel highlight the importance of native language in preserving freedom and identity?",
        ],
      },
    },
    {
      id: "p-eng-2",
      topicName: "Lost Spring (Anees Jung - Stories of Stolen Childhood: Saheb & Mukesh)",
      chapter: "Chapter 2",
      status: "Completed",
      masteryScore: 91,
      completedDate: "2026-06-26",
      notes: "Saheb-e-Alam (ragpicker in Seemapuri searching gold in garbage) vs Mukesh (bangle maker in Firozabad dreaming to be motor mechanic). Perpetuation of poverty and child labor.",
      detailedNotes: {
        summary: "Portrays heartbreaking plight of impoverished children trapped in generational poverty and social exploitation. Saheb migrates from Bangladesh to Seemapuri; Mukesh works amidst hazardous glass furnaces in Firozabad.",
        keyPoints: [
          "Saheb's full name 'Saheb-e-Alam' means 'Lord of the Universe' - stark irony compared to his ragpicking life.",
          "Garbage for adults is a means of survival; for children it is wrapped in wonder.",
          "Saheb loses his carefree freedom when he joins tea stall job for 800 rupees.",
          "Mukesh breaks away from 'vicious circle' of middlemen, sahukars, police, and politicians by daring to dream of becoming a motor mechanic.",
        ],
        formulasOrDefinitions: [
          "Vicious Circle: Interlock of Sahukars, middlemen, policemen, bureaucrats, and politicians exploiting glass bangle makers.",
          "Irony: Saheb-e-Alam's name vs his destitute reality.",
        ],
        examTips: "In long answer questions, contrast Saheb's surrender to economic pressure with Mukesh's resilient determination to break tradition.",
        practiceQuestions: [
          "'Garbage to them is gold.' Examine the significance of garbage for parents and children in Seemapuri.",
          "How does Mukesh's attitude towards his situation differ from that of his family and friends in Firozabad?",
        ],
      },
    },
    {
      id: "p-eng-3",
      topicName: "Deep Water (William Douglas - Overcoming Phobia & Fear of Water)",
      chapter: "Chapter 3",
      status: "Completed",
      masteryScore: 88,
      completedDate: "2026-07-07",
      notes: "Misadventure at YMCA swimming pool (big bully throws Douglas into deep end). Psychological trauma conquered through rigorous instructor training and self-testing at Lake Wentworth.",
      detailedNotes: {
        summary: "Autobiographical account of overcoming childhood hydrophobia. Initial terror at California beach, near-drowning at YMCA pool, terror paralysis, hiring a swimming instructor, and final victory at Warm Lake.",
        keyPoints: [
          "YMCA misadventure: 9-foot deep end felt like 90 feet. Suffocation, terror, and loss of consciousness.",
          "Psychological impact: Fear ruined fishing trips, canoeing, and swimming in rivers.",
          "Instructor built a swimmer piece by piece (belt and cable mechanism, breathing exercises, leg kicks).",
          "Roosevelt's philosophy: 'All we have to fear is fear itself.'",
        ],
        formulasOrDefinitions: [
          "Hydrophobia: Extreme or irrational fear of water.",
          "Roosevelt Quote: 'All we have to fear is fear itself.'",
        ],
        examTips: "Trace the step-by-step process Douglas followed to overcome his fear, from hiring the instructor to solo swimming in Lake Wentworth.",
        practiceQuestions: [
          "How did the swimming instructor build a swimmer out of William Douglas piece by piece?",
          "Explain the deeper meaning of President Roosevelt's statement in context of Douglas's victory over fear.",
        ],
      },
    },
    {
      id: "p-eng-4",
      topicName: "The Rattrap (Selma Lagerlöf - Compassion & Human Goodness)",
      chapter: "Chapter 4",
      status: "Completed",
      masteryScore: 89,
      completedDate: "2026-07-17",
      notes: "Peddler views world as a big rattrap. Steals 30 kronor from hospitable crofter. Lost in Ramsjö forest. Saved and transformed by Edla Willmansson's unconditional love and kindness on Christmas.",
      detailedNotes: {
        summary: "Fairy-tale like narrative set in Swedish iron mines. Peddler sells wire rattraps. Old crofter offers shelter and shows 30 kronor. Peddler steals money, gets lost in forest, seeks shelter at Ramsjö forge. Edla treats him as 'Captain von Stahle', inspiring him to return the money.",
        keyPoints: [
          "Metaphor: World is a rattrap offering bait (cheeses, pork, riches, joy) that traps human beings.",
          "Peddler's cynical view stems from societal rejection and poverty.",
          "Edla's kindness is unconditional; even after discovering his identity, she insists he stay for Christmas Eve.",
          "Transformation: Peddler leaves behind 30 kronor, a small rattrap, and a letter signed as 'Captain von Stahle'.",
        ],
        formulasOrDefinitions: [
          "Central Theme: Essential human goodness can be awakened through understanding, trust, and unconditional love.",
          "Bait Metaphor: Riches and comforts enticing victims into the global rattrap.",
        ],
        examTips: "Analyze why Edla succeeded in reforming the peddler where the Ironmaster's authority failed.",
        practiceQuestions: [
          "Why did the peddler think that the world was a rattrap? How did Edla Willmansson raise him above the rattrap?",
          "Compare the crofter's hospitality with that of the ironmaster and his daughter Edla.",
        ],
      },
    },
    {
      id: "p-eng-5",
      topicName: "Indigo (Louis Fischer - Champaran Satyagraha & Freedom Movement)",
      chapter: "Chapter 5",
      status: "Yet to Complete",
      targetDate: "2026-08-15",
      estimatedHours: 4,
      notes: "Rajkumar Shukla brings Gandhi to Champaran (1916). 15% sharecropping system obliging peasants to grow Indigo. First victory of Civil Disobedience in India.",
      detailedNotes: {
        summary: "Detailed account of Mahatma Gandhi's intervention in Champaran, Bihar in 1916. British landlords compelled sharecroppers to plant 15% land with indigo and surrender harvest as rent. When synthetic indigo developed, landlords demanded compensation to release farmers.",
        keyPoints: [
          "Rajkumar Shukla, an illiterate sharecropper, persistently followed Gandhi to Lucknow, Kanpur, and Ahmedabad.",
          "Gandhi mobilized lawyers (Rajendra Prasad, J.B. Kripalani, Maulana Mazharul Haq) and made them realize their duty.",
          "Spontaneous demonstration of thousands of peasants outside Motihari court baffled British officials.",
          "Commission agreed to refund 25% money. Gandhi accepted because breaking prestige of British landlords was more important than percentage.",
          "Gandhi stayed in Champaran for nearly a year, introducing health, sanitation, primary schools, and self-reliance.",
        ],
        formulasOrDefinitions: [
          "Sharecropping: Tenant farmers giving fixed proportion of crop (15% Indigo) as rent to British landlords.",
          "Self-Reliance: Gandhi's insistence that Indians should not rely on Englishman Charles Freer Andrews.",
        ],
        examTips: "Highlight Gandhi's multidimensional leadership in Champaran: legal victory, social reform, health initiatives, and self-reliance.",
        practiceQuestions: [
          "Why did Gandhi agree to a settlement of 25% refund to the Champaran farmers?",
          "How was Champaran episode a turning point in Mahatma Gandhi's life and India's struggle for independence?",
        ],
      },
    },
    {
      id: "p-eng-6",
      topicName: "Poetry Section: My Mother at Sixty-Six & Keeping Quiet (Kamala Das & Pablo Neruda)",
      chapter: "Chapter 6",
      status: "Yet to Complete",
      targetDate: "2026-08-25",
      estimatedHours: 4,
      notes: "My Mother at Sixty-Six: Fear of loss, aging, pain of separation ('corpse-like face', 'late winter's moon'). Keeping Quiet: Introspection, count to twelve, universal brotherhood, stillness without inactivity.",
      detailedNotes: {
        summary: "Analysis of Class 12 poems. Kamala Das explores human relationships, aging, and fear of mortality in 'My Mother at Sixty-Six'. Pablo Neruda advocates quiet introspection and stopping destructive human activities in 'Keeping Quiet'.",
        keyPoints: [
          "My Mother at Sixty-Six Simile: 'face ashen like that of a corpse', 'as a late winter's moon'.",
          "Contrast: Young trees sprinting and merry children spilling out vs mother's frail aging face.",
          "Parting words: 'See you soon, Amma' accompanied by repeated smile hiding internal ache.",
          "Keeping Quiet Symbolism: Counting to twelve represents clock face / months of year.",
          "Stillness vs Total Inactivity: Neruda clarifies stillness is not death; Earth teaches life persists under apparent stillness.",
        ],
        formulasOrDefinitions: [
          "Poetic Devices: Simile, Metaphor, Personification, Repetition, Imagery.",
          "Neruda's Message: Universal brotherhood, environmental healing through silent introspection.",
        ],
        examTips: "In poetic device identification questions, clearly quote the line and name the specific device (Simile, Metaphor, Alliteration).",
        practiceQuestions: [
          "Why are young trees described as 'sprinting' and merry children 'spilling' out of their homes in 'My Mother at Sixty-Six'?",
          "How does the poet Pablo Neruda prove that quietness is not total inactivity in 'Keeping Quiet'?",
        ],
      },
    },
  ],
};

export const getSubjectPortions = (subjectName: string): SubjectPortion[] => {
  if (DEFAULT_SUBJECT_PORTIONS[subjectName]) {
    return DEFAULT_SUBJECT_PORTIONS[subjectName];
  }

  // Fallback matching
  if (subjectName.toLowerCase().includes("math")) {
    return DEFAULT_SUBJECT_PORTIONS["Mathematics"];
  }
  if (subjectName.toLowerCase().includes("phys")) {
    return DEFAULT_SUBJECT_PORTIONS["Physics"];
  }
  if (subjectName.toLowerCase().includes("chem")) {
    return DEFAULT_SUBJECT_PORTIONS["Chemistry"];
  }
  if (subjectName.toLowerCase().includes("cs") || subjectName.toLowerCase().includes("computer")) {
    return DEFAULT_SUBJECT_PORTIONS["Computer Science"];
  }
  if (subjectName.toLowerCase().includes("eng") || subjectName.toLowerCase().includes("lit")) {
    return DEFAULT_SUBJECT_PORTIONS["English Literature"];
  }

  // General Fallback
  return DEFAULT_SUBJECT_PORTIONS["Mathematics"];
};
