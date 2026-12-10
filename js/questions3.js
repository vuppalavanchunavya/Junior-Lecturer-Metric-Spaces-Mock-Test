/*
 * Paper 3 – PREVIOUS-YEAR QUESTIONS.
 * 50 questions taken from the metric-space / topology questions of the previous-year papers that were supplied
 * (AP Mathematics DL 2020, MPPSC Assistant Professor 2025, AP (CC) 2018 and several state / university
 * papers). Every answer was re-derived and checked independently of the printed key. Where a source question
 * or its printed key was faulty it is corrected, and the change is stated in the `src` line. Options are
 * sometimes re-ordered. Levels are relative to the usual difficulty of these papers.
 * Same data format as js/questions.js; `src` names the source paper and question.
 */
window.QUESTIONS3 = [
  /* ---------------------------------------------------------------- Q1-10 Beginner (definitions) */
  {
    id: 1, topic: "F", sub: "Hausdorff separation property", level: 1,
    src: "AP Mathematics DL (APOnline) 2020, Q47",
    q: "Let (E, d) be a metric space. For every pair of distinct points x, y of E there exist a neighbourhood U of x and a neighbourhood V of y such that U ∩ V = ∅. This property is known as the",
    o: ["Banach space property", "Hilbert space property", "Hausdorff axiom", "Bounded space property"],
    a: 2,
    concept: "Hausdorff (T₂) property: any two distinct points have disjoint neighbourhoods. Every metric space is Hausdorff.",
    why: "Separating two distinct points by disjoint neighbourhoods is exactly the Hausdorff property, and every metric space has it.",
    steps: ["Let x ≠ y and r = d(x, y) &gt; 0.", "Take U = B(x, r/2) and V = B(y, r/2).", "If z ∈ U ∩ V, then r = d(x, y) ≤ d(x, z) + d(z, y) &lt; r, a contradiction. So U ∩ V = ∅."],
    wrong: {
      0: "A Banach space is a complete normed linear space; this has nothing to do with separating points.",
      1: "A Hilbert space is a complete inner-product space, a different notion.",
      3: "Boundedness says all distances are at most some constant; it says nothing about separating points."
    }
  },
  {
    id: 2, topic: "A", sub: "Closure = F ∪ F′", level: 1,
    src: "AP Mathematics DL (APOnline) 2020, Q48",
    q: "Let F be a subset of a metric space E and let F′ be the set of all limit points (accumulation points) of F. Then the closure F̄ of F is",
    o: ["F ∪ F′", "F ∩ F′", "F′ only", "F″ (the derived set of F′)"],
    a: 0,
    concept: "Closure = F together with all its limit points: F̄ = F ∪ F′. It is the smallest closed set containing F.",
    why: "A point is in the closure if it lies in F or every ball around it meets F elsewhere, i.e. it is in F or in F′.",
    wrong: {
      1: "F = {1/n : n ∈ ℕ} has F′ = {0}, so F ∩ F′ = ∅, but F̄ = F ∪ {0} is not empty.",
      2: "F = {1} has F′ = ∅, but F̄ = {1}. The points of F itself must be included.",
      3: "For F = {1/n}: F′ = {0} and F″ = ∅, but F̄ = F ∪ {0}."
    }
  },
  {
    id: 3, topic: "B", sub: "Definition of a complete space", level: 1,
    src: "AP Mathematics DL (APOnline) 2020, Q49",
    q: "A metric space (E, d) is said to be <b>complete</b> if every Cauchy sequence in (E, d) is",
    o: ["divergent", "oscillatory", "absolute", "convergent (to a point of E)"],
    a: 3,
    concept: "Complete = every Cauchy sequence converges, and its limit lies in the space itself. ℝ is complete; ℚ and (0, 1) are not.",
    why: "This is the definition of completeness.",
    wrong: {
      0: "A divergent Cauchy sequence is exactly what completeness rules out.",
      1: "Oscillating sequences such as (−1)ⁿ are not Cauchy at all.",
      2: "'Absolute' convergence is a concept for series Σ|aₙ|, not for sequences in a metric space."
    }
  },
  {
    id: 4, topic: "B", sub: "Convergent ⇒ Cauchy", level: 1,
    src: "AP Mathematics DL (APOnline) 2020, Q50",
    q: "Every convergent sequence in a metric space is a",
    o: ["Baire sequence", "Cauchy sequence", "conditionally convergent sequence", "uniformly convergent sequence"],
    a: 1,
    concept: "In any metric space: convergent ⇒ Cauchy. The converse holds only in complete spaces.",
    why: "If xₙ → x, then for large m, n: d(xₘ, xₙ) ≤ d(xₘ, x) + d(x, xₙ) &lt; ε/2 + ε/2 = ε. So (xₙ) is Cauchy.",
    wrong: {
      0: "'Baire sequence' is not a property of convergent sequences.",
      2: "Conditional convergence is a concept for series, not for sequences in a metric space.",
      3: "Uniform convergence is a property of a sequence of FUNCTIONS, not of a sequence of points."
    }
  },
  {
    id: 5, topic: "A", sub: "Dense sets", level: 1,
    src: "Maths paper code 345, Q78 (options reworded)",
    q: "A subset A of a topological space X is <b>dense</b> in X if",
    o: ["A = X", "the closure of A is a proper subset of X", "the closure of A is X", "A is a closed subset of X"],
    a: 2,
    concept: "A is dense ⇔ Ā = X ⇔ every non-empty open set meets A. Example: ℚ is dense in ℝ.",
    why: "This is the definition: the closure of A is the whole space.",
    wrong: {
      0: "A = X is sufficient but not necessary: ℚ is dense in ℝ although ℚ ≠ ℝ.",
      1: "A proper closure would mean A is NOT dense.",
      3: "A dense closed set must be all of X; ℚ is dense but not closed in ℝ."
    }
  },
  {
    id: 6, topic: "D", sub: "Definition of connectedness", level: 1,
    src: "Maths paper code 345, Q79 (options reworded)",
    q: "A separation of a topological space X is a pair of disjoint non-empty open sets whose union is X. The space X is called <b>connected</b>",
    o: ["if there exists a separation of X", "if there does not exist a separation of X", "if every subset of X is open", "if X is a finite set"],
    a: 1,
    concept: "Connected: X cannot be split into two disjoint non-empty open sets. ℝ and all intervals are connected; ℚ is not.",
    why: "This is the definition of connectedness.",
    wrong: {
      0: "That describes a DISCONNECTED space.",
      2: "That describes the discrete topology; a discrete space with at least two points is disconnected.",
      3: "Finite spaces can be disconnected ({a, b} with the discrete topology) or connected (indiscrete)."
    }
  },
  {
    id: 7, topic: "A", sub: "Separable spaces", level: 1,
    src: "Maths paper code 231 (Set B), Q20",
    q: "A topological space is said to be <b>separable</b> if it contains",
    o: ["an uncountable dense subset", "a dense subset", "a countable subset", "a countable dense subset"],
    a: 3,
    concept: "Separable = has a countable dense subset. Examples: ℝ (ℚ is dense), ℝⁿ, C[0, 1]; ℓ<sup>∞</sup> is not separable.",
    why: "This is the definition of separability.",
    wrong: {
      0: "Every space contains a dense subset (the whole space), possibly uncountable; this condition says nothing.",
      1: "Every space has a dense subset, namely itself, so this holds trivially.",
      2: "Every non-empty space has a countable subset (a single point), so this holds trivially."
    }
  },
  {
    id: 8, topic: "F", sub: "First and second countability", level: 1,
    src: "Maths paper code 345, Q80",
    q: "A topological space X that has a countable basis at each of its points is said to satisfy",
    o: ["the first countability axiom", "the second countability axiom", "the third countability axiom", "the fourth countability axiom"],
    a: 0,
    concept: "First countable: every point has a countable neighbourhood base. Second countable: the whole topology has ONE countable base. Metric spaces are first countable (use the balls B(x, 1/n)).",
    why: "A countable basis at each point is the first axiom of countability.",
    wrong: {
      1: "The second axiom needs a single countable base for the entire topology, which is stronger.",
      2: "'Third countability' is not the name for a countable basis at each point.",
      3: "'Fourth countability' is not the name for a countable basis at each point."
    }
  },
  {
    id: 9, topic: "E", sub: "Definition of homeomorphism", level: 1,
    src: "MPPSC Assistant Professor 2025 (Mathematics), Q4",
    q: "Two metric spaces (M, d<sub>1</sub>) and (N, d<sub>2</sub>) are said to be <b>homeomorphic</b> if there is a one-to-one onto map f : M → N such that",
    o: ["f is continuous and f<sup>−1</sup> is uniformly continuous",
        "both f and f<sup>−1</sup> are continuous",
        "f is uniformly continuous and f<sup>−1</sup> is continuous",
        "both f and f<sup>−1</sup> are uniformly continuous"],
    a: 1,
    concept: "Homeomorphism = continuous bijection with continuous inverse. Uniform continuity is NOT part of the definition.",
    why: "The definition only asks for continuity in both directions.",
    wrong: {
      0: "Uniform continuity of the inverse is an extra requirement. Take M = (1, ∞), N = (0, 1) and f(y) = 1/y, a homeomorphism: f⁻¹ would have to be a uniformly continuous bijection of (0, 1) onto (1, ∞), which is impossible because a uniformly continuous function on (0, 1) is bounded.",
      2: "Same reason: (0, 1) and (1, ∞) are homeomorphic but no bijection (0, 1) → (1, ∞) is uniformly continuous.",
      3: "Demanding both maps be uniformly continuous gives 'uniform homeomorphism', a stronger notion; (0, 1) and (1, ∞) show it is not the definition of homeomorphism."
    }
  },
  {
    id: 10, topic: "A", sub: "Norm induces a metric", level: 1,
    src: "AP Mathematics DL (APOnline) 2020, Q57",
    q: "If E is a normed linear space and d(x, y) = ‖x − y‖ for all x, y ∈ E, then (E, d) is a",
    o: ["equivalent space", "closure space", "metric space", "Gauss space"],
    a: 2,
    concept: "Every normed linear space is a metric space with d(x, y) = ‖x − y‖; the norm axioms give the metric axioms.",
    why: "‖x − y‖ ≥ 0 with equality iff x = y; ‖x − y‖ = ‖y − x‖; and ‖x − z‖ ≤ ‖x − y‖ + ‖y − z‖ (triangle inequality of the norm). These are the three metric axioms.",
    wrong: {
      0: "'Equivalent space' is not a standard name for a space of this kind.",
      1: "'Closure space' is not what this construction produces.",
      3: "'Gauss space' is not a standard name for a normed space with this metric."
    }
  },

  /* ---------------------------------------------------------------- Q11-25 Easy–Intermediate */
  {
    id: 11, topic: "A", sub: "Derived sets", level: 2,
    src: "AP Mathematics DL (APOnline) 2020, Q52 (options rewritten: the printed ones lacked the prime marks)",
    q: "Let A and B be subsets of a topological space X, and let A′, B′ denote their derived sets (sets of limit points). Which of the following is true?",
    o: ["A ⊆ B ⇒ A′ ⊇ B′", "(A ∪ B)′ ≠ A′ ∪ B′", "(A ∩ B)′ = A′ ∩ B′", "A ⊆ B ⇒ A′ ⊆ B′"],
    a: 3,
    concept: "Derived set is monotone: A ⊆ B ⇒ A′ ⊆ B′. Also (A ∪ B)′ = A′ ∪ B′ always, but (A ∩ B)′ ⊆ A′ ∩ B′ only.",
    why: "If x is a limit point of A, every neighbourhood of x contains a point of A other than x, which is also a point of B other than x. So x ∈ B′.",
    wrong: {
      0: "Reversed: A = ∅ ⊆ B = ℚ gives A′ = ∅ but B′ = ℝ.",
      1: "In fact (A ∪ B)′ = A′ ∪ B′ always holds, so '≠' is false.",
      2: "A = ℚ, B = ℝ∖ℚ: A ∩ B = ∅ so (A ∩ B)′ = ∅, but A′ ∩ B′ = ℝ ∩ ℝ = ℝ."
    }
  },
  {
    id: 12, topic: "C", sub: "Closed subset of a compact space", level: 2,
    src: "AP Mathematics DL (APOnline) 2020, Q53",
    q: "Every closed subset of a compact space is",
    o: ["compact", "convergent", "divergent", "oscillatory"],
    a: 0,
    concept: "Closed subset of compact ⇒ compact. (Converse direction: compact subset of a Hausdorff space is closed.)",
    why: "Let F be closed in compact X and let 𝒰 be an open cover of F. Then 𝒰 together with the open set X ∖ F covers X; a finite subcover exists; dropping X ∖ F leaves a finite subcover of F.",
    wrong: {
      1: "'Convergent' is a property of sequences or series, not of sets.",
      2: "'Divergent' is a property of sequences or series, not of sets.",
      3: "'Oscillatory' is a property of sequences or series, not of sets."
    }
  },
  {
    id: 13, topic: "A", sub: "De Morgan's laws for closed sets", level: 2,
    src: "AP Mathematics DL (APOnline) 2020, Q55",
    q: "Let E be a metric space and {F<sub>i</sub>} any collection of closed sets. Then",
    o: ["(⋂ F<sub>i</sub>)<sup>c</sup> = ⋂ F<sub>i</sub><sup>c</sup>",
        "(⋃ F<sub>i</sub>)<sup>c</sup> = ⋃ F<sub>i</sub><sup>c</sup>",
        "(⋂ F<sub>i</sub>)<sup>c</sup> = ⋃ F<sub>i</sub><sup>c</sup>",
        "⋂ F<sub>i</sub><sup>c</sup> = ∅"],
    a: 2,
    concept: "De Morgan: the complement of an intersection is the union of the complements, and the complement of a union is the intersection of the complements. (Here Fᵢᶜ are open, which shows an arbitrary intersection of closed sets is closed.)",
    why: "x ∉ ⋂Fᵢ ⇔ x is missing from some Fᵢ ⇔ x ∈ ⋃Fᵢᶜ.",
    wrong: {
      0: "The complement of an intersection becomes a UNION of complements, not an intersection.",
      1: "The complement of a union becomes an INTERSECTION of complements.",
      3: "F₁ = [0, 1], F₂ = [2, 3]: F₁ᶜ ∩ F₂ᶜ = ℝ ∖ ([0,1] ∪ [2,3]) ≠ ∅."
    }
  },
  {
    id: 14, topic: "F", sub: "Topology axioms", level: 2,
    src: "AP Mathematics DL (APOnline) 2020, Q64",
    q: "Which of the following is correct in a topological space?",
    o: ["The union of any number of closed sets is closed",
        "The intersection of any finite number of open sets is open",
        "The union of any number of open sets is not open",
        "The intersection of any number of closed sets is not closed"],
    a: 1,
    concept: "Open sets: arbitrary unions and finite intersections are open. Closed sets: arbitrary intersections and finite unions are closed.",
    why: "Closure under finite intersections is one of the axioms of a topology.",
    wrong: {
      0: "Only FINITE unions of closed sets are closed: (0, 1) = ⋃ [1/n, 1 − 1/n] is a union of closed intervals but is not closed.",
      2: "Arbitrary unions of open sets are always open (an axiom).",
      3: "Arbitrary intersections of closed sets are always closed."
    }
  },
  {
    id: 15, topic: "A", sub: "Interior of an intersection", level: 2,
    src: "AP Mathematics DL (APOnline) 2020, Q58 (options re-written for clarity)",
    q: "If A and B are subsets of a metric space E, then",
    o: ["int(A) ∩ int(B) = int(A ∩ B)", "int(A) ∪ int(B) = int(A ∪ B)", "int(Ā) ⊆ int(B)", "int(A) ∩ int(B) is strictly larger than int(A ∩ B)"],
    a: 0,
    concept: "Interior distributes over finite intersections but not over unions: int(A ∩ B) = int A ∩ int B, while int A ∪ int B ⊆ int(A ∪ B).",
    why: "If x ∈ int A ∩ int B, there are balls B(x, r₁) ⊆ A and B(x, r₂) ⊆ B, so B(x, min{r₁, r₂}) ⊆ A ∩ B and x ∈ int(A ∩ B). The reverse inclusion is clear.",
    wrong: {
      1: "A = [0, 1], B = [1, 2]: int A ∪ int B = (0, 1) ∪ (1, 2), but int(A ∪ B) = (0, 2), which contains 1.",
      2: "There is no hypothesis linking A and B: A = ℚ, B = ∅ gives int(Ā) = ℝ ⊄ ∅.",
      3: "The two sets are always equal, never strictly different."
    }
  },
  {
    id: 16, topic: "F", sub: "Second countability and subspaces", level: 2,
    src: "AP Mathematics DL (APOnline) 2020, Q63",
    q: "Every subspace of a second countable space is",
    o: ["co-countable", "a discrete space", "an indiscrete space", "a second countable space"],
    a: 3,
    concept: "Second countable is hereditary: if ℬ is a countable base of X, then {B ∩ Y : B ∈ ℬ} is a countable base of any subspace Y.",
    why: "Intersecting the members of a countable base with Y gives a countable base of Y.",
    wrong: {
      0: "'Co-countable' is a particular topology; ℝ with the usual topology is second countable, but (0, 1) is not co-countable.",
      1: "ℝ is second countable but its subspace (0, 1) is not discrete.",
      2: "ℝ is second countable but its subspace (0, 1) is not indiscrete."
    }
  },
  {
    id: 17, topic: "A", sub: "Equivalent metrics", level: 2,
    src: "AP Mathematics DL (APOnline) 2020, Q51",
    q: "Let d<sub>1</sub> and d<sub>2</sub> be two metrics on a non-empty set E. Say d<sub>1</sub> is <i>stronger</i> than d<sub>2</sub> if every d<sub>2</sub>-open set is d<sub>1</sub>-open. Then d<sub>1</sub> and d<sub>2</sub> are equivalent metrics if",
    o: ["d<sub>1</sub> is stronger than d<sub>2</sub>", "d<sub>2</sub> is stronger than d<sub>1</sub>", "both A and B hold", "d<sub>1</sub> ≠ d<sub>2</sub>"],
    a: 2,
    concept: "Equivalent metrics give the same open sets (same topology), i.e. each metric is stronger than the other. They then have the same convergent sequences and the same continuous functions.",
    why: "Same open sets means every d₂-open set is d₁-open AND every d₁-open set is d₂-open, which is statements A and B together.",
    wrong: {
      0: "One direction is not enough: the discrete metric on ℝ is stronger than the usual metric, but the two give different topologies.",
      1: "One direction is not enough: the usual metric is weaker than the discrete one, but they are not equivalent.",
      3: "Different metrics may or may not be equivalent: |x − y| and 2|x − y| are different but equivalent; the usual and discrete metrics are different and not equivalent."
    }
  },
  {
    id: 18, topic: "A", sub: "ℝ is both open and closed", level: 2,
    src: "Maths 2021 paper (code IW-15/26), Q23 (options reworded to remove the ambiguity)",
    q: "In the usual metric space ℝ, the set ℝ itself is",
    o: ["open but not closed", "open as well as closed", "closed but not open", "neither open nor closed"],
    a: 1,
    concept: "In any space X, the sets X and ∅ are both open and closed (clopen).",
    why: "ℝ is open (every ball lies in ℝ). Its complement ∅ is open, so ℝ is also closed.",
    wrong: {
      0: "The complement of ℝ is ∅, which is open, so ℝ is closed too.",
      2: "Every point of ℝ has a ball inside ℝ, so ℝ is open as well.",
      3: "ℝ is both open and closed."
    }
  },
  {
    id: 19, topic: "C", sub: "Finite sets are compact", level: 2,
    src: "Maths 2021 paper (code IW-15/26), Q34",
    q: "Every finite subset of any metric space is",
    o: ["not bounded", "not closed", "not compact", "compact"],
    a: 3,
    concept: "Finite sets are compact in every topological space, and in a metric space they are also closed and bounded.",
    why: "Given an open cover of a finite set, choose one member containing each of its finitely many points; these finitely many members form a subcover.",
    wrong: {
      0: "A finite set is bounded: all its distances are at most the largest of finitely many distances.",
      1: "A finite set has no limit points, so it is closed.",
      2: "It is compact (see above)."
    }
  },
  {
    id: 20, topic: "A", sub: "Derived set of a union", level: 2,
    src: "Maths 2021 paper (code IW-15/26), Q22",
    q: "If S and T are subsets of ℝ, then the derived set (S ∪ T)′ is",
    o: ["S′ ∩ T′", "S ∪ T′", "S′ ∪ T′", "S ∩ T"],
    a: 2,
    concept: "The set of limit points of a union is the union of the sets of limit points: (S ∪ T)′ = S′ ∪ T′.",
    why: "A limit point of S or of T is clearly a limit point of S ∪ T. Conversely, if x is not a limit point of S nor of T, some neighbourhoods miss S ∖ {x} and T ∖ {x}; their intersection misses (S ∪ T) ∖ {x}.",
    wrong: {
      0: "S = (0, 1), T = (1, 2): (S ∪ T)′ = [0, 2] but S′ ∩ T′ = {1}.",
      1: "S = {0}, T = ∅: (S ∪ T)′ = ∅, but S ∪ T′ = {0}.",
      3: "S = T = {0}: (S ∪ T)′ = ∅, but S ∩ T = {0}."
    }
  },
  {
    id: 21, topic: "C", sub: "Heine–Borel in ℝ", level: 2,
    src: "Maths 2021 paper (code IW-15/26), Q36",
    q: "A subset S of the real numbers ℝ is compact if",
    o: ["S is closed and bounded", "S is closed", "S is bounded", "S is neither closed nor bounded"],
    a: 0,
    concept: "Heine–Borel: in ℝ (and ℝⁿ) a set is compact ⇔ it is closed and bounded.",
    why: "This is the Heine–Borel theorem.",
    wrong: {
      1: "ℤ is closed but not compact (unbounded).",
      2: "(0, 1) is bounded but not compact (not closed).",
      3: "Compact sets must be closed and bounded, so a set that is neither cannot be compact."
    }
  },
  {
    id: 22, topic: "B", sub: "Banach contraction principle", level: 2,
    src: "MPPSC Assistant Professor 2025 (Mathematics), Q3",
    q: "Let (M, d) be a complete metric space and let f : M → M be a contraction. Then f has",
    o: ["two fixed points", "a unique fixed point", "no fixed point", "many fixed points"],
    a: 1,
    concept: "Banach: a contraction of a non-empty complete metric space into itself has exactly one fixed point (and the iterates xₙ₊₁ = f(xₙ) converge to it).",
    why: "Existence: iterates form a Cauchy sequence, which converges by completeness to a fixed point. Uniqueness: f(x) = x and f(y) = y give d(x, y) = d(f(x), f(y)) ≤ k·d(x, y) with k &lt; 1, forcing d(x, y) = 0.",
    wrong: {
      0: "Two fixed points p ≠ q would give d(p, q) ≤ k·d(p, q) with k &lt; 1, impossible.",
      2: "Completeness guarantees that a fixed point exists.",
      3: "Uniqueness excludes many fixed points."
    }
  },
  {
    id: 23, topic: "E", sub: "Sequential criterion for continuity", level: 2,
    src: "MPPSC Assistant Professor 2025 (Mathematics), Q1",
    q: "A function f defined on an interval I ⊆ ℝ is continuous at a ∈ I if and only if, for each sequence ⟨a<sub>n</sub>⟩ in I converging to a, lim<sub>n→∞</sub> f(a<sub>n</sub>) =",
    o: ["f′(a)", "f²(a)", "f″(a)", "f(a)"],
    a: 3,
    concept: "Sequential criterion: f is continuous at a ⇔ aₙ → a implies f(aₙ) → f(a) for EVERY such sequence.",
    why: "Continuity means f(x) is close to f(a) when x is close to a, i.e. f(aₙ) → f(a).",
    wrong: {
      0: "Derivatives are not involved: |x| is continuous at 0 but has no derivative there.",
      1: "f²(a) is not the limit in general (it equals f(a) only when f(a) is 0 or 1).",
      2: "Second derivatives are irrelevant to continuity."
    }
  },
  {
    id: 24, topic: "E", sub: "Extreme value theorem", level: 2,
    src: "MPPSC Assistant Professor 2025 (Mathematics), Q2",
    q: "If a real-valued function f is continuous on [a, b], then it attains its supremum",
    o: ["at least once in [a, b]", "at least twice in [a, b]", "at most once in [a, b]", "at most twice in [a, b]"],
    a: 0,
    concept: "Extreme value theorem: a continuous function on a compact interval attains its maximum and minimum. It may attain them once or many times.",
    why: "[a, b] is compact, so f([a, b]) is compact and contains its supremum, which is a value f(c) for some c ∈ [a, b].",
    wrong: {
      1: "f(x) = x on [0, 1] attains its supremum only at x = 1.",
      2: "A constant function attains its supremum at every point.",
      3: "A constant function attains its supremum at infinitely many points."
    }
  },
  {
    id: 25, topic: "A", sub: "Closure of an interval", level: 2,
    src: "RU Mathematics paper, Q47",
    q: "Let X be the real line ℝ. If A = (0, 1], then",
    o: ["Ā = (0, 1]", "Ā = (0, 1)", "Ā = [0, 1]", "Ā = [0, 1)"],
    a: 2,
    concept: "Closure = the set together with its limit points: Ā = A ∪ A′.",
    why: "A′ = [0, 1] (0 is a limit point, as 1/n → 0), so Ā = (0, 1] ∪ [0, 1] = [0, 1].",
    wrong: {
      0: "(0, 1] is not closed: 0 is a limit point of A not in A.",
      1: "A closure always contains A, and 1 ∈ A.",
      3: "A closure always contains A, and 1 ∈ A, so 1 ∈ Ā."
    }
  },

  /* ---------------------------------------------------------------- Q26-40 Intermediate–Difficult */
  {
    id: 26, topic: "A", sub: "Two metrics on C[a, b]", level: 3,
    src: "Maths 2018 paper (code RS-24/12), Q35",
    q: "Let X be the set of all real-valued continuous functions on [a, b]. Define d<sub>∞</sub>(x, y) = max<sub>t∈[a, b]</sub> |x(t) − y(t)| and d<sub>1</sub>(x, y) = ∫<sub>a</sub><sup>b</sup> |x(t) − y(t)| dt. Then",
    o: ["d<sub>∞</sub> and d<sub>1</sub> are not metrics on X",
        "d<sub>∞</sub> is a metric on X but d<sub>1</sub> is not",
        "d<sub>1</sub> is a metric on X but d<sub>∞</sub> is not",
        "d<sub>∞</sub> and d<sub>1</sub> are both metrics on X"],
    a: 3,
    concept: "On C[a, b] the sup distance and the integral distance are both metrics. The sup metric makes C[a, b] complete; the integral metric does not.",
    why: "Symmetry and the triangle inequality follow from those of |·| (and linearity of the integral). For positivity of d₁: if ∫|x − y| = 0 with |x − y| continuous and ≥ 0, then |x − y| ≡ 0, i.e. x = y. Continuity is what makes this work.",
    steps: ["d∞: maxima exist because |x − y| is continuous on the compact [a, b]; d∞(x, y) = 0 ⇒ x = y.", "d₁: ∫|x − y| = 0 and |x − y| ≥ 0 continuous ⇒ |x − y| ≡ 0.", "Symmetry holds for both; triangle inequality follows from |x − z| ≤ |x − y| + |y − z| (take max / integrate)."],
    wrong: {
      0: "Both satisfy the three metric axioms.",
      1: "d₁ is a metric precisely because the functions are continuous (a non-zero continuous function has positive integral of its absolute value).",
      2: "d∞ is the usual sup metric on C[a, b], a metric."
    }
  },
  {
    id: 27, topic: "B", sub: "Baire category theorem", level: 3,
    src: "Maths 2018 paper (code RS-24/12), Q39 ('non-empty' added)",
    q: "Every non-empty complete metric space is of",
    o: ["first category", "second category", "both first category and second category", "none of these"],
    a: 1,
    concept: "First category = a countable union of nowhere dense sets. Baire category theorem: a non-empty complete metric space is of SECOND category (in itself).",
    why: "This is the Baire category theorem: it is not a countable union of nowhere dense sets. (Consequence: ℝ is uncountable.)",
    wrong: {
      0: "Baire's theorem says exactly that a complete metric space is NOT of first category.",
      2: "'Second category' means 'not of first category', so a space cannot be both.",
      3: "Baire's theorem gives a definite answer: second category."
    }
  },
  {
    id: 28, topic: "E", sub: "Continuous maps agreeing on a dense set", level: 3,
    src: "Maths 2018 paper (code RS-24/12), Q49",
    q: "Suppose f : ℝ → ℝ is continuous on ℝ and f(x) = 0 for every rational number x. Then",
    o: ["f(x) = 0 for all x ∈ ℝ", "f(x) = 0 only for x ∈ ℤ", "f(x) = 0 only for x ∈ ℕ", "none of these"],
    a: 0,
    concept: "Two continuous maps into a Hausdorff space that agree on a dense set agree everywhere. Here f and the zero function agree on ℚ, which is dense in ℝ.",
    why: "For any real x choose rationals qₙ → x. Continuity gives f(x) = lim f(qₙ) = lim 0 = 0.",
    wrong: {
      1: "f(1/2) = 0 although 1/2 ∉ ℤ, so f vanishes at more than the integers.",
      2: "f vanishes at every rational, not only the natural numbers (e.g. f(−1) = 0).",
      3: "Option A is correct."
    }
  },
  {
    id: 29, topic: "C", sub: "Compact and connected subsets of a finite discrete space", level: 3,
    src: "Maths paper code 345, Q13 (the printed question did not say how to treat ∅; the standard convention is now stated)",
    q: "In the discrete topology on X = {1, 2, 3, 4}, the number of subsets of X that are both compact and connected is (count the empty set as both compact and connected)",
    o: ["0", "4", "5", "16"],
    a: 2,
    concept: "In a finite space every subset is compact. In a discrete space a subset is connected only if it has at most one point.",
    why: "Compact: all 16 subsets (finite). Connected in the discrete topology: ∅ and the four singletons. So 5 subsets are both.",
    wrong: {
      0: "The singletons {1}, {2}, {3}, {4} are compact and connected.",
      1: "This forgets the empty set, which the question says to count (without it the answer would be 4).",
      3: "All 16 subsets are compact, but any subset with two or more points is disconnected."
    }
  },
  {
    id: 30, topic: "D", sub: "A ⊆ B ⊆ closure of A", level: 3,
    src: "Maths paper code 345, Q14",
    q: "If a set B is formed by adjoining to a connected set A of a topological space X some (but not all) of its limit points, then B is",
    o: ["connected", "disconnected", "compact", "closed"],
    a: 0,
    concept: "If A is connected and A ⊆ B ⊆ Ā, then B is connected. Adding limit points to a connected set keeps it connected.",
    why: "B lies between A and Ā, so the theorem applies. (Example: (0, 1) ⊆ [0, 1) ⊆ [0, 1], all connected.)",
    wrong: {
      1: "This contradicts the theorem A ⊆ B ⊆ Ā ⇒ B connected.",
      2: "A = (0, 1), B = [0, 1) is formed this way but is not compact.",
      3: "B = [0, 1) is formed this way but is not closed (not all limit points were added)."
    }
  },
  {
    id: 31, topic: "G", sub: "Where two continuous maps agree", level: 3,
    src: "Maths paper code 345, Q28",
    q: "Let f, g : X → Y be continuous and let Y be Hausdorff. Then the set A = {x ∈ X : f(x) = g(x)} is",
    o: ["closed in Y", "closed in X", "open in X", "open in Y"],
    a: 1,
    concept: "In a Hausdorff space, the 'equaliser' {f = g} is closed in the domain.",
    why: "If f(x) ≠ g(x), choose disjoint open U ∋ f(x) and V ∋ g(x). Then f⁻¹(U) ∩ g⁻¹(V) is an open neighbourhood of x on which f ≠ g. So the complement of A is open and A is closed in X.",
    wrong: {
      0: "A is a subset of the domain X, not of Y.",
      2: "f(x) = x and g(x) = 0 on ℝ agree only on {0}, which is not open.",
      3: "A is a subset of X, not of Y."
    }
  },
  {
    id: 32, topic: "A", sub: "Non-separable spaces", level: 3,
    src: "Maths paper code 231 (Set B), Q53",
    q: "Which of the following spaces is <b>NOT</b> separable?",
    o: ["ℓ¹ (absolutely summable real sequences, norm Σ|x<sub>n</sub>|)", "C[0, 1] with the sup norm", "ℝ with the usual metric", "ℓ<sup>∞</sup> (bounded real sequences, sup norm)"],
    a: 3,
    concept: "To show non-separability, find uncountably many points pairwise at distance ≥ 1; each needs its own point of any dense set.",
    why: "For S ⊆ ℕ let χ_S be the 0–1 sequence with 1 exactly at the places in S. Then χ_S ∈ ℓ<sup>∞</sup> and d(χ_S, χ_T) = 1 for S ≠ T. There are uncountably many subsets, and the balls B(χ_S, ½) are pairwise disjoint, so no countable set is dense.",
    wrong: {
      0: "Finitely supported sequences with rational entries form a countable dense subset of ℓ¹.",
      1: "Polynomials with rational coefficients are dense in C[0, 1] (Weierstrass) and countable.",
      2: "ℚ is a countable dense subset of ℝ."
    }
  },
  {
    id: 33, topic: "G", sub: "Pre-image of a closed set", level: 3,
    src: "AP (CC) Mathematics 2018, Q16 (options re-ordered)",
    q: "If f is a continuous function on ℝ, then the set A = {x : |f(x)| = 1} is",
    o: ["open", "neither open nor closed", "closed", "a union of open sets"],
    a: 2,
    concept: "Continuity ⇔ pre-images of closed sets are closed. Also |f| is continuous when f is.",
    why: "A = |f|⁻¹({1}), the pre-image of the closed set {1} under the continuous map |f|, so A is closed.",
    wrong: {
      0: "f(x) = x gives A = {−1, 1}, which is not open.",
      1: "A is always closed, so it can never be 'neither'.",
      3: "A union of open sets is open; the example f(x) = x gives a closed set {−1, 1} that is not open."
    }
  },
  {
    id: 34, topic: "E", sub: "Homeomorphic intervals", level: 3,
    src: "Mathematics paper with item codes PM1027–PM1028, Q57 (options re-ordered)",
    q: "Let X = (0, ∞), Y = (0, 1) and Z = [0, 1) with the usual topology. Then",
    o: ["Y is homeomorphic to Z and not homeomorphic to X",
        "X is homeomorphic to Y and not homeomorphic to Z",
        "Z is homeomorphic to X and not homeomorphic to Y",
        "each one of X, Y, Z is not homeomorphic to the other"],
    a: 1,
    concept: "To show two spaces are NOT homeomorphic use an invariant. Here: removing a point from [0, 1) can leave a connected set, but removing any point from (0, 1) disconnects it.",
    why: "h(x) = x/(1 + x) is a homeomorphism of (0, ∞) onto (0, 1) with inverse y/(1 − y). But [0, 1) is not homeomorphic to (0, 1): [0, 1) ∖ {0} = (0, 1) is connected, while (0, 1) ∖ {c} = (0, c) ∪ (c, 1) is disconnected for every c. A homeomorphism would match these.",
    wrong: {
      0: "[0, 1) and (0, 1) are not homeomorphic (cut-point argument).",
      2: "(0, ∞) ≅ (0, 1), so Z ≅ X would imply Z ≅ Y, which is false.",
      3: "(0, ∞) and (0, 1) are homeomorphic via x ↦ x/(1 + x)."
    }
  },
  {
    id: 35, topic: "D", sub: "ℝ is connected but not compact", level: 3,
    src: "QPAPER_AP_Maths question paper (the printed key says 'neither compact nor connected', which is wrong, and is corrected here)",
    q: "The set ℝ of real numbers with the usual (Euclidean) metric is",
    o: ["a connected but not compact space", "a compact and connected space", "a compact but not connected space", "a space that is neither compact nor connected"],
    a: 0,
    concept: "ℝ is connected (the connected subsets of ℝ are exactly the intervals) and not compact (not bounded).",
    why: "ℝ is an interval, so it is connected. It is unbounded, so by Heine–Borel it is not compact: the open cover {(−n, n)} has no finite subcover.",
    wrong: {
      1: "ℝ is not compact.",
      2: "ℝ is connected, not disconnected.",
      3: "ℝ is NOT disconnected. (The printed key of the source question marks this option; that is an error.)"
    }
  },
  {
    id: 36, topic: "C", sub: "Compact subsets of ℝⁿ", level: 3,
    src: "RU Mathematics paper, Q49",
    q: "Which of the following subsets of ℝⁿ is compact?",
    o: ["{(x<sub>1</sub>, …, x<sub>n</sub>) : |x<sub>i</sub>| &lt; 1, 1 ≤ i ≤ n}", "{(x<sub>1</sub>, …, x<sub>n</sub>) : x<sub>1</sub> + x<sub>2</sub> + … + x<sub>n</sub> = 0}", "{(x<sub>1</sub>, …, x<sub>n</sub>) : x<sub>i</sub> ≥ 0, 1 ≤ i ≤ n}", "{(x<sub>1</sub>, …, x<sub>n</sub>) : 1 ≤ x<sub>i</sub> ≤ 2<sup>i</sup>, 1 ≤ i ≤ n}"],
    a: 3,
    concept: "Heine–Borel in ℝⁿ: compact ⇔ closed and bounded.",
    why: "This set is the product of the closed intervals [1, 2ⁱ]: closed and bounded, hence compact.",
    wrong: {
      0: "The open cube is bounded but not closed.",
      1: "The hyperplane is closed but unbounded.",
      2: "The closed orthant is closed but unbounded."
    }
  },
  {
    id: 37, topic: "C", sub: "A small finite topology", level: 3,
    src: "RU Mathematics paper, Q50 (the printed topology omitted X, which every topology must contain; it is added here)",
    q: "Let X = {a, b, c} with topology T = {∅, {a}, {a, b}, X}. Consider the statements p: (X, T) is a compact space; q: (X, T) is a connected space. Which of the following is true?",
    o: ["Only p is true", "Only q is true", "Both p and q are true", "Both p and q are false"],
    a: 2,
    concept: "Every finite space is compact. A space is connected if it has no two disjoint non-empty open sets.",
    why: "p: X is finite, so compact. q: every non-empty open set contains a, so two non-empty open sets always intersect: no separation exists, X is connected.",
    wrong: {
      0: "q is also true: no two non-empty open sets are disjoint.",
      1: "p is also true: every finite space is compact.",
      3: "Both statements are true."
    }
  },
  {
    id: 38, topic: "C", sub: "Continuous functions on compact metric spaces", level: 3,
    src: "MPPSC Assistant Professor 2025 (Mathematics), Q5 (options re-ordered)",
    q: "Let (M, d) be a compact metric space. If f : M → ℝ is continuous and bounded, then",
    o: ["f attains only its maximum value", "f attains both its maximum and its minimum values", "f attains only its minimum value", "f attains neither its maximum nor its minimum value"],
    a: 1,
    concept: "Continuous image of a compact set is compact; compact subsets of ℝ are closed and bounded, so they contain their supremum and infimum.",
    why: "f(M) is compact in ℝ, hence closed and bounded, so sup f(M) and inf f(M) belong to f(M): the maximum and the minimum are both attained.",
    wrong: {
      0: "The minimum is also attained, by the same argument.",
      2: "The maximum is also attained.",
      3: "Both extreme values are attained."
    }
  },
  {
    id: 39, topic: "F", sub: "Infinite unions of closed sets", level: 3,
    src: "AP Mathematics DL (APOnline) 2020, Q61 (answer text 'not closed' changed to 'not necessarily closed', which is what the question means)",
    q: "An infinite union of closed sets in a topological space is",
    o: ["not necessarily closed", "always closed", "always open", "always a derived set"],
    a: 0,
    concept: "Only FINITE unions of closed sets are guaranteed to be closed. Arbitrary intersections of closed sets are closed.",
    why: "⋃<sub>n≥2</sub> [1/n, 1] = (0, 1] is an infinite union of closed intervals, but (0, 1] is not closed. So it need not be closed.",
    wrong: {
      1: "(0, 1] above is an infinite union of closed sets that is not closed.",
      2: "(0, 1] is also not open in ℝ; and a union of closed sets such as {1} ∪ {2} = {1, 2} is not open either.",
      3: "A derived set in ℝ is closed; (0, 1] is not closed, so it is not the derived set of any set."
    }
  },
  {
    id: 40, topic: "A", sub: "Bolzano–Weierstrass", level: 3,
    src: "Maths 2021 paper (code IW-15/26), Q35",
    q: "Every bounded infinite subset of ℝ has",
    o: ["no limit point", "exactly one limit point", "exactly two limit points", "at least one limit point"],
    a: 3,
    concept: "Bolzano–Weierstrass theorem: every bounded infinite subset of ℝ has a limit point.",
    why: "This is the Bolzano–Weierstrass theorem. The number of limit points can be 1, 2, infinitely many, …, but never 0.",
    wrong: {
      0: "This contradicts Bolzano–Weierstrass.",
      1: "{1/n} ∪ {2 + 1/n} has two limit points (0 and 2), and ℚ ∩ [0, 1] has infinitely many.",
      2: "{1/n} has exactly one limit point, so 'exactly two' is not always true."
    }
  },

  /* ---------------------------------------------------------------- Q41-50 Advanced (the trickiest previous-year items) */
  {
    id: 41, topic: "G", sub: "NOT-true statement on continuity", level: 4,
    src: "Maths paper code 345, Q27 (statement D re-worded: the inclusion map is stated explicitly)",
    q: "Let X and Y be topological spaces and f : X → Y a map. Which one of the following statements is <b>NOT</b> true?",
    o: ["f is continuous if and only if f(Ā) ⊆ cl f(A) for every subset A of X",
        "If X is compact, Y is Hausdorff and f is a continuous bijection, then f is a homeomorphism",
        "If X is a subspace of Y and f : X → Y is the inclusion map, then f is not continuous",
        "If f is continuous and onto and X is connected, then Y is connected"],
    a: 2,
    concept: "Standard facts: closure criterion for continuity; compact → Hausdorff continuous bijections are homeomorphisms; continuous images of connected sets are connected; the inclusion of a subspace is continuous.",
    why: "The inclusion i : X → Y has i⁻¹(U) = U ∩ X for open U ⊆ Y, which is open in the subspace X. So the inclusion IS continuous; the statement is false.",
    wrong: {
      0: "This is the closure criterion for continuity, which is true.",
      1: "True: a continuous bijection from a compact space onto a Hausdorff space is a closed map, hence a homeomorphism.",
      3: "True: a continuous image of a connected space is connected."
    }
  },
  {
    id: 42, topic: "F", sub: "NOT-true statement on separation axioms", level: 4,
    src: "Maths paper code 345, Q29 (options re-ordered)",
    q: "Which one of the following statements is <b>NOT</b> true?",
    o: ["Every normal space is metrizable", "Every metrizable space is normal", "Every compact Hausdorff space is normal", "Every regular space with a countable basis is normal"],
    a: 0,
    concept: "Metrizable ⇒ normal ⇒ (with T₁) regular ⇒ Hausdorff, but none of the reverse implications hold in general. Urysohn: regular + second countable ⇒ metrizable.",
    why: "Normal does not imply metrizable. Example: the lower-limit line ℝ<sub>ℓ</sub> is normal but not metrizable (it is separable but not second countable, and separable metric spaces are second countable). A compact Hausdorff space such as [0, 1]<sup>ℝ</sup> is also normal but not metrizable.",
    wrong: {
      1: "True: in a metric space, disjoint closed A and B are separated by the open sets {x : d(x, A) &lt; d(x, B)} and {x : d(x, B) &lt; d(x, A)}.",
      2: "True: compact Hausdorff spaces are normal.",
      3: "True (Urysohn / Tychonoff): a regular space with a countable basis is normal (in fact metrizable)."
    }
  },
  {
    id: 43, topic: "C", sub: "Box vs product topology on [0, 1]<sup>ℕ</sup>", level: 4,
    src: "RU Mathematics paper, Q48",
    q: "Let X be the product of countably many copies of [0, 1]. Let X<sub>1</sub> denote X with the box topology and X<sub>2</sub> denote X with the product topology. Then",
    o: ["X<sub>1</sub> is compact and separable", "X<sub>2</sub> is compact and separable", "X<sub>1</sub> and X<sub>2</sub> are both compact", "neither X<sub>1</sub> nor X<sub>2</sub> is separable"],
    a: 1,
    concept: "Tychonoff: a product of compact spaces is compact in the PRODUCT topology; the box topology is finer and can fail to be compact or separable.",
    why: "X₂ is compact by Tychonoff and separable (sequences of rationals that are eventually 0 are a countable dense set). X₁ has uncountably many pairwise disjoint open boxes, so it is not separable, and it contains an uncountable closed discrete subset, so it is not compact.",
    steps: ["For s ∈ {0, 1}<sup>ℕ</sup> let B<sub>s</sub> = ∏ B(s<sub>i</sub>, 1/3). Each B<sub>s</sub> is open in the box topology.", "B<sub>s</sub> ∩ B<sub>t</sub> = ∅ for s ≠ t (they differ in some coordinate), and there are uncountably many s.", "A dense set must meet every B<sub>s</sub>, so it is uncountable: X₁ is not separable.", "The points s form a closed discrete uncountable subset of X₁, so X₁ is not compact."],
    wrong: {
      0: "X₁ is neither compact nor separable.",
      2: "X₁ is not compact (it has an infinite closed discrete subset).",
      3: "X₂ is separable (and compact)."
    }
  },
  {
    id: 44, topic: "E", sub: "sin(1/x) is not uniformly continuous", level: 4,
    src: "MPPSC Assistant Professor 2025 (Mathematics), Q97",
    q: "Consider the following statements for f(x) = sin(1/x), x ∈ ℝ<sup>+</sup> = (0, ∞). I: f is continuous at every x ∈ ℝ<sup>+</sup>. II: f is uniformly continuous on ℝ<sup>+</sup>. Then",
    o: ["Both I and II are true", "Both I and II are false", "I is false and II is true", "I is true and II is false"],
    a: 3,
    concept: "Continuous on (0, ∞) does not give uniform continuity. To disprove it, find two sequences that get closer and closer but whose images stay apart.",
    why: "I is true: sin(1/x) is a composition of continuous functions on (0, ∞). II is false: let xₙ = 1/(nπ) and yₙ = 1/(nπ + π/2). Then |xₙ − yₙ| → 0, but |f(xₙ) − f(yₙ)| = |sin nπ − sin(nπ + π/2)| = 1.",
    wrong: {
      0: "II is false (see the two sequences).",
      1: "I is true: f is continuous on (0, ∞).",
      2: "Reversed: I is true and II is false."
    }
  },
  {
    id: 45, topic: "C", sub: "Compactness in normed spaces", level: 4,
    src: "MPPSC Assistant Professor 2025 (Mathematics), Q103 (options re-ordered)",
    q: "Identify the true statement.",
    o: ["In a finite dimensional normed space X, a subset M ⊆ X is compact if and only if M is closed and bounded",
        "In a finite dimensional normed space X, a subset M ⊆ X is compact if and only if M is closed and unbounded",
        "If the closed unit ball {x ∈ X : ‖x‖ ≤ 1} of a normed space X is compact, then X is infinite dimensional",
        "In ℝⁿ, the compact subsets are open and bounded"],
    a: 0,
    concept: "Heine–Borel holds in every finite-dimensional normed space. Riesz: the closed unit ball is compact if and only if the space is FINITE dimensional.",
    why: "In a finite-dimensional normed space all norms are equivalent, so the space is homeomorphic to ℝⁿ and Heine–Borel applies: compact ⇔ closed and bounded.",
    wrong: {
      1: "Compact sets are bounded, never unbounded.",
      2: "Reversed: a compact closed unit ball forces X to be FINITE dimensional (Riesz's theorem).",
      3: "Compact subsets of ℝⁿ are closed and bounded, not open; [0, 1] is compact and not open, and no non-empty subset of ℝⁿ is both open and compact."
    }
  },
  {
    id: 46, topic: "E", sub: "Set of discontinuity", level: 4,
    src: "Maths paper code 345, Q91 (options re-ordered)",
    q: "Let f : [−1, 1] → ℝ be given by f(x) = x if x is irrational and f(x) = 0 if x is rational. The set of points of discontinuity of f is",
    o: ["compact", "connected", "uncountable", "closed"],
    a: 2,
    concept: "Test continuity at a point x₀ by comparing rational and irrational sequences tending to x₀.",
    why: "At x₀ ≠ 0, rationals rₙ → x₀ give f(rₙ) = 0 while irrationals tₙ → x₀ give f(tₙ) = tₙ → x₀ ≠ 0, so f is discontinuous. At 0, |f(x)| ≤ |x| → 0, so f is continuous. The set of discontinuities is [−1, 1] ∖ {0}, which is uncountable.",
    wrong: {
      0: "The set is not closed (0 is a limit point not in it), so it is not compact.",
      1: "Removing 0 splits it into [−1, 0) and (0, 1]: it is disconnected.",
      3: "0 is a limit point of the set but is not in it, so it is not closed."
    }
  },
  {
    id: 47, topic: "E", sub: "Uniform continuity: NOT-correct statement", level: 4,
    src: "Maths 2018 paper (code RS-24/12), Q51",
    q: "Which of the following statements is <b>NOT</b> correct?",
    o: ["If f : A → ℝ is a Lipschitz function, then f is uniformly continuous on A",
        "If f : A → ℝ is uniformly continuous on a subset A of ℝ and (x<sub>n</sub>) is a Cauchy sequence in A, then (f(x<sub>n</sub>)) is not a Cauchy sequence in ℝ",
        "If f and g are each uniformly continuous on ℝ, the composite function f∘g is uniformly continuous on ℝ",
        "If f is uniformly continuous on a bounded subset A of ℝ, then f is bounded on A"],
    a: 1,
    concept: "Uniformly continuous maps send Cauchy sequences to Cauchy sequences. Lipschitz ⇒ uniformly continuous; compositions of uniformly continuous maps are uniformly continuous; a UC function on a bounded set is bounded.",
    why: "Statement B is false: if f is UC and (xₙ) is Cauchy, then |f(xₙ) − f(xₘ)| &lt; ε whenever |xₙ − xₘ| &lt; δ, so (f(xₙ)) IS Cauchy.",
    wrong: {
      0: "True: |f(x) − f(y)| ≤ K|x − y| gives δ = ε/K.",
      2: "True: given ε choose δ₁ for f, then δ₂ for g with accuracy δ₁.",
      3: "True: a bounded set A can be covered by finitely many intervals of length &lt; δ (for ε = 1); on each piece f varies by less than 1, so f is bounded."
    }
  },
  {
    id: 48, topic: "E", sub: "Continuous image of a compact metric space", level: 4,
    src: "Maths paper code 345, Q39",
    q: "Let f : X → Y be a continuous function from a compact metric space X onto a metric space Y. Which of the following is true? (A) f<sup>−1</sup> is continuous on Y. (B) f is a homeomorphism. Select the correct code:",
    o: ["A only", "B only", "Both A and B", "Neither A nor B"],
    a: 3,
    concept: "Compact → Hausdorff continuous BIJECTIONS are homeomorphisms. Without injectivity there is no inverse function.",
    why: "f is only assumed to be onto, not one-to-one. For the constant map [0, 1] → {0}, f⁻¹ is not a function, and f is not a bijection, so it is not a homeomorphism. Neither A nor B is guaranteed. (If f were also one-to-one, both would hold.)",
    wrong: {
      0: "A needs f to be a bijection (so that f⁻¹ exists); this is not given.",
      1: "A homeomorphism must be a bijection; f may fail to be one-to-one.",
      2: "Both fail for the constant map [0, 1] → {0}."
    }
  },
  {
    id: 49, topic: "A", sub: "Dense sets and intersections with ℚ", level: 4,
    src: "Mathematics paper with item codes PM1027–PM1028, Q58 (options re-ordered)",
    q: "Let S be a dense subset of ℝ. Then it may <b>NOT</b> be true that",
    o: ["S ∩ ℚ is dense in ℝ", "S + ℚ is dense in ℝ", "S·ℚ = {sq : s ∈ S, q ∈ ℚ} is dense in ℝ", "S ∪ ℚ is dense in ℝ"],
    a: 0,
    concept: "A set containing a dense set is dense. Intersections of dense sets need not be dense.",
    why: "S = ℝ ∖ ℚ is dense, but S ∩ ℚ = ∅ is not dense.",
    wrong: {
      1: "S + ℚ contains S + 0 = S, so it is dense.",
      2: "S·ℚ contains S·1 = S, so it is dense.",
      3: "S ∪ ℚ contains S, so it is dense."
    }
  },
  {
    id: 50, topic: "B", sub: "Cauchy sequences: NOT-true statement", level: 4,
    src: "Maths 2018 paper (code RS-24/12), Q45 (options re-ordered)",
    q: "Which of the following statements is <b>NOT</b> true?",
    o: ["A Cauchy sequence of real numbers is bounded",
        "A sequence of real numbers is convergent if and only if it is a Cauchy sequence",
        "The sequence 1 + (−1)<sup>n</sup> is a Cauchy sequence",
        "Every contractive sequence is a Cauchy sequence"],
    a: 2,
    concept: "In ℝ: Cauchy ⇔ convergent, and Cauchy ⇒ bounded. A contractive sequence satisfies |xₙ₊₂ − xₙ₊₁| ≤ C|xₙ₊₁ − xₙ| with 0 &lt; C &lt; 1.",
    why: "1 + (−1)ⁿ takes the values 0, 2, 0, 2, …; consecutive terms are always 2 apart, so it is not Cauchy (and not convergent).",
    wrong: {
      0: "True: Cauchy sequences are bounded.",
      1: "True: ℝ is complete.",
      3: "True: the differences shrink geometrically, so Σ|xₙ₊₁ − xₙ| converges and the sequence is Cauchy."
    }
  }
];
