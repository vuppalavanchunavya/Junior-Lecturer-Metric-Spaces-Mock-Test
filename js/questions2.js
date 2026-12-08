/*
 * Paper 2 – weak-area practice. 50 new original questions concentrating on the ideas most often missed in
 * Paper 1: cofinite topology, lower-limit (Sorgenfrey) topology, homeomorphisms and topological invariants,
 * open maps vs continuous maps (closure criterion), continuity on finite spaces, characterisations of compact
 * metric spaces (total boundedness), compactness beyond ℝⁿ, Baire category theorem, completeness depending on
 * the metric, complete / incomplete function and sequence spaces.
 *
 * Same format as js/questions.js (topics A..G and LEVELS are shared from there).
 */
window.QUESTIONS2 = [
  /* ---------------------------------------------------------------- Q1-10 Beginner */
  {
    id: 1, topic: "F", sub: "Cofinite topology: open sets", level: 1,
    q: "Let X be an infinite set with the <b>cofinite topology</b>. A <b>non-empty</b> subset U of X is open if and only if",
    o: ["U is finite", "U is infinite", "X \\ U is infinite", "X \\ U is finite"],
    a: 3,
    concept: "Cofinite topology: τ = {∅} ∪ {U ⊆ X : X \\ U is finite}. The open sets are ∅ and the sets that miss only finitely many points; the closed sets are the finite sets and X itself.",
    why: "By definition a non-empty set is open exactly when its complement is finite. Example in ℝ: ℝ \\ {0, 1, 2} is open because its complement {0, 1, 2} is finite.",
    wrong: {
      0: "Finite sets are the CLOSED sets (together with X). A non-empty finite U is not open, because X \\ U is infinite (X is infinite).",
      1: "Being infinite is not enough. In ℤ the even integers are infinite, but their complement (the odd integers) is also infinite, so the even integers are not open.",
      2: "This is the opposite of the rule: if U ≠ ∅ and X \\ U is infinite, then U is NOT open."
    }
  },
  {
    id: 2, topic: "A", sub: "Nowhere dense sets", level: 1,
    q: "A subset A of a metric space X is called <b>nowhere dense</b> if",
    o: ["A has empty interior", "the closure Ā has empty interior", "A is not dense in X", "A is closed and countable"],
    a: 1,
    concept: "Nowhere dense means int(Ā) = ∅: even after adding all its limit points, A contains no open ball. Nowhere dense sets are the 'small' sets of the Baire category theorem.",
    why: "This is the definition. Example: ℤ ⊂ ℝ is closed with empty interior, so int(cl ℤ) = int ℤ = ∅ and ℤ is nowhere dense.",
    wrong: {
      0: "Too weak. ℚ has empty interior in ℝ (every interval contains irrationals), but cl ℚ = ℝ has interior ℝ, so ℚ is NOT nowhere dense. Take the closure first.",
      2: "Too weak. [0, 1] is not dense in ℝ, but its interior (0, 1) is non-empty, so it is not nowhere dense.",
      3: "Not the definition, and not even sufficient: in ℕ with the discrete metric, {1} is closed and countable but also open, so int(cl{1}) = {1} ≠ ∅."
    }
  },
  {
    id: 3, topic: "C", sub: "Totally bounded spaces", level: 1,
    q: "A metric space (X, d) is called <b>totally bounded</b> if",
    o: ["there is M &gt; 0 with d(x, y) ≤ M for all x, y ∈ X",
        "every Cauchy sequence in X converges",
        "for every ε &gt; 0, X can be covered by finitely many open balls of radius ε",
        "every sequence in X has a convergent subsequence"],
    a: 2,
    concept: "Totally bounded = for EVERY ε > 0 there are finitely many points x₁, …, xₙ with X = B(x₁, ε) ∪ … ∪ B(xₙ, ε) (a finite ε-net). It is stronger than bounded, which only needs one ball of some radius.",
    why: "That is exactly the definition. It is the key ingredient of the theorem: a metric space is compact ⇔ it is complete and totally bounded.",
    wrong: {
      0: "This is plain boundedness: X fits in ONE ball of SOME radius. ℕ with the discrete metric is bounded (M = 1) but not totally bounded (balls of radius ½ are single points).",
      1: "This is the definition of completeness.",
      3: "This is sequential compactness. For metric spaces it equals compactness = complete + totally bounded, which is more: (0, 1) is totally bounded but not compact."
    }
  },
  {
    id: 4, topic: "E", sub: "Definition of homeomorphism", level: 1,
    q: "A map f : X → Y between metric (or topological) spaces is a <b>homeomorphism</b> if",
    o: ["f is a bijection and both f and f<sup>−1</sup> are continuous", "f is a continuous bijection", "f is continuous and onto", "f is one-one and uniformly continuous"],
    a: 0,
    concept: "A homeomorphism is a bijection that is continuous in BOTH directions. Then U is open in X ⇔ f(U) is open in Y, so X and Y share every topological property.",
    why: "Both f and its inverse must be continuous; a continuous bijection alone is not enough (see option B).",
    wrong: {
      1: "The inverse may fail to be continuous: t ↦ (cos t, sin t) is a continuous bijection of [0, 2π) onto the circle, but its inverse jumps at (1, 0). Likewise id : (ℝ, discrete) → (ℝ, usual).",
      2: "f need not be one-one: x ↦ x² maps ℝ continuously onto [0, ∞), but f(−1) = f(1), so there is no inverse.",
      3: "Not enough: the inclusion [0, 1] → ℝ is one-one and uniformly continuous but not onto ℝ, so it is not a homeomorphism of [0, 1] onto ℝ."
    }
  },
  {
    id: 5, topic: "E", sub: "Topological properties", level: 1,
    q: "A property P of spaces is called a <b>topological property</b> if",
    o: ["every metric space has property P",
        "whenever X has P, every space homeomorphic to X also has P",
        "P depends on the particular metric, not only on the open sets",
        "P is preserved by every continuous map"],
    a: 1,
    concept: "Topological property = invariant under homeomorphisms. Topological: compactness, connectedness, Hausdorff, separability. NOT topological: boundedness, completeness (they depend on the metric).",
    why: "This is the definition: a property is topological when homeomorphic spaces always share it.",
    wrong: {
      0: "A topological property need not hold everywhere: compactness is topological, yet ℝ is not compact.",
      2: "This is the opposite. Properties that depend on the metric (boundedness, completeness) are exactly the ones that are NOT topological.",
      3: "Much too strong. 'Being discrete' is topological, but the continuous map id : (ℝ, discrete) → (ℝ, usual) sends a discrete space onto a non-discrete one."
    }
  },
  {
    id: 6, topic: "C", sub: "Finite topological spaces", level: 1,
    q: "Every <b>finite</b> topological space is",
    o: ["connected", "Hausdorff", "discrete", "compact"],
    a: 3,
    concept: "Compact: every open cover has a finite subcover. A finite space has only finitely many open sets.",
    why: "For each of the finitely many points choose one member of the open cover containing it. These finitely many members already cover X, so every open cover has a finite subcover.",
    wrong: {
      0: "{a, b} with the discrete topology is the union of the disjoint non-empty open sets {a} and {b}: disconnected.",
      1: "{a, b} with τ = {∅, {a}, X} (Sierpiński space) is not Hausdorff: the only open set containing b is X, which also contains a.",
      2: "{a, b} with the indiscrete topology {∅, X} is finite but not discrete."
    }
  },
  {
    id: 7, topic: "G", sub: "Open maps vs continuous maps", level: 1,
    q: "A map f : X → Y between topological spaces is called an <b>open map</b> if",
    o: ["f<sup>−1</sup>(V) is open in X for every open set V ⊆ Y",
        "f(F) is closed in Y for every closed set F ⊆ X",
        "f(U) is open in Y for every open set U ⊆ X",
        "f is a continuous bijection"],
    a: 2,
    concept: "Two different ideas that are easily confused (Paper 1, Q39): CONTINUOUS = pre-images f⁻¹(V) of open sets are open; OPEN MAP = images f(U) of open sets are open. Neither implies the other.",
    why: "An open map is defined using the direct images f(U) of open sets U.",
    wrong: {
      0: "This is the definition of a CONTINUOUS map (pre-images of open sets are open).",
      1: "This is the definition of a CLOSED map.",
      3: "A continuous bijection need not be open: id : (ℝ, discrete) → (ℝ, usual) is a continuous bijection, but it sends the open set {0} to {0}, which is not open in the usual topology."
    }
  },
  {
    id: 8, topic: "F", sub: "Lower-limit (Sorgenfrey) topology", level: 1,
    q: "Let ℝ<sub>ℓ</sub> be ℝ with the <b>lower-limit topology</b>, whose base is all half-open intervals [a, b) with a &lt; b. Which of the following sets is open in ℝ<sub>ℓ</sub>?",
    o: ["[0, 1)", "(0, 1]", "[0, 1]", "{0}"],
    a: 0,
    concept: "U is open in ℝ_ℓ ⇔ for each x ∈ U there is ε > 0 with [x, x + ε) ⊆ U. A left end point may be included, but every point needs room on its RIGHT.",
    why: "[0, 1) is itself a basic open set (a = 0, b = 1).",
    wrong: {
      1: "1 ∈ (0, 1], but no interval [1, 1 + ε) fits inside (0, 1]. So (0, 1] is not open.",
      2: "Same problem at the right end point 1: [1, 1 + ε) ⊄ [0, 1].",
      3: "[0, ε) is never contained in {0}, so {0} is not open (ℝ<sub>ℓ</sub> is not discrete)."
    }
  },
  {
    id: 9, topic: "G", sub: "Continuity on finite spaces", level: 1,
    q: "Let X = {a, b} with the <b>indiscrete</b> topology {∅, X} and Y = {0, 1} with the <b>discrete</b> topology. Which map f : X → Y is continuous?",
    o: ["f(a) = 0, f(b) = 1", "f(a) = 1, f(b) = 0", "none of the maps X → Y is continuous", "f(a) = 1, f(b) = 1"],
    a: 3,
    concept: "f is continuous ⇔ f⁻¹(V) is open for every open V ⊆ Y. In an indiscrete domain the only open sets are ∅ and X, so every pre-image must be ∅ or X.",
    why: "For the constant map f ≡ 1: f⁻¹({1}) = X, f⁻¹({0}) = ∅, f⁻¹(Y) = X, f⁻¹(∅) = ∅ – all open. (Constant maps are always continuous.)",
    wrong: {
      0: "{0} is open in Y, but f⁻¹({0}) = {a} is not open in the indiscrete topology.",
      1: "{1} is open in Y, but f⁻¹({1}) = {a} is not open in X.",
      2: "Constant maps are always continuous (every pre-image is ∅ or X), so the map in option D is continuous."
    }
  },
  {
    id: 10, topic: "B", sub: "Baire category theorem", level: 1,
    q: "The <b>Baire category theorem</b> says that in a non-empty complete metric space X",
    o: ["every closed and bounded subset is compact",
        "the intersection of countably many dense open subsets of X is dense in X",
        "every dense subset is open",
        "every countable subset is nowhere dense"],
    a: 1,
    concept: "Baire: in a complete metric space, if U₁, U₂, … are open and dense, then ⋂Uₙ is dense. Equivalent form (Paper 1, Q42): a non-empty complete metric space is not a countable union of nowhere dense sets.",
    why: "This is one standard statement of the theorem. Taking complements Fₙ = X \\ Uₙ gives the other form: a countable union of closed sets with empty interior has empty interior (so it cannot be all of X).",
    wrong: {
      0: "This is Heine–Borel, true in ℝⁿ but not in every complete space: ℕ with the discrete metric is complete, closed and bounded, but not compact.",
      2: "ℚ is dense in the complete space ℝ but is not open.",
      3: "ℚ is countable, but cl ℚ = ℝ, so ℚ is not nowhere dense. (Each single point of ℝ is nowhere dense, but a countable union of them need not be.)"
    }
  },

  /* ---------------------------------------------------------------- Q11-25 Easy–Intermediate */
  {
    id: 11, topic: "F", sub: "Cofinite topology: closed sets", level: 2,
    q: "In ℤ with the cofinite topology, which of the following sets is <b>closed</b>?",
    o: ["ℕ = {1, 2, 3, …}", "the set of even integers", "{1, 2, 3}", "ℤ \\ {0}"],
    a: 2,
    concept: "In the cofinite topology the closed sets are exactly the finite sets and the whole space.",
    why: "{1, 2, 3} is finite, so it is closed (its complement ℤ \\ {1, 2, 3} has finite complement, hence is open).",
    wrong: {
      0: "ℕ is infinite and not all of ℤ, so it is not closed.",
      1: "Infinite and not all of ℤ, so not closed (and not open either: its complement is also infinite).",
      3: "ℤ \\ {0} is OPEN (its complement {0} is finite), but it is not closed: it is infinite and ≠ ℤ."
    }
  },
  {
    id: 12, topic: "F", sub: "Closure in the cofinite topology", level: 2,
    q: "In ℝ with the cofinite topology, the closure of ℕ = {1, 2, 3, …} is",
    o: ["ℝ", "ℕ", "ℕ ∪ {0}", "[1, ∞)"],
    a: 0,
    concept: "The closure of A is the smallest closed set containing A. In the cofinite topology the closed sets are the finite sets and ℝ. Consequence: every INFINITE subset is dense.",
    why: "ℕ is infinite, so no finite set contains it. The only closed set containing ℕ is ℝ, so cl ℕ = ℝ.",
    wrong: {
      1: "ℕ is infinite and ≠ ℝ, so it is not closed and cannot be its own closure.",
      2: "This set is also infinite and ≠ ℝ, so it is not closed in the cofinite topology.",
      3: "[1, ∞) is closed in the USUAL topology, but in the cofinite topology it is infinite and ≠ ℝ, so it is not closed. Do not mix up the two topologies."
    }
  },
  {
    id: 13, topic: "F", sub: "Cofinite topology: separation", level: 2,
    q: "ℝ with the cofinite topology is",
    o: ["Hausdorff", "T<sub>1</sub> (every singleton is closed) but not Hausdorff", "not T<sub>1</sub>", "metrizable"],
    a: 1,
    concept: "T₁: singletons are closed. Hausdorff: distinct points have disjoint open neighbourhoods. Every metric space is Hausdorff.",
    why: "Singletons are finite, hence closed: T₁. But any two non-empty open sets meet (see the steps), so two points can never be separated: not Hausdorff.",
    steps: ["{x} is finite ⇒ closed ⇒ the space is T₁.",
            "Take non-empty open sets U, V. Their complements are finite.",
            "ℝ \\ (U ∩ V) = (ℝ \\ U) ∪ (ℝ \\ V) is finite; since ℝ is infinite, U ∩ V ≠ ∅.",
            "So distinct points have no disjoint neighbourhoods: not Hausdorff."],
    wrong: {
      0: "Any two non-empty open sets intersect (step 3), so points cannot be separated.",
      2: "Every singleton {x} is finite, hence closed, so the space IS T₁.",
      3: "Every metric space is Hausdorff; this space is not, so no metric produces this topology."
    }
  },
  {
    id: 14, topic: "C", sub: "Complete + bounded ≠ compact", level: 2,
    q: "Let ℕ carry the discrete metric (d(m, n) = 1 for m ≠ n). Which statement is correct?",
    o: ["ℕ is compact", "ℕ is not complete", "ℕ is totally bounded", "ℕ is complete and bounded, but not compact"],
    a: 3,
    concept: "In ℝⁿ: closed + bounded ⇔ compact. In a general metric space: compact ⇔ complete + TOTALLY bounded. Bounded is not enough (Paper 1, Q41).",
    why: "Complete: if d(xₘ, xₙ) &lt; 1 then xₘ = xₙ, so a Cauchy sequence is eventually constant and converges. Bounded: every distance is ≤ 1. Not compact: the open cover by the balls B(n, ½) = {n} has no finite subcover.",
    wrong: {
      0: "The cover {{n} : n ∈ ℕ} by open balls of radius ½ has no finite subcover (each set covers one point).",
      1: "Cauchy sequences are eventually constant (distances are 0 or 1), so they converge: ℕ is complete.",
      2: "Balls of radius ½ are single points, so infinitely many are needed: not totally bounded."
    }
  },
  {
    id: 15, topic: "C", sub: "Compactness in ℓ²", level: 2,
    q: "In ℓ² (square-summable real sequences, ‖x‖ = (Σ x<sub>k</sub>²)<sup>1/2</sup>) let e<sub>n</sub> = (0, …, 0, 1, 0, …), with 1 in the n-th place. The sequence (e<sub>n</sub>)",
    o: ["converges to 0", "is a Cauchy sequence", "is bounded but has no convergent subsequence", "is unbounded"],
    a: 2,
    concept: "In infinite-dimensional spaces closed + bounded does not give compactness. The unit vectors are the standard counterexample (Paper 1, Q46).",
    why: "‖eₙ‖ = 1 for all n (bounded). For n ≠ m, ‖eₙ − eₘ‖ = √(1² + 1²) = √2, so no subsequence is Cauchy, hence no subsequence converges.",
    steps: ["‖eₙ‖ = 1 ⇒ the sequence is bounded.",
            "eₙ − eₘ has one entry 1 and one entry −1, so ‖eₙ − eₘ‖ = √2 for n ≠ m.",
            "A convergent subsequence would be Cauchy, but its terms stay √2 apart.",
            "So the closed unit ball of ℓ² is closed and bounded but not compact."],
    wrong: {
      0: "‖eₙ − 0‖ = 1 for every n, which does not tend to 0.",
      1: "The terms are always √2 apart, so the sequence is not Cauchy.",
      3: "Every eₙ has norm 1, so the sequence lies in the unit ball: it is bounded."
    }
  },
  {
    id: 16, topic: "E", sub: "Non-homeomorphic subsets of ℝ", level: 2,
    q: "Which pair of subsets of ℝ (usual metric) is <b>NOT</b> homeomorphic?",
    o: ["[0, 1) and (0, 1)", "(0, 1) and (1, ∞)", "[0, 1] and [2, 5]", "(0, 1) and ℝ"],
    a: 0,
    concept: "To show two spaces are NOT homeomorphic, find a topological property that one has and the other lacks. A useful test: does removing one point disconnect the space? (Paper 1, Q36.)",
    why: "Removing 0 from [0, 1) leaves (0, 1), which is connected. But removing ANY point c from (0, 1) leaves (0, c) ∪ (c, 1), which is disconnected. A homeomorphism h would make [0, 1) \\ {0} ≅ (0, 1) \\ {h(0)} – connected ≅ disconnected, impossible.",
    steps: ["[0, 1) \\ {0} = (0, 1) is connected.",
            "For every c ∈ (0, 1), (0, 1) \\ {c} = (0, c) ∪ (c, 1) is disconnected.",
            "A homeomorphism h : [0, 1) → (0, 1) restricts to a homeomorphism [0, 1) \\ {0} → (0, 1) \\ {h(0)}.",
            "Connected ≅ disconnected is impossible, so no such h exists."],
    wrong: {
      1: "x ↦ 1/x is a continuous bijection of (0, 1) onto (1, ∞) with continuous inverse y ↦ 1/y.",
      2: "x ↦ 2 + 3x is a homeomorphism of [0, 1] onto [2, 5] (inverse y ↦ (y − 2)/3).",
      3: "x ↦ tan(π(x − ½)) is a homeomorphism of (0, 1) onto ℝ."
    }
  },
  {
    id: 17, topic: "E", sub: "Explicit homeomorphism onto ℝ", level: 2,
    q: "Which function is a homeomorphism of (−1, 1) onto ℝ (usual metrics)?",
    o: ["f(x) = x²", "f(x) = 1/x", "f(x) = sin(πx/2)", "f(x) = x/(1 − |x|)"],
    a: 3,
    concept: "Check three things: f is a bijection onto the target, f is continuous, and f⁻¹ is continuous.",
    why: "f is continuous on (−1, 1) since 1 − |x| > 0 there. It is strictly increasing, f(x) → +∞ as x → 1⁻ and f(x) → −∞ as x → −1⁺, so it maps onto ℝ. Its inverse g(y) = y/(1 + |y|) is continuous.",
    steps: ["For 0 ≤ x &lt; 1: f(x) = x/(1 − x), increasing from 0 to +∞.",
            "For −1 &lt; x ≤ 0: f(x) = x/(1 + x), increasing from −∞ to 0.",
            "Solving y = f(x) gives x = y/(1 + |y|), a continuous function of y. So f is a homeomorphism."],
    wrong: {
      0: "Not one-one (f(−½) = f(½)), and its values lie in [0, 1), not all of ℝ.",
      1: "Not defined at x = 0 ∈ (−1, 1).",
      2: "Its values lie in (−1, 1), so it is not onto ℝ (it is a homeomorphism of (−1, 1) onto itself)."
    }
  },
  {
    id: 18, topic: "G", sub: "Continuous but not open", level: 2,
    q: "The map f : ℝ → ℝ, f(x) = x² (usual topology on both sides) is",
    o: ["continuous and open", "continuous but not open", "open but not continuous", "neither continuous nor open"],
    a: 1,
    concept: "Continuous: f⁻¹(open) is open. Open map: f(open) is open. Check the two properties separately.",
    why: "f is a polynomial, hence continuous. But f((−1, 1)) = [0, 1), which is not open in ℝ (no interval around 0 lies inside it). So f is not an open map.",
    wrong: {
      0: "The open set (−1, 1) is mapped onto [0, 1), which is not open.",
      2: "Reversed: f is continuous (a polynomial) and not open.",
      3: "f is continuous: the pre-image of an open set under a polynomial is open."
    }
  },
  {
    id: 19, topic: "G", sub: "Open but not continuous", level: 2,
    q: "Let X = {a, b} and let f : X → X be the identity map, where the domain has the <b>indiscrete</b> topology {∅, X} and the codomain has the <b>discrete</b> topology. Then f is",
    o: ["continuous and open", "continuous but not open", "open but not continuous", "a homeomorphism"],
    a: 2,
    concept: "Open map: images of open sets are open. Continuous: pre-images of open sets are open. A map can be open without being continuous.",
    why: "Open: the only open sets of the domain are ∅ and X, and their images ∅ and X are open in the discrete codomain. Not continuous: {a} is open in the codomain, but f⁻¹({a}) = {a} is not open in the indiscrete domain.",
    wrong: {
      0: "f⁻¹({a}) = {a} is not open in the domain, so f is not continuous.",
      1: "Reversed: f IS open and is NOT continuous.",
      3: "A homeomorphism must be continuous, and f is not."
    }
  },
  {
    id: 20, topic: "G", sub: "Continuity on a finite space", level: 2,
    q: "Let X = {1, 2, 3} with τ = {∅, {1}, {1, 2}, X}, and let f : (X, τ) → (X, τ) be f(1) = 2, f(2) = 1, f(3) = 3. Which statement is correct?",
    o: ["f is not continuous, because f<sup>−1</sup>({1}) = {2} is not open",
        "f is continuous",
        "f is not continuous, because f<sup>−1</sup>({1, 2}) is not open",
        "f is a homeomorphism"],
    a: 0,
    concept: "On a finite space, check continuity by computing the pre-image of EVERY open set of the codomain (Paper 1, Q38).",
    why: "{1} is open in the codomain and f⁻¹({1}) = {2} (only 2 is sent to 1). {2} ∉ τ, so f is not continuous.",
    steps: ["Open sets of the codomain: ∅, {1}, {1, 2}, X.",
            "f⁻¹(∅) = ∅ ✓ and f⁻¹(X) = X ✓.",
            "f⁻¹({1}) = {2} ✗ (not in τ).",
            "f⁻¹({1, 2}) = {1, 2} ✓. One failure is enough: f is not continuous."],
    wrong: {
      1: "The pre-image of the open set {1} is {2}, which is not open.",
      2: "f⁻¹({1, 2}) = {1, 2}, which IS open; the failure is at {1}.",
      3: "A homeomorphism must be continuous, and f is not."
    }
  },
  {
    id: 21, topic: "F", sub: "Lower-limit topology vs usual topology", level: 2,
    q: "Compare ℝ<sub>ℓ</sub> (lower-limit topology, base [a, b)) with the usual topology on ℝ. Which statement is true?",
    o: ["[0, 1) is closed but not open in ℝ<sub>ℓ</sub>",
        "ℝ<sub>ℓ</sub> has fewer open sets than the usual topology",
        "(0, 1] is open in ℝ<sub>ℓ</sub>",
        "every open set of the usual topology is also open in ℝ<sub>ℓ</sub>"],
    a: 3,
    concept: "ℝ_ℓ is FINER (has more open sets) than the usual topology: every (a, b) is a union of half-open intervals, while [a, b) is not open in the usual topology (Paper 1, Q48).",
    why: "(a, b) = ⋃ [a + 1/n, b) (over the n with a + 1/n &lt; b) is a union of basic open sets. Every usual open set is a union of open intervals, so it is open in ℝ<sub>ℓ</sub>.",
    wrong: {
      0: "[0, 1) is a basic open set, so it IS open. It is also closed, since its complement (−∞, 0) ∪ [1, ∞) = ⋃[−n, 0) ∪ ⋃[1, n) is open. So [0, 1) is clopen.",
      1: "It has MORE open sets: every usual open set is open in ℝ<sub>ℓ</sub>, and [0, 1) is open in ℝ<sub>ℓ</sub> but not in the usual topology.",
      2: "No interval [1, 1 + ε) fits inside (0, 1], so (0, 1] is not open."
    }
  },
  {
    id: 22, topic: "B", sub: "Complete subspaces of ℝ", level: 2,
    q: "Which subset of ℝ, with the usual metric, is a <b>complete</b> metric space?",
    o: ["(0, 1]", "ℤ", "{1/n : n ∈ ℕ}", "ℚ ∩ [0, 1]"],
    a: 1,
    concept: "A subspace of a complete metric space is complete ⇔ it is closed. ℝ is complete, so look for the set that is closed in ℝ.",
    why: "ℤ is closed in ℝ (its complement is the union of the open intervals (n, n + 1)). Directly: a Cauchy sequence of integers eventually has terms less than 1 apart, so it is eventually constant and converges in ℤ.",
    wrong: {
      0: "(1/n) is Cauchy in (0, 1], but its limit 0 is not in the set.",
      2: "(1/n) is Cauchy but converges to 0, which is not in the set.",
      3: "Rationals approaching 1/√2 form a Cauchy sequence with no limit in ℚ ∩ [0, 1]."
    }
  },
  {
    id: 23, topic: "B", sub: "Consequences of Baire's theorem", level: 2,
    q: "Which of the following is a consequence of the <b>Baire category theorem</b>?",
    o: ["ℝ is uncountable, since a non-empty complete metric space without isolated points is not a countable union of singletons",
        "ℚ is dense in ℝ",
        "every bounded sequence in ℝ has a convergent subsequence",
        "ℝ is connected"],
    a: 0,
    concept: "Baire: a non-empty complete metric space is not a countable union of nowhere dense sets.",
    why: "In ℝ each singleton {x} is closed with empty interior, i.e. nowhere dense. If ℝ were countable, ℝ = ⋃{xₙ} would be a countable union of nowhere dense sets, contradicting Baire. So ℝ is uncountable.",
    wrong: {
      1: "Density of ℚ comes from the Archimedean property (there is a rational between any two reals), not from Baire.",
      2: "This is the Bolzano–Weierstrass theorem (from the least-upper-bound property), not Baire.",
      3: "Connectedness of ℝ comes from the least-upper-bound property (the connected subsets of ℝ are the intervals)."
    }
  },
  {
    id: 24, topic: "C", sub: "Compact sets in a discrete space", level: 2,
    q: "Let X be a set with the discrete metric. A subset A of X is compact if and only if",
    o: ["A is closed and bounded", "A is countable", "A is finite", "A is closed"],
    a: 2,
    concept: "In the discrete metric every singleton {x} = B(x, ½) is open, and every subset is both open and closed.",
    why: "If A is infinite, the cover {{a} : a ∈ A} of A by open sets has no finite subcover. If A is finite, every open cover has a finite subcover. So compact ⇔ finite.",
    wrong: {
      0: "Every subset is closed and bounded (all distances are ≤ 1), but infinite subsets are not compact.",
      1: "ℕ with the discrete metric is countable but not compact: the cover by singletons has no finite subcover.",
      3: "Every subset of a discrete space is closed, but only the finite ones are compact."
    }
  },
  {
    id: 25, topic: "A", sub: "Nowhere dense subsets of ℝ", level: 2,
    q: "Which of the following subsets of ℝ (usual metric) is <b>nowhere dense</b>?",
    o: ["ℚ ∩ [0, 1]", "(0, 1)", "ℝ \\ ℚ", "{1/n : n ∈ ℕ}"],
    a: 3,
    concept: "A is nowhere dense ⇔ int(Ā) = ∅. Method: first find the closure, then check whether it contains an open interval.",
    why: "cl{1/n : n ∈ ℕ} = {1/n : n ∈ ℕ} ∪ {0}. This set is countable, so it contains no interval: its interior is empty. Hence {1/n} is nowhere dense.",
    wrong: {
      0: "Its closure is [0, 1], whose interior (0, 1) is non-empty.",
      1: "It is open and non-empty, so its closure has non-empty interior.",
      2: "The irrationals are dense: their closure is ℝ, whose interior is ℝ."
    }
  },

  /* ---------------------------------------------------------------- Q26-40 Intermediate–Difficult */
  {
    id: 26, topic: "C", sub: "Characterisations of compact metric spaces", level: 3,
    q: "For a metric space X, which ONE of the following conditions, on its own, guarantees that X is compact?",
    o: ["X is complete and bounded",
        "every sequence in X has a subsequence converging to a point of X",
        "X is totally bounded",
        "X is closed and bounded as a subset of itself"],
    a: 1,
    concept: "For metric spaces: compact ⇔ sequentially compact ⇔ every infinite subset has a limit point in X ⇔ complete and TOTALLY bounded.",
    why: "This is sequential compactness, which is equivalent to compactness for metric spaces.",
    wrong: {
      0: "ℕ with the discrete metric is complete and bounded but not compact (Q14). 'Bounded' must be strengthened to 'totally bounded'.",
      2: "(0, 1) is totally bounded but not compact (it is not complete).",
      3: "Every space is closed in itself, so this only says 'bounded'. ℕ with the discrete metric is again a counterexample."
    }
  },
  {
    id: 27, topic: "C", sub: "Bounded vs totally bounded", level: 3,
    q: "Which of the following metric spaces is <b>bounded but not totally bounded</b>?",
    o: ["ℝ with d(x, y) = min{|x − y|, 1}", "(0, 1) with the usual metric", "[0, 1] with the usual metric", "ℚ ∩ [0, 1] with the usual metric"],
    a: 0,
    concept: "Bounded: contained in ONE ball. Totally bounded: covered by finitely many ε-balls for EVERY ε > 0. For subsets of ℝⁿ with the usual metric the two notions agree, so the example must use another metric.",
    why: "d ≤ 1, so the space is bounded. For ε = ½, a d-ball of radius ½ is an ordinary interval (x − ½, x + ½) of length 1, and finitely many of these cannot cover ℝ. So it is not totally bounded.",
    wrong: {
      1: "(0, 1) is totally bounded: for any ε > 0, finitely many intervals of length 2ε cover it.",
      2: "[0, 1] is compact, hence totally bounded.",
      3: "A subset of the totally bounded space [0, 1] is totally bounded."
    }
  },
  {
    id: 28, topic: "C", sub: "Compactness in the cofinite topology", level: 3,
    q: "Let X be an infinite set with the cofinite topology. Which statement is true?",
    o: ["only the finite subsets of X are compact",
        "X is compact, but its infinite proper subsets are not",
        "every subset of X is compact",
        "no infinite subset of X is compact"],
    a: 2,
    concept: "Compact: every open cover has a finite subcover. In the cofinite topology a single non-empty open set already covers all but finitely many points.",
    why: "Let A ⊆ X and let 𝒰 be a cover of A by open sets. If A = ∅ there is nothing to do. Otherwise pick U₀ ∈ 𝒰 meeting A. Since X \\ U₀ is finite, only finitely many points a₁, …, aₖ of A lie outside U₀; choose Uᵢ ∈ 𝒰 containing aᵢ. Then U₀, U₁, …, Uₖ cover A.",
    steps: ["Pick one non-empty member U₀ of the cover.",
            "U₀ misses only finitely many points (its complement is finite).",
            "Cover each of those points with one more member of the cover.",
            "Finitely many sets now cover A, so A is compact."],
    wrong: {
      0: "Infinite subsets are compact too (argument above). That is why ℝ with the cofinite topology is compact (Paper 1, Q46).",
      1: "The argument works for every subset, including infinite proper ones such as ℕ ⊂ ℝ.",
      3: "X itself is infinite and compact."
    }
  },
  {
    id: 29, topic: "D", sub: "Connectedness in the cofinite topology", level: 3,
    q: "An infinite set X with the cofinite topology is",
    o: ["disconnected, since every singleton is closed", "connected only when X is countable", "totally disconnected", "connected"],
    a: 3,
    concept: "X is disconnected ⇔ X = U ∪ V with U, V open, non-empty and disjoint.",
    why: "If U and V are non-empty open sets, their complements are finite, so U ∩ V has finite complement and is non-empty (X is infinite). Two non-empty open sets are never disjoint, so X cannot be split: X is connected.",
    wrong: {
      0: "Closed singletons do not disconnect a space ([0, 1] has closed singletons and is connected). A separation needs two disjoint non-empty OPEN sets, and they do not exist here.",
      1: "The argument never uses countability; ℝ with the cofinite topology is connected too.",
      2: "X itself is a connected set with more than one point, so X is not totally disconnected."
    }
  },
  {
    id: 30, topic: "G", sub: "Continuity into the cofinite topology", level: 3,
    q: "Consider functions f : ℝ → ℝ where the domain has the usual topology and the codomain has the <b>cofinite</b> topology. Which statement is correct?",
    o: ["only constant functions are continuous",
        "every function that is continuous for the usual topologies is also continuous here",
        "f(x) = x is not continuous",
        "f is continuous if and only if f is a bijection"],
    a: 1,
    concept: "Continuity can be checked with closed sets: f is continuous ⇔ f⁻¹(F) is closed for every closed F. The closed sets of the cofinite codomain are the finite sets and ℝ.",
    why: "Let f be continuous for the usual topologies. For a finite F = {y₁, …, yₖ}, f⁻¹(F) = f⁻¹{y₁} ∪ … ∪ f⁻¹{yₖ} is a finite union of closed sets (points are closed in ℝ), hence closed; and f⁻¹(ℝ) = ℝ. So f is continuous into the cofinite topology. (The cofinite topology is coarser than the usual one.)",
    wrong: {
      0: "f(x) = x, f(x) = x² and many others are continuous (see the argument).",
      2: "The identity is continuous: every cofinite-open set (ℝ minus finitely many points) is open in the usual topology.",
      3: "x ↦ x² is not a bijection, yet it is continuous by the argument."
    }
  },
  {
    id: 31, topic: "G", sub: "Closure criterion for continuity", level: 3,
    q: "Let f : X → Y be a map between topological spaces. f is continuous if and only if, for every subset A of X,",
    o: ["f(Ā) ⊆ cl(f(A))", "cl(f(A)) ⊆ f(Ā)", "f(int A) ⊆ int(f(A))", "f(Ā) = cl(f(A))"],
    a: 0,
    concept: "Equivalent forms of continuity (Paper 1, Q39): (1) pre-images of open sets are open; (2) pre-images of closed sets are closed; (3) f(Ā) ⊆ cl f(A) for every A; (4) pre-images of basic (or subbasic) open sets are open.",
    why: "This is the closure criterion: a continuous map sends points of the closure of A into the closure of f(A) – limits go to limits.",
    wrong: {
      1: "Fails for continuous maps: for f(x) = eˣ on ℝ and A = ℝ, cl f(A) = [0, ∞) but f(Ā) = (0, ∞).",
      2: "This describes OPEN maps, not continuity. For the continuous map x² and A = (−1, 1): f(int A) = [0, 1) but int f(A) = (0, 1).",
      3: "Equality fails for continuous maps: with f = eˣ and A = ℝ, f(Ā) = (0, ∞) ≠ [0, ∞) = cl f(A)."
    }
  },
  {
    id: 32, topic: "G", sub: "Counting continuous maps on a finite space", level: 3,
    q: "Let X = {a, b} with the Sierpiński topology τ = {∅, {a}, X}. How many functions f : X → X are continuous (τ on both sides)?",
    o: ["1", "2", "3", "4"],
    a: 2,
    concept: "f is continuous ⇔ f⁻¹(V) ∈ τ for every V ∈ τ. Here it is enough to check that f⁻¹({a}) is one of ∅, {a}, X.",
    why: "There are 2² = 4 functions; only the swap fails, so 3 are continuous.",
    steps: ["Constant a: f⁻¹({a}) = X ✓.",
            "Constant b: f⁻¹({a}) = ∅ ✓.",
            "Identity: f⁻¹({a}) = {a} ✓.",
            "Swap (a ↦ b, b ↦ a): f⁻¹({a}) = {b} ✗. Total: 3."],
    wrong: {
      0: "Undercount: both constant maps and the identity are continuous.",
      1: "Undercount: besides the two constant maps, the identity is continuous.",
      3: "The swap map is not continuous: f⁻¹({a}) = {b} ∉ τ."
    }
  },
  {
    id: 33, topic: "E", sub: "Which properties are topological", level: 3,
    q: "Which of the following is <b>NOT</b> a topological property (it can be lost under a homeomorphism)?",
    o: ["compactness", "connectedness", "separability", "boundedness"],
    a: 3,
    concept: "Topological properties depend only on the open sets. Metric properties such as boundedness and completeness are not topological (Paper 1, Q43).",
    why: "ℝ and (0, 1) are homeomorphic (for example via x ↦ 1/(1 + e⁻ˣ)), but (0, 1) is bounded and ℝ is not.",
    wrong: {
      0: "Compactness is defined through open covers, and a homeomorphism matches open sets with open sets, so it is preserved.",
      1: "Connectedness is defined through open sets, so it is preserved (even every continuous image of a connected space is connected).",
      2: "If D is countable and dense in X and h : X → Y is a homeomorphism, then h(D) is countable and dense in Y."
    }
  },
  {
    id: 34, topic: "B", sub: "Completeness depends on the metric", level: 3,
    q: "On ℝ define d(x, y) = |arctan x − arctan y|. Which statement is true?",
    o: ["d is not a metric on ℝ",
        "d is a metric giving the usual topology, but (ℝ, d) is not complete",
        "(ℝ, d) is complete because (ℝ, |x − y|) is complete",
        "d gives the discrete topology"],
    a: 1,
    concept: "Two metrics can give the same open sets (the same topology) and still differ in completeness, because completeness is not a topological property (Paper 1, Q43).",
    why: "arctan is one-one, so d is a metric. arctan is a homeomorphism of ℝ onto (−π/2, π/2), so d gives the usual topology. The sequence xₙ = n is d-Cauchy (arctan n → π/2), but no x ∈ ℝ has arctan x = π/2, so it has no d-limit. Not complete.",
    steps: ["Metric: d(x, y) = 0 ⇒ arctan x = arctan y ⇒ x = y; symmetry and the triangle inequality come from |·|.",
            "Same topology: arctan : ℝ → (−π/2, π/2) is a homeomorphism.",
            "xₙ = n: d(n, m) = |arctan n − arctan m| → 0, so (n) is d-Cauchy.",
            "A d-limit x would need arctan x = π/2 – impossible. So (ℝ, d) is not complete."],
    wrong: {
      0: "All three axioms hold because arctan is one-one (step 1).",
      2: "Completeness depends on the metric, not only on the set or the topology: (n) is d-Cauchy with no limit.",
      3: "Every d-ball around x contains points other than x, so singletons are not open; the topology is the usual one."
    }
  },
  {
    id: 35, topic: "B", sub: "Baire: closed cover of a complete space", level: 3,
    q: "Let X be a non-empty complete metric space with X = F<sub>1</sub> ∪ F<sub>2</sub> ∪ F<sub>3</sub> ∪ …, where every F<sub>n</sub> is closed. By Baire's theorem,",
    o: ["at least one F<sub>n</sub> has non-empty interior", "every F<sub>n</sub> has non-empty interior", "every F<sub>n</sub> is nowhere dense", "some F<sub>n</sub> equals X"],
    a: 0,
    concept: "For a CLOSED set, nowhere dense ⇔ empty interior. Baire: a non-empty complete metric space is not a countable union of nowhere dense sets.",
    why: "If every Fₙ had empty interior, each would be nowhere dense (being closed), and X would be a countable union of nowhere dense sets – contradicting Baire. So some Fₙ contains an open ball.",
    wrong: {
      1: "Only ONE is guaranteed: ℝ = [0, ∞) ∪ (−∞, 0] ∪ {5} ∪ {5} ∪ …, and {5} has empty interior.",
      2: "That is exactly what Baire's theorem forbids.",
      3: "ℝ = ⋃ [−n, n] with every [−n, n] closed, but none of them equals ℝ."
    }
  },
  {
    id: 36, topic: "B", sub: "Complete sequence spaces", level: 3,
    q: "Which of the following metric spaces is <b>complete</b>?",
    o: ["c<sub>00</sub> (real sequences with only finitely many non-zero terms) with d(x, y) = sup<sub>k</sub> |x<sub>k</sub> − y<sub>k</sub>|",
        "C[0, 1] with d(f, g) = ∫<sub>0</sub><sup>1</sup> |f(t) − g(t)| dt",
        "ℚ with the usual metric",
        "c<sub>0</sub> (real sequences converging to 0) with d(x, y) = sup<sub>k</sub> |x<sub>k</sub> − y<sub>k</sub>|"],
    a: 3,
    concept: "A closed subspace of a complete space is complete. ℓ<sup>∞</sup> (bounded sequences with the sup metric) is complete, and c₀ is a closed subset of it.",
    why: "Suppose x⁽ⁿ⁾ ∈ c₀ and x⁽ⁿ⁾ → x in the sup metric. Given ε > 0, choose n with sup |x − x⁽ⁿ⁾| &lt; ε/2 and then K with |x⁽ⁿ⁾ₖ| &lt; ε/2 for k ≥ K. Then |xₖ| &lt; ε for k ≥ K, so x ∈ c₀. Thus c₀ is closed in ℓ<sup>∞</sup>, hence complete.",
    wrong: {
      0: "x⁽ⁿ⁾ = (1, ½, …, 1/n, 0, 0, …) is Cauchy (for m > n the sup distance is 1/(n + 1)), but its limit (1/k) has infinitely many non-zero terms, so it is not in c₀₀.",
      1: "Not complete (Paper 1, Q40): continuous ramps can converge in this integral metric to a step function, which is not continuous.",
      2: "Rational approximations of √2 form a Cauchy sequence with no limit in ℚ."
    }
  },
  {
    id: 37, topic: "E", sub: "Continuous bijection that is not a homeomorphism", level: 3,
    q: "Let S¹ = {(x, y) : x² + y² = 1} and f : [0, 2π) → S¹, f(t) = (cos t, sin t). Then",
    o: ["f is a homeomorphism", "f is not continuous", "f is a continuous bijection, but f<sup>−1</sup> is not continuous", "f is not onto S¹"],
    a: 2,
    concept: "A continuous bijection is a homeomorphism only if its inverse is continuous. This is automatic when the DOMAIN is compact and the codomain is Hausdorff – but [0, 2π) is not compact.",
    why: "f is continuous and bijective. But points f(t) with t close to 2π approach (1, 0) = f(0), while their pre-images t approach 2π, not 0. So f⁻¹ is not continuous at (1, 0). (Also, S¹ is compact and [0, 2π) is not, so they are not homeomorphic at all.)",
    wrong: {
      0: "The inverse is discontinuous at (1, 0); moreover S¹ is compact while [0, 2π) is not.",
      1: "cos and sin are continuous, so f is continuous.",
      3: "Every point of the circle is (cos t, sin t) for exactly one t ∈ [0, 2π)."
    }
  },
  {
    id: 38, topic: "G", sub: "Continuity via a subbase", level: 3,
    q: "Let X be a topological space and f : X → ℝ (usual topology). Then f is continuous if and only if",
    o: ["f<sup>−1</sup>((a, ∞)) is open in X for every a ∈ ℝ",
        "f<sup>−1</sup>((a, ∞)) and f<sup>−1</sup>((−∞, b)) are open in X for all a, b ∈ ℝ",
        "f<sup>−1</sup>([a, b]) is open in X for all a &lt; b",
        "f({x}) is open in ℝ for every x ∈ X"],
    a: 1,
    concept: "If 𝒮 is a subbase of Y, then f : X → Y is continuous ⇔ f⁻¹(S) is open for every S ∈ 𝒮. The open rays (a, ∞) and (−∞, b) form a subbase of the usual topology of ℝ, because (a, b) = (a, ∞) ∩ (−∞, b).",
    why: "Pre-images respect unions and finite intersections: f⁻¹((a, b)) = f⁻¹((a, ∞)) ∩ f⁻¹((−∞, b)) is open, and every open set of ℝ is a union of intervals (a, b), so its pre-image is open.",
    wrong: {
      0: "Half of the subbase is not enough. With f = 1 on (0, ∞) and f = 0 elsewhere (domain ℝ, usual topology), every f⁻¹((a, ∞)) is ℝ, (0, ∞) or ∅ – all open – but f is not continuous at 0.",
      2: "A continuous map pulls closed intervals back to CLOSED sets, not open ones: for the identity of ℝ, f⁻¹([0, 1]) = [0, 1] is not open.",
      3: "f({x}) is a single point, which is never open in ℝ; this has nothing to do with continuity."
    }
  },
  {
    id: 39, topic: "F", sub: "Testing whether a family is a base", level: 3,
    q: "Let X = {a, b, c}. Which of the following collections is a <b>base</b> for some topology on X?",
    o: ["{ {a}, {a, b}, {a, c} }", "{ {a, b}, {b, c} }", "{ {a}, {b} }", "{ {a, b}, {a, c} }"],
    a: 0,
    concept: "ℬ is a base for some topology on X ⇔ (1) the members of ℬ cover X, and (2) whenever x ∈ B₁ ∩ B₂ (B₁, B₂ ∈ ℬ) there is B₃ ∈ ℬ with x ∈ B₃ ⊆ B₁ ∩ B₂.",
    why: "Cover: {a, b} ∪ {a, c} = X. Intersections: {a} ∩ {a, b} = {a} ∩ {a, c} = {a, b} ∩ {a, c} = {a}, which is a member. Both conditions hold. (The topology generated is {∅, {a}, {a, b}, {a, c}, X}.)",
    wrong: {
      1: "{a, b} ∩ {b, c} = {b}, but no member contains b and lies inside {b}. (This family is a SUBBASE, as in Paper 1, Q37.)",
      2: "The point c is not covered.",
      3: "{a, b} ∩ {a, c} = {a}, and no member contains a and lies inside {a}."
    }
  },
  {
    id: 40, topic: "B", sub: "Incomplete function spaces", level: 3,
    q: "Let P be the set of all polynomial functions on [0, 1], with d(p, q) = sup<sub>t∈[0, 1]</sub> |p(t) − q(t)|. Which statement is true?",
    o: ["P is complete",
        "P is compact",
        "P is not complete: the Taylor polynomials p<sub>n</sub>(t) = Σ<sub>k=0</sub><sup>n</sup> t<sup>k</sup>/k! form a Cauchy sequence with no limit in P",
        "P is not complete, because d is not a metric on P"],
    a: 2,
    concept: "C[0, 1] with the sup metric is complete (a uniform limit of continuous functions is continuous). A subspace is complete only if it is closed – and P is not closed in C[0, 1].",
    why: "pₙ → eᵗ uniformly on [0, 1], so (pₙ) is Cauchy for d. Its limit in C[0, 1] is eᵗ (limits are unique), and eᵗ is not a polynomial (all its derivatives are eᵗ ≠ 0, while a polynomial's high derivatives vanish). So (pₙ) has no limit in P.",
    steps: ["Taylor's theorem: sup |eᵗ − pₙ(t)| ≤ e/(n + 1)! → 0.",
            "So (pₙ) is Cauchy for d.",
            "Its only possible limit is eᵗ, which is not a polynomial.",
            "Therefore P is not complete."],
    wrong: {
      0: "The Taylor polynomials of eᵗ are d-Cauchy but have no polynomial limit.",
      1: "Compact metric spaces are complete, and P is not complete. (P is not even bounded: the constant polynomials n are at distance n from 0.)",
      3: "d is a metric on P: it is the sup metric of C[0, 1] restricted to P."
    }
  },

  /* ---------------------------------------------------------------- Q41-50 Advanced */
  {
    id: 41, topic: "C", sub: "Complete and bounded but not compact", level: 4,
    q: "Which of the following metric spaces is complete and bounded but <b>NOT</b> compact?",
    o: ["[0, 1] with the usual metric",
        "(0, 1) with the usual metric",
        "{0} ∪ {1/n : n ∈ ℕ} with the usual metric",
        "the closed unit ball {x ∈ ℓ² : ‖x‖ ≤ 1} of ℓ²"],
    a: 3,
    concept: "Compact ⇔ complete + TOTALLY bounded. In infinite dimensions a closed, bounded set can be complete without being totally bounded.",
    why: "The ball is closed in the complete space ℓ², so it is complete, and it is bounded. But it contains the unit vectors eₙ with ‖eₙ − eₘ‖ = √2 (Q15): no subsequence converges, so it is not compact. (It is not totally bounded either: a ball of radius ½ contains at most one eₙ.)",
    wrong: {
      0: "Compact by Heine–Borel.",
      1: "Not complete ((1/n) has no limit in (0, 1)), and not compact.",
      2: "Closed and bounded in ℝ, hence compact (every sequence in it has a subsequence converging to 0 or an eventually constant subsequence)."
    }
  },
  {
    id: 42, topic: "B", sub: "Spaces with no complete metric (Baire)", level: 4,
    q: "Each set below carries the topology it inherits from ℝ. Which one <b>cannot</b> be given ANY complete metric that produces this topology?",
    o: ["(0, 1)", "ℚ", "(0, 1) ∪ (2, 3)", "ℤ"],
    a: 1,
    concept: "Baire's theorem is a TOPOLOGICAL obstruction: if some complete metric gives the topology of X, then X is not a countable union of nowhere dense sets.",
    why: "ℚ = ⋃<sub>q∈ℚ</sub> {q} is a countable union of singletons. Each {q} is closed in ℚ and has empty interior in ℚ (every interval around q contains other rationals), so it is nowhere dense – and this depends only on the topology. A complete metric giving ℚ's topology would therefore contradict Baire.",
    steps: ["Suppose ρ is a complete metric on ℚ giving its usual topology.",
            "Nowhere density depends only on the open sets, so each {q} is still nowhere dense for ρ.",
            "ℚ is then a countable union of nowhere dense sets, contradicting Baire.",
            "So no such ρ exists."],
    wrong: {
      0: "(0, 1) ≅ ℝ via a homeomorphism h; ρ(x, y) = |h(x) − h(y)| is a complete metric giving the usual topology of (0, 1).",
      2: "It is homeomorphic to two parallel lines ℝ × {0, 1} in ℝ² (send each interval onto one line by a tan-type map). That is a closed, hence complete, subset of ℝ².",
      3: "ℤ with the usual metric is already complete (Q22)."
    }
  },
  {
    id: 43, topic: "B", sub: "G<sub>δ</sub> and F<sub>σ</sub> sets via Baire", level: 4,
    q: "Using the Baire category theorem, which statement about ℚ ⊂ ℝ is true?",
    o: ["ℚ is a countable union of closed sets, but it is NOT a countable intersection of open sets",
        "ℚ is a countable intersection of open sets",
        "ℝ \\ ℚ is a countable union of closed sets",
        "ℚ is nowhere dense in ℝ"],
    a: 0,
    concept: "A countable union of closed sets is called an F<sub>σ</sub> set; a countable intersection of open sets is a G<sub>δ</sub> set. Baire shows that ℚ is F<sub>σ</sub> but not G<sub>δ</sub>.",
    why: "ℚ = ⋃{q} is a countable union of closed singletons. Suppose ℚ = ⋂Uₙ with every Uₙ open. Each Uₙ ⊇ ℚ is dense, so Fₙ = ℝ \\ Uₙ is closed with empty interior. Then ℝ = (⋃<sub>q</sub>{q}) ∪ (⋃ₙFₙ) is a countable union of nowhere dense sets – contradicting Baire.",
    steps: ["ℚ = ⋃<sub>q∈ℚ</sub>{q}: a countable union of closed sets.",
            "If ℚ = ⋂Uₙ (Uₙ open), each Uₙ contains ℚ, so it is dense and Fₙ = ℝ \\ Uₙ is closed and nowhere dense.",
            "ℝ \\ ℚ = ⋃Fₙ, so ℝ = (⋃{q}) ∪ (⋃Fₙ) – countably many nowhere dense sets.",
            "This contradicts Baire (ℝ is complete). So ℚ is not a G<sub>δ</sub> set."],
    wrong: {
      1: "Shown impossible above (steps 2–4).",
      2: "Taking complements, this would make ℚ a countable intersection of open sets, which is impossible.",
      3: "cl ℚ = ℝ, whose interior is ℝ: ℚ is dense, the opposite of nowhere dense."
    }
  },
  {
    id: 44, topic: "D", sub: "Connectedness as a topological invariant", level: 4,
    q: "Which pair of spaces (with their usual metrics) is <b>NOT</b> homeomorphic?",
    o: ["S¹ \\ {(0, 1)} and ℝ", "(0, 1) and ℝ", "ℝ and ℝ²", "the open disc {(x, y) : x² + y² &lt; 1} and ℝ²"],
    a: 2,
    concept: "Homeomorphisms preserve connectedness, also after removing a point: if h : X → Y is a homeomorphism, then X \\ {p} ≅ Y \\ {h(p)}.",
    why: "ℝ \\ {0} = (−∞, 0) ∪ (0, ∞) is disconnected, but ℝ² minus any point is still (path-)connected. A homeomorphism h : ℝ → ℝ² would give ℝ \\ {0} ≅ ℝ² \\ {h(0)}: disconnected ≅ connected, impossible.",
    wrong: {
      0: "Stereographic projection from (0, 1) maps the punctured circle homeomorphically onto ℝ.",
      1: "x ↦ tan(π(x − ½)) is a homeomorphism.",
      3: "v ↦ v/(1 − ‖v‖) is a homeomorphism of the open unit disc onto ℝ² (inverse w ↦ w/(1 + ‖w‖))."
    }
  },
  {
    id: 45, topic: "D", sub: "Cut points: [0, 1] vs the circle", level: 4,
    q: "Which of the following is a valid proof that [0, 1] and the circle S¹ are <b>NOT</b> homeomorphic?",
    o: ["[0, 1] is compact and S¹ is not",
        "removing the point ½ disconnects [0, 1], but removing any one point from S¹ leaves a connected set",
        "S¹ is not connected",
        "[0, 1] is bounded and S¹ is unbounded"],
    a: 1,
    concept: "Use an invariant: if h : X → Y is a homeomorphism, then X \\ {p} and Y \\ {h(p)} are homeomorphic, so one is connected exactly when the other is.",
    why: "[0, 1] \\ {½} = [0, ½) ∪ (½, 1] is disconnected. S¹ minus any point is homeomorphic to an open interval, hence connected. A homeomorphism h would give [0, 1] \\ {½} ≅ S¹ \\ {h(½)}: disconnected ≅ connected, impossible.",
    wrong: {
      0: "Both are compact (closed and bounded in ℝ and ℝ² respectively).",
      2: "S¹ is connected: it is the continuous image of [0, 2π] under t ↦ (cos t, sin t).",
      3: "Both are bounded; besides, boundedness is not a topological property (Q33), so it could never prove this."
    }
  },
  {
    id: 46, topic: "C", sub: "Compactness in non-usual topologies", level: 4,
    q: "Which of the following spaces is <b>NOT</b> compact?",
    o: ["ℝ with the cofinite topology",
        "ℝ with the indiscrete topology",
        "any topological space with only finitely many points",
        "[0, 1] as a subspace of ℝ<sub>ℓ</sub> (lower-limit topology)"],
    a: 3,
    concept: "Compactness depends on the topology: few open sets (a coarse topology) make compactness easy, many open sets (a fine topology) make it hard. ℝ<sub>ℓ</sub> is finer than the usual topology.",
    why: "In ℝ<sub>ℓ</sub> the sets [0, 1 − 1/n) (n ≥ 2) and [1, 2) are open, and together they cover [0, 1]. Finitely many of them cover only [0, 1 − 1/N) ∪ {1}, missing [1 − 1/N, 1). So there is no finite subcover.",
    steps: ["Cover: [0, 1 − 1/n) for n = 2, 3, …, together with [1, 2) – all open in ℝ<sub>ℓ</sub>.",
            "The union of the [0, 1 − 1/n) is [0, 1), and [1, 2) catches the point 1.",
            "Any finite subfamily covers at most [0, 1 − 1/N) ∪ {1}.",
            "So [0, 1] is not compact in ℝ<sub>ℓ</sub>, although it is compact in the usual topology."],
    wrong: {
      0: "Every subset of a cofinite space is compact (Q28).",
      1: "The only non-empty open set is ℝ, so any open cover contains ℝ, which alone is a finite subcover.",
      2: "Finite spaces are always compact (Q6)."
    }
  },
  {
    id: 47, topic: "F", sub: "Properties of the lower-limit topology", level: 4,
    q: "Which of the following statements about ℝ<sub>ℓ</sub> (ℝ with the lower-limit topology) is <b>NOT</b> true?",
    o: ["ℝ<sub>ℓ</sub> is connected",
        "ℝ<sub>ℓ</sub> is Hausdorff",
        "ℚ is dense in ℝ<sub>ℓ</sub>",
        "for each x, the sets [x, x + 1/n), n ∈ ℕ, form a neighbourhood base at x"],
    a: 0,
    concept: "ℝ<sub>ℓ</sub> is finer than the usual topology: it keeps separation properties such as Hausdorff, but loses connectedness, because every [a, b) is both open and closed.",
    why: "[0, ∞) = ⋃[0, n) is open, and its complement (−∞, 0) = ⋃[−n, 0) is open. So ℝ<sub>ℓ</sub> = (−∞, 0) ∪ [0, ∞) is a separation: ℝ<sub>ℓ</sub> is disconnected (in fact totally disconnected).",
    wrong: {
      1: "True: for x &lt; y, the sets [x, y) and [y, y + 1) are disjoint open sets containing x and y.",
      2: "True: every basic set [a, b) with a &lt; b contains a rational, so ℚ meets every non-empty open set.",
      3: "True: any open U containing x contains some [x, b) with b > x, and [x, x + 1/n) ⊆ [x, b) for large n."
    }
  },
  {
    id: 48, topic: "G", sub: "Continuity with the lower-limit topology", level: 4,
    q: "Let f : ℝ<sub>ℓ</sub> → ℝ (usual topology on the codomain) be f(x) = 0 for x &lt; 0 and f(x) = 1 for x ≥ 0. Which statement is correct?",
    o: ["f is not continuous, because f jumps at 0",
        "f is not continuous, because f<sup>−1</sup>({1}) = [0, ∞) is not open in ℝ<sub>ℓ</sub>",
        "f is continuous",
        "f would still be continuous if ℝ<sub>ℓ</sub> were replaced by ℝ with the usual topology"],
    a: 2,
    concept: "Continuity depends on the topologies. A finer topology on the domain makes more maps continuous (from a discrete domain every map is continuous).",
    why: "For any V ⊆ ℝ, f⁻¹(V) is ∅, (−∞, 0), [0, ∞) or ℝ, depending on whether 0 and/or 1 lie in V. All four sets are open in ℝ<sub>ℓ</sub>, so f is continuous.",
    wrong: {
      0: "The jump is approached only from the LEFT. Neighbourhoods of 0 in ℝ<sub>ℓ</sub> are [0, ε), where f ≡ 1, so f is continuous at 0.",
      1: "[0, ∞) = ⋃[0, n) is open in ℝ<sub>ℓ</sub>.",
      3: "Reversed: with the usual topology, f⁻¹((½, 2)) = [0, ∞) is not open, so f would NOT be continuous."
    }
  },
  {
    id: 49, topic: "A", sub: "Comparing the sup and integral metrics", level: 4,
    q: "On C[0, 1] let d<sub>∞</sub>(f, g) = sup |f(t) − g(t)| and d<sub>1</sub>(f, g) = ∫<sub>0</sub><sup>1</sup> |f(t) − g(t)| dt. Which statement is true?",
    o: ["d<sub>∞</sub>(f, g) ≤ d<sub>1</sub>(f, g) for all f, g",
        "d<sub>1</sub>(f, g) ≤ d<sub>∞</sub>(f, g) for all f, g, so every d<sub>∞</sub>-convergent sequence is d<sub>1</sub>-convergent, but not conversely",
        "d<sub>1</sub> and d<sub>∞</sub> have exactly the same convergent sequences",
        "(C[0, 1], d<sub>1</sub>) is complete"],
    a: 1,
    concept: "If d₁ ≤ d<sub>∞</sub>, then d<sub>∞</sub>-convergence implies d₁-convergence. The converse would need an inequality the other way (up to a constant), which fails here.",
    why: "∫₀¹ |f − g| ≤ ∫₀¹ d<sub>∞</sub>(f, g) dt = d<sub>∞</sub>(f, g). The converse fails: fₙ(t) = max(0, 1 − nt) has d₁(fₙ, 0) = 1/(2n) → 0, but d<sub>∞</sub>(fₙ, 0) = 1.",
    steps: ["|f(t) − g(t)| ≤ d<sub>∞</sub>(f, g) for every t; integrate over [0, 1], an interval of length 1.",
            "fₙ is a 'spike' of height 1 on [0, 1/n]; its area is 1/(2n).",
            "So fₙ → 0 in d₁ but not in d<sub>∞</sub>."],
    wrong: {
      0: "Fails for the spikes: d<sub>∞</sub>(fₙ, 0) = 1 > 1/(2n) = d₁(fₙ, 0).",
      2: "The spikes converge to 0 in d₁ but not in d<sub>∞</sub>.",
      3: "Not complete (Paper 1, Q40): continuous ramps can converge in d₁ to a step function."
    }
  },
  {
    id: 50, topic: "C", sub: "Maps from compact to Hausdorff spaces", level: 4,
    q: "Let X be compact, Y Hausdorff, and f : X → Y continuous. Which of the following is <b>NOT</b> always true?",
    o: ["f is a closed map", "f(X) is closed in Y", "if f is a bijection, then f is a homeomorphism", "f is an open map"],
    a: 3,
    concept: "Closed subset of compact ⇒ compact; continuous image of compact ⇒ compact; compact subset of Hausdorff ⇒ closed. Together: a continuous map from a compact space to a Hausdorff space is CLOSED – but not necessarily open.",
    why: "Counterexample: X = Y = [0, 1] and f(x) = 0. X is open in X, but f(X) = {0} is not open in [0, 1]. So f is not an open map.",
    steps: ["F closed in X ⇒ F compact.",
            "f(F) is compact (continuous image of a compact set).",
            "Compact subsets of the Hausdorff space Y are closed ⇒ f(F) is closed: f is a closed map.",
            "Openness is a different property: the constant map is closed but not open."],
    wrong: {
      0: "Always true (steps 1–3).",
      1: "Always true: apply steps 1–3 to F = X.",
      2: "Always true: for a closed continuous bijection, (f⁻¹)⁻¹(F) = f(F) is closed for every closed F, so f⁻¹ is continuous."
    }
  }
];
