/*
 * Paper 4 – mixed practice on RGUKT syllabus Unit II (Metric spaces: completeness, compactness, connectedness,
 * continuity and uniform continuity; topological spaces, base and subbase, continuous functions).
 * 50 new original questions, none repeated from Papers 1 and 2. Same format as js/questions.js.
 */
window.QUESTIONS4 = [
  /* ---------------------------------------------------------------- Q1-10 Beginner */
  {
    id: 1, topic: "A", sub: "Checking the metric axioms", level: 1,
    q: "Which of the following functions is a <b>metric</b> on ℝ?",
    o: ["d(x, y) = (x − y)²", "d(x, y) = |x² − y²|", "d(x, y) = |x³ − y³|", "d(x, y) = |x − 2y|"],
    a: 2,
    concept: "If φ : ℝ → ℝ is one-one, then d(x, y) = |φ(x) − φ(y)| is a metric: positivity uses that φ is one-one; symmetry and the triangle inequality come from the absolute value.",
    why: "φ(x) = x³ is one-one, so d(x, y) = 0 ⇒ x³ = y³ ⇒ x = y. Symmetry is clear, and |x³ − z³| ≤ |x³ − y³| + |y³ − z³| is the triangle inequality for real numbers.",
    wrong: {
      0: "The triangle inequality fails: d(0, 2) = 4, but d(0, 1) + d(1, 2) = 1 + 1 = 2.",
      1: "d(1, −1) = 0 although 1 ≠ −1 (x² is not one-one).",
      3: "Not symmetric: d(1, 0) = 1 but d(0, 1) = 2. Also d(2, 1) = 0 although 2 ≠ 1."
    }
  },
  {
    id: 2, topic: "A", sub: "Interior of ℚ", level: 1,
    q: "In ℝ with the usual metric, the <b>interior</b> of ℚ is",
    o: ["∅", "ℚ", "ℝ", "ℝ \\ ℚ"],
    a: 0,
    concept: "The interior of A is the set of points x having some open ball B(x, r) ⊆ A; it is the largest open set contained in A.",
    why: "Every interval (x − r, x + r) contains irrational numbers, so no ball around a rational lies inside ℚ. Hence int ℚ = ∅.",
    wrong: {
      1: "ℚ is not open: every ball around a rational contains irrationals.",
      2: "The interior of A is always a subset of A, and ℝ ⊄ ℚ. (ℝ is the CLOSURE of ℚ.)",
      3: "The interior of A is a subset of A, and the irrationals are not in ℚ."
    }
  },
  {
    id: 3, topic: "B", sub: "Recognising Cauchy sequences", level: 1,
    q: "Which of the following sequences of real numbers (usual metric) is a <b>Cauchy sequence</b>?",
    o: ["x<sub>n</sub> = (−1)<sup>n</sup>", "x<sub>n</sub> = n", "x<sub>n</sub> = 1/n", "x<sub>n</sub> = √n"],
    a: 2,
    concept: "Every convergent sequence is Cauchy, and every Cauchy sequence is bounded. In ℝ (a complete space) Cauchy ⇔ convergent.",
    why: "1/n → 0. Directly: for m, n ≥ N, |1/m − 1/n| ≤ max{1/m, 1/n} ≤ 1/N, which is &lt; ε once N &gt; 1/ε.",
    wrong: {
      0: "Consecutive terms are always 2 apart: |xₙ − xₙ₊₁| = 2.",
      1: "|xₙ − xₘ| = |n − m| ≥ 1 for n ≠ m, and the sequence is unbounded.",
      3: "√n → ∞, so it is unbounded, and Cauchy sequences are bounded. (Note √(n + 1) − √n → 0, yet the sequence is not Cauchy.)"
    }
  },
  {
    id: 4, topic: "C", sub: "Compact ⇒ closed and bounded", level: 1,
    q: "In <b>any</b> metric space, a compact subset is always",
    o: ["open", "closed and bounded", "finite", "connected"],
    a: 1,
    concept: "Compact ⇒ closed and bounded in every metric space. The converse (closed and bounded ⇒ compact) holds in ℝⁿ (Heine–Borel) but not in general.",
    why: "Bounded: the balls B(x₀, n), n ∈ ℕ, cover K, and a finite subcover puts K inside one ball. Closed: if x ∉ K, the open sets {y : d(y, x) &gt; 1/n} cover K; a finite subcover keeps K at positive distance from x, so x is not a limit point of K.",
    wrong: {
      0: "[0, 1] is compact but not open in ℝ.",
      2: "[0, 1] is compact and infinite.",
      3: "{0, 1} ⊂ ℝ is compact but not connected."
    }
  },
  {
    id: 5, topic: "D", sub: "Connectedness of discrete spaces", level: 1,
    q: "A set X with <b>at least two points</b> and the discrete metric is",
    o: ["connected", "connected if and only if X is finite", "path-connected", "disconnected"],
    a: 3,
    concept: "X is disconnected if X = U ∪ V with U, V open, non-empty and disjoint. In the discrete metric every subset is open.",
    why: "Pick x ∈ X. Then {x} and X \\ {x} are open, non-empty and disjoint, and their union is X. So X is disconnected.",
    wrong: {
      0: "{x} and X \\ {x} form a separation.",
      1: "Finiteness does not matter: {a, b} with the discrete metric is already disconnected.",
      2: "Path-connected spaces are connected, and this space is not connected."
    }
  },
  {
    id: 6, topic: "E", sub: "ε–δ definition of continuity", level: 1,
    q: "A map f : (X, d) → (Y, ρ) between metric spaces is <b>continuous at x<sub>0</sub></b> if",
    o: ["for every ε &gt; 0 there is δ &gt; 0 such that d(x, x<sub>0</sub>) &lt; δ ⇒ ρ(f(x), f(x<sub>0</sub>)) &lt; ε",
        "there is ε &gt; 0 such that for every δ &gt; 0, d(x, x<sub>0</sub>) &lt; δ ⇒ ρ(f(x), f(x<sub>0</sub>)) &lt; ε",
        "for every δ &gt; 0 there is ε &gt; 0 such that d(x, x<sub>0</sub>) &lt; δ ⇒ ρ(f(x), f(x<sub>0</sub>)) &lt; ε",
        "for every ε &gt; 0 and every δ &gt; 0, d(x, x<sub>0</sub>) &lt; δ ⇒ ρ(f(x), f(x<sub>0</sub>)) &lt; ε"],
    a: 0,
    concept: "Continuity at x₀: however small the required accuracy ε, some closeness δ in X guarantees it. The order of quantifiers is ∀ε ∃δ.",
    why: "This is the definition: f(x) can be made as close to f(x₀) as we like by taking x close enough to x₀.",
    wrong: {
      1: "∃ε ∀δ is far weaker: for a bounded f it holds with any large ε. The step function (0 for x &lt; 0, 1 for x ≥ 0) satisfies it at 0 with ε = 2, yet it is discontinuous there.",
      2: "∀δ ∃ε only says f is bounded on balls; the same step function satisfies it. The quantifiers are in the wrong order.",
      3: "Far too strong: for any x choose δ &gt; d(x, x₀); then ρ(f(x), f(x₀)) &lt; ε for every ε, so f(x) = f(x₀). Only constant maps satisfy this."
    }
  },
  {
    id: 7, topic: "F", sub: "Base for the discrete topology", level: 1,
    q: "Let X be a set with at least three points. Which collection is a <b>base</b> for the discrete topology on X?",
    o: ["{X}", "{ {x} : x ∈ X }", "{∅, X}", "the collection of all two-point subsets of X"],
    a: 1,
    concept: "ℬ is a base for τ if every member of ℬ is open and every open set is a union of members of ℬ. In the discrete topology every subset is open.",
    why: "Every subset A is the union of the singletons {a}, a ∈ A (and ∅ is the empty union). So the singletons form a base – in fact every base of the discrete topology must contain all of them.",
    wrong: {
      0: "Unions of members of {X} give only ∅ and X: that generates the indiscrete topology.",
      2: "Unions give only ∅ and X: the indiscrete topology.",
      3: "A singleton {a} is open in the discrete topology but is not a union of two-point sets. (These sets form a SUBBASE, since {a} = {a, b} ∩ {a, c}.)"
    }
  },
  {
    id: 8, topic: "F", sub: "Coarsest topology", level: 1,
    q: "On a set X with at least two points, the <b>coarsest</b> topology (the one contained in every topology on X) is",
    o: ["the discrete topology", "the cofinite topology", "{∅, {a}, X} for some point a ∈ X", "the indiscrete topology {∅, X}"],
    a: 3,
    concept: "τ₁ is coarser than τ₂ if τ₁ ⊆ τ₂. Every topology must contain ∅ and X.",
    why: "Every topology contains ∅ and X, so {∅, X} is contained in every topology on X: it is the coarsest. (The discrete topology, all subsets, is the finest.)",
    wrong: {
      0: "The discrete topology is the FINEST: it contains every other topology.",
      1: "The cofinite topology contains sets such as X \\ {a} that the indiscrete topology does not, so it is not contained in every topology.",
      2: "{a} is not open in the indiscrete topology, so this topology is not contained in every topology."
    }
  },
  {
    id: 9, topic: "G", sub: "Maps into an indiscrete space", level: 1,
    q: "Let X be any topological space and let Y have the <b>indiscrete</b> topology {∅, Y}. A function f : X → Y is",
    o: ["continuous only if f is constant", "continuous only if X is also indiscrete", "always continuous", "never continuous unless f is a bijection"],
    a: 2,
    concept: "f is continuous ⇔ f⁻¹(V) is open for every open V ⊆ Y. When Y has very few open sets there is very little to check.",
    why: "The only open sets of Y are ∅ and Y, and f⁻¹(∅) = ∅ and f⁻¹(Y) = X are open in every topology on X. So every f is continuous.",
    wrong: {
      0: "Non-constant maps are continuous too: only ∅ and Y need to be pulled back.",
      1: "X can have any topology; ∅ and X are open in every topology.",
      3: "Every function into an indiscrete space is continuous, bijective or not."
    }
  },
  {
    id: 10, topic: "B", sub: "Cauchy sequences are bounded", level: 1,
    q: "Which of the following is true for <b>every</b> Cauchy sequence (x<sub>n</sub>) in a metric space?",
    o: ["(x<sub>n</sub>) is bounded", "(x<sub>n</sub>) converges", "(x<sub>n</sub>) is eventually constant", "(x<sub>n</sub>) has a convergent subsequence"],
    a: 0,
    concept: "Convergent ⇒ Cauchy ⇒ bounded. Cauchy ⇒ convergent holds only in COMPLETE spaces.",
    why: "Take ε = 1: there is N with d(xₙ, x_N) &lt; 1 for all n ≥ N. Then every term lies within max{1, d(x₁, x_N), …, d(x_{N−1}, x_N)} of x_N, so the sequence is bounded.",
    wrong: {
      1: "Only in complete spaces: in ℚ the decimal approximations 1, 1.4, 1.41, 1.414, … of √2 are Cauchy but have no limit in ℚ.",
      2: "(1/n) is Cauchy in ℝ but not eventually constant.",
      3: "The √2 example in ℚ has no convergent subsequence (a Cauchy sequence with a convergent subsequence converges itself)."
    }
  },

  /* ---------------------------------------------------------------- Q11-25 Easy–Intermediate */
  {
    id: 11, topic: "A", sub: "Limit points (derived set)", level: 2,
    q: "In ℝ (usual metric), the set of <b>limit points</b> of A = {1/n : n ∈ ℕ} is",
    o: ["A", "{0}", "A ∪ {0}", "∅"],
    a: 1,
    concept: "x is a limit point of A if every ball around x contains a point of A other than x. The set of limit points is the derived set A′, and Ā = A ∪ A′.",
    why: "Every ball around 0 contains 1/n for large n, so 0 ∈ A′. Each 1/n is isolated: the ball of radius 1/n − 1/(n + 1) around it contains no other point of A. Any other point has a ball missing A. So A′ = {0}.",
    wrong: {
      0: "Each 1/n is an ISOLATED point of A, not a limit point.",
      2: "That is the closure Ā = A ∪ A′, not the set of limit points.",
      3: "0 is a limit point, since 1/n → 0."
    }
  },
  {
    id: 12, topic: "A", sub: "Boundary of a set", level: 2,
    q: "In ℝ (usual metric), the boundary ∂A = Ā \\ int A of A = [0, 1) is",
    o: ["∅", "{0}", "{1}", "{0, 1}"],
    a: 3,
    concept: "∂A = Ā \\ int A: the points such that every ball around them meets both A and its complement.",
    why: "Ā = [0, 1] and int A = (0, 1), so ∂A = [0, 1] \\ (0, 1) = {0, 1}.",
    wrong: {
      0: "A is neither open nor closed, so its boundary is not empty.",
      1: "1 is also a boundary point: 1 ∈ Ā (limit of 1 − 1/n) but 1 ∉ int A.",
      2: "0 is also a boundary point: 0 ∈ A, but every ball around 0 contains negative numbers, so 0 ∉ int A."
    }
  },
  {
    id: 13, topic: "A", sub: "Finite sets in metric spaces", level: 2,
    q: "In every metric space, a <b>finite</b> subset is",
    o: ["open", "dense", "closed", "neither open nor closed"],
    a: 2,
    concept: "In a metric space each singleton {x} is closed: around any y ≠ x the ball of radius d(x, y) misses x, so X \\ {x} is open.",
    why: "A finite set is a finite union of closed singletons, hence closed. (Equivalently, a finite set has no limit points.)",
    wrong: {
      0: "In ℝ, {0} is not open (every ball around 0 contains other points). It is open in a discrete space, but not in general.",
      1: "In ℝ, {0} is not dense: its closure is {0}.",
      3: "Finite sets are always closed (in a discrete space they are both open and closed)."
    }
  },
  {
    id: 14, topic: "B", sub: "Completion of a metric space", level: 2,
    q: "The <b>completion</b> of (0, 1) with the usual metric is (isometric to)",
    o: ["[0, 1]", "ℝ", "(0, 1) itself", "ℚ ∩ [0, 1]"],
    a: 0,
    concept: "The completion of X is a complete metric space containing (an isometric copy of) X as a DENSE subset. For a subset of ℝ it is the closure of the set in ℝ.",
    why: "[0, 1] is complete (closed in ℝ), contains (0, 1) with the same metric, and (0, 1) is dense in [0, 1]. So [0, 1] is the completion.",
    wrong: {
      1: "ℝ is complete, but (0, 1) is not dense in ℝ. (ℝ is the completion of ℚ.)",
      2: "(0, 1) is not complete: (1/n) is Cauchy with no limit in it.",
      3: "This set is not complete and does not even contain (0, 1)."
    }
  },
  {
    id: 15, topic: "C", sub: "Unions and intersections of compact sets", level: 2,
    q: "Which of the following subsets of ℝ (usual metric) is <b>NOT</b> compact?",
    o: ["[0, 1] ∪ [5, 6]", "[0, 2] ∩ [1, 3]", "ℤ ∩ [−5, 5]", "⋃<sub>n∈ℕ</sub> [n, n + 1]"],
    a: 3,
    concept: "Finite unions of compact sets are compact; intersections of compact subsets of ℝ are compact; finite sets are compact. An infinite union need not be compact.",
    why: "⋃[n, n + 1] = [1, ∞), which is unbounded, so it is not compact (Heine–Borel).",
    wrong: {
      0: "A finite union of compact sets is compact (closed and bounded).",
      1: "[0, 2] ∩ [1, 3] = [1, 2], which is closed and bounded.",
      2: "{−5, …, 5} is finite, hence compact."
    }
  },
  {
    id: 16, topic: "C", sub: "Compact subsets of ℝ²", level: 2,
    q: "Which of the following subsets of ℝ² (usual metric) is compact?",
    o: ["{(x, y) : x² + y² &lt; 1}", "{(x, y) : x² + y² = 1}", "{(x, y) : y ≥ 0}", "{(x, y) : xy = 1}"],
    a: 1,
    concept: "Heine–Borel in ℝⁿ: a subset is compact ⇔ it is closed and bounded.",
    why: "The unit circle is bounded and closed (it is f⁻¹({1}) for the continuous function f(x, y) = x² + y²), so it is compact.",
    wrong: {
      0: "The open disc is bounded but not closed: (1 − 1/n, 0) → (1, 0), which is not in the set.",
      2: "The closed upper half-plane is closed but unbounded.",
      3: "The hyperbola is closed but unbounded (it contains (n, 1/n) for every n)."
    }
  },
  {
    id: 17, topic: "C", sub: "Image of [0, 1] under a continuous map", level: 2,
    q: "Let f : [0, 1] → ℝ be continuous. Then f([0, 1]) is always",
    o: ["an open interval", "all of ℝ", "a closed bounded interval [m, M] (possibly a single point)", "a bounded set that need not be closed, such as (0, 1]"],
    a: 2,
    concept: "Continuous images of compact sets are compact, and continuous images of connected sets are connected. In ℝ, compact + connected = closed bounded interval.",
    why: "[0, 1] is compact and connected, so f([0, 1]) is a compact connected subset of ℝ: a closed bounded interval [m, M], where m and M are the minimum and maximum of f (m = M if f is constant).",
    wrong: {
      0: "An open interval is not compact, but f([0, 1]) is.",
      1: "ℝ is unbounded; f([0, 1]) is compact, hence bounded.",
      3: "(0, 1] is not closed, hence not compact; f([0, 1]) is compact."
    }
  },
  {
    id: 18, topic: "D", sub: "Union of overlapping connected sets", level: 2,
    q: "Let A and B be connected subsets of a metric space with A ∩ B ≠ ∅. Then A ∪ B is",
    o: ["connected", "disconnected", "connected only if A and B are open", "compact"],
    a: 0,
    concept: "A union of connected sets that share a common point is connected.",
    why: "Let p ∈ A ∩ B, and suppose open sets U, V separate A ∪ B with p ∈ U. A is connected and meets U (at p), so A ⊆ U; likewise B ⊆ U. Then V contains no point of A ∪ B – a contradiction.",
    wrong: {
      1: "Overlapping connected sets cannot be pulled apart (see the argument); e.g. [0, 2] ∪ [1, 3] = [0, 3].",
      2: "No openness is needed: [0, 1] ∪ [1, 2] = [0, 2] is connected, and both pieces are closed.",
      3: "ℝ = (−∞, 1] ∪ [0, ∞) is a union of overlapping connected sets but is not compact."
    }
  },
  {
    id: 19, topic: "D", sub: "Intermediate value theorem via connectedness", level: 2,
    q: "Let f : [0, 1] → ℝ be continuous with f(0) = −1 and f(1) = 2. Which statement <b>must</b> be true?",
    o: ["f is increasing", "f(x) = 0 for exactly one x", "f is never zero", "f(c) = 0 for at least one c ∈ (0, 1)"],
    a: 3,
    concept: "The continuous image of a connected set is connected, and the connected subsets of ℝ are the intervals. This is the intermediate value theorem.",
    why: "f([0, 1]) is connected, hence an interval containing −1 and 2, so it contains 0. Thus f(c) = 0 for some c, and c ≠ 0, 1 because f(0), f(1) ≠ 0.",
    wrong: {
      0: "f can go up and down, e.g. rise to 3, fall to −2, then rise to 2.",
      1: "There may be several zeros: the up-and-down example crosses 0 three times.",
      2: "This contradicts the intermediate value theorem."
    }
  },
  {
    id: 20, topic: "E", sub: "Sequential criterion for continuity", level: 2,
    q: "For f : (X, d) → (Y, ρ), which condition is <b>equivalent</b> to continuity of f at x<sub>0</sub>?",
    o: ["f(x<sub>n</sub>) → f(x<sub>0</sub>) for some sequence x<sub>n</sub> → x<sub>0</sub>",
        "f(x<sub>n</sub>) → f(x<sub>0</sub>) for every sequence x<sub>n</sub> → x<sub>0</sub>",
        "x<sub>n</sub> → x<sub>0</sub> whenever f(x<sub>n</sub>) → f(x<sub>0</sub>)",
        "f maps Cauchy sequences to Cauchy sequences"],
    a: 1,
    concept: "Sequential criterion (metric spaces): f is continuous at x₀ ⇔ f(xₙ) → f(x₀) for EVERY sequence xₙ → x₀. To prove discontinuity, one bad sequence is enough.",
    why: "This is the sequential characterisation of continuity in metric spaces.",
    wrong: {
      0: "One sequence is not enough: for the step function (0 for x &lt; 0, 1 for x ≥ 0), xₙ = 1/n → 0 gives f(xₙ) → f(0) = 1, yet f is discontinuous at 0 (try xₙ = −1/n).",
      2: "This is a converse that fails for constant maps: f ≡ 0 is continuous, f(xₙ) → f(x₀) always, but xₙ need not converge to x₀.",
      3: "This is a stronger, global property: f(x) = 1/x on (0, 1) is continuous but sends the Cauchy sequence (1/n) to (n), which is not Cauchy."
    }
  },
  {
    id: 21, topic: "E", sub: "Heine–Cantor theorem", level: 2,
    q: "Let (X, d) be a <b>compact</b> metric space and f : X → ℝ continuous. Then f is necessarily",
    o: ["Lipschitz", "differentiable", "uniformly continuous", "constant"],
    a: 2,
    concept: "Heine–Cantor: a continuous map from a compact metric space into any metric space is uniformly continuous.",
    why: "This is the Heine–Cantor theorem (proved by sequential compactness or with a Lebesgue number).",
    wrong: {
      0: "√x on [0, 1] is continuous on a compact set but not Lipschitz: |√x − √0|/|x − 0| = 1/√x → ∞ as x → 0.",
      1: "|x| on [−1, 1] is continuous but not differentiable at 0 (and differentiability does not even make sense on a general metric space).",
      3: "f(x) = x on [0, 1] is continuous and not constant."
    }
  },
  {
    id: 22, topic: "F", sub: "Counting topologies on a two-point set", level: 2,
    q: "How many different topologies are there on the set X = {a, b}?",
    o: ["2", "3", "16", "4"],
    a: 3,
    concept: "A topology must contain ∅ and X. On {a, b} the only other possible members are {a} and {b}.",
    why: "The topologies are {∅, X}, {∅, {a}, X}, {∅, {b}, X} and {∅, {a}, {b}, X}: 4 in all.",
    steps: ["Every topology contains ∅ and X.",
            "Optional members: {a} and {b} – 2 × 2 = 4 choices.",
            "Each choice is closed under unions and intersections, so all 4 are topologies."],
    wrong: {
      0: "Counts only the indiscrete and discrete topologies; {∅, {a}, X} and {∅, {b}, X} are topologies too.",
      1: "{∅, {a}, X} and {∅, {b}, X} are DIFFERENT topologies (even though they are homeomorphic), so the count is 4.",
      2: "16 is the number of collections of subsets of X, not the number of topologies."
    }
  },
  {
    id: 23, topic: "F", sub: "Subspace topology", level: 2,
    q: "Give Y = [0, 1] the subspace topology from ℝ. Which of the following sets is <b>open in Y</b>?",
    o: ["(½, 1]", "[0, ½]", "{1}", "[¼, ¾]"],
    a: 0,
    concept: "Subspace topology: V ⊆ Y is open in Y ⇔ V = U ∩ Y for some open U ⊆ ℝ. A set can be open in Y without being open in ℝ.",
    why: "(½, 1] = (½, 2) ∩ [0, 1], and (½, 2) is open in ℝ.",
    wrong: {
      1: "Every relatively open set containing ½ contains points of Y slightly bigger than ½, which are not in [0, ½]. So [0, ½] is not open in Y (it is closed in Y).",
      2: "{1} = U ∩ [0, 1] would need an open U containing 1 but no points of [0, 1) near 1 – impossible.",
      3: "At ¾ (and at ¼) every relatively open set contains points of Y outside [¼, ¾]."
    }
  },
  {
    id: 24, topic: "F", sub: "Closure in a finite topological space", level: 2,
    q: "Let X = {a, b, c, d} with topology τ = {∅, {a}, {a, b}, X}. The <b>closure</b> of {b} is",
    o: ["{b}", "{b, c, d}", "{a, b}", "X"],
    a: 1,
    concept: "The closure of A is the smallest closed set containing A, and the closed sets are the complements of the open sets.",
    why: "The closed sets are X, {b, c, d}, {c, d} and ∅ (complements of ∅, {a}, {a, b}, X). The smallest one containing b is {b, c, d}.",
    steps: ["Open sets: ∅, {a}, {a, b}, X.",
            "Closed sets (complements): X, {b, c, d}, {c, d}, ∅.",
            "Closed sets containing b: X and {b, c, d}.",
            "The smallest is {b, c, d}."],
    wrong: {
      0: "{b} is not closed: its complement {a, c, d} is not open.",
      2: "{a, b} is open, but not closed (its complement {c, d} is not open).",
      3: "X is closed and contains b, but {b, c, d} is a smaller closed set containing b."
    }
  },
  {
    id: 25, topic: "G", sub: "Continuity of characteristic functions", level: 2,
    q: "Let A be a subset of a topological space X and χ<sub>A</sub> : X → ℝ its characteristic function (1 on A, 0 outside A), with the usual topology on ℝ. χ<sub>A</sub> is continuous if and only if",
    o: ["A is open", "A is closed", "A is both open and closed", "A is dense"],
    a: 2,
    concept: "The only possible pre-images under χ_A are ∅, A, X \\ A and X.",
    why: "χ_A⁻¹((½, 2)) = A and χ_A⁻¹((−1, ½)) = X \\ A must be open, so A must be both open and closed. Conversely, if A is clopen, every pre-image (∅, A, X \\ A or X) is open.",
    wrong: {
      0: "X \\ A must be open too: A = (0, ∞) ⊂ ℝ is open, but χ_A jumps at 0.",
      1: "A must be open too: A = [0, ∞) is closed, but χ_A is discontinuous at 0.",
      3: "χ_ℚ is discontinuous at every point, although ℚ is dense in ℝ."
    }
  },

  /* ---------------------------------------------------------------- Q26-40 Intermediate–Difficult */
  {
    id: 26, topic: "A", sub: "Comparing d₁, d₂ and d∞ on ℝ²", level: 3,
    q: "For x = (x<sub>1</sub>, x<sub>2</sub>), y = (y<sub>1</sub>, y<sub>2</sub>) in ℝ² let d<sub>1</sub> = |x<sub>1</sub> − y<sub>1</sub>| + |x<sub>2</sub> − y<sub>2</sub>|, d<sub>2</sub> = √((x<sub>1</sub> − y<sub>1</sub>)² + (x<sub>2</sub> − y<sub>2</sub>)²) and d<sub>∞</sub> = max{|x<sub>1</sub> − y<sub>1</sub>|, |x<sub>2</sub> − y<sub>2</sub>|}. Which inequality holds for all x, y?",
    o: ["d<sub>1</sub> ≤ d<sub>2</sub> ≤ d<sub>∞</sub>", "d<sub>2</sub> ≤ d<sub>∞</sub> ≤ d<sub>1</sub>", "d<sub>∞</sub> ≤ d<sub>1</sub> ≤ d<sub>2</sub>", "d<sub>∞</sub> ≤ d<sub>2</sub> ≤ d<sub>1</sub> ≤ 2·d<sub>∞</sub>"],
    a: 3,
    concept: "On ℝⁿ: d∞ ≤ d₂ ≤ d₁ ≤ n·d∞. So the three metrics are equivalent: they have the same open sets, the same convergent sequences and the same Cauchy sequences.",
    why: "With a = |x₁ − y₁| and b = |x₂ − y₂|: max{a, b} ≤ √(a² + b²) ≤ a + b ≤ 2 max{a, b}.",
    steps: ["Write a = |x₁ − y₁| ≥ 0 and b = |x₂ − y₂| ≥ 0.",
            "max{a, b}² ≤ a² + b², so d∞ ≤ d₂.",
            "a² + b² ≤ a² + b² + 2ab = (a + b)², so d₂ ≤ d₁.",
            "a + b ≤ 2 max{a, b}, so d₁ ≤ 2·d∞."],
    wrong: {
      0: "Reversed. For x = (0, 0), y = (1, 1): d₁ = 2, d₂ = √2, d∞ = 1.",
      1: "Same example: d₂ = √2 &gt; 1 = d∞.",
      2: "Same example: d₁ = 2 &gt; √2 = d₂."
    }
  },
  {
    id: 27, topic: "B", sub: "Cantor's intersection theorem", level: 3,
    q: "Let (X, d) be a <b>complete</b> metric space and F<sub>1</sub> ⊇ F<sub>2</sub> ⊇ F<sub>3</sub> ⊇ … non-empty closed sets with diam(F<sub>n</sub>) → 0. Then ⋂F<sub>n</sub>",
    o: ["contains exactly one point", "is empty", "may contain infinitely many points", "is always an open set"],
    a: 0,
    concept: "Cantor's intersection theorem. (In fact a metric space is complete ⇔ every such nested sequence of closed sets has non-empty intersection.)",
    why: "Pick xₙ ∈ Fₙ. For m, n ≥ N both lie in F_N, so d(xₘ, xₙ) ≤ diam F_N → 0: (xₙ) is Cauchy, so xₙ → x. Each F_N is closed and contains xₙ for all n ≥ N, so x ∈ F_N. Two different points of the intersection would give diam Fₙ ≥ their distance &gt; 0 for every n – impossible.",
    steps: ["Choose xₙ ∈ Fₙ; nestedness and diam → 0 make (xₙ) Cauchy.",
            "Completeness: xₙ → x for some x ∈ X.",
            "Each F_N is closed and contains the tail of (xₙ), so x ∈ F_N.",
            "diam Fₙ → 0 leaves room for only one common point."],
    wrong: {
      1: "Completeness gives a common point (the limit of xₙ ∈ Fₙ). Without completeness it can fail: in ℚ take Fₙ = ℚ ∩ [√2 − 1/n, √2 + 1/n].",
      2: "Two different common points x, y would force diam Fₙ ≥ d(x, y) &gt; 0 for every n, contradicting diam Fₙ → 0.",
      3: "In ℝ with Fₙ = [0, 1/n] the intersection is {0}, which is not open."
    }
  },
  {
    id: 28, topic: "B", sub: "Why Banach's theorem needs completeness", level: 3,
    q: "Let X = (0, 1] with the usual metric and T(x) = x/2. Which statement is correct?",
    o: ["T has a unique fixed point in X",
        "T is a contraction of X into itself but has no fixed point, because X is not complete",
        "T is not a contraction",
        "T does not map X into X"],
    a: 1,
    concept: "Banach's contraction theorem needs three things: a COMPLETE metric space, T mapping X into X, and d(Tx, Ty) ≤ k·d(x, y) with k &lt; 1.",
    why: "|T(x) − T(y)| = ½|x − y| (a contraction with k = ½), and T maps (0, 1] into (0, ½] ⊂ (0, 1]. But T(x) = x only for x = 0 ∉ X. The iterates 1, ½, ¼, … are Cauchy and tend to 0, which is missing: completeness fails.",
    wrong: {
      0: "x/2 = x only for x = 0, which is not in (0, 1].",
      2: "|T(x) − T(y)| = ½|x − y| with ½ &lt; 1, so T is a contraction.",
      3: "For 0 &lt; x ≤ 1 we have 0 &lt; x/2 ≤ ½, which lies in (0, 1]."
    }
  },
  {
    id: 29, topic: "B", sub: "Close consecutive terms ≠ Cauchy", level: 3,
    q: "Let s<sub>n</sub> = 1 + ½ + ⅓ + … + 1/n. Which statement is correct?",
    o: ["(s<sub>n</sub>) is Cauchy because s<sub>n+1</sub> − s<sub>n</sub> → 0",
        "(s<sub>n</sub>) converges",
        "(s<sub>n</sub>) is bounded",
        "s<sub>n+1</sub> − s<sub>n</sub> → 0, but (s<sub>n</sub>) is not Cauchy"],
    a: 3,
    concept: "Cauchy means ALL pairs of late terms are close, not just consecutive ones: d(xₙ, xₙ₊₁) → 0 does not imply Cauchy.",
    why: "sₙ₊₁ − sₙ = 1/(n + 1) → 0. But s₂ₙ − sₙ = 1/(n + 1) + … + 1/(2n) ≥ n · 1/(2n) = ½ for every n, so (sₙ) is not Cauchy. (The harmonic series diverges.)",
    steps: ["Consecutive difference: 1/(n + 1) → 0.",
            "s₂ₙ − sₙ is a sum of n terms, each at least 1/(2n).",
            "So s₂ₙ − sₙ ≥ ½ for all n: the Cauchy condition fails for ε = ½.",
            "Hence sₙ → ∞."],
    wrong: {
      0: "Close consecutive terms are not enough: s₂ₙ − sₙ ≥ ½ for all n.",
      1: "The harmonic series diverges: sₙ → ∞.",
      2: "sₙ → ∞, so the sequence is unbounded."
    }
  },
  {
    id: 30, topic: "C", sub: "Compact metric spaces are separable", level: 3,
    q: "Every compact metric space is necessarily",
    o: ["finite", "countable", "separable (it has a countable dense subset)", "connected"],
    a: 2,
    concept: "For metric spaces: compact ⇒ totally bounded ⇒ separable.",
    why: "For each n, finitely many balls of radius 1/n cover X; let Dₙ be their centres. D = ⋃Dₙ is countable. Given a ball B(x, r), choose 1/n &lt; r; x lies in some B(c, 1/n) with c ∈ Dₙ, so c ∈ B(x, r). Hence D is dense.",
    wrong: {
      0: "[0, 1] is compact and infinite.",
      1: "[0, 1] is compact and uncountable.",
      3: "{0, 1} is compact but not connected."
    }
  },
  {
    id: 31, topic: "D", sub: "Path-connected vs connected", level: 3,
    q: "Which statement is true for <b>every</b> metric space X?",
    o: ["if X is path-connected, then X is connected",
        "if X is connected, then X is path-connected",
        "if X is connected, then X is compact",
        "if X is connected, then every subset of X is connected"],
    a: 0,
    concept: "Path-connected ⇒ connected. The converse fails: the topologist's sine curve (Paper 1, Q44) is connected but not path-connected.",
    why: "Fix p ∈ X. Each x is joined to p by a path, whose image is connected (a continuous image of [0, 1]) and contains p. X is the union of these connected sets, all sharing p, so X is connected (Q18).",
    wrong: {
      1: "The topologist's sine curve {(x, sin(1/x)) : 0 &lt; x ≤ 1} ∪ ({0} × [−1, 1]) is connected but not path-connected.",
      2: "ℝ is connected but not compact.",
      3: "ℝ is connected, but its subset {0, 1} is not."
    }
  },
  {
    id: 32, topic: "D", sub: "Components of ℚ", level: 3,
    q: "In ℚ with the usual metric, the <b>connected components</b> are",
    o: ["ℚ itself (ℚ is connected)", "the sets ℚ ∩ (n, n + 1), n ∈ ℤ", "the single points {q}", "ℚ ∩ [0, ∞) and ℚ ∩ (−∞, 0)"],
    a: 2,
    concept: "A component is a maximal connected subset. A space whose components are single points is called totally disconnected.",
    why: "Let A ⊆ ℚ contain two points p &lt; q. Choose an irrational r between them: A ∩ (−∞, r) and A ∩ (r, ∞) are disjoint, relatively open, non-empty, and cover A. So no connected subset has two points; the components are the singletons.",
    wrong: {
      0: "ℚ = (ℚ ∩ (−∞, √2)) ∪ (ℚ ∩ (√2, ∞)) is a separation.",
      1: "ℚ ∩ (0, 1) can itself be split at the irrational 1/√2.",
      3: "Each of these sets can still be split at an irrational, so they are not connected."
    }
  },
  {
    id: 33, topic: "E", sub: "Uniform continuity on ℝ", level: 3,
    q: "Which of the following functions is <b>uniformly continuous on ℝ</b>?",
    o: ["f(x) = x²", "f(x) = sin x", "f(x) = sin(x²)", "f(x) = x sin x"],
    a: 1,
    concept: "Uniform continuity: for each ε one δ works at every point. A bounded derivative gives a Lipschitz, hence uniformly continuous, function. To disprove it, find xₙ, yₙ with xₙ − yₙ → 0 but |f(xₙ) − f(yₙ)| not → 0.",
    why: "By the mean value theorem |sin x − sin y| = |cos ξ||x − y| ≤ |x − y|, so δ = ε works everywhere.",
    wrong: {
      0: "xₙ = n + 1/n, yₙ = n: xₙ − yₙ → 0, but xₙ² − yₙ² = 2 + 1/n² ≥ 2.",
      2: "xₙ = √(2πn + π/2), yₙ = √(2πn): xₙ − yₙ → 0 (the gap is about π/(4√(2πn))), but f(xₙ) = 1 and f(yₙ) = 0. Bounded, yet not uniformly continuous.",
      3: "xₙ = 2πn + 1/n, yₙ = 2πn: xₙ − yₙ → 0, but f(xₙ) = (2πn + 1/n) sin(1/n) → 2π while f(yₙ) = 0."
    }
  },
  {
    id: 34, topic: "E", sub: "Sums and products of uniformly continuous functions", level: 3,
    q: "Let f, g : ℝ → ℝ be uniformly continuous. Which of the following is <b>always</b> uniformly continuous?",
    o: ["f · g", "f²", "f / g (whenever g never vanishes)", "f + g"],
    a: 3,
    concept: "Sums of uniformly continuous functions are uniformly continuous. Products are uniformly continuous when both factors are BOUNDED, but not in general.",
    why: "Given ε, choose δ₁ for f and δ₂ for g with accuracy ε/2, and let δ = min{δ₁, δ₂}. Then |x − y| &lt; δ ⇒ |(f + g)(x) − (f + g)(y)| &lt; ε/2 + ε/2 = ε.",
    wrong: {
      0: "f(x) = g(x) = x are uniformly continuous, but f·g = x² is not.",
      1: "f(x) = x is uniformly continuous, but x² is not.",
      2: "f ≡ 1 and g(x) = 1/(1 + x²) are uniformly continuous (bounded derivatives) and g ≠ 0, but f/g = 1 + x² is not uniformly continuous."
    }
  },
  {
    id: 35, topic: "E", sub: "Distance to a set", level: 3,
    q: "Let A be a non-empty subset of a metric space (X, d) and f(x) = d(x, A) = inf{d(x, a) : a ∈ A}. Then f is",
    o: ["uniformly continuous, since |d(x, A) − d(y, A)| ≤ d(x, y)", "continuous only when A is closed", "continuous only when A is compact", "not continuous in general"],
    a: 0,
    concept: "A map with |f(x) − f(y)| ≤ d(x, y) (Lipschitz with constant 1) is uniformly continuous: take δ = ε.",
    why: "For every a ∈ A, d(x, a) ≤ d(x, y) + d(y, a). Taking the infimum over a gives d(x, A) ≤ d(x, y) + d(y, A). Swapping x and y gives the other half, so |d(x, A) − d(y, A)| ≤ d(x, y).",
    wrong: {
      1: "The proof never uses closedness; e.g. d(x, (0, 1)) is continuous on ℝ. (Note that d(x, A) = d(x, Ā).)",
      2: "Compactness is not needed: the inequality holds for every non-empty A.",
      3: "It is always 1-Lipschitz, hence uniformly continuous."
    }
  },
  {
    id: 36, topic: "F", sub: "Unions and intersections of topologies", level: 3,
    q: "Let X = {a, b, c}, τ<sub>1</sub> = {∅, {a}, X} and τ<sub>2</sub> = {∅, {b}, X}. Which statement is true?",
    o: ["τ<sub>1</sub> ∪ τ<sub>2</sub> and τ<sub>1</sub> ∩ τ<sub>2</sub> are both topologies on X",
        "neither τ<sub>1</sub> ∪ τ<sub>2</sub> nor τ<sub>1</sub> ∩ τ<sub>2</sub> is a topology",
        "τ<sub>1</sub> ∩ τ<sub>2</sub> is a topology, but τ<sub>1</sub> ∪ τ<sub>2</sub> is not",
        "τ<sub>1</sub> ∪ τ<sub>2</sub> is a topology, but τ<sub>1</sub> ∩ τ<sub>2</sub> is not"],
    a: 2,
    concept: "The intersection of any family of topologies on X is a topology. A union of topologies need not be one: it may fail to be closed under unions.",
    why: "τ₁ ∩ τ₂ = {∅, X}, the indiscrete topology. τ₁ ∪ τ₂ = {∅, {a}, {b}, X} contains {a} and {b} but not {a} ∪ {b} = {a, b}, so it is not a topology.",
    wrong: {
      0: "τ₁ ∪ τ₂ is missing {a, b} = {a} ∪ {b}.",
      1: "τ₁ ∩ τ₂ = {∅, X} is a topology (the indiscrete one).",
      3: "Reversed: the union fails and the intersection works."
    }
  },
  {
    id: 37, topic: "F", sub: "Limits in a non-Hausdorff space", level: 3,
    q: "Give ℝ the <b>indiscrete</b> topology {∅, ℝ}. The sequence x<sub>n</sub> = n",
    o: ["does not converge", "converges to every real number", "converges only to 0", "converges only if it is eventually constant"],
    a: 1,
    concept: "xₙ → x in a topological space ⇔ every open set containing x contains xₙ for all large n. Limits are unique in Hausdorff spaces, but not in general.",
    why: "The only open set containing a given x is ℝ, which contains every xₙ. So xₙ → x for every x ∈ ℝ: limits are not unique, because the space is not Hausdorff.",
    wrong: {
      0: "Every point is a limit: the only neighbourhood of any x is ℝ.",
      2: "Nothing singles out 0; every real number is a limit.",
      3: "In the indiscrete topology every sequence converges to every point, constant or not."
    }
  },
  {
    id: 38, topic: "G", sub: "Homeomorphic finite topologies", level: 3,
    q: "Let X = {a, b, c} and τ = {∅, {a}, {a, b}, X}. For which topology σ on X is (X, σ) homeomorphic to (X, τ)?",
    o: ["σ = {∅, {c}, {b, c}, X}", "σ = {∅, {a}, {b, c}, X}", "σ = {∅, {a, b}, X}", "σ = {∅, {a}, {b}, {a, b}, X}"],
    a: 0,
    concept: "A homeomorphism of finite spaces is a bijection h with U open ⇔ h(U) open. It preserves the number of open sets and how they sit inside one another.",
    why: "h(a) = c, h(b) = b, h(c) = a sends ∅, {a}, {a, b}, X to ∅, {c}, {c, b}, X – exactly σ. So h is a homeomorphism from (X, τ) onto (X, σ).",
    wrong: {
      1: "Here {a} and {b, c} are disjoint open sets covering X, so (X, σ) is disconnected; (X, τ) is connected (every non-empty open set of τ contains a).",
      2: "Only 3 open sets, while τ has 4; a homeomorphism matches open sets one-to-one.",
      3: "5 open sets, while τ has 4."
    }
  },
  {
    id: 39, topic: "G", sub: "Pasting lemma", level: 3,
    q: "Let X = A ∪ B and f : X → Y with f|<sub>A</sub> and f|<sub>B</sub> continuous. Which extra condition <b>guarantees</b> that f is continuous?",
    o: ["A is closed (B arbitrary)", "A and B are disjoint", "A is dense in X", "A and B are both closed in X"],
    a: 3,
    concept: "Pasting lemma: if X = A ∪ B with A and B both closed (or both open) and f|A, f|B continuous, then f is continuous.",
    why: "For closed F ⊆ Y: f⁻¹(F) = (f|A)⁻¹(F) ∪ (f|B)⁻¹(F). Each piece is closed in A (resp. B), hence closed in X because A and B are closed in X; a union of two closed sets is closed.",
    wrong: {
      0: "A = (−∞, 0] (closed), B = (0, ∞), f = 0 on A and 1 on B: both restrictions are constant, but f is discontinuous at 0.",
      1: "The same example has disjoint A and B.",
      2: "A = ℚ, B = the irrationals, f = χ_ℚ: both restrictions are constant, but f is continuous nowhere."
    }
  },
  {
    id: 40, topic: "G", sub: "Continuous images of dense sets", level: 3,
    q: "Let f : X → Y be continuous and <b>onto</b>, and let D be dense in X. Then",
    o: ["f(D) is closed in Y", "f(D) is dense in Y", "f(D) = Y", "f(D) is open in Y"],
    a: 1,
    concept: "Continuity gives the closure criterion f(Ā) ⊆ cl f(A) for every A ⊆ X.",
    why: "Y = f(X) = f(D̄) ⊆ cl f(D), so cl f(D) = Y: f(D) is dense in Y.",
    wrong: {
      0: "f = identity of ℝ and D = ℚ: f(D) = ℚ is not closed.",
      2: "Same example: ℚ ≠ ℝ.",
      3: "Same example: ℚ is not open."
    }
  },

  /* ---------------------------------------------------------------- Q41-50 Advanced */
  {
    id: 41, topic: "A", sub: "Separability of classical spaces", level: 4,
    q: "Which of the following metric spaces is <b>NOT</b> separable?",
    o: ["ℝⁿ with the Euclidean metric", "C[0, 1] with the sup metric", "ℓ² with its usual norm", "ℓ<sup>∞</sup> (bounded real sequences) with the sup metric"],
    a: 3,
    concept: "Separable: has a countable dense subset. To prove non-separability, find uncountably many points that are pairwise at distance ≥ 1; each needs its own point of any dense set.",
    why: "For each S ⊆ ℕ, its indicator sequence χ_S lies in ℓ<sup>∞</sup>, and d(χ_S, χ_T) = 1 whenever S ≠ T. There are uncountably many S, and the balls B(χ_S, ½) are pairwise disjoint, so a dense set needs a point in each – uncountably many.",
    steps: ["For S ⊆ ℕ let χ_S be the 0–1 sequence with 1 exactly in the places k ∈ S.",
            "S ≠ T ⇒ the sequences differ in some place, so d(χ_S, χ_T) = 1.",
            "ℕ has uncountably many subsets.",
            "The disjoint balls B(χ_S, ½) each need a point of a dense set, so no countable dense set exists."],
    wrong: {
      0: "The points with rational coordinates, ℚⁿ, form a countable dense set.",
      1: "Polynomials with rational coefficients form a countable dense set (Weierstrass approximation theorem).",
      2: "Finitely supported sequences with rational entries form a countable dense set in ℓ²."
    }
  },
  {
    id: 42, topic: "B", sub: "Banach contraction principle: cos x", level: 4,
    q: "Let T(x) = cos x on X = [0, 1] (usual metric). Which statement is correct?",
    o: ["T maps X into X and is a contraction, so T has exactly one fixed point, and the iterates x<sub>n+1</sub> = cos x<sub>n</sub> converge to it from every x<sub>0</sub> ∈ X",
        "T has no fixed point in [0, 1]",
        "T has exactly two fixed points in [0, 1]",
        "T is not a contraction, because |T′(x)| = 1 for some x ∈ [0, 1]"],
    a: 0,
    concept: "Banach: a contraction of a complete metric space into itself has exactly one fixed point, and iteration from any starting point converges to it. Mean value theorem: |T(x) − T(y)| ≤ (sup|T′|)·|x − y|.",
    why: "For x ∈ [0, 1], cos x ∈ [cos 1, 1] ⊂ [0, 1] (cos 1 ≈ 0.54), so T maps X into X. |T′(x)| = |sin x| ≤ sin 1 ≈ 0.84 &lt; 1, so |cos x − cos y| ≤ (sin 1)|x − y|: a contraction. [0, 1] is complete, so there is exactly one fixed point (≈ 0.739).",
    steps: ["T(X) ⊆ [cos 1, 1] ⊆ [0, 1].",
            "MVT: |cos x − cos y| = |sin ξ|·|x − y| ≤ (sin 1)|x − y|, and sin 1 &lt; 1.",
            "[0, 1] is closed in ℝ, hence complete.",
            "Banach ⇒ a unique fixed point p (cos p = p, p ≈ 0.739), and xₙ₊₁ = cos xₙ → p."],
    wrong: {
      1: "g(x) = cos x − x is continuous with g(0) = 1 &gt; 0 and g(1) = cos 1 − 1 &lt; 0, so g has a zero: a fixed point exists.",
      2: "A contraction has at most one fixed point: Tp = p and Tq = q give |p − q| ≤ k|p − q| with k &lt; 1, forcing p = q.",
      3: "On [0, 1], |T′(x)| = |sin x| ≤ sin 1 &lt; 1; |sin x| = 1 only at x = π/2 ≈ 1.57, outside [0, 1]."
    }
  },
  {
    id: 43, topic: "C", sub: "The Cantor set", level: 4,
    q: "Let C ⊂ [0, 1] be the Cantor (middle-thirds) set. Which statement is <b>NOT</b> true?",
    o: ["C is compact", "C is uncountable", "C contains an interval of positive length", "C is nowhere dense in ℝ"],
    a: 2,
    concept: "C = ⋂Cₙ, where Cₙ is a union of 2ⁿ disjoint closed intervals of length 3⁻ⁿ. C is compact, uncountable, nowhere dense, totally disconnected and of total length 0.",
    why: "An interval of length L &gt; 0 inside C would be a connected subset of each Cₙ, so it would lie inside one of its intervals of length 3⁻ⁿ. Then L ≤ 3⁻ⁿ for every n – impossible.",
    wrong: {
      0: "True: C is an intersection of closed sets (so closed) inside [0, 1] (so bounded), hence compact.",
      1: "True: C is the set of numbers in [0, 1] having a ternary expansion with digits 0 and 2 only; these correspond to all 0–1 sequences, an uncountable set.",
      3: "True: C is closed, so cl C = C, and C contains no interval, so int C = ∅."
    }
  },
  {
    id: 44, topic: "C", sub: "Fixed points of contractive maps on compact spaces", level: 4,
    q: "Let (X, d) be a <b>compact</b> metric space and f : X → X satisfy d(f(x), f(y)) &lt; d(x, y) whenever x ≠ y. Which statement is true?",
    o: ["f need not have a fixed point",
        "f has exactly one fixed point",
        "f must be a contraction, i.e. d(f(x), f(y)) ≤ k·d(x, y) for some constant k &lt; 1",
        "f must map X onto X"],
    a: 1,
    concept: "A continuous real function on a compact space attains its minimum. Applied to g(x) = d(x, f(x)), this produces a fixed point (Edelstein's theorem).",
    why: "f is continuous, so g(x) = d(x, f(x)) is continuous and attains its minimum at some p. If f(p) ≠ p, then g(f(p)) = d(f(p), f(f(p))) &lt; d(p, f(p)) = g(p), contradicting minimality. So f(p) = p. Two fixed points p ≠ q would give d(p, q) = d(f(p), f(q)) &lt; d(p, q).",
    steps: ["g(x) = d(x, f(x)) is continuous; X compact ⇒ g has a minimum at some p.",
            "If f(p) ≠ p, the strict inequality gives g(f(p)) &lt; g(p): a contradiction.",
            "So f(p) = p.",
            "Uniqueness: d(p, q) = d(f(p), f(q)) &lt; d(p, q) is impossible for p ≠ q."],
    wrong: {
      0: "Compactness forces a fixed point (steps 1–3). Without compactness it can fail: f(x) = x + 1/x on [1, ∞) satisfies |f(x) − f(y)| &lt; |x − y| but has no fixed point.",
      2: "f(x) = x − x²/2 on [0, 1] satisfies the strict inequality, but |f(x) − f(0)|/|x − 0| = 1 − x/2 → 1 as x → 0, so no constant k &lt; 1 works.",
      3: "The same f(x) = x − x²/2 maps [0, 1] onto [0, ½] only."
    }
  },
  {
    id: 45, topic: "D", sub: "Connected metric spaces are uncountable", level: 4,
    q: "Let (X, d) be a <b>connected</b> metric space with at least two points. Then X is necessarily",
    o: ["uncountable", "countable", "compact", "complete"],
    a: 0,
    concept: "Continuous images of connected spaces are connected, and the connected subsets of ℝ are intervals.",
    why: "Fix p ∈ X and q ≠ p, and let r = d(p, q) &gt; 0. The map x ↦ d(p, x) is continuous, so its image is a connected subset of ℝ containing 0 and r: it contains all of [0, r]. A countable X would have a countable image, so X is uncountable.",
    steps: ["f(x) = d(p, x) is continuous.",
            "f(X) is connected and contains f(p) = 0 and f(q) = r &gt; 0.",
            "So [0, r] ⊆ f(X), which is uncountable.",
            "Hence X is uncountable."],
    wrong: {
      1: "ℝ is connected and uncountable; in fact no countable metric space with two or more points is connected (ℚ, for example, is not).",
      2: "ℝ is connected but not compact.",
      3: "(0, 1) is connected but not complete."
    }
  },
  {
    id: 46, topic: "D", sub: "Open connected subsets of ℝⁿ", level: 4,
    q: "Let U be a non-empty <b>open</b> subset of ℝⁿ. Which statement is true?",
    o: ["U is always connected", "if U is connected, then U is convex", "if U is path-connected, then U is compact", "U is connected if and only if U is path-connected"],
    a: 3,
    concept: "For OPEN subsets of ℝⁿ, connected ⇔ path-connected. In general spaces only path-connected ⇒ connected holds.",
    why: "Fix p ∈ U and let V be the set of points of U that can be joined to p by a path inside U. Balls are path-connected (along segments), so V is open and U \\ V is open too. If U is connected and p ∈ V, then V = U. The converse holds in every space (Q31).",
    steps: ["V = points of U that can be reached from p by a path inside U.",
            "A ball inside U around any point is path-connected, so both V and U \\ V are open.",
            "U connected and p ∈ V ⇒ U \\ V = ∅: U is path-connected.",
            "Path-connected ⇒ connected always."],
    wrong: {
      0: "The union of two disjoint open discs is open but not connected.",
      1: "The open annulus {1 &lt; x² + y² &lt; 2} is open and connected but not convex.",
      2: "An open ball is path-connected but not compact (not closed)."
    }
  },
  {
    id: 47, topic: "E", sub: "Uniform continuity on a bounded open interval", level: 4,
    q: "Let f : (0, 1) → ℝ be <b>uniformly continuous</b>. Which statement must be true?",
    o: ["f is differentiable on (0, 1)", "f is monotonic", "f extends to a continuous function on [0, 1]", "f is Lipschitz"],
    a: 2,
    concept: "A uniformly continuous map sends Cauchy sequences to Cauchy sequences. Since ℝ is complete, this lets us define f at the missing end points.",
    why: "If xₙ → 0, then (xₙ) is Cauchy, so (f(xₙ)) is Cauchy and converges; interleaving two such sequences shows they all give the same limit. Define f(0) as this limit (and f(1) similarly); the extended function is continuous on [0, 1]. (This is why sin(1/x) and 1/x are not uniformly continuous on (0, 1).)",
    wrong: {
      0: "|x − ½| is uniformly continuous on (0, 1) but not differentiable at ½.",
      1: "sin(2πx) is uniformly continuous on (0, 1) (bounded derivative) but not monotonic.",
      3: "√x is uniformly continuous on (0, 1) but not Lipschitz: √x / x = 1/√x → ∞ as x → 0."
    }
  },
  {
    id: 48, topic: "F", sub: "Second countable spaces", level: 4,
    q: "A space is <b>second countable</b> if its topology has a countable base. Which of the following is <b>NOT</b> second countable?",
    o: ["ℝ with the usual topology", "ℝ with the discrete topology", "ℝⁿ with the usual topology", "ℚ with the usual topology"],
    a: 1,
    concept: "If ℬ is a base and U is open with x ∈ U, then some B ∈ ℬ satisfies x ∈ B ⊆ U.",
    why: "In the discrete topology each {x} is open, so a base must contain some B with x ∈ B ⊆ {x}, i.e. B = {x} itself. Every base therefore contains all singletons – uncountably many sets.",
    wrong: {
      0: "Open intervals with rational end points form a countable base (Paper 1, Q23).",
      2: "Open balls with rational centres and rational radii form a countable base.",
      3: "Subspaces of second countable spaces are second countable: intersect the rational intervals with ℚ."
    }
  },
  {
    id: 49, topic: "G", sub: "Where two continuous maps agree", level: 4,
    q: "Let f, g : X → Y be continuous, where Y is <b>Hausdorff</b>. Which statement is true?",
    o: ["{x : f(x) = g(x)} is always open",
        "{x : f(x) = g(x)} need not be closed",
        "if f = g on a dense subset of X, f and g may still differ at some points",
        "{x : f(x) = g(x)} is closed; hence if f = g on a dense set, then f = g everywhere"],
    a: 3,
    concept: "In a Hausdorff space distinct points have disjoint open neighbourhoods; this makes 'f(x) ≠ g(x)' an open condition.",
    why: "If f(x) ≠ g(x), take disjoint open sets U ∋ f(x) and V ∋ g(x). Then W = f⁻¹(U) ∩ g⁻¹(V) is an open neighbourhood of x on which f ≠ g. So {f ≠ g} is open and {f = g} is closed. A closed set containing a dense set is all of X.",
    steps: ["f(x) ≠ g(x) ⇒ disjoint open U, V around f(x), g(x) (Hausdorff).",
            "W = f⁻¹(U) ∩ g⁻¹(V) is open, contains x, and f ≠ g on W.",
            "So {f = g} is closed.",
            "If it contains a dense set D, it contains D̄ = X."],
    wrong: {
      0: "f(x) = x and g(x) = 0 on ℝ agree only on {0}, which is not open.",
      1: "It is always closed when Y is Hausdorff (steps 1–3). (It can fail for non-Hausdorff Y, e.g. an indiscrete two-point space.)",
      2: "Impossible: the closed set {f = g} contains the dense set, hence its closure X."
    }
  },
  {
    id: 50, topic: "G", sub: "Projection maps: open but not closed", level: 4,
    q: "The projection p : ℝ² → ℝ, p(x, y) = x (usual topologies) is",
    o: ["continuous and open, but not closed", "continuous and closed, but not open", "continuous, open and closed", "open but not continuous"],
    a: 0,
    concept: "Open map: images of open sets are open. Closed map: images of closed sets are closed. A continuous map can be one without the other.",
    why: "Continuous: |p(u) − p(v)| ≤ ‖u − v‖. Open: p(U × V) = U for open rectangles (V ≠ ∅), and every open set is a union of open rectangles. Not closed: the hyperbola H = {(x, y) : xy = 1} is closed in ℝ², but p(H) = ℝ \\ {0} is not closed.",
    wrong: {
      1: "The closed hyperbola xy = 1 projects onto ℝ \\ {0}, which is not closed; and p IS open.",
      2: "Not closed: see the hyperbola xy = 1.",
      3: "p is continuous (1-Lipschitz)."
    }
  }
];
