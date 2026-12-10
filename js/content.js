/* Learning content shown after the exam: revision sheet, previous-year pattern notes, 10-day plan material. */
window.CONTENT = {
  /* ------------------------------------------------------------ revision sheet: definitions, theorems, examples */
  revision: [
    {
      title: "1. Metric spaces – the basics",
      topic: "A",
      items: [
        "<b>Metric</b> d on X: (i) d(x, y) ≥ 0 and d(x, y) = 0 ⇔ x = y; (ii) d(x, y) = d(y, x); (iii) d(x, z) ≤ d(x, y) + d(y, z).",
        "<b>Standard metrics</b>: usual |x − y|; discrete (0 or 1); on ℝ<sup>n</sup>: d<sub>1</sub> = Σ|x<sub>i</sub> − y<sub>i</sub>|, d<sub>2</sub> = √Σ(x<sub>i</sub> − y<sub>i</sub>)², d<sub>∞</sub> = max|x<sub>i</sub> − y<sub>i</sub>|, with d<sub>∞</sub> ≤ d<sub>2</sub> ≤ d<sub>1</sub> ≤ n·d<sub>∞</sub>. Bounded metric from any d: d/(1 + d) or min(d, 1).",
        "<b>Open ball</b> B(x, r) = {y : d(x, y) &lt; r}. A set G is <b>open</b> if around each of its points there is an open ball inside G. Open balls are open sets.",
        "<b>Closed</b> set: complement is open ⇔ it contains all its limit points. <b>Limit point</b> x of A: every ball around x meets A \\ {x}.",
        "<b>Closure</b> Ā = A ∪ A′ = smallest closed set ⊇ A. x ∈ Ā ⇔ d(x, A) = 0 ⇔ some sequence in A converges to x. <b>Interior</b> A° = largest open set ⊆ A; int(A ∩ B) = int A ∩ int B.",
        "Arbitrary unions and FINITE intersections of open sets are open; arbitrary intersections and FINITE unions of closed sets are closed. (⋂(−1/n, 1/n) = {0} is not open.)",
        "<b>Dense</b>: Ā = X. <b>Separable</b>: has a countable dense subset (ℝ, ℝ<sup>n</sup>, C[0, 1], ℓ<sup>p</sup> for p &lt; ∞ are separable; ℓ<sup>∞</sup> is NOT). <b>Nowhere dense</b>: int(Ā) = ∅.",
        "In general metric spaces cl B(x, r) ⊆ {d ≤ r}, and equality can fail (discrete metric)."
      ]
    },
    {
      title: "2. Completeness",
      topic: "B",
      items: [
        "<b>Cauchy</b>: ∀ε ∃N: d(x<sub>m</sub>, x<sub>n</sub>) &lt; ε for m, n ≥ N. Convergent ⇒ Cauchy ⇒ bounded. d(x<sub>n</sub>, x<sub>n+1</sub>) → 0 does NOT imply Cauchy (√n).",
        "<b>Complete</b>: every Cauchy sequence converges in X. Cauchy + a convergent subsequence ⇒ convergent.",
        "Complete: ℝ, ℝ<sup>n</sup>, ℤ, any closed subset of ℝ, any discrete metric space, C[a, b] with the sup metric, ℓ<sup>p</sup> (1 ≤ p ≤ ∞), c<sub>0</sub>. NOT complete: ℚ, (0, 1), irrationals, c<sub>00</sub> (sup metric), C[0, 1] with the ∫|f − g| metric, C¹[0, 1] with the sup norm.",
        "Subspace Y ⊆ X: Y complete ⇒ Y closed. If X complete: Y closed ⇒ Y complete.",
        "Completeness is NOT a topological property: ℝ ≅ (0, 1) but only ℝ is complete.",
        "<b>Cantor intersection theorem</b>: X complete ⇔ every decreasing sequence of non-empty closed sets with diameters → 0 has a one-point intersection.",
        "<b>Baire category theorem</b>: a non-empty complete metric space is not a countable union of nowhere dense sets (it is of the second category). Consequence: ℝ is uncountable; ℚ is not complete.",
        "<b>Banach fixed point theorem</b>: T contraction (d(Tx, Ty) ≤ k d(x, y), 0 ≤ k &lt; 1) on a complete space ⇒ unique fixed point = lim T<sup>n</sup>x<sub>0</sub>. Error estimate d(x<sub>n</sub>, x*) ≤ k<sup>n</sup>/(1 − k)·d(x<sub>0</sub>, x<sub>1</sub>)."
      ]
    },
    {
      title: "3. Compactness",
      topic: "C",
      items: [
        "<b>Compact</b>: every open cover has a finite subcover. Finite sets are compact; closed subsets of compact sets are compact; compact subsets of metric (Hausdorff) spaces are closed and bounded.",
        "<b>Heine–Borel</b>: in ℝ<sup>n</sup> (or any finite-dimensional normed space) compact ⇔ closed and bounded. Fails in infinite dimensions (unit ball of ℓ²) and in general metric spaces (ℕ with the discrete metric).",
        "For METRIC spaces: compact ⇔ sequentially compact ⇔ every infinite subset has a limit point (Bolzano–Weierstrass property) ⇔ complete and totally bounded.",
        "<b>Totally bounded</b>: ∀ε, finitely many ε-balls cover X. Totally bounded ⇒ bounded (not conversely).",
        "Continuous image of compact is compact ⇒ <b>extreme value theorem</b>: f : X → ℝ continuous on compact X is bounded and attains max and min.",
        "Continuous bijection compact → Hausdorff (e.g. metric) is a homeomorphism.",
        "<b>Lebesgue number lemma</b>: open cover of a compact metric space ⇒ ∃δ &gt; 0 such that every set of diameter &lt; δ lies in one member of the cover.",
        "Compact metric ⇒ complete and separable. Any set with the cofinite topology is compact; an infinite discrete space is not."
      ]
    },
    {
      title: "4. Connectedness",
      topic: "D",
      items: [
        "<b>Connected</b>: not the union of two non-empty disjoint open sets ⇔ only ∅ and X are clopen ⇔ every continuous f : X → {0, 1} (discrete) is constant.",
        "Subsets of ℝ: connected ⇔ interval. ℚ, irrationals, ℤ are totally disconnected.",
        "Continuous image of connected is connected ⇒ <b>intermediate value theorem</b>. A continuous map ℝ → ℚ (or into ℤ) is constant.",
        "If A is connected and A ⊆ B ⊆ Ā then B is connected; closure of a connected set is connected. Union of connected sets with a common point is connected.",
        "Path-connected ⇒ connected; converse fails (topologist's sine curve). Open connected subsets of ℝ<sup>n</sup> are path-connected.",
        "Use “remove a point” to tell spaces apart: (0, 1) ≇ [0, 1), ℝ ≇ ℝ², circle ≇ interval.",
        "Discrete space with ≥ 2 points: disconnected; indiscrete space: connected (and compact)."
      ]
    },
    {
      title: "5. Continuity and uniform continuity (metric spaces)",
      topic: "E",
      items: [
        "<b>Continuous at a</b>: ∀ε ∃δ: d(x, a) &lt; δ ⇒ ρ(f(x), f(a)) &lt; ε ⇔ x<sub>n</sub> → a ⇒ f(x<sub>n</sub>) → f(a) ⇔ pre-images of open sets are open.",
        "<b>Uniformly continuous</b>: one δ works for all points. Test for failure: d(x<sub>n</sub>, y<sub>n</sub>) → 0 but ρ(f(x<sub>n</sub>), f(y<sub>n</sub>)) ↛ 0.",
        "Lipschitz ⇒ uniformly continuous ⇒ continuous. Bounded derivative on an interval ⇒ Lipschitz.",
        "Continuous on a compact space ⇒ uniformly continuous. On (a, b): uniformly continuous ⇔ extends continuously to [a, b].",
        "Uniformly continuous maps send Cauchy sequences to Cauchy sequences (continuous maps need not: 1/x).",
        "Examples — UC: √x on [0, ∞), sin x and x/(1 + x²) on ℝ, x³ on [0, 1]. NOT UC: x² on ℝ or [0, ∞), 1/x and sin(1/x) on (0, 1), e<sup>x</sup> on ℝ.",
        "<b>Homeomorphism</b>: bijection, f and f<sup>−1</sup> continuous. Preserves compactness, connectedness, separability; NOT completeness or boundedness."
      ]
    },
    {
      title: "6. Topological spaces, base and subbase",
      topic: "F",
      items: [
        "<b>Topology</b> τ: contains ∅, X; closed under arbitrary unions and finite intersections. Discrete = all subsets (finest); indiscrete = {∅, X} (coarsest); cofinite: complements finite.",
        "<b>Base</b> 𝓑 for τ: members open and every open set is a union of members ⇔ ∀ open U, ∀x ∈ U ∃B ∈ 𝓑: x ∈ B ⊆ U.",
        "A family 𝓑 is a base for SOME topology ⇔ (i) it covers X and (ii) if x ∈ B<sub>1</sub> ∩ B<sub>2</sub> then ∃B<sub>3</sub> ∈ 𝓑 with x ∈ B<sub>3</sub> ⊆ B<sub>1</sub> ∩ B<sub>2</sub>.",
        "<b>Subbase</b> 𝒮: finite intersections of members of 𝒮 form a base; unions of those form the topology. Example: open rays (a, ∞), (−∞, b) are a subbase for ℝ.",
        "Bases of ℝ: open intervals (even with rational end points ⇒ second countable). [a, b) ⇒ lower-limit (Sorgenfrey) topology: finer than usual, [a, b) clopen, separable, first countable, not second countable.",
        "First countable: countable local base at each point. Second countable: countable base (⇒ separable, Lindelöf). Hausdorff (T<sub>2</sub>): distinct points have disjoint neighbourhoods; metric spaces are Hausdorff.",
        "Number of topologies on a set with 1, 2, 3 points: 1, 4, 29."
      ]
    },
    {
      title: "7. Continuous functions on topological spaces",
      topic: "G",
      items: [
        "f continuous ⇔ f<sup>−1</sup>(open) open ⇔ f<sup>−1</sup>(closed) closed ⇔ f(Ā) ⊆ cl f(A) ⇔ f<sup>−1</sup>(basic or subbasic open) open.",
        "Open map: images of open sets open — a different notion (x² is continuous but not open).",
        "Every map FROM a discrete space and every map INTO an indiscrete space is continuous. Constant maps are always continuous.",
        "id : (X, τ<sub>1</sub>) → (X, τ<sub>2</sub>) continuous ⇔ τ<sub>1</sub> ⊇ τ<sub>2</sub> (τ<sub>1</sub> finer).",
        "Y Hausdorff, f, g : X → Y continuous ⇒ {x : f(x) = g(x)} is closed.",
        "Composition of continuous maps is continuous; restriction to a subspace is continuous."
      ]
    }
  ],

  /* ------------------------------------------------------------ what previous papers ask (from the uploaded papers) */
  pyq: [
    "Most asked: compactness (Heine–Borel in ℝ/ℝ<sup>n</sup>, closed subset of compact, compact metric ⇒ complete, compact → Hausdorff bijection is a homeomorphism).",
    "Very common: open/closed sets, closure F̄ = F ∪ F′, interior of A ∩ B, dense and separable sets (ℚ dense, ℓ<sup>∞</sup> complete but not separable).",
    "Completeness and Cauchy sequences: convergent ⇒ Cauchy; ℚ, c<sub>00</sub>, C¹[0, 1] (sup norm) are incomplete; every complete metric space is of the second category (Baire); contraction ⇒ unique fixed point.",
    "Connectedness: ℝ is connected but not compact; xy = 1 is not connected; connected subsets of the irrationals are single points; homeomorphism invariants ((0, 1) vs [0, 1)).",
    "Uniform continuity: 1/x, sin(1/x) on (0, 1) and x² on [0, ∞) are not uniformly continuous; Lipschitz ⇒ uniform; uniform maps preserve Cauchy sequences.",
    "Style: about 40% one-line definitions, 25% “which is NOT true” with a planted wrong word (closed and <i>unbounded</i>, <i>open</i> and bounded), 25% example/counterexample, 10% small finite topologies.",
    "Base, subbase and the cofinite topology are in the syllabus but rarely asked directly — learn the definitions and one finite example each; they are easy marks.",
    "Several past papers had flawed items (two true options, a wrong key). In the exam, choose the BEST answer and do not spend long on a suspicious question."
  ],

  /* ------------------------------------------------------------ 10-day plan building blocks */
  plan: {
    blocks: {
      A: "Metric basics: axioms, standard metrics (d₁, d₂, d∞, discrete), open/closed sets, closure = A ∪ A′, interior, dense, separable. Solve 15 one-liners.",
      B: "Completeness: Cauchy vs convergent, complete/incomplete spaces list, closed ⇔ complete subspaces, Baire category, Banach contraction (compute two fixed points).",
      C: "Compactness: Heine–Borel, equivalent forms in metric spaces, totally bounded, extreme value theorem, Lebesgue number, counterexamples (discrete ℕ, ℓ² ball).",
      D: "Connectedness: intervals in ℝ, continuous images, A ⊆ B ⊆ Ā, path-connected vs connected, the remove-a-point trick for homeomorphisms.",
      E: "Continuity & uniform continuity: ε–δ, sequential criterion, standard UC / non-UC list, Lipschitz, Cauchy-preserving, homeomorphisms.",
      F: "Topologies, base, subbase: check topologies on {a, b, c}, generate a topology from a subbase, base criterion, cofinite and lower-limit topologies, countability axioms.",
      G: "Continuous maps on topological spaces: pre-image test on finite spaces, equivalent forms, open vs continuous maps, maps from discrete / into indiscrete spaces."
    },
    practice: [
      "Previous-year practice: re-solve every metric/topology question from your old papers (about 75 in the uploaded set). Time yourself: 1 minute each.",
      "Mixed practice: 40 questions across all topics in 40 minutes; write the reason for every wrong answer in a mistakes notebook."
    ],
    final: [
      "Retake this mock test (aim for 45/50 or more), then re-read the explanation of every question you got wrong or guessed.",
      "Revision-sheet day: read the full revision sheet twice, recite the standard examples/counterexamples list, and rest well before the exam."
    ]
  }
};

