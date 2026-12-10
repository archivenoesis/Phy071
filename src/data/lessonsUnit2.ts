import { LessonModule } from '../types/optics';

export const LESSONS_UNIT_2: LessonModule[] = [
  {
    id: 'm4',
    code: '008 · Optics',
    unit: 'Geometric Optics',
    title: 'Plane & Spherical Mirrors + Ray Tracing',
    subtitle: 'Real vs. virtual images, mirror sign conventions, lateral magnification, and the four principal rays',
    estimatedMinutes: 30,
    slidesUrl: '/slides/05-mirrors-ray-tracing.pdf',
    slideSourceLabel: 'PHY081 008 Geometric Optics · Slides 1–11, 13–35, 70–82',
    summary:
      'Transitions from single-ray boundaries into image-forming optical systems. Starting from point objects and extended objects, you will contrast real and virtual images, apply the spherical mirror sign convention consistently, construct exact four-ray principal diagrams for concave and convex mirrors, and solve wall-projection and two-mirror systems.',
    objectives: [
      'Distinguish an optical object (self-luminous or diffusely reflecting) from real and virtual images.',
      'Apply the mirror sign convention rigorously for s, s′, R, f, y′, and lateral magnification m = y′ / y = −s′ / s.',
      'Trace all four principal rays (Parallel, Focal, Radial, Central) for both concave and convex spherical mirrors.',
      'Predict image nature, orientation, and size across all concave regimes and verify why convex mirrors always form virtual diminished images.',
      'Solve two-mirror multi-bounce problems step-by-step along specified reflection paths.'
    ],
    concepts: [
      {
        sectionNumber: '5.1',
        heading: 'Objects, Real vs. Virtual Images & Lateral Magnification',
        body: 'In geometric optics, an object is anything from which light rays radiate—whether emitted directly by a luminous filament or diffusely reflected from an illuminated arrow. Every point P on an extended object sends out diverging bundles of rays that an optical element redirects toward an image point P′.',
        paragraphs: [
          'Understanding the physical difference between real and virtual images is foundational. A REAL image forms when outgoing rays physically converge and pass directly through the image point P′; placing a white screen or photographic sensor at P′ captures a sharp image (s′ > 0 in mirror space). A VIRTUAL image forms when outgoing rays diverge away from the optical element so that they never physically meet in front—yet tracing their straight backward extensions reveals a point P′ behind the mirror from which the rays appear to radiate (s′ < 0). Virtual images are clearly visible to an eye or camera looking into the mirror, but cannot be projected onto a screen.',
          'For an extended object of height y perpendicular to the optical axis, lateral magnification is defined as m = y′ / y. Its magnitude |m| tells whether the image is enlarged (|m| > 1), diminished (|m| < 1), or same-size (|m| = 1), while its sign specifies orientation: +m means upright (erect, same direction as object) and −m means inverted (upside-down relative to object).'
        ],
        keyPoints: [
          'Real image: outgoing rays physically intersect at P′; projectable on a screen.',
          'Virtual image: only backward extensions of diverging outgoing rays intersect; NOT projectable on a screen.',
          'For mirrors: m = y′ / y = −s′ / s (+m upright, −m inverted).'
        ]
      },
      {
        sectionNumber: '5.2',
        heading: 'Mirror Sign Convention & the Plane Mirror Limit',
        body: 'A consistent sign convention turns every reflection geometry—plane, concave, or convex—into a single universal equation: 1/s + 1/s′ = 2/R = 1/f. Because reflected light travels back into the front space facing the silvered surface, front space defines the outgoing (real) side for both s and s′.',
        paragraphs: [
          'Under the mirror sign rule: object distance s is positive (+) when in front of the mirror (real object) and negative (−) if virtual rays aim behind it. Image distance s′ is positive (+) when in front of the mirror (real image) and negative (−) when behind the mirror (virtual image). Radius of curvature R and focal length f = R / 2 are positive (+) for a concave mirror (center of curvature C sits in front on the reflecting side) and negative (−) for a convex mirror (C sits behind the reflecting surface).',
          'Taking the limit as R → ∞ flattens the sphere into a Plane Mirror (2/R → 0), reducing the mirror equation to 1/s + 1/s′ = 0, or s′ = −s. Substituting s′ = −s into m = −s′/s gives m = +1 identically: every plane mirror image of a real object is virtual, upright, same size, and located at equal perpendicular distance behind the glass.'
        ],
        keyPoints: [
          'Concave (converging) mirror: R > 0 and f = +R / 2 > 0; parallel incoming rays converge at F in front of vertex V.',
          'Convex (diverging) mirror: R < 0 and f = −|R| / 2 < 0; parallel incoming rays diverge as if coming from virtual F behind the mirror.',
          'Always convert diameter or given magnitude |f| into signed f = −|f| before substituting a convex mirror into 1/s + 1/s′ = 1/f.'
        ],
        table: {
          caption: 'Table 5.1 — Master Sign Convention for Mirrors',
          headers: ['Quantity', 'Positive (+) Sign', 'Negative (−) Sign'],
          rows: [
            ['Object distance (s)', 'In front of mirror (real object)', 'In back of mirror (virtual object)'],
            ['Image distance (s′)', 'In front of mirror (real image)', 'In back of mirror (virtual image)'],
            ['Radius R & Focal length f', 'Concave mirror (C in front)', 'Convex mirror (C behind)'],
            ['Image height y′ & Magnification m', 'Upright (erect) relative to object', 'Inverted relative to object']
          ]
        }
      },
      {
        sectionNumber: '5.3',
        heading: 'The Four Principal Rays for Spherical Mirrors',
        body: 'In paraxial optics (rays close to the optical axis striking near vertex V), all reflected rays from object tip Q meet cleanly at image tip Q′. You only need any TWO principal rays to locate Q′, and drawing a third or fourth provides an instant geometric cross-check.',
        paragraphs: [
          '1. Parallel Ray: enters parallel to the optical axis; reflects straight through focal point F (concave) or reflects diverging away as though originating from virtual focal point F behind the mirror (convex).',
          '2. Focal Ray: passes straight through F (concave) or aims toward virtual F (convex) on the way to the mirror; reflects strictly parallel to the optical axis.',
          '3. Radial Ray: passes through or radially away from center of curvature C; because every radius meets a spherical shell at 90° (normal incidence, θ_i = 0°), it reflects straight back along its exact incoming path.',
          '4. Central Ray: strikes vertex V right on the optical axis and reflects symmetrically across the axis forming equal angles (θ_r = θ_i).'
        ],
        keyPoints: [
          'Any two of the four principal rays uniquely determine image tip Q′ (position s′ and height y′).',
          'Radial ray hits at 0° to the normal (center C), so θ_r = 0° sends it straight back along itself.',
          'On convex diagrams, always dash the virtual backward extensions behind the mirror surface to locate Q′ cleanly.'
        ]
      },
      {
        sectionNumber: '5.4',
        heading: 'Image Formation Regimes: Concave vs. Convex Mirrors',
        body: 'Moving a real object (s > 0) along the optical axis in front of a concave mirror sweeps through five distinct imaging regimes, whereas a convex mirror produces a single universal outcome regardless of object distance.',
        paragraphs: [
          'For a concave mirror (f > 0): when s > 2f (beyond C), the image is real, inverted, and diminished between F and C; at s = 2f (at C), the image forms right at C (s′ = 2f) with exact same size and inverted (m = −1); between F and C (f < s < 2f), the image moves beyond C as a real, inverted, enlarged image (ideal for projecting onto a distant wall or screen!). At the focal point s = f, reflected rays emerge parallel to infinity (s′ → ∞). Inside the focal point (s < f), reflected rays diverge and extend behind the mirror to form a virtual, upright, enlarged image (used in cosmetic/shaving mirrors).',
          'For a convex mirror (f < 0), 1/s′ = −1/|f| − 1/s is ALWAYS negative for any positive s > 0, and |s′| < s always holds. Therefore, a convex mirror ALWAYS produces a virtual, upright, diminished image tucked between V and F—which is why passenger-side and security mirrors give a wide field of view while making objects appear smaller and farther away.'
        ],
        keyPoints: [
          'Screen projection clue: a mirror projecting an image onto a wall or screen MUST form a real, inverted image (s′ > 0, m < 0).',
          'Concave shaving/makeup mirror operates at s < f to yield an enlarged, upright virtual image.',
          'Convex mirror for ANY real object (s > 0): ALWAYS virtual, upright, diminished (0 < m < +1).'
        ],
        insight: {
          title: 'Multi-Mirror Optical Paths (Example 2 Pattern)',
          body: 'When an object sits between two mirrors (e.g., convex mirror + plane mirror), trace ONLY ONE reflection order at a time. For Object → Mirror A → Mirror B, solve Mirror A first to find Image 1, convert its position relative to Mirror B into positive object distance s_B, and solve Mirror B to find the final image.'
        }
      }
    ],
    textbookExamples: [
      {
        id: 'tb-m4-1',
        title: 'Textbook Example 5.1 — Concave vs. Convex Mirror Comparison (Lecture Example 1)',
        problem:
          'An object 0.400 cm tall stands 18.0 cm to the left of a spherical mirror vertex having radius magnitude |R| = 20.0 cm. Determine image position s′, height y′, orientation, and nature when the mirror is (a) concave and (b) convex.',
        steps: [
          '(a) Concave mirror: R = +20.0 cm ⇒ f = R/2 = +10.0 cm. Solve 1/s′ = 1/10.0 − 1/18.0 = (9 − 5)/90 = 4/90 ⇒ s′ = +22.5 cm (real, in front of mirror).',
          'Magnification: m = −s′/s = −22.5 / 18.0 = −1.25 ⇒ y′ = m y = (−1.25)(0.400 cm) = −0.500 cm (inverted, enlarged).',
          '(b) Convex mirror: R = −20.0 cm ⇒ f = R/2 = −10.0 cm. Solve 1/s′ = 1/(−10.0) − 1/18.0 = −(9 + 5)/90 = −14/90 ⇒ s′ = −6.43 cm (virtual, behind mirror).',
          'Magnification: m = −(−6.429)/18.0 = +0.357 ⇒ y′ = (+0.357)(0.400 cm) = +0.143 cm (upright, diminished).'
        ],
        answer: '(a) s′ = +22.5 cm, y′ = −0.500 cm (real, inverted);   (b) s′ = −6.43 cm, y′ = +0.143 cm (virtual, upright)'
      },
      {
        id: 'tb-m4-2',
        title: 'Textbook Example 5.2 — Projecting an Enlarged Image onto a Wall (Lecture Seatwork)',
        problem:
          'A luminous filament sits 4.00 m in front of a wall. You place a concave mirror to project a sharp image of the filament onto the wall that is 2.25 times the size of the object. (a) How far should the mirror be placed from the wall? (b) What must the mirror’s radius of curvature R be?',
        steps: [
          'Since the image is projected onto a wall, it is real and inverted: m = −2.25 ⇒ −s′/s = −2.25 ⇒ s′ = 2.25 s.',
          'The wall lies 4.00 m behind the object relative to the mirror (so s′ > s with s′ − s = 4.00 m): 2.25 s − s = 4.00 m ⇒ 1.25 s = 4.00 m ⇒ s = 3.20 m.',
          'Distance from mirror to wall: s′ = s + 4.00 m = 7.20 m (check: 2.25 × 3.20 = 7.20 m).',
          'Compute radius R: 2/R = 1/3.20 + 1/7.20 = 0.3125 + 0.13889 = 0.45139 m⁻¹ ⇒ R = 2 / 0.45139 = +4.43 m (f = +2.22 m).'
        ],
        answer: '(a) 7.20 m from the wall (s = 3.20 m),   (b) R = +4.43 m'
      },
      {
        id: 'tb-m4-3',
        title: 'Lecture Example 2 — Convex Mirror & Plane Mirror Dual Light Paths (Slides 42–47)',
        problem:
          'A convex spherical mirror with focal length magnitude 24.0 cm (f = −24.0 cm) is placed 20.0 cm to the left of a plane mirror. An object 0.250 cm tall stands midway at 10.0 cm from each mirror. Find image location and attributes for (a) Light Path 1: Object → Convex Mirror → Plane Mirror, and (b) Light Path 2: Object → Plane Mirror → Convex Mirror.',
        steps: [
          'Path 1 — Bounce 1 (Convex Mirror, s₁ = 10.0 cm, f = −24.0 cm): 1/s₁′ = 1/(−24.0) − 1/10.0 = −17/120 ⇒ s₁′ = −120/17 ≈ −7.06 cm (7.06 cm behind convex mirror); m₁ = −(−7.059)/10.0 = +12/17 ≈ +0.706 (virtual, upright, diminished).',
          'Path 1 — Bounce 2 (Plane Mirror): Image 1 is 20.0 + 7.06 = 27.06 cm in front of the plane mirror (s₂ = 460/17 ≈ 27.06 cm) ⇒ s₂′ = −27.06 cm behind plane mirror; m₂ = +1 ⇒ m_total = +12/17 (virtual, upright, diminished relative to original object).',
          'Path 2 — Bounce 1 (Plane Mirror, s₁ = 10.0 cm): s₁′ = −10.0 cm behind plane mirror; m₁ = +1 (virtual, upright, same size).',
          'Path 2 — Bounce 2 (Convex Mirror): Image 1 sits 20.0 + 10.0 = 30.0 cm in front of the convex mirror (s₂ = +30.0 cm) ⇒ 1/s₂′ = 1/(−24.0) − 1/30.0 = −9/120 = −3/40 ⇒ s₂′ = −40/3 ≈ −13.33 cm behind convex mirror; m₂ = −(−13.33)/30.0 = +4/9 ≈ +0.444 (virtual, upright, diminished).'
        ],
        answer: '(a) s₂′ = −27.06 cm behind plane mirror (m = +12/17);   (b) s₂′ = −13.33 cm behind convex mirror (m = +4/9)'
      }
    ],
    formulas: [
      {
        id: 'm4-f1',
        name: 'Spherical Mirror Equation',
        expression: '1 / s + 1 / s′ = 2 / R = 1 / f',
        variables: [
          { symbol: 's', meaning: 'Object distance (+ in front, − behind)', unit: 'cm or m' },
          { symbol: 's′', meaning: 'Image distance (+ real in front, − virtual behind)', unit: 'cm or m' },
          { symbol: 'R, f', meaning: 'Radius & focal length (+ concave, − convex)', unit: 'cm or m' }
        ]
      },
      {
        id: 'm4-f2',
        name: 'Lateral Magnification (Mirrors)',
        expression: 'm = y′ / y = − s′ / s',
        variables: [
          { symbol: 'm', meaning: 'Lateral magnification (+ upright, − inverted)', unit: 'dimensionless' },
          { symbol: 'y, y′', meaning: 'Object and image heights', unit: 'cm or m' }
        ],
        note: 'For any mirror projecting onto a wall/screen, s′ > 0 and m < 0.'
      }
    ],
    examTraps: [
      'Entering a positive radius R or focal length f for a convex mirror—convex mirrors ALWAYS carry negative R and f.',
      'Assuming a projected enlarged image has m = +2.25 instead of m = −2.25 (real images of real objects are inverted).',
      'Forgetting the minus sign in m = −s′ / s when converting between image location and orientation.'
    ],
    diagramType: 'spherical-mirror'
  },
  {
    id: 'm5',
    code: '008 · Optics',
    unit: 'Geometric Optics',
    title: 'Plane & Spherical Refracting Surfaces',
    subtitle: 'Curved interface imaging, outgoing-side sign convention, refractive magnification, and embedded rods',
    estimatedMinutes: 24,
    slidesUrl: '/slides/06-refracting-surfaces.pdf',
    slideSourceLabel: 'PHY081 008 Geometric Optics · Slides 12, 36–42, 83–84',
    summary:
      'Generalizes Snell’s law from flat planes to curved spherical interfaces separating two transparent media of refractive indices n_a and n_b. Here you must pay special attention to the fundamental sign switch between mirrors and refracting surfaces—and include the index ratio inside lateral magnification.',
    objectives: [
      'Contrast the outgoing-side sign rule for refracting surfaces against the front-side rule used for mirrors.',
      'Apply n_a / s + n_b / s′ = (n_b − n_a) / R to convex, concave, and plane refracting boundaries.',
      'Determine the correct sign of curvature radius R by checking whether center C sits in the incoming or outgoing medium.',
      'Compute lateral magnification using m = −(n_a s′) / (n_b s) and verify the flat-interface limit (R → ∞).',
      'Analyze objects embedded inside hemispherical glass rods viewed from either the curved tip or flat end.'
    ],
    concepts: [
      {
        sectionNumber: '6.1',
        heading: 'The Crucial Sign Flip: Mirrors vs. Refracting Surfaces',
        body: 'The single biggest conceptual leap in geometric optics occurs when switching from reflection to refraction. In a mirror, light bounces back into the FRONT side, so real outgoing rays live in front (+). Across a transparent refracting boundary, light passes THROUGH the surface into the BACK medium—so outgoing (real) space shifts to the back side!',
        paragraphs: [
          'Always classify space strictly by ray direction: the INCOMING side (where light originates toward the boundary, index n_a) is positive for real object distance s (+ in front, − in back). The OUTGOING side (the region behind the boundary where transmitted rays travel, index n_b) is positive for real image distance s′ (+ in back, − in front).',
          'Equally vital is the sign rule for radius of curvature R: R is POSITIVE (+) when the center of curvature C lies on the BACK (outgoing) side of the interface, and R is NEGATIVE (−) when C lies on the FRONT (incoming) side! A glass marble illuminated from outside in air has C inside the glass (outgoing side → R > 0). Conversely, an air bubble inside that marble viewed from outside sends rays from inside glass outward into air—now C sits on the incoming glass side, so R is NEGATIVE!'
        ],
        keyPoints: [
          'n_a ALWAYS belongs to the incoming-ray side (object side); n_b ALWAYS belongs to the outgoing-ray side (observer/transmitted side).',
          's′ > 0 = real image on BACK (outgoing) side; s′ < 0 = virtual image on FRONT (incoming) side.',
          'R > 0 if center of curvature C sits in the OUTGOING medium; R < 0 if C sits in the INCOMING medium.'
        ],
        table: {
          caption: 'Table 6.1 — Sign Convention for Spherical Refracting Surfaces',
          headers: ['Quantity', 'Positive (+) Sign', 'Negative (−) Sign'],
          rows: [
            ['Object distance (s)', 'In front (incoming-ray side, real)', 'In back (outgoing-ray side, virtual)'],
            ['Image distance (s′)', 'In back (outgoing-ray side, real)', 'In front (incoming-ray side, virtual)'],
            ['Radius of curvature (R)', 'Center C lies on BACK (outgoing) side', 'Center C lies on FRONT (incoming) side'],
            ['Lateral magnification (m)', 'Upright image relative to object', 'Inverted image relative to object']
          ]
        }
      },
      {
        sectionNumber: '6.2',
        heading: 'Spherical Refracting Equation & Lateral Magnification',
        body: 'In the paraxial approximation (small angles from the normal near vertex V), applying Snell’s law n_a sin θ_a = n_b sin θ_b across a sphere of radius R yields the exact Spherical Refracting Surface Equation: n_a / s + n_b / s′ = (n_b − n_a) / R.',
        paragraphs: [
          'Unlike mirrors or thin lenses in air where both sides share the same index n, rays crossing a curved interface change wavelength and angular spread according to the ratio n_a / n_b. Tracing a central ray through vertex V by Snell’s law (n_a y / s = n_b (−y′) / s′) introduces the index ratio directly into lateral magnification: m = y′ / y = −(n_a s′) / (n_b s).',
          'Notice what happens if you forget n_a / n_b: your height calculation will be off by a factor of n_glass (1.50× or 1.52×)!'
        ],
        keyPoints: [
          'Governing equation: n_a / s + n_b / s′ = (n_b − n_a) / R.',
          'Magnification MUST include indices: m = −(n_a s′) / (n_b s).',
          'If s′ is negative (virtual image on the object side), m = −(n_a (−|s′|)) / (n_b s) > 0, giving an upright virtual image.'
        ]
      },
      {
        sectionNumber: '6.3',
        heading: 'Plane Refracting Limit & Embedded Objects in Glass Rods',
        body: 'What happens when the refracting interface is completely flat instead of curved? Letting R → ∞ drives the right-hand curvature term (n_b − n_a)/R to zero, simplifying the equation to the Plane Refracting Surface formula: n_a / s + n_b / s′ = 0, or s′ = −(n_b / n_a) s.',
        paragraphs: [
          'Substituting s′ = −(n_b / n_a) s into refracting magnification gives m = −(n_a / n_b) (−(n_b / n_a) s) / s = +1! That confirms why looking straight into a flat aquarium wall or glass slab shows an upright, unmagnified virtual image shifted only in apparent depth.',
          'In glass-rod problems (like Lecture Example 3), an embedded arrow inside glass (n_a = 1.50) can be viewed from BOTH ends: looking through the flat end uses R → ∞ (s′ = −s / 1.50, m = +1), whereas looking out through the hemispherical end reverses the ray path into air (n_a = 1.50, n_b = 1.00) with C lying inside the glass on the incoming side, forcing R = −|R|!'
        ],
        keyPoints: [
          'Plane refracting surface (R → ∞): s′ = −(n_b / n_a) s and m = +1 always.',
          'Hemispherical end viewed from INSIDE glass out into air: R is NEGATIVE because C lies inside the incoming glass medium.',
          'Always sketch arrow rays from the embedded object toward whichever viewer eye is specified!'
        ],
        insight: {
          title: 'Visualizing Positive vs. Negative R Quickly',
          body: 'Imagine standing on the boundary facing the incoming rays (like facing oncoming headlights). If the curved glass bulges OUT toward you (convex to incoming rays), its center C lies behind you on the outgoing side → R > 0. If the surface cups INWARD toward you (concave to incoming rays), C lies ahead of you on the incoming side → R < 0.'
        }
      }
    ],
    textbookExamples: [
      {
        id: 'tb-m5-1',
        title: 'Textbook Example 6.1 — Object Embedded Inside a Hemispherical Glass Rod (Lecture Example 3)',
        problem:
          'A cylindrical glass rod (n = 1.50) in air (n = 1.00) has one hemispherical end of radius |R| = 10.0 cm (with center of curvature C inside the rod) and a flat plane end 15.0 cm to the right of C. An arrow 5.00 cm tall is embedded inside the rod 8.00 cm to the right of the hemispherical vertex (so it lies 17.0 cm from the flat right end, since distance from vertex to flat end = R + 15.0 cm = 25.0 cm). Find image position s′ and height y′ when viewed from (a) the left hemispherical end and (b) the right flat end.',
        steps: [
          '(a) Viewing from the left hemispherical end: rays travel from glass (n_a = 1.50) into air (n_b = 1.00). Object distance s = 8.00 cm. Because center C lies inside the glass (incoming side), R = −10.0 cm.',
          'Apply refracting formula: 1.50 / 8.00 + 1.00 / s′ = (1.00 − 1.50) / (−10.0) ⇒ 0.1875 + 1/s′ = +0.0500 ⇒ 1/s′ = −0.1375 ⇒ s′ = −7.27 cm (7.27 cm inside rod from hemispherical vertex, virtual).',
          'Magnification (viewed from left): m = −(1.50 × (−7.273)) / (1.00 × 8.00) = +1.364 ⇒ y′ = (+1.364)(5.00 cm) = +6.82 cm (upright, enlarged).',
          '(b) Viewing from the right flat end: s = 25.0 − 8.00 = 17.0 cm in glass (n_a = 1.50 → air n_b = 1.00, R → ∞).',
          'Apply plane surface limit: s′ = −(1.00 / 1.50)(17.0 cm) = −11.33 cm (11.3 cm inside rod from flat end), with m = +1 ⇒ y′ = +5.00 cm.'
        ],
        answer: '(a) s′ = −7.27 cm, y′ = +6.82 cm;   (b) s′ = −11.3 cm, y′ = +5.00 cm'
      }
    ],
    formulas: [
      {
        id: 'm5-f1',
        name: 'Spherical Refracting Surface Equation',
        expression: 'n_a / s + n_b / s′ = (n_b − n_a) / R',
        variables: [
          { symbol: 'n_a', meaning: 'Index of incoming-ray (object) medium', unit: 'dimensionless' },
          { symbol: 'n_b', meaning: 'Index of outgoing-ray (transmitted) medium', unit: 'dimensionless' },
          { symbol: 'R', meaning: 'Radius (+ if C in outgoing side, − if C in incoming side)', unit: 'cm or m' }
        ]
      },
      {
        id: 'm5-f2',
        name: 'Refracting Surface Lateral Magnification',
        expression: 'm = y′ / y = − (n_a s′) / (n_b s)',
        variables: [
          { symbol: 'm', meaning: 'Lateral magnification (+ upright, − inverted)', unit: 'dimensionless' },
          { symbol: 's, s′', meaning: 'Object and image distances from vertex V', unit: 'cm or m' }
        ]
      },
      {
        id: 'm5-f3',
        name: 'Plane Refracting Surface Limit (R → ∞)',
        expression: 'n_a / s + n_b / s′ = 0   ⇒   s′ = − (n_b / n_a) s   and   m = +1',
        variables: [
          { symbol: 's′', meaning: 'Apparent distance inside incoming medium (negative = virtual)', unit: 'cm or m' }
        ]
      }
    ],
    examTraps: [
      'Omitting (n_a / n_b) inside magnification and mistakenly writing m = −s′/s like a mirror or thin lens.',
      'Forgetting to reverse R’s sign to NEGATIVE when rays leave an embedded object inside glass through a curved tip into air.',
      'Mixing up s′ sign rules between mirrors (real s′ in front) and refracting surfaces (real s′ in back).'
    ],
    diagramType: 'spherical-refraction'
  },
  {
    id: 'm6',
    code: '008 · Optics',
    unit: 'Geometric Optics',
    title: 'Thin Lenses & Lensmaker’s Equation',
    subtitle: 'Converging vs. diverging profiles, focal points F₁ & F₂, principal lens rays, 6 imaging cases, and lensmaker design',
    estimatedMinutes: 30,
    slidesUrl: '/slides/07-thin-lenses.pdf',
    slideSourceLabel: 'PHY081 008 Geometric Optics · Slides 43–68, 90',
    summary:
      'Derives and applies the thin-lens model—where a lens’s center thickness is negligible compared to object distance, image distance, and focal length. You will master both focal points F₁ and F₂, trace all six converging-lens cases and diverging-lens cases, and design lens focal powers from front and back radii using the Lensmaker’s equation.',
    objectives: [
      'Classify lens shapes by center vs. edge thickness into converging (+, f > 0) and diverging (−, f < 0) lenses.',
      'Explain the physical symmetry of F₁ and F₂ and verify that |f₁| = |f₂| always holds in air even for asymmetric curvatures.',
      'Draw the Parallel, Central, and Focal principal rays for converging and diverging thin lenses.',
      'Predict image location, nature, size, and orientation across all 6 converging-lens cases (including virtual objects) and all diverging-lens cases.',
      'Apply the Lensmaker’s equation 1/f = (n − 1)(1/R₁ − 1/R₂) while keeping refractive surface signs on R₁ and R₂.'
    ],
    concepts: [
      {
        sectionNumber: '7.1',
        heading: 'Thin Lens Sign Convention & Focal Points F₁ and F₂',
        body: 'A thin lens consists of two refracting surfaces close enough together that the image formed by the first surface acts directly as the object for the second surface at zero thickness separation. When surrounded by air on both sides, the combined behavior obeys the symmetric Thin-Lens Equation: 1/s + 1/s′ = 1/f and m = −s′/s.',
        paragraphs: [
          'Thin lenses follow the same incoming/outgoing rule as refracting surfaces: s > 0 on the incoming-ray side (real object) and s < 0 on the outgoing side (virtual object); s′ > 0 on the outgoing-ray side (real image) and s′ < 0 on the incoming side (virtual image). Crucially, focal length f is POSITIVE (+) for converging (convex/center-thicker) lenses and NEGATIVE (−) for diverging (concave/center-thinner) lenses.',
          'Every thin lens possesses two equal-distance focal points on opposite sides: F₁ (first focal point, where rays diverging from or aiming toward F₁ emerge parallel) and F₂ (second focal point, where parallel incoming rays focus or appear to diverge from). For a converging lens (+), F₁ sits on the incoming side and F₂ sits on the outgoing side. For a diverging lens (−), they swap places: F₂ sits virtually on the incoming side and F₁ sits on the outgoing side! Remarkably, |f₁| = |f₂| ALWAYS holds in air even if the two glass faces have completely different curvatures!'
        ],
        keyPoints: [
          'Center thicker than edges in air → converging (+ lens, f > 0); center thinner than edges → diverging (− lens, f < 0).',
          'If BOTH s > 0 and s′ > 0, then m = −s′/s < 0, meaning real images of real objects are ALWAYS inverted.',
          'F₁ and F₂ ALWAYS sit at equal distance |f| from the lens vertex in air, regardless of |R₁| vs |R₂|.'
        ],
        table: {
          caption: 'Table 7.1 — Sign Convention for Thin Lenses',
          headers: ['Quantity', 'Positive (+) Sign', 'Negative (−) Sign'],
          rows: [
            ['Object distance (s)', 'Incoming-ray side (real object)', 'Outgoing-ray side (virtual object)'],
            ['Image distance (s′)', 'Outgoing-ray side (real image)', 'Incoming-ray side (virtual image)'],
            ['Focal length (f)', 'Converging (convex / +) lens', 'Diverging (concave / −) lens'],
            ['Image height y′ & m', 'Upright (erect)', 'Inverted']
          ]
        }
      },
      {
        sectionNumber: '7.2',
        heading: 'Three Principal Rays & All Six Imaging Regimes',
        body: 'To locate an extended object’s image geometrically through any thin lens, trace the three principal rays straight to the mid-plane of the lens and bend them cleanly:',
        paragraphs: [
          '1. Parallel Ray: enters parallel to the optical axis → refracts through F₂ (converging) or bends outward as if originating from virtual F₂ on the incoming side (diverging).',
          '2. Central Ray: passes directly through the lens vertex (center) where both faces are locally parallel → emerges completely undeflected in a straight line.',
          '3. Focal Ray: passes through F₁ (converging) or aims toward F₁ on the far side (diverging) → emerges strictly parallel to the optical axis.',
          'For a converging lens (+), sliding an object inward traces six textbook cases: Case 1 (s > 2f) → real, inverted, diminished; Case 2 (s = 2f) → real, inverted, same size (s′ = 2f); Case 3 (f < s < 2f) → real, inverted, enlarged (projector lens); Case 4 (s = f) → rays emerge parallel to infinity; Case 5 (0 < s < f) → virtual, upright, enlarged on the incoming side (magnifying glass); Case 6 (s < 0, virtual converging object from a preceding lens) → real, upright, diminished inside F₂! Meanwhile, a diverging lens (−) forms a virtual, upright, diminished image for EVERY real object position (both s > |f| and s < |f|).'
        ],
        keyPoints: [
          'Converging lens: real & inverted whenever s > f; virtual, upright & enlarged whenever 0 < s < f.',
          'Diverging lens: ALWAYS virtual, upright, and diminished for any real object (s > 0).',
          'Virtual object (Case 6, s < 0): a diverging lens can even form a real upright image if −|f| < s < 0!'
        ],
        table: {
          caption: 'Table 7.2 — All 6 Converging Lens Cases (Slides 13–14) + Diverging Lens Behavior',
          headers: ['Slide Case & Object Region', 'Image Location (s′)', 'Nature / Orientation / Size'],
          rows: [
            ['Converging Case 1: Outside F₁ (s > 2f)', 'f < s′ < 2f (outgoing)', 'Real, Inverted, Diminished'],
            ['Converging Case 2: Closer to F₁ (s ≈ 2f)', 's′ ≈ 2f (farther away)', 'Real, Inverted (s = 2f gives m = −1)'],
            ['Converging Case 3: Even closer to F₁ (f < s < 2f)', 's′ > 2f (even farther)', 'Real, Inverted, Enlarged'],
            ['Converging Case 4: At F₁ (s = f)', 's′ → ∞', 'Collimated parallel outgoing beam'],
            ['Converging Case 5: Inside F₁ (0 < s < f)', 's′ < 0 (incoming side)', 'Virtual, Upright, Enlarged (magnifier)'],
            ['Converging Case 6: Virtual object (s < 0)', '0 < s′ < f (outgoing)', 'Real, Upright, Diminished'],
            ['Diverging Lens: Any real object (s > 0)', '−|f| < s′ < 0 (incoming)', 'Virtual, Upright, Diminished']
          ]
        }
      },
      {
        sectionNumber: '7.3',
        heading: 'The Lensmaker’s Equation (Curvature to Focal Length)',
        body: 'Applying the spherical refracting surface equation twice in succession—first air → glass (radius R₁), then glass → air (radius R₂)—yields the Lensmaker’s Equation for a thin lens in air: 1/f = (n − 1) (1/R₁ − 1/R₂).',
        paragraphs: [
          'Every curvature sign in the Lensmaker’s equation uses the exact refractive-surface rule from Spherical Refracting Surfaces: R is POSITIVE (+) when its center of curvature C lies on the OUTGOING side of the lens, and NEGATIVE (−) when C lies on the INCOMING side of the lens! A flat face has R → ∞ so 1/R = 0.',
          'Take a symmetric bi-convex lens in air with surface radius magnitude R: light hits the front convex face whose center C₁ lies downstream (outgoing side), so R₁ = +R; then light exits the back face whose center C₂ lies upstream (incoming side), so R₂ = −R. Substituting gives 1/f = (n − 1)(1/R − 1/(−R)) = 2(n − 1)/R > 0! For a symmetric bi-concave lens, R₁ = −R and R₂ = +R, yielding 1/f = −2(n − 1)/R < 0.'
        ],
        keyPoints: [
          'Bi-convex lens: R₁ > 0, R₂ < 0 ⇒ f > 0.',
          'Bi-concave lens: R₁ < 0, R₂ > 0 ⇒ f < 0.',
          'Plano-convex lens: flat face has 1/R = 0, curved face gives 1/f = (n − 1)/|R| regardless of which side faces the object!'
        ],
        insight: {
          title: 'Note on Lecture Slide 26 ("Sign Convention: Refractive Surface")',
          body: 'Slide 26 of the Thin Lenses deck (right before Homework 2) recaps the FRONT vs. BACK sign rule for R₁ and R₂ (−R on FRONT, +R on BACK). Beware of a small typo printed on that slide: it accidentally swaps "(real)" and "(virtual)" next to S′. Remember the true physical rule from Slide 4 & Topic 6: for refracting surfaces and lenses, s′ is POSITIVE (real) on the BACK outgoing side and NEGATIVE (virtual) on the FRONT incoming side.'
        }
      }
    ],
    textbookExamples: [
      {
        id: 'tb-m6-1',
        title: 'Lecture Homework 2 — Unknown Lens from Same-Side Imaging (Last Slide, p27)',
        problem:
          'A lens forms an image of an object. The object is 20.0 cm from the lens. The image is 8.00 cm from the lens on the SAME side as the object. (a) What is the focal length of the lens? Is the lens converging or diverging? (b) If the object is 0.400 cm tall, how tall is the image? Is it erect or inverted? (c) Draw/describe the principal ray diagram.',
        steps: [
          '(a) Because the image forms on the SAME (incoming) side as the object, s′ is negative (virtual): s = +20.0 cm, s′ = −8.00 cm. Apply the thin-lens equation: 1/f = 1/20.0 + 1/(−8.00) = 0.0500 − 0.1250 = −0.0750 cm⁻¹ ⇒ f = −13.33 cm (diverging lens).',
          '(b) Lateral magnification: m = −s′/s = −(−8.00)/20.0 = +0.400 ⇒ y′ = (+0.400)(0.400 cm) = +0.160 cm. Positive y′ and m confirm the image is upright (erect) and diminished.',
          '(c) Principal ray diagram for a diverging lens (f = −13.3 cm): draw the object at s = 20.0 cm to the left of the lens, with F₂ at 13.3 cm on the left and F₁ at 13.3 cm on the right. Trace Ray 1 parallel to the axis, refracting outward as if radiating from virtual F₂ (dashed backward); trace Ray 2 straight through the lens center undeflected; trace Ray 3 aiming toward F₁, refracting parallel (dashed backward). The backward extensions intersect on the incoming side at s′ = −8.00 cm, upright (+0.160 cm).'
        ],
        answer: '(a) f = −13.3 cm (diverging lens),   (b) y′ = +0.160 cm (erect/upright)'
      },
      {
        id: 'tb-m6-2',
        title: 'Textbook Example 7.2 — Asymmetric Crown-Glass Meniscus Lensmaker’s Design',
        problem:
          'A crown-glass converging meniscus lens (n = 1.52) in air has a front convex surface of radius R₁ = +12.0 cm and a concave back surface bulging away from the object with center C₂ also on the outgoing side at R₂ = +24.0 cm. Calculate its focal length f.',
        steps: [
          'Verify both curvature signs: C₁ lies on the outgoing side (R₁ = +12.0 cm); C₂ also lies on the outgoing side (R₂ = +24.0 cm).',
          'Apply Lensmaker’s equation: 1/f = (1.52 − 1)(1/12.0 − 1/24.0) = (0.52)(1/24.0) = 0.02167 cm⁻¹.',
          'Solve for f: f = 1 / 0.02167 = +46.2 cm (positive → converging).'
        ],
        answer: 'f = +46.2 cm (converging)'
      }
    ],
    formulas: [
      {
        id: 'm6-f1',
        name: 'Thin-Lens Equation & Magnification',
        expression: '1 / s + 1 / s′ = 1 / f   and   m = y′ / y = − s′ / s',
        variables: [
          { symbol: 's', meaning: 'Object distance (+ incoming side, − virtual object)', unit: 'cm or m' },
          { symbol: 's′', meaning: 'Image distance (+ real outgoing, − virtual incoming)', unit: 'cm or m' },
          { symbol: 'f', meaning: 'Focal length (+ converging, − diverging)', unit: 'cm or m' }
        ]
      },
      {
        id: 'm6-f2',
        name: 'Lensmaker’s Equation (Lens in Air)',
        expression: '1 / f = (n − 1) (1 / R₁ − 1 / R₂)',
        variables: [
          { symbol: 'n', meaning: 'Refractive index of lens material', unit: 'dimensionless' },
          { symbol: 'R₁, R₂', meaning: 'Front & back radii (+ if C on outgoing side, − if C on incoming side)', unit: 'cm or m' }
        ],
        note: 'Both focal points F₁ and F₂ sit at identical distance |f| from the lens.'
      }
    ],
    examTraps: [
      'Using R₂ = +R instead of −R for a symmetric bi-convex lens (which wrongly gives 1/f = 0!).',
      'Assuming a converging lens only makes real images—for 0 < s < f it creates an enlarged upright virtual image.',
      'Forgetting the minus sign on s′ when an image appears on the SAME side as the incoming object.'
    ],
    diagramType: 'thin-lens'
  },
  {
    id: 'm7',
    code: '008 · Optics',
    unit: 'Geometric Optics',
    title: 'Multi-Lens Systems & Corrective Vision',
    subtitle: 'Sequential optical trains, virtual intermediate objects, compound magnification, lens-order reversal, and eye defects',
    estimatedMinutes: 28,
    slidesUrl: '/slides/08-multi-lens-and-vision.pdf',
    slideSourceLabel: 'PHY081 008 Geometric Optics · Slides 69, 85–89',
    summary:
      'Brings lenses and mirrors together in compound optical systems—microscopes, telescopes, camera objectives, and corrective spectacles. You will learn the master sequential transfer rule s₂ = d − s₁′, handle virtual intermediate objects effortlessly, compute combined compound magnification, and match myopia and hyperopia to their corrective lenses.',
    objectives: [
      'Solve multi-lens and mirror–lens optical trains sequentially along the exact physical propagation order of light.',
      'Apply the transfer relation s₂ = d − s₁′ accurately for both real downstream and virtual upstream intermediate images.',
      'Recognize virtual object conditions (s₁′ > d ⇒ s₂ < 0) and solve the second element without sign errors.',
      'Compute total system magnification m_total = m₁ · m₂ · … and interpret final image orientation.',
      'Diagnose myopia vs. hyperopia from retinal focus position and prescribe the correct diverging (−) or converging (+) lens.'
    ],
    concepts: [
      {
        sectionNumber: '8.1',
        heading: 'Sequential Transfer Rule & Virtual Intermediate Objects',
        body: 'Real optical instruments rarely rely on a single lens. Whether tracing two lenses or a mirror feeding into lenses (such as Lecture Homework 1), every multi-element problem follows one rock-solid rule: analyze the optical elements STRICTLY IN THE ORDER THAT LIGHT STRIKES THEM, treating the image from Element 1 directly as the object for Element 2.',
        paragraphs: [
          'Suppose Element 1 and Element 2 are separated by distance d along the optical axis, and Element 1 produces an image at signed distance s₁′ (measuring + downstream toward Element 2, or − upstream in front of Element 1). Where does that intermediate image sit relative to Element 2? By simple axial geometry: s₂ = d − s₁′.',
          'Check the three possible outcomes of s₂ = d − s₁′ physically every time: (1) If Element 1 forms a virtual image in front (s₁′ < 0), then Image 1 sits upstream farther than d from Element 2, giving s₂ = d + |s₁′| > 0 (a real object for Element 2). (2) If Element 1 forms a real image between the two lenses (0 < s₁′ < d), then s₂ = d − s₁′ > 0 (still a real object sitting in front of Element 2). (3) If Element 1 converges rays toward a focus located PAST Element 2 (s₁′ > d), those rays hit Element 2 BEFORE ever reaching their focus! Thus, s₂ = d − s₁′ < 0—a VIRTUAL OBJECT for Element 2!'
        ],
        keyPoints: [
          'Transfer equation between lenses separated by d: s₂ = d − s₁′.',
          'If s₁′ > d, Image 1 lies past Element 2 → s₂ is NEGATIVE (virtual object).',
          'Never skip sketching where s₁′ sits relative to Element 2; direction along the light path determines every sign!'
        ],
        table: {
          caption: 'Table 8.1 — Interpreting Intermediate Object Distance s₂ = d − s₁′',
          headers: ['Intermediate Image 1 Position', 'Sign of s₁′', 'Resulting s₂ = d − s₁′', 'Object Type for Element 2'],
          rows: [
            ['Upstream of Element 1 (virtual)', 's₁′ < 0', 's₂ = d + |s₁′| > d > 0', 'Real object (> d in front)'],
            ['Between Element 1 & Element 2', '0 < s₁′ < d', 's₂ = d − s₁′ > 0', 'Real object in front of Element 2'],
            ['Exactly at Element 2 vertex', 's₁′ = d', 's₂ = 0', 'Image falls right on Element 2 (passes undeflected)'],
            ['Downstream PAST Element 2', 's₁′ > d', 's₂ = d − s₁′ < 0', 'Virtual object (rays converge beyond Element 2)']
          ]
        }
      },
      {
        sectionNumber: '8.2',
        heading: 'Compound Magnification & Reversing Lens Order',
        body: 'In a compound train of k elements, each element multiplies the height of the previous intermediate image: y₁′ = m₁ y, y₂′ = m₂ y₁′ = (m₁ m₂) y, and so on. Therefore, total lateral magnification is ALWAYS the PRODUCT of individual magnifications: m_total = m₁ · m₂ · … · m_k (never the sum!).',
        paragraphs: [
          'The sign of m_total gives the final image orientation relative to the ORIGINAL object: positive m_total means finally upright (for example, two successive inversions: (−)(−) = +!), while negative m_total means finally inverted. Similarly, whether the FINAL image is real or virtual depends ONLY on the final image distance s_final′ relative to the LAST element—even if intermediate images were virtual!',
          'Be careful when swapping the order of two unequal lenses at fixed spacing d (as tested in Lecture Seatwork Part C): even though 1/f₁ and 1/f₂ look symmetric in isolation, reversing Lens 1 and Lens 2 completely changes s₁′, alters s₂ = d − s₁′, and produces a totally different final image position, size, and magnification!'
        ],
        keyPoints: [
          'Total magnification: m_total = m₁ × m₂ × … (MULTIPLY, never add!).',
          'Final nature (real vs. virtual) is governed strictly by the sign of the final element’s s_final′.',
          'Swapping Lens 1 and Lens 2 in an asymmetric bench changes BOTH final image position and magnification.'
        ]
      },
      {
        sectionNumber: '8.3',
        heading: 'Human Eye Defects: Myopia & Hyperopia Correction',
        body: 'The human eye acts like a variable-focus camera whose cornea and crystalline lens form a real, inverted image directly onto the light-sensitive retina at the back of the eyeball. When the cornea curvature or eyeball length falls slightly out of balance, corrective spectacles restore sharp retinal focus.',
        paragraphs: [
          'In MYOPIA (nearsightedness / shortsightedness), the eye’s optical system is too strong—or the eyeball too elongated—so parallel rays from distant objects converge TOO SOON, forming a sharp focus IN FRONT of the retina. To push that focus backward onto the retina, eyeglasses must spread incoming rays slightly outward using a DIVERGING (−, concave) lens with negative focal length.',
          'In HYPEROPIA (farsightedness), the relaxed lens system is too weak—or the eyeball too short—so diverging rays from nearby books or phones cannot bend sharply enough and would converge BEHIND the retina. To add focusing power and pull the image forward onto the retina, corrective lenses use a CONVERGING (+, convex) lens with positive focal length.'
        ],
        keyPoints: [
          'Normal relaxed eye: parallel distant rays focus cleanly right on the retina.',
          'Myopia (nearsightedness): focus lands IN FRONT of retina → corrected with a DIVERGING (−) lens.',
          'Hyperopia (farsightedness): focus lands BEHIND retina → corrected with a CONVERGING (+) lens.'
        ],
        insight: {
          title: 'Why the Topic 8 Slide Deck Has 1 Concept Slide + 4 Worked Problems',
          body: 'In the original 008 Geometric Optics presentation, Slide 69 (this topic’s opening eye-defects diagram) was the sole conceptual slide after Thin Lenses, followed by Examples 4–5, Seatwork, and Homework 1 (Slides 85–89). Because multi-lens optical trains apply the exact same thin-lens and mirror equations sequentially with s₂ = d − s₁′ and m_total = m₁ · m₂, the lecture teaches multi-lens analysis directly through those four worked problems—all fully solved below.'
        }
      }
    ],
    textbookExamples: [
      {
        id: 'tb-m7-1',
        title: 'Lecture Example 4 — Two Converging Lenses Producing a Virtual Object (Slides 2–3)',
        problem:
          'Two identical converging thin lenses, each of focal length f₁ = f₂ = +10.0 cm, are separated by d = 15.0 cm. A real object stands s₁ = 15.0 cm to the left of Lens 1. Find (a) the final image location relative to Lens 2, (b) whether it is real or virtual, and (c) whether it is upright or inverted relative to the original object.',
        steps: [
          'Solve Lens 1: 1/s₁′ = 1/10.0 − 1/15.0 = (3 − 2)/30 = 1/30 ⇒ s₁′ = +30.0 cm downstream of Lens 1; m₁ = −30.0 / 15.0 = −2.00.',
          'Transfer to Lens 2 (d = 15.0 cm): since s₁′ = 30.0 cm > d = 15.0 cm, Image 1 forms 15.0 cm PAST Lens 2! Therefore s₂ = d − s₁′ = 15.0 − 30.0 = −15.0 cm (virtual object!).',
          'Solve Lens 2: 1/s₂′ = 1/10.0 − 1/(−15.0) = 1/10.0 + 1/15.0 = 5/30 = 1/6.0 ⇒ s₂′ = +6.00 cm to the right of Lens 2 (real final image).',
          'Compute total magnification: m₂ = −s₂′/s₂ = −(+6.00)/(−15.0) = +0.400 ⇒ m_total = m₁ · m₂ = (−2.00)(+0.400) = −0.800 (inverted).'
        ],
        answer: '6.00 cm to the right of Lens 2; Real; Inverted (m_total = −0.800)'
      },
      {
        id: 'tb-m7-2',
        title: 'Lecture Example 5 — Diverging Lens Paired with Converging Lens (Slide 4)',
        problem:
          'A diverging lens (f₁ = −10.0 cm) sits 20.0 cm to the left of a converging lens (f₂ = +20.0 cm). A real object 3.00 cm tall stands 20.0 cm to the left of the diverging lens. Verify that the final image is 3.00 cm tall and real.',
        steps: [
          'Solve Lens 1 (diverging): 1/s₁′ = 1/(−10.0) − 1/20.0 = −3/20 ⇒ s₁′ = −6.667 cm (virtual, 6.67 cm left of Lens 1); m₁ = −(−6.667)/20.0 = +1/3.',
          'Transfer to Lens 2 (d = 20.0 cm): s₂ = 20.0 − (−6.667) = +26.667 cm (real object in front of Lens 2).',
          'Solve Lens 2 (converging): 1/s₂′ = 1/20.0 − 1/26.667 = 1/20 − 3/80 = 1/80 ⇒ s₂′ = +80.0 cm to the right of Lens 2 (real!).',
          'Compute total magnification & height: m₂ = −80.0 / 26.667 = −3.00 ⇒ m_total = (+1/3)(−3.00) = −1.00 ⇒ |y₂′| = 1.00 × 3.00 cm = 3.00 cm (inverted, real).'
        ],
        answer: 's₂′ = +80.0 cm right of Lens 2 (real),  y₂′ = −3.00 cm (3.00 cm tall, inverted)'
      },
      {
        id: 'tb-m7-3',
        title: 'Lecture Seatwork — Converging + Diverging Lens Pair & Reversed Order (Slide 5)',
        problem:
          'An object is placed 35.5 cm to the left of a converging lens (f₁ = +18.8 cm). A diverging lens (f₂ = −88 cm) stands at distance d to the right of the first lens. (A) Find the image formed by the first lens and its magnification. (B) If d = 53.6 cm, find the final image location, magnification, real/virtual nature, and upright/inverted orientation. (C) If the two lenses in (B) are reversed, find and describe the new final image.',
        steps: [
          '(A) First lens (s₁ = 35.5 cm, f₁ = +18.8 cm): 1/s₁′ = 1/18.8 − 1/35.5 ⇒ s₁′ = +39.96 cm to the right of Lens 1; m₁ = −39.96 / 35.5 = −1.13.',
          '(B) Transfer to diverging lens (d = 53.6 cm): s₂ = 53.6 − 39.96 = +13.64 cm (real object in front of Lens 2). Then 1/s₂′ = 1/(−88) − 1/13.64 ⇒ s₂′ = −11.81 cm (11.8 cm to the left of Lens 2, virtual!). Magnification m₂ = −(−11.81)/13.64 = +0.866 ⇒ m_total = (−1.126)(+0.866) = −0.975 (inverted, slightly diminished).',
          '(C) Reversed order (diverging f₁ = −88 cm first at s₁ = 35.5 cm, converging f₂ = +18.8 cm second at d = 53.6 cm): 1/s₁′ = 1/(−88) − 1/35.5 ⇒ s₁′ = −25.30 cm (m₁ = +0.713). Now s₂ = 53.6 − (−25.30) = +78.90 cm ⇒ 1/s₂′ = 1/18.8 − 1/78.90 ⇒ s₂′ = +24.68 cm to the right of the converging lens; m₂ = −24.68/78.90 = −0.313 ⇒ m_total = (+0.713)(−0.313) = −0.223 (real, inverted, diminished).'
        ],
        answer: '(A) s₁′ = +40.0 cm, m₁ = −1.13;   (B) s₂′ = −11.8 cm (virtual, inverted, m = −0.975);   (C) s₂′ = +24.7 cm right of 2nd lens (real, inverted, m = −0.223)'
      },
      {
        id: 'tb-m7-4',
        title: 'Lecture Homework 1 — Convex Mirror + Convex Lens + Concave Lens Train (Slide 6)',
        problem:
          'Given f_convex_mirror = −6.0 cm, f_convex_lens = +10.0 cm, and f_concave_lens = −15.0 cm: an upright arrow sits 8.0 cm to the right of the convex mirror and 8.0 cm to the left of the convex lens; the concave lens sits 15.0 cm to the right of the convex lens. Trace light that travels from Object → Convex Mirror → reflects rightward through Convex Lens → passes through Concave Lens. Locate the final image and classify it as real/virtual and erect/inverted.',
        steps: [
          'Step 1 — Convex Mirror (s₁ = +8.0 cm, f = −6.0 cm): 1/s₁′ = 1/(−6.0) − 1/8.0 = −7/24 ⇒ s₁′ = −3.43 cm (3.43 cm behind/left of mirror); m₁ = −(−3.429)/8.0 = +3/7 = +0.429 (virtual, upright).',
          'Step 2 — Convex Lens (distance from mirror to convex lens is 8.0 + 8.0 = 16.0 cm): s₂ = 16.0 − (−3.429) = +19.43 cm. Apply 1/s₂′ = 1/10.0 − 1/19.429 ⇒ s₂′ = +20.61 cm to the right of the convex lens; m₂ = −20.606 / 19.429 = −1.061.',
          'Step 3 — Concave Lens (separated by d = 15.0 cm to the right of convex lens): since s₂′ = 20.61 cm > 15.0 cm, Image 2 lies 5.61 cm PAST the concave lens ⇒ virtual object s₃ = 15.0 − 20.606 = −5.61 cm!',
          'Solve Concave Lens (f₃ = −15.0 cm): 1/s₃′ = 1/(−15.0) − 1/(−5.606) = −0.06667 + 0.17838 = +0.1117 cm⁻¹ ⇒ s₃′ = +8.95 cm to the right of the concave lens (REAL!).',
          'Total magnification: m₃ = −(+8.952)/(−5.606) = +1.597 ⇒ m_total = (+0.429)(−1.061)(+1.597) = −0.726 (INVERTED relative to original object).'
        ],
        answer: '(b) 8.95 cm to the right of the concave lens;   (c) Real (s₃′ > 0);   (d) Inverted (m_total = −0.726)'
      }
    ],
    formulas: [
      {
        id: 'm7-f1',
        name: 'Two-Element Object Transfer Rule',
        expression: 's₂ = d − s₁′',
        variables: [
          { symbol: 'd', meaning: 'Axial separation between Element 1 and Element 2', unit: 'cm or m' },
          { symbol: 's₁′', meaning: 'Signed image distance from Element 1 (+ downstream, − upstream)', unit: 'cm or m' },
          { symbol: 's₂', meaning: 'Object distance for Element 2 (+ real, − virtual object)', unit: 'cm or m' }
        ],
        note: 'Always verify physically whether Image 1 sits upstream (s₂ > 0) or downstream past Element 2 (s₂ < 0).'
      },
      {
        id: 'm7-f2',
        name: 'Compound Lateral Magnification',
        expression: 'm_total = m₁ · m₂ · … · m_k',
        variables: [
          { symbol: 'm_total', meaning: 'Final image height divided by initial object height', unit: 'dimensionless' },
          { symbol: 'm₁, m₂', meaning: 'Magnifications of individual optical elements', unit: 'dimensionless' }
        ]
      }
    ],
    examTraps: [
      'Entering +|s₁′| when Image 1 lands PAST Lens 2—because rays have not focused yet, s₂ = d − s₁′ MUST be negative.',
      'Adding magnifications (m₁ + m₂) instead of multiplying them (m₁ × m₂).',
      'Mixing up eye defect lens signs: myopia needs diverging (−) to push focus back; hyperopia needs converging (+) to pull focus forward.'
    ],
    diagramType: 'two-lens-eye'
  }
];
