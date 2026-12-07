/*
 * Question bank: 50 original questions on the "Metric Spaces" unit of the
 * Junior Lecturer / RGUKT Lecturer Mathematics syllabus.
 *
 *   topic  A..G (see TOPICS)      level 1 Beginner (Q1-10), 2 Easy-Intermediate (Q11-25),
 *                                       3 Intermediate-Difficult (Q26-40), 4 Advanced (Q41-50)
 *   o      the four options (A, B, C, D)      a  index of the correct option (0 = A ... 3 = D)
 *   concept / why / wrong{index: reason} / steps[]   the explanation shown after submission
 *
 * Conventions used throughout: the empty set is compact and connected; "usual metric" on R is
 * d(x, y) = |x - y|; a set is open in a metric space if it contains an open ball around each of its points.
 */
window.TOPICS = {
  A: { name: "Metric space basics: open & closed sets, closure, density", unit: "Unit 1 · Metric spaces" },
  B: { name: "Completeness & Cauchy sequences", unit: "Unit 1 · Completeness" },
  C: { name: "Compactness", unit: "Unit 1 · Compactness" },
  D: { name: "Connectedness", unit: "Unit 1 · Connectedness" },
  E: { name: "Continuity & uniform continuity (metric spaces)", unit: "Unit 2 · Continuity" },
  F: { name: "Topological spaces, base & subbase", unit: "Unit 3 · Topological spaces" },
  G: { name: "Continuous functions on topological spaces", unit: "Unit 4 · Continuous functions" }
};

window.LEVELS = { 1: "Beginner", 2: "Easy–Intermediate", 3: "Intermediate–Difficult", 4: "Advanced" };