/* ------------------------------------------------------------ Paper 2: one-page focus notes on the weak areas */
window.CONTENT.focus = {
  2: [
    "<b>Cofinite topology</b> (X infinite): open = ∅ or complement finite; closed = finite sets and X. Every infinite subset is dense; X is T<sub>1</sub> but NOT Hausdorff (two non-empty open sets always meet); every subset is compact; X is connected; not metrizable.",
    "<b>Lower-limit topology ℝ<sub>ℓ</sub></b> (base [a, b)): finer than the usual topology; [a, b) is open AND closed; (a, b] and [a, b] are not open; Hausdorff, ℚ dense, first countable; disconnected (totally disconnected); [0, 1] is NOT compact in ℝ<sub>ℓ</sub>; the step function 0 for x &lt; 0, 1 for x ≥ 0 is continuous on ℝ<sub>ℓ</sub>.",
    "<b>Continuous vs open vs closed maps</b>: continuous ⇔ f<sup>−1</sup>(open) open ⇔ f<sup>−1</sup>(closed) closed ⇔ f(Ā) ⊆ cl f(A) ⇔ pre-images of basic/subbasic sets open. OPEN map: f(open) open. CLOSED map: f(closed) closed. x² is continuous, not open; id from indiscrete to discrete is open, not continuous.",
    "<b>Finite spaces</b>: to test continuity list the open sets of the codomain and compute every pre-image. Constant maps are always continuous; from a discrete domain every map is continuous; into an indiscrete codomain every map is continuous; from indiscrete into discrete only constants are continuous. Every finite space is compact.",
    "<b>Homeomorphisms</b>: bijective, continuous, continuous inverse. Topological invariants: compactness, connectedness, Hausdorff, separability, 'removing a point disconnects'. NOT invariants: boundedness, completeness. Homeomorphic: (0, 1) ≅ ℝ ≅ (−1, 1) ≅ (1, ∞), open disc ≅ ℝ², S¹ minus a point ≅ ℝ. Not homeomorphic: [0, 1) vs (0, 1), [0, 1] vs (0, 1), [0, 1] vs S¹, ℝ vs ℝ².",
    "<b>Compact metric spaces</b>: compact ⇔ sequentially compact ⇔ every infinite subset has a limit point ⇔ complete + TOTALLY bounded. Complete + bounded is NOT enough (discrete ℕ, closed unit ball of ℓ²). Compact → Hausdorff continuous maps are closed, and continuous bijections of this kind are homeomorphisms; they need not be open.",
    "<b>Baire category theorem</b>: in a non-empty complete metric space a countable intersection of dense open sets is dense ⇔ the space is not a countable union of nowhere dense sets. Nowhere dense: int(Ā) = ∅ (ℤ, {1/n}, Cantor set; NOT ℚ). Consequences: ℝ is uncountable; ℚ is F<sub>σ</sub> but not G<sub>δ</sub>; ℚ has no complete metric giving its topology; if X = ⋃F<sub>n</sub> (closed), some F<sub>n</sub> has an interior point.",
    "<b>Completeness depends on the metric</b>: d(x, y) = |arctan x − arctan y| gives ℝ its usual topology but is not complete. Complete: ℓ<sup>∞</sup>, c<sub>0</sub>, ℓ<sup>p</sup>, C[0, 1] with sup. NOT complete: c<sub>00</sub> (sup), polynomials (sup), C[0, 1] with ∫|f − g|. Always d<sub>1</sub> ≤ d<sub>∞</sub> on C[0, 1], never the reverse (spike functions)."
  ]
};

/* ------------------------------------------------------------ Paper 3: what the previous-year questions test, and their traps */
window.CONTENT.focus[3] = [
  "<b>What recurs</b> in the previous-year papers: definitions (Hausdorff, Cauchy, complete, dense, separable, connected, first countable), closure = F ∪ F′, int(A ∩ B) = int A ∩ int B, (S ∪ T)′ = S′ ∪ T′, finite intersection of open sets and arbitrary union of open sets, closed subset of a compact set, and Heine–Borel. Learn these as one-line facts: they are the easiest marks.",
  "<b>The 'NOT true' trap</b>: the false statement is usually a small twist of a true one. Examples: 'a normal space is metrizable' (false), 'the inclusion of a subspace is not continuous' (false), '1 + (−1)<sup>n</sup> is Cauchy' (false), 'a uniformly continuous map sends a Cauchy sequence to a non-Cauchy sequence' (false), 'compact ⇔ closed and unbounded' (false).",
  "<b>Counterexamples to remember</b>: sin(1/x) is continuous but not uniformly continuous on (0, ∞); the function x on irrationals and 0 on rationals is continuous only at 0; S = ℝ ∖ ℚ is dense but S ∩ ℚ = ∅; (0, 1] = ⋃[1/n, 1] is an infinite union of closed sets that is not closed; [0, 1) and (0, 1) are not homeomorphic (cut-point argument) but (0, ∞) ≅ (0, 1).",
  "<b>Faulty questions found in the source papers</b> (do not copy them): one paper's key says ℝ is 'neither compact nor connected' (ℝ is connected); one item marks 'f(V) ⊇ G' as the continuity condition (it should be f(V) ⊆ G); some items list two true options (for example 'dense' ⇔ Ā = E and Ā ⊇ E; 'compact → Hausdorff bijection' is both closed and a homeomorphism; the set {a, b, c} with τ = {∅, {a, c}, {b}} is both disconnected and not Hausdorff); some topologies were printed without X. In the exam pick the BEST answer and move on."
];