window.QUESTIONS = [
  /* ---------------------------------------------------------------- Q1-10 Beginner */
  {
    id: 1, topic: "A", sub: "Axioms of a metric", level: 1,
    q: "Let d : X × X → ℝ. Which of the following is <b>NOT</b> one of the axioms that d must satisfy to be a metric on X?",
    o: ["d(x, y) ≥ 0, and d(x, y) = 0 if and only if x = y",
        "d(x, y) = d(y, x) for all x, y",
        "d(x, z) ≤ d(x, y) + d(y, z) for all x, y, z",
        "d(x, y) ≤ 1 for all x, y"],
    a: 3,
    concept: "A metric (distance function) needs exactly three things: (1) positivity – distances are ≥ 0 and are 0 only between a point and itself; (2) symmetry – d(x, y) = d(y, x); (3) the triangle inequality – d(x, z) ≤ d(x, y) + d(y, z).",
    why: "Nothing in the definition asks distances to be at most 1. The usual metric |x − y| on ℝ takes every value from 0 to ∞ and is still a metric. (Some metrics happen to be bounded, such as the discrete metric or |x − y|/(1 + |x − y|), but boundedness is a property a metric may or may not have, not an axiom.)",
    wrong: {
      0: "This is the positivity (identity) axiom – it is required.",
      1: "This is the symmetry axiom – it is required.",
      2: "This is the triangle inequality – it is required."
    }
  },
  {
    id: 2, topic: "A", sub: "Open balls in ℝ", level: 1,
    q: "In ℝ with the usual metric d(x, y) = |x − y|, the open ball B(2, 3) = { x : d(x, 2) &lt; 3 } is",
    o: ["[−1, 5]", "(−1, 5)", "(2, 5)", "(−1, 3)"],
    a: 1,
    concept: "The open ball B(a, r) is the set of all points whose distance from the centre a is strictly less than the radius r. In ℝ this is the open interval (a − r, a + r).",
    why: "|x − 2| &lt; 3 ⇔ −3 &lt; x − 2 &lt; 3 ⇔ −1 &lt; x &lt; 5, so B(2, 3) = (−1, 5).",
    wrong: {
      0: "The end points −1 and 5 are at distance exactly 3, not less than 3. [−1, 5] is the closed ball.",
      2: "This only goes to the right of the centre 2. A ball extends equally on both sides.",
      3: "This interval is centred at 1, not at 2."
    },
    steps: ["Write the condition: |x − 2| &lt; 3.", "Remove the modulus: −3 &lt; x − 2 &lt; 3.", "Add 2: −1 &lt; x &lt; 5, i.e. the open interval (−1, 5)."]
  },
  {
    id: 3, topic: "A", sub: "Discrete metric", level: 1,
    q: "The discrete metric on a set X is d(x, y) = 0 if x = y and d(x, y) = 1 if x ≠ y. In this metric space, for any x ∈ X the open ball B(x, 1/2) equals",
    o: ["{x}", "X", "∅", "X \\ {x}"],
    a: 0,
    concept: "In the discrete metric every distance is 0 or 1. So a ball of radius r ≤ 1 contains only its centre, and a ball of radius r &gt; 1 is the whole space.",
    why: "y ∈ B(x, 1/2) means d(x, y) &lt; 1/2. The only point at distance less than 1/2 from x is x itself (distance 0); every other point is at distance 1. So B(x, 1/2) = {x}. Consequence: every singleton, and hence every subset, is open in a discrete metric space.",
    wrong: {
      1: "The whole space would be B(x, r) only for r &gt; 1 (e.g. B(x, 2)).",
      2: "A ball always contains its own centre, because d(x, x) = 0 &lt; r. So it is never empty.",
      3: "This leaves out the centre x, which is always in the ball, and includes points at distance 1."
    }
  },
  {
    id: 4, topic: "B", sub: "Cauchy sequence (definition)", level: 1,
    q: "A sequence (x<sub>n</sub>) in a metric space (X, d) is called a <b>Cauchy sequence</b> if",
    o: ["d(x<sub>n</sub>, x) → 0 for some x ∈ X",
        "for every ε &gt; 0 there is N such that d(x<sub>m</sub>, x<sub>n</sub>) &lt; ε for all m, n ≥ N",
        "d(x<sub>n</sub>, x<sub>n+1</sub>) → 0 as n → ∞",
        "the set {x<sub>n</sub>} is bounded"],
    a: 1,
    concept: "Cauchy means “the terms eventually come close to EACH OTHER”, without mentioning any limit. Formally: ∀ε &gt; 0 ∃N such that d(x<sub>m</sub>, x<sub>n</sub>) &lt; ε whenever m, n ≥ N.",
    why: "Option B is exactly the definition. It compares every pair of late terms, not just neighbouring terms.",
    wrong: {
      0: "This is the definition of a CONVERGENT sequence. Every convergent sequence is Cauchy, but a Cauchy sequence need not converge (e.g. 1, 1.4, 1.41, 1.414, … in ℚ).",
      2: "A classic trap seen in previous papers. Consecutive terms getting close is NOT enough: x<sub>n</sub> = √n has √(n+1) − √n → 0, yet x<sub>n</sub> → ∞, so it is not Cauchy.",
      3: "Every Cauchy sequence is bounded, but bounded sequences need not be Cauchy: 0, 1, 0, 1, … is bounded and not Cauchy."
    }
  },
  {
    id: 5, topic: "B", sub: "Complete metric space (definition)", level: 1,
    q: "A metric space (X, d) is said to be <b>complete</b> if",
    o: ["every bounded sequence in X converges",
        "every sequence in X has a convergent subsequence",
        "every Cauchy sequence in X converges to a point of X",
        "every convergent sequence in X is Cauchy"],
    a: 2,
    concept: "Complete = “no holes”: whenever the terms of a sequence crowd together (Cauchy), there is a point of X they converge to. ℝ is complete; ℚ is not (it has a hole at √2).",
    why: "That is the definition word for word. Note that the limit must lie in X itself.",
    wrong: {
      0: "Too strong: even ℝ fails this (0, 1, 0, 1, … is bounded but does not converge).",
      1: "This is SEQUENTIAL COMPACTNESS, which is much stronger. ℝ is complete but the sequence 1, 2, 3, … has no convergent subsequence.",
      3: "This is true in EVERY metric space (convergent ⇒ Cauchy), so it cannot define a special class of spaces."
    }
  },
  {
    id: 6, topic: "C", sub: "Heine–Borel theorem", level: 1,
    q: "By the Heine–Borel theorem, a subset of ℝ (with the usual metric) is compact if and only if it is",
    o: ["closed and bounded", "open and bounded", "closed", "bounded"],
    a: 0,
    concept: "Heine–Borel theorem: in ℝ (and in ℝ<sup>n</sup>) a set is compact ⇔ it is closed and bounded. Compact means every open cover has a finite subcover.",
    why: "Both conditions are needed and together they are enough. Example: [0, 1] is compact.",
    wrong: {
      1: "Previous papers plant the word “open”. (0, 1) is open and bounded but not compact: the cover {(1/n, 1) : n ≥ 2} has no finite subcover.",
      2: "[0, ∞) is closed but not compact (the cover {(−1, n)} has no finite subcover).",
      3: "(0, 1) is bounded but not compact."
    }
  },
  {
    id: 7, topic: "D", sub: "Connected space (definition)", level: 1,
    q: "A metric (or topological) space X is called <b>connected</b> if",
    o: ["X has no proper non-empty subset",
        "X cannot be written as the union of two non-empty disjoint open sets",
        "any two points of X can be joined by a straight line segment in X",
        "X is bounded"],
    a: 1,
    concept: "A separation of X is a pair of non-empty, disjoint open sets U, V with X = U ∪ V. X is connected when NO separation exists. Equivalently, the only subsets that are both open and closed are ∅ and X.",
    why: "Option B is the definition.",
    wrong: {
      0: "Only one-point spaces (and ∅) have no proper non-empty subsets. ℝ is connected and has many subsets.",
      2: "That describes a CONVEX set (in ℝ<sup>n</sup>). Convex ⇒ connected, but connected sets need not be convex (an annulus, a circle).",
      3: "Boundedness has nothing to do with connectedness: ℝ is connected and unbounded, while {0, 1} is bounded and not connected."
    }
  },
  {
    id: 8, topic: "F", sub: "Axioms of a topology", level: 1,
    q: "Which of the following is <b>NOT</b> a requirement for a collection τ of subsets of X to be a topology on X?",
    o: ["∅ ∈ τ and X ∈ τ",
        "The union of any (arbitrary) family of members of τ is in τ",
        "The intersection of any two (hence finitely many) members of τ is in τ",
        "The intersection of any (arbitrary) family of members of τ is in τ"],
    a: 3,
    concept: "Topology axioms: (i) ∅ and X are open; (ii) ARBITRARY unions of open sets are open; (iii) FINITE intersections of open sets are open. The members of τ are called open sets.",
    why: "Arbitrary intersections are NOT required, and in general they fail: in ℝ, ⋂ (−1/n, 1/n) = {0}, which is not open.",
    wrong: {
      0: "Required (axiom i).",
      1: "Required (axiom ii).",
      2: "Required (axiom iii)."
    }
  },
  {
    id: 9, topic: "F", sub: "Checking a topology on a finite set", level: 1,
    q: "Let X = {a, b, c}. Which of the following collections is a topology on X?",
    o: ["{∅, X, {a}, {b}}",
        "{∅, X, {a}, {a, b}}",
        "{∅, {a}, {a, b}}",
        "{∅, X, {a, b}, {b, c}}"],
    a: 1,
    concept: "To test a finite collection: check that ∅ and X are in it, then that every union and every intersection of two members is again a member.",
    why: "In {∅, X, {a}, {a, b}}: unions – {a} ∪ {a, b} = {a, b} ✓ (any union with ∅ or X is trivially fine); intersections – {a} ∩ {a, b} = {a} ✓. All axioms hold.",
    wrong: {
      0: "{a} ∪ {b} = {a, b} is missing, so it is not closed under unions.",
      2: "X itself is missing.",
      3: "{a, b} ∩ {b, c} = {b} is missing, so it is not closed under intersections."
    },
    steps: ["Check ∅ and X are present.", "Take each pair of members and form the union – it must be in the list.", "Take each pair and form the intersection – it must be in the list."]
  },
  {
    id: 10, topic: "G", sub: "Continuity in topological spaces (definition)", level: 1,
    q: "A function f : X → Y between topological spaces is continuous if and only if",
    o: ["f(U) is open in Y for every open set U in X",
        "f(F) is closed in Y for every closed set F in X",
        "f<sup>−1</sup>(V) is open in X for every open set V in Y",
        "f is one-one and onto"],
    a: 2,
    concept: "Topological continuity uses INVERSE images: f is continuous ⇔ the pre-image of every open set is open. For metric spaces this is equivalent to the ε–δ definition.",
    why: "Option C is the definition.",
    wrong: {
      0: "This defines an OPEN map. Open maps need not be continuous and continuous maps need not be open (f(x) = x² sends (−1, 1) to [0, 1), not open).",
      1: "This defines a CLOSED map, a different notion. e<sup>x</sup> is continuous but sends the closed set ℝ to (0, ∞), which is not closed.",
      3: "Bijectivity is unrelated to continuity."
    }
  },

  /* ---------------------------------------------------------------- Q11-25 Easy-Intermediate */
  {
    id: 11, topic: "A", sub: "Taxicab and sup metrics", level: 2,
    q: "In ℝ², let d<sub>1</sub>((x<sub>1</sub>, y<sub>1</sub>), (x<sub>2</sub>, y<sub>2</sub>)) = |x<sub>1</sub> − x<sub>2</sub>| + |y<sub>1</sub> − y<sub>2</sub>| (taxicab metric) and d<sub>∞</sub>((x<sub>1</sub>, y<sub>1</sub>), (x<sub>2</sub>, y<sub>2</sub>)) = max{|x<sub>1</sub> − x<sub>2</sub>|, |y<sub>1</sub> − y<sub>2</sub>|} (sup metric). For P = (1, 2) and Q = (4, −2), the values of d<sub>1</sub>(P, Q) and d<sub>∞</sub>(P, Q) are",
    o: ["7 and 4", "5 and 4", "7 and 3", "5 and 3"],
    a: 0,
    concept: "Taxicab: add the coordinate differences. Sup: take the largest coordinate difference. Euclidean: √(sum of squares). Always d<sub>∞</sub> ≤ d<sub>2</sub> ≤ d<sub>1</sub>.",
    why: "Coordinate differences: |1 − 4| = 3 and |2 − (−2)| = 4. So d<sub>1</sub> = 3 + 4 = 7 and d<sub>∞</sub> = max{3, 4} = 4.",
    wrong: {
      1: "5 is the EUCLIDEAN distance √(3² + 4²), not the taxicab distance.",
      2: "The sup metric takes the LARGER difference, 4, not 3.",
      3: "Both values are wrong: 5 is Euclidean and 3 is the smaller difference."
    },
    steps: ["Differences: |1 − 4| = 3, |2 − (−2)| = 4.", "d<sub>1</sub> = 3 + 4 = 7.", "d<sub>∞</sub> = max(3, 4) = 4. (Check: d<sub>∞</sub> = 4 ≤ d<sub>2</sub> = 5 ≤ d<sub>1</sub> = 7.)"]
  },
  {
    id: 12, topic: "A", sub: "Closure = A ∪ A′", level: 2,
    q: "In ℝ with the usual metric, the closure of A = (0, 1] ∪ {2} is",
    o: ["[0, 2]", "(0, 1] ∪ {2}", "[0, 1]", "[0, 1] ∪ {2}"],
    a: 3,
    concept: "Closure: Ā = A ∪ A′, where A′ is the set of limit points of A (points every neighbourhood of which meets A in a point other than itself). Ā is the smallest closed set containing A.",
    why: "Limit points of (0, 1] form [0, 1]. The point 2 is isolated (it is not a limit point), but it belongs to A, so it stays in the closure. Hence Ā = [0, 1] ∪ {2}.",
    wrong: {
      0: "Points in (1, 2) are not near A: e.g. 1.5 has the neighbourhood (1.2, 1.8) which misses A.",
      1: "0 is a limit point (1/n → 0) and must be added.",
      2: "The closure always contains A itself, so 2 cannot be dropped."
    }
  },
  {
    id: 13, topic: "A", sub: "Dense sets and separability", level: 2,
    q: "Which of the following subsets is dense in ℝ (usual metric)?",
    o: ["ℤ", "The set of irrational numbers", "(0, ∞)", "{1/n : n ∈ ℕ}"],
    a: 1,
    concept: "A ⊆ X is dense if Ā = X, i.e. every non-empty open set (every interval in ℝ) meets A. ℝ has the countable dense subset ℚ, so ℝ is SEPARABLE.",
    why: "Every open interval (a, b) contains an irrational number (e.g. a rational point plus a small multiple of √2). So the closure of the irrationals is ℝ.",
    wrong: {
      0: "The closure of ℤ is ℤ itself; e.g. (0.2, 0.8) contains no integer.",
      2: "Its closure is [0, ∞); the interval (−2, −1) misses it.",
      3: "Its closure is {0} ∪ {1/n}, a small set."
    }
  },
  {
    id: 14, topic: "B", sub: "Complete and incomplete subsets of ℝ", level: 2,
    q: "With the usual metric, which of the following metric spaces is <b>NOT</b> complete?",
    o: ["ℝ", "[0, 1]", "ℤ", "ℚ"],
    a: 3,
    concept: "A subset of a complete space is complete ⇔ it is closed. ℝ is complete, so closed subsets of ℝ ([0, 1], ℤ) are complete; non-closed ones (ℚ, (0, 1)) are not.",
    why: "Decimal approximations 1, 1.4, 1.41, 1.414, … of √2 are rational and Cauchy, but their limit √2 is not in ℚ. So ℚ is not complete.",
    wrong: {
      0: "ℝ is complete (completeness axiom / Cauchy criterion).",
      1: "[0, 1] is a closed subset of the complete space ℝ, hence complete (it is even compact).",
      2: "Tricky but true: ℤ is complete. If (x<sub>n</sub>) ⊂ ℤ is Cauchy, take ε = 1/2; then |x<sub>m</sub> − x<sub>n</sub>| &lt; 1/2 forces x<sub>m</sub> = x<sub>n</sub> eventually, so the sequence is eventually constant and converges in ℤ."
    }
  },
  {
    id: 15, topic: "B", sub: "Cauchy vs convergent", level: 2,
    q: "In an arbitrary metric space, which of the following statements is <b>NOT</b> always true?",
    o: ["Every convergent sequence is Cauchy",
        "Every Cauchy sequence is bounded",
        "Every Cauchy sequence converges",
        "A Cauchy sequence that has a convergent subsequence is itself convergent"],
    a: 2,
    concept: "Convergent ⇒ Cauchy ⇒ bounded, in every metric space. Cauchy ⇒ convergent holds only in COMPLETE spaces.",
    why: "In ℚ the sequence 1, 1.4, 1.41, … is Cauchy but has no limit in ℚ. So option C fails in general (it is exactly the definition of completeness).",
    wrong: {
      0: "Always true: d(x<sub>m</sub>, x<sub>n</sub>) ≤ d(x<sub>m</sub>, x) + d(x, x<sub>n</sub>) &lt; ε/2 + ε/2.",
      1: "Always true: take ε = 1; all terms after N lie in a ball of radius 1 around x<sub>N</sub>, and the finitely many earlier terms are bounded.",
      3: "Always true: if x<sub>n<sub>k</sub></sub> → x, then d(x<sub>n</sub>, x) ≤ d(x<sub>n</sub>, x<sub>n<sub>k</sub></sub>) + d(x<sub>n<sub>k</sub></sub>, x), and both terms are small."
    }
  },
  {
    id: 16, topic: "C", sub: "Compact subsets of ℝ", level: 2,
    q: "Which of the following subsets of ℝ (usual metric) is compact?",
    o: ["(0, 1]", "[0, ∞)", "{0} ∪ {1/n : n ∈ ℕ}", "ℚ ∩ [0, 1]"],
    a: 2,
    concept: "Use Heine–Borel: in ℝ, compact ⇔ closed and bounded.",
    why: "K = {0} ∪ {1/n} is bounded (inside [0, 1]) and closed: its only limit point is 0, which belongs to K. So K is compact. (Directly: any open set containing 0 contains all but finitely many 1/n.)",
    wrong: {
      0: "Not closed: 0 is a limit point not in the set.",
      1: "Closed, but not bounded: it contains 1, 2, 3, … (the cover {(−1, n)} has no finite subcover).",
      3: "Not closed: its closure is [0, 1], which contains irrational points such as 1/√2."
    }
  },
  {
    id: 17, topic: "C", sub: "Closed and bounded ⇏ compact", level: 2,
    q: "Which of the following statements about compact sets in metric spaces is <b>NOT</b> true?",
    o: ["Every finite subset of a metric space is compact",
        "A closed subset of a compact space is compact",
        "A compact subset of a metric space is closed and bounded",
        "In every metric space, a closed and bounded subset is compact"],
    a: 3,
    concept: "In ℝ<sup>n</sup>, closed + bounded ⇔ compact (Heine–Borel). In a general metric space only “compact ⇒ closed and bounded” holds.",
    why: "Take ℕ with the discrete metric. It is closed (it is the whole space) and bounded (all distances ≤ 1), but the open cover by singletons {n} has no finite subcover. So it is not compact.",
    wrong: {
      0: "True: from any open cover pick one set for each of the finitely many points.",
      1: "True: if F is closed in compact K, add the open set K \\ F to any cover of F, take a finite subcover of K, then drop K \\ F.",
      2: "True in every metric space (a standard theorem)."
    }
  },
  {
    id: 18, topic: "D", sub: "Connected subsets of ℝ are intervals", level: 2,
    q: "Which of the following subsets of ℝ (usual metric) is connected?",
    o: ["ℚ", "[0, ∞)", "[0, 1] ∪ [2, 3]", "ℤ"],
    a: 1,
    concept: "Theorem: a subset of ℝ is connected ⇔ it is an interval (if a, b are in the set and a &lt; c &lt; b then c is in the set).",
    why: "[0, ∞) is an interval, so it is connected.",
    wrong: {
      0: "ℚ is not an interval: ℚ = (ℚ ∩ (−∞, √2)) ∪ (ℚ ∩ (√2, ∞)) is a separation. (ℚ is in fact totally disconnected.)",
      2: "[0, 1] and [2, 3] are disjoint and both open in the subspace, which gives a separation.",
      3: "ℤ is not an interval (1.5 is missing); each {n} is open in ℤ."
    }
  },
  {
    id: 19, topic: "D", sub: "Connected subsets of ℝ²", level: 2,
    q: "Which of the following subsets of ℝ² (usual metric) is <b>NOT</b> connected?",
    o: ["The circle x² + y² = 1",
        "The annulus 1 &lt; x² + y² &lt; 4",
        "The hyperbola xy = 1",
        "The parabola y = x²"],
    a: 2,
    concept: "Path-connected ⇒ connected. A graph of a continuous function on an interval is connected. A continuous image of a connected set is connected.",
    why: "xy = 1 has two branches, one with x &gt; 0 and one with x &lt; 0. The sets {(x, y) : xy = 1, x &gt; 0} and {(x, y) : xy = 1, x &lt; 0} are disjoint, non-empty and open in the hyperbola, so they separate it.",
    wrong: {
      0: "The circle is the continuous image of [0, 2π] under t ↦ (cos t, sin t), hence connected.",
      1: "Any two points of the annulus can be joined by a path (go round along an arc and then radially), so it is path-connected, hence connected.",
      3: "The parabola is the graph of the continuous function x², the image of ℝ under x ↦ (x, x²), hence connected."
    }
  },
  {
    id: 20, topic: "E", sub: "Uniform continuity of x²", level: 2,
    q: "For f(x) = x², which of the following is correct?",
    o: ["f is uniformly continuous on ℝ",
        "f is uniformly continuous on [0, ∞)",
        "f is uniformly continuous on [−5, 5] but not on ℝ",
        "f is not continuous on ℝ"],
    a: 2,
    concept: "Uniform continuity: ∀ε &gt; 0 ∃δ &gt; 0 (ONE δ for all points) with |x − y| &lt; δ ⇒ |f(x) − f(y)| &lt; ε. Theorem: a continuous function on a COMPACT set is uniformly continuous.",
    why: "[−5, 5] is compact, so x² is uniformly continuous there (explicitly |x² − y²| = |x + y||x − y| ≤ 10|x − y|). On ℝ it is not: take x = n + 1/n, y = n. Then |x − y| = 1/n → 0 but |x² − y²| = 2 + 1/n² ≥ 2.",
    wrong: {
      0: "Fails, by the sequence above.",
      1: "Fails for the same reason: the points n and n + 1/n lie in [0, ∞). (A previous-year question asked exactly this.)",
      3: "x² is a polynomial, so it is continuous everywhere."
    },
    steps: ["On [−5, 5]: |x² − y²| = |x + y|·|x − y| ≤ 10|x − y|, so δ = ε/10 works for every point.", "On ℝ: choose x<sub>n</sub> = n + 1/n, y<sub>n</sub> = n.", "|x<sub>n</sub> − y<sub>n</sub>| = 1/n → 0, but |x<sub>n</sub>² − y<sub>n</sub>²| = 2 + 1/n² does not go to 0, so no single δ works for ε = 1."]
  },
  {
    id: 21, topic: "E", sub: "1/x on (0, 1)", level: 2,
    q: "The function f(x) = 1/x on the interval (0, 1) is",
    o: ["not continuous",
        "continuous but not uniformly continuous",
        "uniformly continuous",
        "Lipschitz"],
    a: 1,
    concept: "Test for NON-uniform continuity: find x<sub>n</sub>, y<sub>n</sub> with d(x<sub>n</sub>, y<sub>n</sub>) → 0 but d(f(x<sub>n</sub>), f(y<sub>n</sub>)) not → 0. Equivalently, a uniformly continuous map sends Cauchy sequences to Cauchy sequences.",
    why: "1/x is continuous at every point of (0, 1). But x<sub>n</sub> = 1/n and y<sub>n</sub> = 1/(n + 1) satisfy |x<sub>n</sub> − y<sub>n</sub>| → 0 while |f(x<sub>n</sub>) − f(y<sub>n</sub>)| = 1. (Also: 1/n is Cauchy, but its image n is not.) So f is continuous but not uniformly continuous.",
    wrong: {
      0: "A quotient of continuous functions with non-zero denominator is continuous.",
      2: "Shown false above.",
      3: "Lipschitz ⇒ uniformly continuous, and f is not uniformly continuous."
    }
  },
  {
    id: 22, topic: "E", sub: "Lipschitz ⇒ uniformly continuous", level: 2,
    q: "Let f : (X, d) → (Y, ρ) satisfy ρ(f(x), f(y)) ≤ K·d(x, y) for all x, y ∈ X, for some constant K &gt; 0 (a Lipschitz map). Then f is always",
    o: ["uniformly continuous", "a contraction", "bounded", "a homeomorphism"],
    a: 0,
    concept: "Lipschitz ⇒ uniformly continuous ⇒ continuous. None of the reverse implications holds.",
    why: "Given ε &gt; 0 take δ = ε/K. Then d(x, y) &lt; δ ⇒ ρ(f(x), f(y)) ≤ K·d(x, y) &lt; ε, and this δ does not depend on the points.",
    wrong: {
      1: "A contraction needs K &lt; 1. f(x) = 2x is Lipschitz with K = 2 but not a contraction.",
      2: "f(x) = x on ℝ is Lipschitz (K = 1) and unbounded.",
      3: "A constant map is Lipschitz but not one-one, so it is not a homeomorphism."
    }
  },
  {
    id: 23, topic: "F", sub: "Base for the usual topology of ℝ", level: 2,
    q: "Which of the following collections is a base for the usual topology on ℝ?",
    o: ["All closed intervals [a, b] with a &lt; b",
        "All open intervals (a, b) with a, b rational",
        "All half-open intervals [a, b)",
        "All singletons {x}"],
    a: 1,
    concept: "𝓑 is a base for a topology τ if every member of 𝓑 is open (in τ) and every open set is a union of members of 𝓑. Equivalently, for each open U and x ∈ U there is B ∈ 𝓑 with x ∈ B ⊆ U.",
    why: "Each (a, b) is open in ℝ. If x ∈ U (open), some (x − r, x + r) ⊆ U, and by density of ℚ we can choose rationals a, b with x − r &lt; a &lt; x &lt; b &lt; x + r. So (a, b) ∋ x lies inside U. This base is even COUNTABLE, so ℝ is second countable.",
    wrong: {
      0: "Members of a base must be open, but [0, 1] is not open in ℝ.",
      2: "[0, 1) is not open in the usual topology. These intervals form a base for a different, finer topology (the lower-limit or Sorgenfrey topology).",
      3: "Singletons are not open in the usual topology. They form a base for the DISCRETE topology."
    }
  },
  {
    id: 24, topic: "F", sub: "Cofinite topology", level: 2,
    q: "In the cofinite topology on ℝ (open sets are ∅ and the sets whose complement is finite), which of the following sets is open?",
    o: ["(0, 1)", "[0, ∞)", "{0}", "ℝ \\ {0, 1, 2}"],
    a: 3,
    concept: "Cofinite topology: U is open ⇔ U = ∅ or ℝ \\ U is finite. So the closed sets are the finite sets and ℝ itself.",
    why: "The complement of ℝ \\ {0, 1, 2} is {0, 1, 2}, a finite set, so it is open.",
    wrong: {
      0: "Its complement (−∞, 0] ∪ [1, ∞) is infinite.",
      1: "Its complement (−∞, 0) is infinite.",
      2: "Its complement ℝ \\ {0} is infinite. ({0} is CLOSED here, not open.)"
    }
  },
  {
    id: 25, topic: "G", sub: "Continuity from a discrete space", level: 2,
    q: "Let X carry the discrete topology and let Y be any topological space. Then a function f : X → Y is",
    o: ["always continuous",
        "continuous only if f is constant",
        "continuous only if Y is also discrete",
        "never continuous unless f is a bijection"],
    a: 0,
    concept: "In the discrete topology EVERY subset is open. Dually, every map INTO an indiscrete space is continuous.",
    why: "For any open V ⊆ Y, the pre-image f<sup>−1</sup>(V) is some subset of X, and every subset of X is open. So f is continuous, whatever f and Y are.",
    wrong: {
      1: "This is the situation for maps FROM an indiscrete space into a Hausdorff (or T<sub>1</sub>) space, not from a discrete one.",
      2: "Y can be anything, e.g. the identity from discrete ℝ to usual ℝ is continuous.",
      3: "Continuity has nothing to do with bijectivity."
    }
  },

  /* ---------------------------------------------------------------- Q26-40 Intermediate-Difficult */
  {
    id: 26, topic: "C", sub: "Extreme value theorem on compact spaces", level: 3,
    q: "Let (X, d) be a non-empty compact metric space and f : X → ℝ continuous. Which of the following must be true?",
    o: ["f is bounded and attains its maximum and minimum values",
        "f is one-one",
        "f(X) is an open interval",
        "f is constant"],
    a: 0,
    concept: "The continuous image of a compact set is compact. In ℝ, compact = closed and bounded, so f(X) has a maximum and a minimum.",
    why: "f(X) is a compact subset of ℝ, so it is bounded and contains sup f(X) and inf f(X). Hence f attains its maximum and minimum.",
    wrong: {
      1: "sin x on [0, 2π] is continuous on a compact set but not one-one.",
      2: "f(X) is compact, hence closed and bounded, so it can never be a non-empty bounded open interval. (It need not even be an interval unless X is connected.)",
      3: "f(x) = x on [0, 1] is not constant."
    }
  },
  {
    id: 27, topic: "C", sub: "Compact & connected sets in a discrete space", level: 3,
    q: "Let X = {1, 2, 3, 4} with the discrete topology. Counting the empty set as both compact and connected, how many subsets of X are both compact and connected?",
    o: ["4", "5", "16", "1"],
    a: 1,
    concept: "In any space, every FINITE set is compact. In a discrete space every subset is open, so any set with two or more points splits into open pieces and is disconnected. The only connected subsets are ∅ and singletons.",
    why: "Compact: all 2<sup>4</sup> = 16 subsets (they are finite). Connected: ∅ and the four singletons. Both: 1 + 4 = 5.",
    wrong: {
      0: "This forgets the empty set, which the question says to count.",
      2: "16 counts the compact subsets only.",
      3: "Each of the four singletons is connected, not just one set."
    },
    steps: ["Every subset of a finite set is finite, hence compact: 16 compact subsets.", "A subset with ≥ 2 points, e.g. {1, 2} = {1} ∪ {2}, is a union of two disjoint non-empty open sets, so it is not connected.", "Connected: ∅, {1}, {2}, {3}, {4}, which is 5 sets."]
  },
  {
    id: 28, topic: "D", sub: "A ⊆ B ⊆ Ā", level: 3,
    q: "Let A be a connected subset of a metric space X and let B satisfy A ⊆ B ⊆ Ā. Then B is necessarily",
    o: ["connected", "compact", "closed", "open"],
    a: 0,
    concept: "Theorem: if A is connected and A ⊆ B ⊆ Ā, then B is connected. In particular the closure of a connected set is connected.",
    why: "Suppose U, V separate B. A is connected, so A lies entirely in one of them, say U. Every point of B is in Ā, i.e. is a limit of points of A ⊆ U. Since V is open in B and disjoint from U, V cannot contain such a point, so V = ∅. This is a contradiction.",
    wrong: {
      1: "Take A = B = ℝ: connected but not compact.",
      2: "Take A = B = (0, 1): it satisfies A ⊆ B ⊆ Ā but is not closed in ℝ.",
      3: "Take A = (0, 1) and B = (0, 1]: B is not open in ℝ."
    }
  },
  {
    id: 29, topic: "D", sub: "Continuous image of connected set", level: 3,
    q: "Let f : ℝ → ℝ be continuous (usual metric) and suppose f(x) is a rational number for every x ∈ ℝ. Then",
    o: ["f is one-one", "f is unbounded", "f is constant", "no such function exists"],
    a: 2,
    concept: "The continuous image of a connected set is connected. Connected subsets of ℝ are intervals. An interval contained in ℚ must be a single point.",
    why: "f(ℝ) is a connected subset of ℝ (image of the connected set ℝ), so it is an interval. But f(ℝ) ⊆ ℚ, and every interval with two or more points contains irrationals. So f(ℝ) is a single point and f is constant.",
    wrong: {
      0: "A constant function is not one-one.",
      1: "A constant function is bounded.",
      3: "Constant functions such as f(x) = 2 satisfy the conditions."
    },
    steps: ["ℝ is connected and f is continuous ⇒ f(ℝ) is connected.", "A connected subset of ℝ is an interval.", "f(ℝ) ⊆ ℚ, and an interval with two points p &lt; q contains the irrational p + (q − p)/√2.", "So f(ℝ) has exactly one point: f is constant."]
  },
  {
    id: 30, topic: "B", sub: "Banach contraction principle", level: 3,
    q: "Let T : ℝ → ℝ, T(x) = x/3 + 2 (ℝ with the usual metric). Which statement is correct?",
    o: ["T is not a contraction",
        "T is a contraction with constant 1/3 and its unique fixed point is x = 6",
        "T is a contraction with constant 1/3 and its unique fixed point is x = 3",
        "T is a contraction but has no fixed point"],
    a: 2,
    concept: "Banach fixed point theorem: a contraction (d(Tx, Ty) ≤ k·d(x, y) with 0 ≤ k &lt; 1) on a COMPLETE metric space has exactly one fixed point. It is the limit of x<sub>0</sub>, Tx<sub>0</sub>, T²x<sub>0</sub>, … from any starting point.",
    why: "|T(x) − T(y)| = |x − y|/3, so T is a contraction with k = 1/3, and ℝ is complete. Solving x = x/3 + 2 gives 2x/3 = 2, so x = 3. Check: T(3) = 1 + 2 = 3.",
    wrong: {
      0: "The constant 1/3 &lt; 1 makes it a contraction.",
      1: "T(6) = 2 + 2 = 4 ≠ 6, so 6 is not fixed.",
      3: "ℝ is complete, so Banach's theorem guarantees a fixed point."
    },
    steps: ["|Tx − Ty| = |x/3 − y/3| = (1/3)|x − y| ⇒ contraction, k = 1/3.", "ℝ is complete ⇒ a unique fixed point exists.", "x = x/3 + 2 ⇒ (2/3)x = 2 ⇒ x = 3.", "Verify: T(3) = 3/3 + 2 = 3 ✓."]
  },
  {
    id: 31, topic: "B", sub: "The bounded metric d/(1 + d)", level: 3,
    q: "On ℝ define ρ(x, y) = |x − y| / (1 + |x − y|). Then the metric space (ℝ, ρ) is",
    o: ["bounded and complete, but not compact",
        "unbounded and complete",
        "bounded but not complete",
        "compact"],
    a: 0,
    concept: "ρ = d/(1 + d) is a metric with the same convergent sequences and the same Cauchy sequences as d, but every distance is &lt; 1. It shows that “bounded” depends on the metric, while completeness carries over here.",
    why: "Bounded: ρ &lt; 1 always. Complete: if ρ(x<sub>m</sub>, x<sub>n</sub>) &lt; ε &lt; 1 then |x<sub>m</sub> − x<sub>n</sub>| = ρ/(1 − ρ) &lt; ε/(1 − ε), so ρ-Cauchy ⇒ usual-Cauchy ⇒ convergent in ℝ, and usual convergence gives ρ-convergence since ρ ≤ |x − y|. Not compact: for x<sub>n</sub> = n, ρ(n, m) ≥ 1/2 when n ≠ m, so no subsequence is Cauchy, and no subsequence converges.",
    wrong: {
      1: "ρ(x, y) &lt; 1 for all x, y, so the space is bounded.",
      2: "It is complete, as shown.",
      3: "The sequence 1, 2, 3, … has no convergent subsequence. (This is the standard example that a complete AND bounded metric space need not be compact.)"
    },
    steps: ["ρ &lt; 1 ⇒ bounded.", "ρ ≤ |x − y| and, for ρ &lt; 1, |x − y| = ρ/(1 − ρ) ⇒ the two metrics have the same Cauchy and convergent sequences ⇒ complete.", "ρ(n, m) = |n − m|/(1 + |n − m|) ≥ 1/2 for n ≠ m ⇒ (n) has no convergent subsequence ⇒ not compact."]
  },
  {
    id: 32, topic: "E", sub: "Uniformly continuous maps preserve Cauchy sequences", level: 3,
    q: "Let f : (X, d) → (Y, ρ) be uniformly continuous and let (x<sub>n</sub>) be a Cauchy sequence in X. Then (f(x<sub>n</sub>)) is",
    o: ["convergent in Y", "not necessarily Cauchy", "unbounded", "a Cauchy sequence in Y"],
    a: 3,
    concept: "Uniformly continuous maps send Cauchy sequences to Cauchy sequences. Merely continuous maps need not (1/x sends 1/n to n).",
    why: "Given ε &gt; 0 pick δ from uniform continuity, then N with d(x<sub>m</sub>, x<sub>n</sub>) &lt; δ for m, n ≥ N. Then ρ(f(x<sub>m</sub>), f(x<sub>n</sub>)) &lt; ε for m, n ≥ N.",
    wrong: {
      0: "Convergence needs Y to be complete. f(x) = x from ℚ to ℚ is uniformly continuous, and the Cauchy sequence 1, 1.4, 1.41, … has no limit in ℚ.",
      1: "It IS necessarily Cauchy (the trap version appears in previous papers as “f(x<sub>n</sub>) is not a Cauchy sequence”).",
      2: "Cauchy sequences are always bounded."
    }
  },
  {
    id: 33, topic: "E", sub: "Examples of uniform continuity", level: 3,
    q: "Which of the following functions is uniformly continuous on the given domain?",
    o: ["sin(1/x) on (0, 1)", "x² on ℝ", "√x on [0, ∞)", "1/x on (0, 1]"],
    a: 2,
    concept: "Useful facts: continuous on a compact set ⇒ uniformly continuous; a continuous function on (a, b) is uniformly continuous ⇔ it extends continuously to [a, b]; bounded derivative ⇒ Lipschitz ⇒ uniformly continuous.",
    why: "For x, y ≥ 0, |√x − √y| ≤ √|x − y|. Given ε, the single choice δ = ε² works everywhere. (√x is uniformly continuous even though its derivative is unbounded near 0, so it is NOT Lipschitz.)",
    wrong: {
      0: "sin(1/x) oscillates between −1 and 1 infinitely often near 0. With x<sub>n</sub> = 1/(2nπ + π/2) and y<sub>n</sub> = 1/(2nπ − π/2), the points get close while the values are 1 and −1. Equivalently, it cannot be extended continuously to 0.",
      1: "Shown in Q20: x = n + 1/n, y = n.",
      3: "x = 1/n and y = 1/(n + 1) get close but the values differ by 1."
    },
    steps: ["Claim: |√x − √y| ≤ √|x − y|. Assume x ≥ y. Then (√x − √y)² = x + y − 2√(xy) ≤ x + y − 2y = x − y.", "So |x − y| &lt; ε² ⇒ |√x − √y| &lt; ε, i.e. δ = ε² works for every point."]
  },
  {
    id: 34, topic: "E", sub: "Continuous bijection from a compact space", level: 3,
    q: "Let f be a continuous bijection from a compact metric space X onto a metric space Y. Then",
    o: ["f<sup>−1</sup> need not be continuous",
        "f is a homeomorphism",
        "f is an isometry",
        "Y cannot be compact"],
    a: 1,
    concept: "Theorem: a continuous bijection from a compact space onto a Hausdorff space (in particular any metric space) is a homeomorphism.",
    why: "If F ⊆ X is closed, then F is compact (closed subset of compact), so f(F) is compact and therefore closed in the metric space Y. So f maps closed sets to closed sets, which means (f<sup>−1</sup>)<sup>−1</sup>(F) = f(F) is closed, i.e. f<sup>−1</sup> is continuous.",
    wrong: {
      0: "This can happen when X is NOT compact (e.g. t ↦ (cos t, sin t) from [0, 2π) onto the circle), but compactness rules it out.",
      2: "Homeomorphisms need not preserve distances: f(x) = 2x from [0, 1] onto [0, 2].",
      3: "Y = f(X) is a continuous image of a compact space, so Y IS compact."
    }
  },
  {
    id: 35, topic: "C", sub: "Compact vs complete", level: 3,
    q: "Which of the following statements relating compactness and completeness is <b>NOT</b> true?",
    o: ["[0, 1] is compact in ℝ",
        "The continuous image of a compact set is compact",
        "Every compact metric space is complete",
        "Every complete metric space is compact"],
    a: 3,
    concept: "Compact metric ⇒ complete (and totally bounded). The converse fails.",
    why: "ℝ is complete but not compact, so D fails.",
    wrong: {
      0: "True by Heine–Borel.",
      1: "True: pull back an open cover of f(K), take a finite subcover of K, push it forward.",
      2: "True: a Cauchy sequence in a compact metric space has a convergent subsequence, and a Cauchy sequence with a convergent subsequence converges."
    }
  },
  {
    id: 36, topic: "D", sub: "Homeomorphic subsets of ℝ", level: 3,
    q: "Which pair of subsets of ℝ (usual metric) are homeomorphic?",
    o: ["(0, 1) and [0, 1)", "(0, 1) and (0, ∞)", "[0, 1] and (0, 1)", "[0, 1] and ℝ"],
    a: 1,
    concept: "A homeomorphism is a continuous bijection with continuous inverse. Properties preserved by homeomorphisms (compactness, connectedness, “removing a point disconnects”) are used to show two spaces are NOT homeomorphic.",
    why: "f(x) = x/(1 − x) is a continuous bijection from (0, 1) onto (0, ∞), with continuous inverse g(y) = y/(1 + y). So they are homeomorphic.",
    wrong: {
      0: "Removing 0 from [0, 1) leaves (0, 1), which is still connected. Removing ANY point from (0, 1) disconnects it. A homeomorphism would carry this property across, so they are not homeomorphic.",
      2: "[0, 1] is compact and (0, 1) is not. Compactness is preserved by homeomorphisms.",
      3: "[0, 1] is compact and ℝ is not."
    },
    steps: ["f(x) = x/(1 − x) is continuous on (0, 1) and strictly increasing.", "As x → 0⁺, f → 0; as x → 1⁻, f → ∞, so f is onto (0, ∞).", "Inverse: y = x/(1 − x) ⇒ x = y/(1 + y), which is continuous on (0, ∞)."]
  },
  {
    id: 37, topic: "F", sub: "Topology generated by a subbase", level: 3,
    q: "Let X = {a, b, c} and let 𝒮 = { {a, b}, {b, c} } be a subbase. The topology generated by 𝒮 is",
    o: ["{∅, X, {a, b}, {b, c}}",
        "{∅, X, {b}, {a, b}, {b, c}}",
        "{∅, X, {a}, {b}, {c}}",
        "the discrete topology on X"],
    a: 1,
    concept: "From a subbase 𝒮: (1) form all FINITE intersections of members of 𝒮 (together with X) – these form a base; (2) form all unions of base members – this is the topology.",
    why: "Finite intersections: {a, b}, {b, c}, {a, b} ∩ {b, c} = {b}, and X. Unions of these add {a, b} ∪ {b, c} = X and the empty union ∅. Result: {∅, X, {b}, {a, b}, {b, c}}.",
    wrong: {
      0: "This misses the intersection {b}, so it is not even a topology.",
      2: "This is not a topology (it lacks {a, b} = {a} ∪ {b}), and {a} cannot be produced from 𝒮.",
      3: "The singleton {a} is not obtained by intersections and unions of the given sets."
    },
    steps: ["Base 𝓑 = finite intersections of members of 𝒮 = { X, {a, b}, {b, c}, {b} }.", "Unions of members of 𝓑: ∅, {b}, {a, b}, {b, c}, {a, b} ∪ {b, c} = X.", "Topology = {∅, X, {b}, {a, b}, {b, c}}."]
  },
  {
    id: 38, topic: "G", sub: "Continuity on finite spaces", level: 3,
    q: "Let X = {a, b, c} with topology τ = {∅, X, {a}, {a, b}} and Y = {1, 2} with topology σ = {∅, Y, {1}}. Which of the following maps f : X → Y is continuous?",
    o: ["f(a) = 2, f(b) = 1, f(c) = 1",
        "f(a) = 2, f(b) = 1, f(c) = 2",
        "f(a) = 2, f(b) = 2, f(c) = 1",
        "f(a) = 1, f(b) = 1, f(c) = 2"],
    a: 3,
    concept: "To check continuity on a finite space, compute the pre-image of each open set of Y. Here the only open set that needs checking is {1} (pre-images of ∅ and Y are ∅ and X).",
    why: "For option D, f<sup>−1</sup>({1}) = {a, b}, which is in τ. So f is continuous.",
    wrong: {
      0: "f<sup>−1</sup>({1}) = {b, c}, which is not in τ.",
      1: "f<sup>−1</sup>({1}) = {b}, which is not in τ.",
      2: "f<sup>−1</sup>({1}) = {c}, which is not in τ."
    },
    steps: ["Open sets of Y: ∅, {1}, Y. Pre-images of ∅ and Y are always ∅ and X.", "So f is continuous ⇔ f<sup>−1</sup>({1}) ∈ τ = {∅, X, {a}, {a, b}}.", "A: {b, c} ✗; B: {b} ✗; C: {c} ✗; D: {a, b} ✓."]
  },
  {
    id: 39, topic: "G", sub: "Equivalent forms of continuity", level: 3,
    q: "For a function f : X → Y between topological spaces, which of the following is <b>NOT</b> equivalent to the continuity of f?",
    o: ["f<sup>−1</sup>(F) is closed in X for every closed set F in Y",
        "f(cl A) ⊆ cl(f(A)) for every subset A of X (cl = closure)",
        "f(U) is open in Y for every open set U in X",
        "f<sup>−1</sup>(B) is open in X for every member B of a fixed base of Y"],
    a: 2,
    concept: "Equivalent forms of continuity: pre-images of open sets are open ⇔ pre-images of closed sets are closed ⇔ f(Ā) ⊆ closure of f(A) ⇔ pre-images of basic (or subbasic) open sets are open.",
    why: "“f(U) open for all open U” defines an OPEN map, which is a different property. f(x) = x² on ℝ is continuous but f((−1, 1)) = [0, 1) is not open. Conversely, the identity map from {0, 1} with the indiscrete topology to {0, 1} with the discrete topology is open (it sends ∅ and X to open sets) but not continuous.",
    wrong: {
      0: "Equivalent, since f<sup>−1</sup>(Y \\ F) = X \\ f<sup>−1</sup>(F) (complements).",
      1: "Equivalent: a standard characterisation (it also appears in previous papers).",
      3: "Equivalent: every open V is a union of basic sets B<sub>i</sub>, and f<sup>−1</sup>(∪B<sub>i</sub>) = ∪f<sup>−1</sup>(B<sub>i</sub>) is a union of open sets."
    }
  },
  {
    id: 40, topic: "B", sub: "Complete and incomplete function spaces", level: 3,
    q: "Which of the following metric spaces is <b>NOT</b> complete?",
    o: ["ℓ<sup>∞</sup> (bounded real sequences) with d(x, y) = sup |x<sub>n</sub> − y<sub>n</sub>|",
        "C[0, 1] with d(f, g) = sup<sub>t∈[0,1]</sub> |f(t) − g(t)|",
        "C[0, 1] with d(f, g) = ∫<sub>0</sub><sup>1</sup> |f(t) − g(t)| dt",
        "ℝ<sup>n</sup> with the Euclidean metric"],
    a: 2,
    concept: "Completeness depends on the metric. C[0, 1] is complete in the sup metric (a uniform limit of continuous functions is continuous) but not in the integral metric.",
    why: "Take continuous f<sub>n</sub> equal to 0 on [0, 1/2], rising linearly from 0 to 1 on [1/2, 1/2 + 1/n], and equal to 1 afterwards. Then ∫|f<sub>n</sub> − f<sub>m</sub>| ≤ 1/min(n, m) → 0, so the sequence is Cauchy. Its integral-limit would have to be the step function, which is 0 on [0, 1/2) and 1 on (1/2, 1]; no continuous function is at integral-distance 0 from it. So there is no limit in C[0, 1].",
    wrong: {
      0: "ℓ<sup>∞</sup> is complete (a standard result; previous papers ask it).",
      1: "Complete: a sup-Cauchy sequence converges uniformly, and uniform limits of continuous functions are continuous.",
      3: "ℝ<sup>n</sup> is complete, because each coordinate is a Cauchy sequence in the complete space ℝ."
    }
  },

  /* ---------------------------------------------------------------- Q41-50 Advanced */
  {
    id: 41, topic: "C", sub: "Characterisations of compact metric spaces", level: 4,
    q: "For a metric space X, which of the following is <b>NOT</b> equivalent to “X is compact”?",
    o: ["Every sequence in X has a convergent subsequence (sequentially compact)",
        "X is complete and totally bounded",
        "Every infinite subset of X has a limit point in X (Bolzano–Weierstrass property)",
        "X is complete and bounded"],
    a: 3,
    concept: "For METRIC spaces: compact ⇔ sequentially compact ⇔ Bolzano–Weierstrass property ⇔ complete + totally bounded. Totally bounded means that for every ε &gt; 0, X is covered by finitely many ε-balls; it is stronger than bounded.",
    why: "Complete + bounded is not enough. (ℝ, |x − y|/(1 + |x − y|)) from Q31 is complete and bounded but not compact. So is ℕ with the discrete metric.",
    wrong: {
      0: "Equivalent for metric spaces (standard theorem).",
      1: "Equivalent: the standard “complete + totally bounded” characterisation.",
      2: "Equivalent for metric spaces (limit point compactness)."
    }
  },
  {
    id: 42, topic: "B", sub: "Baire category theorem", level: 4,
    q: "Which of the following statements is true?",
    o: ["A non-empty complete metric space is not a countable union of nowhere dense sets",
        "ℚ with the usual metric is complete",
        "Every complete metric space is countable",
        "ℚ cannot be written as a countable union of nowhere dense subsets"],
    a: 0,
    concept: "A set is NOWHERE DENSE if the interior of its closure is empty. Baire category theorem: a non-empty complete metric space is of the SECOND category, i.e. it is not a countable union of nowhere dense sets.",
    why: "Option A is exactly Baire's theorem. Consequences: ℝ is uncountable, and every complete metric space is of second category (a previous-year question).",
    wrong: {
      1: "ℚ is not complete (√2 is a missing limit).",
      2: "ℝ is complete and uncountable. In fact Baire's theorem shows a complete metric space without isolated points must be uncountable.",
      3: "False: ℚ = ⋃<sub>q∈ℚ</sub> {q} is a COUNTABLE union of singletons, and each singleton is nowhere dense in ℚ. This is exactly why ℚ cannot be complete."
    }
  },
  {
    id: 43, topic: "E", sub: "Completeness is not a topological property", level: 4,
    q: "Which of the following shows that completeness is <b>not</b> preserved by homeomorphisms (it is not a topological property)?",
    o: ["ℝ and (0, 1) are homeomorphic, but only ℝ is complete",
        "[0, 1] and ℝ are homeomorphic, but only [0, 1] is compact",
        "ℚ and ℝ are homeomorphic, but only ℝ is complete",
        "ℤ and ℚ are homeomorphic, but only ℤ is complete"],
    a: 0,
    concept: "A topological property is one preserved by every homeomorphism (compactness, connectedness, separability…). Completeness depends on the metric, not just on the open sets.",
    why: "h(x) = 1/(1 + e<sup>−x</sup>) is a homeomorphism from ℝ onto (0, 1). ℝ is complete; (0, 1) is not (1/n is Cauchy with no limit in (0, 1)). So a complete space can be homeomorphic to an incomplete one.",
    wrong: {
      1: "[0, 1] and ℝ are NOT homeomorphic, because compactness is preserved by homeomorphisms.",
      2: "ℚ and ℝ are NOT homeomorphic: ℝ is connected and ℚ is not.",
      3: "ℤ and ℚ are NOT homeomorphic: every point of ℤ is isolated, but ℚ has no isolated points."
    }
  },
  {
    id: 44, topic: "D", sub: "Topologist's sine curve", level: 4,
    q: "Let S = {(x, sin(1/x)) : 0 &lt; x ≤ 1} ∪ {(0, y) : −1 ≤ y ≤ 1} ⊂ ℝ² (the topologist's sine curve). Which statement is true?",
    o: ["S is connected but not path-connected",
        "S is path-connected",
        "S is not connected",
        "S is not compact"],
    a: 0,
    concept: "Path-connected ⇒ connected, but not conversely. The topologist's sine curve is THE standard counterexample.",
    why: "G = {(x, sin(1/x)) : 0 &lt; x ≤ 1} is connected (the continuous image of (0, 1]), and S is its closure, so S is connected (Q28). No path can join (0, 0) to a point of G, because the curve oscillates infinitely often near x = 0 and a continuous path would have to follow these oscillations in finite time. So S is not path-connected.",
    wrong: {
      1: "No path joins the vertical segment to the graph part.",
      2: "It is the closure of a connected set, hence connected.",
      3: "S is closed and bounded in ℝ², hence compact by Heine–Borel."
    }
  },
  {
    id: 45, topic: "C", sub: "Lebesgue number lemma", level: 4,
    q: "Lebesgue number lemma: if (X, d) is a compact metric space and 𝒰 is an open cover of X, then there exists δ &gt; 0 such that",
    o: ["every subset of X of diameter less than δ is contained in some member of 𝒰",
        "every member of 𝒰 has diameter less than δ",
        "𝒰 has at most δ members",
        "every open ball of radius δ equals X"],
    a: 0,
    concept: "δ is called a Lebesgue number of the cover. The lemma is the key step in proving that a continuous function on a compact metric space is uniformly continuous.",
    why: "That is the statement of the lemma: small sets (diameter &lt; δ) never “straddle” the cover; each fits inside a single member.",
    wrong: {
      1: "The members of the cover can be huge (e.g. 𝒰 = {X}). The lemma is about small SUBSETS, not small cover members.",
      2: "δ is a positive real number measuring size, not a count of sets (that is the finite subcover property).",
      3: "This is not the statement and is false in general (e.g. X = [0, 10], δ = 1)."
    }
  },
  {
    id: 46, topic: "C", sub: "Compactness beyond ℝⁿ", level: 4,
    q: "Which of the following spaces is compact?",
    o: ["The closed unit ball {x ∈ ℓ² : Σ x<sub>n</sub>² ≤ 1} of ℓ² (with the ℓ² metric)",
        "ℝ with the cofinite topology",
        "(0, 1) with the usual metric",
        "ℕ with the discrete metric"],
    a: 1,
    concept: "Heine–Borel (closed + bounded ⇒ compact) is special to finite dimensions. Coarse topologies with few open sets make compactness easy; fine topologies make it hard.",
    why: "Let 𝒰 be an open cover of ℝ (cofinite). Pick any non-empty U<sub>0</sub> ∈ 𝒰. Its complement is finite, say {p<sub>1</sub>, …, p<sub>k</sub>}. Choose U<sub>i</sub> ∈ 𝒰 containing p<sub>i</sub>. Then {U<sub>0</sub>, U<sub>1</sub>, …, U<sub>k</sub>} is a finite subcover. So ℝ (indeed any set) with the cofinite topology is compact.",
    wrong: {
      0: "The unit vectors e<sub>n</sub> = (0, …, 0, 1, 0, …) lie in the ball and satisfy ‖e<sub>n</sub> − e<sub>m</sub>‖ = √2 for n ≠ m, so no subsequence is Cauchy. The ball is closed and bounded but NOT compact (infinite dimensions).",
      2: "Not closed in ℝ: the cover {(1/n, 1)} has no finite subcover.",
      3: "Singletons are open; the cover {{n} : n ∈ ℕ} has no finite subcover."
    },
    steps: ["Take any open cover 𝒰 of (ℝ, cofinite).", "One non-empty member U<sub>0</sub> already misses only finitely many points p<sub>1</sub>, …, p<sub>k</sub>.", "Add one member of 𝒰 for each p<sub>i</sub>: k + 1 sets cover ℝ."]
  },
  {
    id: 47, topic: "A", sub: "Closure of an open ball", level: 4,
    q: "In a general metric space (X, d), which of the following is <b>NOT</b> always true?",
    o: ["Every open ball B(x, r) is an open set",
        "Every closed ball {y : d(x, y) ≤ r} is a closed set",
        "The closure of the open ball B(x, r) equals the closed ball {y : d(x, y) ≤ r}",
        "For any A ⊆ X, Ā = A ∪ A′, where A′ is the set of limit points of A"],
    a: 2,
    concept: "In ℝ<sup>n</sup> the closure of an open ball is the closed ball, but in general only “closure of B(x, r) ⊆ closed ball” holds.",
    why: "Counterexample: X with the discrete metric (at least two points), r = 1. B(x, 1) = {x}, which is already closed, so its closure is {x}. But the closed ball {y : d(x, y) ≤ 1} = X. These differ.",
    wrong: {
      0: "Always true: if y ∈ B(x, r), then B(y, r − d(x, y)) ⊆ B(x, r) by the triangle inequality.",
      1: "Always true: its complement {y : d(x, y) &gt; r} is open by a similar triangle-inequality argument.",
      3: "Always true (a standard theorem; a previous paper asks “closure of F = ?” with this answer)."
    },
    steps: ["Discrete metric, two or more points, radius r = 1.", "Open ball: d(x, y) &lt; 1 ⇔ y = x, so B(x, 1) = {x}.", "{x} is closed (every set is closed in a discrete space), so its closure is {x}.", "Closed ball: d(x, y) ≤ 1 holds for all y, so it is X ≠ {x}."]
  },
  {
    id: 48, topic: "F", sub: "Lower-limit (Sorgenfrey) topology", level: 4,
    q: "Let ℝ<sub>ℓ</sub> denote ℝ with the lower-limit topology, generated by the base of all half-open intervals [a, b), a &lt; b. Which statement is true?",
    o: ["ℝ<sub>ℓ</sub> is coarser than the usual topology on ℝ",
        "(0, 1) is not open in ℝ<sub>ℓ</sub>",
        "ℝ<sub>ℓ</sub> is connected",
        "[0, 1) is both open and closed in ℝ<sub>ℓ</sub>"],
    a: 3,
    concept: "ℝ<sub>ℓ</sub> is strictly FINER than the usual topology: (a, b) = ⋃<sub>n</sub> [a + 1/n, b) is open in it, but [a, b) is not open in the usual topology. It is first countable and separable but not second countable (a previous-year question).",
    why: "[0, 1) is a basic open set. Its complement (−∞, 0) ∪ [1, ∞) = ⋃<sub>n</sub> [−n, 0) ∪ ⋃<sub>n</sub> [1, n) is a union of basic sets, so it is open too. Hence [0, 1) is clopen.",
    wrong: {
      0: "It is finer, not coarser (every usual open set is open in ℝ<sub>ℓ</sub>, but not conversely).",
      1: "(0, 1) = ⋃ [1/n, 1) is a union of basic open sets, so it is open.",
      2: "[0, 1) is a proper non-empty clopen set, so ℝ<sub>ℓ</sub> is disconnected (in fact totally disconnected)."
    }
  },
  {
    id: 49, topic: "G", sub: "Identity map and comparison of topologies", level: 4,
    q: "Let id : (ℝ, τ) → (ℝ, usual topology) be the identity map, id(x) = x. For which of the following topologies τ on the domain is id continuous?",
    o: ["The cofinite topology",
        "The indiscrete topology {∅, ℝ}",
        "The topology {∅, ℝ, (0, ∞)}",
        "The discrete topology"],
    a: 3,
    concept: "id : (X, τ<sub>1</sub>) → (X, τ<sub>2</sub>) is continuous ⇔ every τ<sub>2</sub>-open set is τ<sub>1</sub>-open ⇔ τ<sub>1</sub> is FINER than (contains) τ<sub>2</sub>.",
    why: "The discrete topology contains every subset, in particular every usual open set, so the pre-image id<sup>−1</sup>(V) = V is always open.",
    wrong: {
      0: "id<sup>−1</sup>((0, 1)) = (0, 1), whose complement is infinite, so it is not cofinite-open.",
      1: "id<sup>−1</sup>((0, 1)) = (0, 1) is not ∅ or ℝ.",
      2: "id<sup>−1</sup>((0, 1)) = (0, 1) is not in {∅, ℝ, (0, ∞)}."
    }
  },
  {
    id: 50, topic: "B", sub: "Closed ⇔ complete subspaces; sequence spaces", level: 4,
    q: "Which of the following statements about complete metric spaces is <b>NOT</b> true?",
    o: ["A closed subset of a complete metric space is complete",
        "A complete subspace of any metric space is closed in that space",
        "The space c<sub>00</sub> of real sequences with only finitely many non-zero terms, with the sup metric, is complete",
        "ℓ<sup>∞</sup> with the sup metric is complete"],
    a: 2,
    concept: "Subspace Y of a metric space X: Y complete ⇒ Y closed in X. If X is complete, then Y closed ⇒ Y complete. c<sub>00</sub> is a dense, non-closed subspace of c<sub>0</sub> (sequences tending to 0), so it is not complete.",
    why: "x<sup>(n)</sup> = (1, 1/2, …, 1/n, 0, 0, …) ∈ c<sub>00</sub>. For m &gt; n, sup |x<sup>(m)</sup> − x<sup>(n)</sup>| = 1/(n + 1) → 0, so it is Cauchy. Its only possible limit is (1, 1/2, 1/3, …), which has infinitely many non-zero terms and is not in c<sub>00</sub>. So c<sub>00</sub> is not complete. (A previous paper asks this.)",
    wrong: {
      0: "True: a Cauchy sequence in the closed set F converges in X, and its limit lies in F because F is closed.",
      1: "True: if y<sub>n</sub> ∈ Y and y<sub>n</sub> → x ∈ X, then (y<sub>n</sub>) is Cauchy, so it converges in Y. By uniqueness of limits, x ∈ Y.",
      3: "True: a standard result."
    },
    steps: ["Define x<sup>(n)</sup> = (1, 1/2, …, 1/n, 0, 0, …).", "For m &gt; n: x<sup>(m)</sup> − x<sup>(n)</sup> = (0, …, 0, 1/(n+1), …, 1/m, 0, …), so its sup is 1/(n + 1).", "1/(n + 1) → 0 ⇒ Cauchy. The limit (1/k)<sub>k</sub> has no zero tail ⇒ not in c<sub>00</sub>."]
  }
];
