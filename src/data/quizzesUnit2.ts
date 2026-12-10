import { QuizQuestion } from '../types/optics';

// Unit 2: Modules m4, m5, m6, m7 -> 40 MCQs (10 A, 10 B, 10 C, 10 D) + 40 Identifications
export const UNIT2_QUIZZES: QuizQuestion[] = [
  // ==================== MODULE 4 (10 MCQs: 3 A, 2 B, 3 C, 2 D) ====================
  {
    id: 'q-m4-mcq1',
    type: 'mcq',
    moduleId: 'm4',
    prompt:
      'A stage lighting tech aims a concave mirror (f = +2.0 m) at a candle and tries to project a bright upright image directly onto a theater wall. Why does the wall show only an inverted or blurry spot?',
    options: [
      'Real images formed by single concave mirrors of real objects are inverted',
      'Concave mirrors always place virtual images strictly behind the mirror',
      'Wall projection requires negative focal length to diverge rays outward',
      'Lateral magnification changes sign only when object height exceeds radius'
    ],
    correctIndex: 0,
    explanation:
      'For any real object (s > 0) forming a projectable real image (s′ > 0) in a single mirror, m = −s′/s is negative, meaning the projected image must be inverted.'
  },
  {
    id: 'q-m4-mcq2',
    type: 'mcq',
    moduleId: 'm4',
    prompt:
      'A cosmetic mirror designer places a shopper’s face at s = 12 cm in front of a concave mirror with radius of curvature R = +40 cm. What image does the shopper observe?',
    options: [
      'A real, inverted, enlarged image floating behind the shopper',
      'A virtual, upright, enlarged image situated behind the mirror',
      'A virtual, upright, diminished image tucked right near the vertex',
      'A real, inverted, same-size image projected at the focal point'
    ],
    correctIndex: 1,
    explanation:
      'f = R/2 = +20 cm. Because s = 12 cm < f, 1/s′ = 1/20 − 1/12 = −1/30 ⇒ s′ = −30 cm (virtual behind mirror) and m = −(−30)/12 = +2.5 (upright, enlarged).'
  },
  {
    id: 'q-m4-mcq3',
    type: 'mcq',
    moduleId: 'm4',
    prompt:
      'A store owner installs a wide-angle convex security mirror (R = −1.20 m) above an aisle. Regardless of where a customer walks in front of it, what image characteristics always hold?',
    options: [
      'Real, inverted, and magnified when closer than the focal point',
      'Virtual, inverted, and enlarged when farther than center of curvature',
      'Virtual, upright, and diminished behind the mirror surface',
      'Real, upright, and same size as the standing customer'
    ],
    correctIndex: 2,
    explanation:
      'For a convex mirror (f < 0) and any real object (s > 0), 1/s′ = 1/f − 1/s is always negative with |s′| < s, yielding a virtual, upright, diminished image.'
  },
  {
    id: 'q-m4-mcq4',
    type: 'mcq',
    moduleId: 'm4',
    prompt:
      'While sketching a principal-ray diagram for a spherical concave mirror, a student draws a ray from the object tip passing straight through the center of curvature C. How does it reflect?',
    options: [
      'Parallel to the optical axis passing above the object tip',
      'Through the focal point F at half the radius of curvature',
      'Symmetrically across the optical axis below the vertex V',
      'Straight back along its incoming path because incidence is normal'
    ],
    correctIndex: 3,
    explanation:
      'A radial ray passing through (or aimed at) C strikes the spherical surface along a radius (90° normal incidence), reflecting directly back along itself.'
  },
  {
    id: 'q-m4-mcq5',
    type: 'mcq',
    moduleId: 'm4',
    prompt:
      'In an optics test, a convex mirror with |R| = 30.0 cm forms an image of an object 20.0 cm in front of it. A student substitutes R = +30.0 cm into the mirror equation. What error results?',
    options: [
      'Treating a convex mirror as concave predicts an inverted real image',
      'Using positive R yields the exact correct distance with opposite sign',
      'Substituting R = +30.0 cm produces zero magnification at all distances',
      'Positive R turns the mirror into a flat plane mirror with s′ = −20 cm'
    ],
    correctIndex: 0,
    explanation:
      'For convex mirrors, center C lies behind the mirror, so f and R MUST be negative (−30.0 cm). Using +30.0 cm models a concave mirror instead (predicting real s′ = +60 cm instead of −8.57 cm).'
  },
  {
    id: 'q-m4-mcq6',
    type: 'mcq',
    moduleId: 'm4',
    prompt:
      'A laser alignment rig places a tiny LED at the exact focal point F (s = f) of a concave parabolic/spherical mirror. Where do the reflected outgoing rays go?',
    options: [
      'They converge tightly at C to form an inverted real point',
      'They emerge parallel to the optic axis, forming an image at infinity',
      'They diverge from −f behind the mirror to form a diminished image',
      'They reflect directly back into F with magnification equal to −1'
    ],
    correctIndex: 1,
    explanation:
      'Setting s = f in 1/s + 1/s′ = 1/f gives 1/s′ = 0, so s′ = ∞ and outgoing reflected rays travel parallel to the optical axis (used in searchlights).'
  },
  {
    id: 'q-m4-mcq7',
    type: 'mcq',
    moduleId: 'm4',
    prompt:
      'An object stands 1.8 m from a flat plane bathroom mirror. As the person steps 0.5 m backward away from the mirror, how does the distance between the person and their virtual image change?',
    options: [
      'It increases by 0.5 m because the image stays fixed behind glass',
      'It stays unchanged because plane mirrors preserve magnification m = 1',
      'It increases by 1.0 m because both object and image shift by 0.5 m',
      'It doubles from 1.8 m to 3.6 m regardless of step size'
    ],
    correctIndex: 2,
    explanation:
      'Initial separation is 2(1.8) = 3.6 m. Stepping back 0.5 m puts s = 2.3 m and image 2.3 m behind, so total separation becomes 4.6 m (an increase of 1.0 m).'
  },
  {
    id: 'q-m4-mcq8',
    type: 'mcq',
    moduleId: 'm4',
    prompt:
      'A student wants a concave mirror (f = +15 cm) to produce a real image that is the exact same height as the object (m = −1). Where should the object be placed?',
    options: [
      'At s = 7.5 cm halfway between vertex V and focal point F',
      'At s = 15 cm directly on the primary focal point F',
      'At s = 45 cm well beyond the center of curvature C',
      'At s = 30 cm directly at the center of curvature C'
    ],
    correctIndex: 3,
    explanation:
      'When s = 2f = R = 30 cm, 1/s′ = 1/15 − 1/30 = 1/30 ⇒ s′ = +30 cm and m = −30/30 = −1 (real, inverted, same size).'
  },
  {
    id: 'q-m4-mcq9',
    type: 'mcq',
    moduleId: 'm4',
    prompt:
      'How can you distinguish a real mirror image from a virtual mirror image experimentally without relying on equations?',
    options: [
      'Look into the mirror from an oblique angle to see if colors separate',
      'Check whether the image appears larger than the original physical object',
      'Place a white index card at the image location to see if it projects crisply',
      'Measure whether the reflected ray bends away from the mirror vertex'
    ],
    correctIndex: 2,
    explanation:
      'Outgoing rays physically pass through a real image point, allowing it to be projected onto a physical screen, whereas virtual images cannot be projected.'
  },
  {
    id: 'q-m4-mcq10',
    type: 'mcq',
    moduleId: 'm4',
    prompt:
      'A central principal ray strikes the vertex V of a concave mirror at 14° above the optical axis. Which outgoing path does it take after reflection?',
    options: [
      'It passes horizontally parallel to the optical axis at height y',
      'It reflects downward at 14° below the optical axis symmetrically',
      'It passes vertically through the focal point F at 90° to axis',
      'It travels backward along the exact same incoming 14° trajectory'
    ],
    correctIndex: 1,
    explanation:
      'At vertex V, the optical axis itself is the surface normal, so a central ray reflects at equal angle (14°) on the opposite side of the optical axis.'
  },

  // ==================== MODULE 4 (10 Identifications) ====================
  {
    id: 'q-m4-id1',
    type: 'id',
    moduleId: 'm4',
    prompt:
      'An object is placed 18.0 cm in front of a concave spherical mirror of radius R = +20.0 cm. Find the signed image distance s′ in centimeters.',
    displayAnswer: '22.5 cm',
    acceptedAnswers: ['22.5', '+22.5', '22.5 cm', '+22.5 cm'],
    numericTolerance: 0.2,
    explanation: '1/s′ = 2/20.0 − 1/18.0 = 1/10 − 1/18 = 4/90 ⇒ s′ = +22.5 cm.',
    ladder: [
      { label: 'Given', detail: 'Concave mirror (R > 0).', math: 's = 18.0 cm,  R = +20.0 cm ⇒ f = +10.0 cm' },
      { label: 'Formula', detail: 'Spherical mirror equation.', math: '1/s′ = 1/f − 1/s' },
      { label: 'Substitute', detail: 'Compute reciprocal.', math: '1/s′ = 1/10.0 − 1/18.0 = 4/90.0 cm⁻¹' },
      { label: 'Final Answer', detail: 'Invert to get s′.', math: '22.5 cm' }
    ]
  },
  {
    id: 'q-m4-id2',
    type: 'id',
    moduleId: 'm4',
    prompt:
      'For the same 18.0 cm object in front of the concave mirror (s′ = +22.5 cm), compute the exact lateral magnification m (include sign).',
    displayAnswer: '-1.25',
    acceptedAnswers: ['-1.25', '−1.25'],
    numericTolerance: 0.03,
    explanation: 'm = −s′/s = −22.5 / 18.0 = −1.25 (inverted, enlarged).',
    ladder: [
      { label: 'Given', detail: 'Object and image distances.', math: 's = 18.0 cm,  s′ = +22.5 cm' },
      { label: 'Formula', detail: 'Mirror lateral magnification.', math: 'm = −s′ / s' },
      { label: 'Substitute', detail: 'Divide distances with minus sign.', math: 'm = −(22.5 / 18.0) = −1.25' },
      { label: 'Final Answer', detail: 'Signed magnification.', math: '-1.25' }
    ]
  },
  {
    id: 'q-m4-id3',
    type: 'id',
    moduleId: 'm4',
    prompt:
      'An object stands 18.0 cm in front of a CONVEX spherical mirror of radius magnitude 20.0 cm (R = −20.0 cm). Find the signed image distance s′ in centimeters.',
    displayAnswer: '-6.43 cm',
    acceptedAnswers: ['-6.43', '−6.43', '-6.43 cm', '−6.43 cm', '-45/7'],
    numericTolerance: 0.1,
    explanation: '1/s′ = 2/(−20.0) − 1/18.0 = −1/10 − 1/18 = −7/45 ⇒ s′ = −45/7 = −6.43 cm.',
    ladder: [
      { label: 'Given', detail: 'Convex mirror has negative R and f.', math: 's = 18.0 cm,  R = −20.0 cm ⇒ f = −10.0 cm' },
      { label: 'Formula', detail: 'Mirror equation.', math: '1/s′ = 1/f − 1/s' },
      { label: 'Substitute', detail: 'Add negative reciprocals.', math: '1/s′ = −1/10.0 − 1/18.0 = −14/90.0' },
      { label: 'Final Answer', detail: 'Virtual image behind mirror.', math: '-6.43 cm' }
    ]
  },
  {
    id: 'q-m4-id4',
    type: 'id',
    moduleId: 'm4',
    prompt:
      'Name the principal mirror ray directed through or away from the center of curvature C that reflects straight back along its original line.',
    displayAnswer: 'radial ray',
    acceptedAnswers: ['radial ray', 'radial'],
    explanation:
      'The radial ray meets the spherical mirror along a surface normal passing through C and reverses along its own path.'
  },
  {
    id: 'q-m4-id5',
    type: 'id',
    moduleId: 'm4',
    prompt:
      'A concave mirror forms a real image on a wall 6.00 m away from the mirror when a lamp sits 2.00 m in front of the mirror. Compute the mirror’s focal length f in meters.',
    displayAnswer: '1.50 m',
    acceptedAnswers: ['1.5', '1.50', '1.5 m', '1.50 m', '+1.50 m'],
    numericTolerance: 0.03,
    explanation: '1/f = 1/2.00 + 1/6.00 = 4/6.00 ⇒ f = 1.50 m.',
    ladder: [
      { label: 'Given', detail: 'Real object and real wall image.', math: 's = 2.00 m,  s′ = +6.00 m' },
      { label: 'Formula', detail: 'Mirror equation.', math: '1/f = 1/s + 1/s′' },
      { label: 'Substitute', detail: 'Add fractions.', math: '1/f = 1/2.00 + 1/6.00 = 0.6667 m⁻¹' },
      { label: 'Final Answer', detail: 'Take reciprocal.', math: '1.50 m' }
    ]
  },
  {
    id: 'q-m4-id6',
    type: 'id',
    moduleId: 'm4',
    prompt:
      'A concave mirror (f = +15.0 cm) is used as a shaving mirror with a face at s = 10.0 cm. Calculate the lateral magnification m (include sign).',
    displayAnswer: '+3.00',
    acceptedAnswers: ['3', '3.0', '3.00', '+3', '+3.0', '+3.00'],
    numericTolerance: 0.05,
    explanation: '1/s′ = 1/15 − 1/10 = −1/30 ⇒ s′ = −30.0 cm; m = −(−30.0)/10.0 = +3.00.',
    ladder: [
      { label: 'Find s′', detail: 'Use mirror equation.', math: '1/s′ = 1/15.0 − 1/10.0 = −1/30.0 ⇒ s′ = −30.0 cm' },
      { label: 'Formula', detail: 'Magnification.', math: 'm = −s′ / s' },
      { label: 'Substitute', detail: 'Plug s′ and s.', math: 'm = −(−30.0) / 10.0' },
      { label: 'Final Answer', detail: 'Upright enlarged magnification.', math: '+3.00' }
    ]
  },
  {
    id: 'q-m4-id7',
    type: 'id',
    moduleId: 'm4',
    prompt:
      'What optical point is defined as the intersection of the spherical mirror surface with the principal optical axis?',
    displayAnswer: 'vertex',
    acceptedAnswers: ['vertex', 'v', 'mirror vertex'],
    explanation:
      'The vertex V is the point where the optical axis meets the reflective or refracting surface; object and image distances s, s′ are measured from V.'
  },
  {
    id: 'q-m4-id8',
    type: 'id',
    moduleId: 'm4',
    prompt:
      'A convex side-view car mirror has focal length f = −80.0 cm. An approaching car stands 12.0 m (1200 cm) in front of the mirror. Find the signed image distance s′ in centimeters.',
    displayAnswer: '-75.0 cm',
    acceptedAnswers: ['-75', '-75.0', '-75 cm', '-75.0 cm', '−75.0 cm', '−75'],
    numericTolerance: 0.5,
    explanation: '1/s′ = 1/(−80.0) − 1/1200 = −16/1200 ⇒ s′ = −1200/16 = −75.0 cm.',
    ladder: [
      { label: 'Given', detail: 'Convert 12.0 m to cm.', math: 'f = −80.0 cm,  s = 1200 cm' },
      { label: 'Formula', detail: 'Mirror equation.', math: '1/s′ = 1/f − 1/s' },
      { label: 'Substitute', detail: 'Common denominator 1200.', math: '1/s′ = −15/1200 − 1/1200 = −16/1200' },
      { label: 'Final Answer', detail: 'Invert for s′.', math: '-75.0 cm' }
    ]
  },
  {
    id: 'q-m4-id9',
    type: 'id',
    moduleId: 'm4',
    prompt:
      'For a plane mirror with an object at s = +35.0 cm, state the signed image distance s′ in centimeters.',
    displayAnswer: '-35.0 cm',
    acceptedAnswers: ['-35', '-35.0', '-35 cm', '-35.0 cm', '−35.0 cm', '−35'],
    numericTolerance: 0.1,
    explanation: 'From 1/s + 1/s′ = 0, s′ = −s = −35.0 cm (virtual image 35.0 cm behind the plane mirror).'
  },
  {
    id: 'q-m4-id10',
    type: 'id',
    moduleId: 'm4',
    prompt:
      'In a two-mirror train, a convex mirror (f = −24.0 cm) forms a virtual image at s₁′ = −7.06 cm. If a plane mirror sits 20.0 cm in front of the convex mirror, how far (in cm) is Image 1 from the plane mirror?',
    displayAnswer: '27.06 cm',
    acceptedAnswers: ['27.06', '27.1', '27.06 cm', '27.1 cm'],
    numericTolerance: 0.1,
    explanation: 'Image 1 is 7.06 cm behind the convex mirror, so s₂ = 20.0 + 7.06 = 27.06 cm in front of the plane mirror.',
    ladder: [
      { label: 'Given', detail: 'Separation and Image 1 position.', math: 'd = 20.0 cm,  s₁′ = −7.06 cm' },
      { label: 'Geometry', detail: 'Virtual image lies behind convex mirror.', math: 's₂ = d + |s₁′|' },
      { label: 'Substitute', detail: 'Add distances.', math: 's₂ = 20.0 + 7.06 = 27.06 cm' },
      { label: 'Final Answer', detail: 'Object distance to plane mirror.', math: '27.06 cm' }
    ]
  },

  // ==================== MODULE 5 (10 MCQs: 2 A, 3 B, 2 C, 3 D) ====================
  {
    id: 'q-m5-mcq1',
    type: 'mcq',
    moduleId: 'm5',
    prompt:
      'A physics student moves from mirror problems to spherical refracting surface problems and expects a positive image distance s′ to lie on the front incoming side. What happens instead?',
    options: [
      'Real transmitted images form on the back outgoing side where s′ is positive',
      'Refracting surfaces never produce real images at any object distance',
      'Positive image distance moves to the front only when n_a exceeds n_b',
      'Real images always form exactly at the center of curvature C instead'
    ],
    correctIndex: 0,
    explanation:
      'For refracting surfaces, outgoing rays transmit through the boundary into the back region; therefore real images have s′ > 0 in the back, while virtual images have s′ < 0 in front.'
  },
  {
    id: 'q-m5-mcq2',
    type: 'mcq',
    moduleId: 'm5',
    prompt:
      'An air bubble sits inside a solid plastic paperweight (n = 1.50) behind a hemispherical surface of radius 10 cm bulging outward into air. When viewed from outside in air, what sign must R take in the refracting equation?',
    options: [
      'Positive, because the outer plastic face bulges outward like a lens',
      'Negative, because center C lies inside the plastic on the incoming side',
      'Positive, because refractive index drops from 1.50 down to 1.00',
      'Zero, because light leaving a solid hemisphere experiences no curvature'
    ],
    correctIndex: 1,
    explanation:
      'Light travels from plastic (incoming/front) out into air (outgoing/back). Because center C lies inside the plastic on the incoming side, R = −10 cm.'
  },
  {
    id: 'q-m5-mcq3',
    type: 'mcq',
    moduleId: 'm5',
    prompt:
      'A biology slide uses a hemispherical glass dome (n = 1.50) in air (n = 1.00) with R = +10 cm bulging toward the incoming light. If an object in air stands very far away (s → ∞), where inside the glass does the image focus?',
    options: [
      'At s′ = +10 cm directly on the center of curvature C',
      'At s′ = +20 cm twice as far as the radius of curvature',
      'At s′ = +30 cm deep inside the glass medium behind the dome',
      'At s′ = −30 cm virtually inside the air space in front'
    ],
    correctIndex: 2,
    explanation:
      'Setting 1/s = 0 in 1.00/s + 1.50/s′ = (1.50 − 1.00)/10 = 0.05 gives 1.50/s′ = 0.05 ⇒ s′ = +30 cm.'
  },
  {
    id: 'q-m5-mcq4',
    type: 'mcq',
    moduleId: 'm5',
    prompt:
      'An optics student calculates the height of a magnified insect embedded inside amber behind a curved surface using m = −s′/s and gets a 50% error. What factor was omitted?',
    options: [
      'The surface radius squared in the denominator of magnification',
      'The sine of the critical angle at the curved amber interface',
      'Subtracting 1 from the refractive index inside the numerator',
      'The refractive index ratio n_a / n_b multiplying −s′ / s'
    ],
    correctIndex: 3,
    explanation:
      'For a refracting surface, lateral magnification is m = −(n_a s′)/(n_b s); omitting n_a/n_b gives the mirror formula, which fails when n_a ≠ n_b.'
  },
  {
    id: 'q-m5-mcq5',
    type: 'mcq',
    moduleId: 'm5',
    prompt:
      'What happens to the spherical refracting surface formula n_a/s + n_b/s′ = (n_b − n_a)/R when the curved boundary is flattened into a plane aquarium window (R → ∞)?',
    options: [
      'The right side vanishes to zero, yielding n_a/s + n_b/s′ = 0',
      'The left side vanishes, forcing s′ to equal the window thickness',
      'Both refractive indices cancel, giving 1/s + 1/s′ = 0 like a mirror',
      'Magnification drops to zero because flat glass cannot form images'
    ],
    correctIndex: 0,
    explanation:
      'As R → ∞, (n_b − n_a)/R → 0, reducing the equation to n_a/s + n_b/s′ = 0, which gives apparent depth s′ = −(n_b/n_a)s and m = +1.'
  },
  {
    id: 'q-m5-mcq6',
    type: 'mcq',
    moduleId: 'm5',
    prompt:
      'A clear glass marble (n = 1.50) has a speck inside 8.0 cm from the front curved face (|R| = 10 cm). Viewed through the flat back face 17.0 cm away instead, how tall does the 5.0 cm speck look?',
    options: [
      'Enlarged to 7.5 cm because glass magnifies by factor 1.50',
      'Unchanged at 5.0 cm because plane refraction has m = +1',
      'Reduced to 3.33 cm because air lowers the refractive ratio',
      'Inverted to −5.0 cm because light crosses a flat boundary'
    ],
    correctIndex: 1,
    explanation:
      'Across a plane refracting surface, s′ = −(n_b/n_a)s, so m = −(n_a s′)/(n_b s) = +1; lateral size stays unchanged (5.0 cm).'
  },
  {
    id: 'q-m5-mcq7',
    type: 'mcq',
    moduleId: 'm5',
    prompt:
      'Light in air (n_a = 1.00) enters a concave hemispherical glass cavity (n_b = 1.50) whose center C sits on the incoming air side (R < 0). For any real object in air (s > 0), what image forms?',
    options: [
      'Always a real, inverted image inside the glass medium',
      'Always a real, upright image exactly at center of curvature C',
      'Always a virtual image on the incoming air side (s′ < 0)',
      'Always an image at infinity regardless of object position'
    ],
    correctIndex: 2,
    explanation:
      'With n_b > n_a and R < 0, the right-hand side (n_b − n_a)/R is negative; subtracting +n_a/s makes n_b/s′ even more negative, guaranteeing s′ < 0 (virtual).'
  },
  {
    id: 'q-m5-mcq8',
    type: 'mcq',
    moduleId: 'm5',
    prompt:
      'A spherical refracting boundary separates water (n_a = 1.33) from glass (n_b = 1.52) with C located in the glass (R = +12 cm). If a real object stands in water at s = 40 cm, what sign does R have and why?',
    options: [
      'Negative because light begins inside water before touching glass',
      'Negative because water has a smaller refractive index than glass',
      'Zero because two transparent liquids and solids share equal curvature',
      'Positive because center of curvature C lies on the outgoing glass side'
    ],
    correctIndex: 3,
    explanation:
      'By the refractive surface sign convention, R is positive whenever center of curvature C lies on the back (outgoing-ray) side of the interface.'
  },
  {
    id: 'q-m5-mcq9',
    type: 'mcq',
    moduleId: 'm5',
    prompt:
      'For the flat-end viewing of an embedded arrow inside glass (n = 1.50) at true distance s = 17.0 cm from the flat end into air (n_b = 1.00), where does the virtual image appear inside the rod?',
    options: [
      '11.3 cm behind the flat surface inside the glass rod',
      '25.5 cm behind the flat surface inside the glass rod',
      '17.0 cm in front of the flat surface outside in air',
      '8.50 cm behind the flat surface inside the glass rod'
    ],
    correctIndex: 0,
    explanation:
      'From 1.50/17.0 + 1.00/s′ = 0, s′ = −17.0 / 1.50 = −11.33 cm (virtual, 11.3 cm inside the flat end).'
  },
  {
    id: 'q-m5-mcq10',
    type: 'mcq',
    moduleId: 'm5',
    prompt:
      'In a spherical refracting surface problem, an object at s > 0 produces s′ = +48 cm in medium n_b = 1.60 from medium n_a = 1.00. What are the orientation and nature of this image?',
    options: [
      'Virtual and upright on the incoming front side of the boundary',
      'Real and upright on the incoming front side of the boundary',
      'Virtual and inverted on the outgoing back side of the boundary',
      'Real and inverted on the outgoing back side of the boundary'
    ],
    correctIndex: 3,
    explanation:
      'Because s′ > 0, the image is real (outgoing back side); m = −(1.00)(+48)/(1.60 s) < 0, so the image is inverted.'
  },

  // ==================== MODULE 5 (10 Identifications) ====================
  {
    id: 'q-m5-id1',
    type: 'id',
    moduleId: 'm5',
    prompt:
      'A spherical glass surface (n_b = 1.50, R = +10.0 cm) faces air (n_a = 1.00). A small lamp stands in air at s = 30.0 cm in front of the vertex. Find the signed image distance s′ in centimeters.',
    displayAnswer: '+90.0 cm',
    acceptedAnswers: ['90', '90.0', '+90', '+90.0', '90 cm', '+90.0 cm'],
    numericTolerance: 0.5,
    explanation: '1.00/30.0 + 1.50/s′ = (1.50 − 1.00)/10.0 = 0.050 ⇒ 1.50/s′ = 0.050 − 0.03333 = 0.01667 ⇒ s′ = +90.0 cm.',
    ladder: [
      { label: 'Given', detail: 'Air to convex glass surface.', math: 'n_a = 1.00, n_b = 1.50, R = +10.0 cm, s = 30.0 cm' },
      { label: 'Formula', detail: 'Spherical refracting equation.', math: 'n_a/s + n_b/s′ = (n_b − n_a)/R' },
      { label: 'Substitute', detail: 'Compute 1.50/s′.', math: '1.50/s′ = 0.50/10.0 − 1.00/30.0 = 1/60.0' },
      { label: 'Final Answer', detail: 'Solve for s′.', math: '+90.0 cm' }
    ]
  },
  {
    id: 'q-m5-id2',
    type: 'id',
    moduleId: 'm5',
    prompt:
      'For the air-to-glass spherical surface above (n_a = 1.00, s = 30.0 cm, n_b = 1.50, s′ = +90.0 cm), compute the signed lateral magnification m.',
    displayAnswer: '-2.00',
    acceptedAnswers: ['-2', '-2.0', '-2.00', '−2.00'],
    numericTolerance: 0.04,
    explanation: 'm = −(n_a s′)/(n_b s) = −(1.00 × 90.0)/(1.50 × 30.0) = −90.0 / 45.0 = −2.00.',
    ladder: [
      { label: 'Given', detail: 'Refractive indices and distances.', math: 'n_a = 1.00, n_b = 1.50, s = 30.0 cm, s′ = +90.0 cm' },
      { label: 'Formula', detail: 'Refracting surface magnification.', math: 'm = −(n_a s′) / (n_b s)' },
      { label: 'Substitute', detail: 'Compute ratio.', math: 'm = −(1.00 × 90.0) / (1.50 × 30.0) = −2.00' },
      { label: 'Final Answer', detail: 'Signed magnification.', math: '-2.00' }
    ]
  },
  {
    id: 'q-m5-id3',
    type: 'id',
    moduleId: 'm5',
    prompt:
      'An object is embedded inside a glass rod (n_a = 1.50) at s = 8.00 cm behind a hemispherical end (|R| = 10.0 cm, C inside glass ⇒ R = −10.0 cm) facing air (n_b = 1.00). Find the signed image distance s′ (in cm) viewed from air.',
    displayAnswer: '-7.27 cm',
    acceptedAnswers: ['-7.27', '−7.27', '-7.27 cm', '−7.27 cm'],
    numericTolerance: 0.1,
    explanation: '1.50/8.00 + 1.00/s′ = (1.00 − 1.50)/(−10.0) = 0.050 ⇒ 1/s′ = −0.1375 ⇒ s′ = −7.27 cm.',
    ladder: [
      { label: 'Given', detail: 'C is on incoming glass side ⇒ R < 0.', math: 'n_a = 1.50, n_b = 1.00, s = 8.00 cm, R = −10.0 cm' },
      { label: 'Formula', detail: 'Spherical refracting equation.', math: 'n_a/s + n_b/s′ = (n_b − n_a)/R' },
      { label: 'Substitute', detail: 'Solve for 1/s′.', math: '1/s′ = 0.050 − 0.1875 = −0.1375 cm⁻¹' },
      { label: 'Final Answer', detail: 'Take reciprocal.', math: '-7.27 cm' }
    ]
  },
  {
    id: 'q-m5-id4',
    type: 'id',
    moduleId: 'm5',
    prompt:
      'A 5.00 cm tall arrow is embedded at s = 8.00 cm inside the glass rod above (n_a = 1.50, n_b = 1.00, s′ = −7.273 cm). Calculate the apparent image height y′ in centimeters.',
    displayAnswer: '+6.82 cm',
    acceptedAnswers: ['6.82', '+6.82', '6.82 cm', '+6.82 cm', '6.8'],
    numericTolerance: 0.1,
    explanation: 'm = −(1.50)(−7.273)/(1.00 × 8.00) = +1.364; y′ = 1.364 × 5.00 cm = +6.82 cm.',
    ladder: [
      { label: 'Magnification', detail: 'Use refracting magnification formula.', math: 'm = −(1.50 × −7.273) / (1.00 × 8.00) = +1.364' },
      { label: 'Image Height', detail: 'Multiply m by object height y = 5.00 cm.', math: 'y′ = 1.364 × 5.00 cm' },
      { label: 'Evaluate', detail: 'Calculate product.', math: 'y′ = +6.82 cm' },
      { label: 'Final Answer', detail: 'Apparent arrow height.', math: '+6.82 cm' }
    ]
  },
  {
    id: 'q-m5-id5',
    type: 'id',
    moduleId: 'm5',
    prompt:
      'For a refracting surface, state the sign (+ or −) of the radius of curvature R when the center of curvature C lies on the BACK (outgoing-ray) side of the interface.',
    displayAnswer: '+',
    acceptedAnswers: ['+', 'positive', '+ (positive)', 'plus'],
    explanation:
      'By the refracting surface sign convention, R is positive (+) when C lies in the back (outgoing) region.'
  },
  {
    id: 'q-m5-id6',
    type: 'id',
    moduleId: 'm5',
    prompt:
      'An object inside quartz (n_a = 1.544) sits 15.44 cm behind a FLAT end facing air (n_b = 1.00). Find its signed apparent position s′ in centimeters.',
    displayAnswer: '-10.0 cm',
    acceptedAnswers: ['-10', '-10.0', '-10 cm', '-10.0 cm', '−10.0 cm'],
    numericTolerance: 0.15,
    explanation: '1.544/15.44 + 1.00/s′ = 0 ⇒ s′ = −15.44 / 1.544 = −10.0 cm.',
    ladder: [
      { label: 'Given', detail: 'Plane refracting surface (R = ∞).', math: 'n_a = 1.544, s = 15.44 cm, n_b = 1.00' },
      { label: 'Formula', detail: 'Plane refracting equation.', math: 'n_a/s + n_b/s′ = 0' },
      { label: 'Substitute', detail: 'Solve for s′.', math: 's′ = −(1.00 / 1.544) × 15.44' },
      { label: 'Final Answer', detail: 'Apparent location inside quartz.', math: '-10.0 cm' }
    ]
  },
  {
    id: 'q-m5-id7',
    type: 'id',
    moduleId: 'm5',
    prompt:
      'What is the exact numerical lateral magnification m of ANY plane refracting surface?',
    displayAnswer: '1',
    acceptedAnswers: ['1', '+1', '1.0', '+1.0'],
    explanation:
      'Because n_a/s + n_b/s′ = 0 gives s′/s = −n_b/n_a, substituting into m = −(n_a s′)/(n_b s) always yields +1.'
  },
  {
    id: 'q-m5-id8',
    type: 'id',
    moduleId: 'm5',
    prompt:
      'A spherical water surface (n_b = 1.333, R = +8.00 cm) faces air (n_a = 1.00). Calculate the distance s′ (in cm) inside water where parallel incoming rays from a distant star (s → ∞) converge.',
    displayAnswer: '+32.0 cm',
    acceptedAnswers: ['32', '32.0', '+32', '+32.0', '32 cm', '+32.0 cm'],
    numericTolerance: 0.3,
    explanation: '0 + 1.333/s′ = (1.333 − 1.00)/8.00 ⇒ s′ = (1.333 × 8.00) / 0.333 = +32.0 cm.',
    ladder: [
      { label: 'Given', detail: 'Distant source means 1/s = 0.', math: 'n_a = 1.00, n_b = 1.333, R = +8.00 cm' },
      { label: 'Formula', detail: 'Refracting equation with s → ∞.', math: 'n_b / s′ = (n_b − n_a) / R' },
      { label: 'Substitute', detail: 'Solve for s′.', math: 's′ = (1.333 × 8.00) / 0.333 = 32.02 cm' },
      { label: 'Final Answer', detail: 'Second focal distance in water.', math: '+32.0 cm' }
    ]
  },
  {
    id: 'q-m5-id9',
    type: 'id',
    moduleId: 'm5',
    prompt:
      'In a spherical refracting problem, does a NEGATIVE image distance (s′ < 0) lie on the incoming front side or outgoing back side of the boundary?',
    displayAnswer: 'front side',
    acceptedAnswers: ['front side', 'front', 'incoming side', 'in front', 'in front of the surface'],
    explanation:
      'For refracting surfaces, virtual images (s′ < 0) lie in front of the surface on the incoming-ray side.'
  },
  {
    id: 'q-m5-id10',
    type: 'id',
    moduleId: 'm5',
    prompt:
      'A plastic paperweight (n_a = 1.50) has a flat side facing air (n_b = 1.00). If a coin glued underneath appears 6.00 cm below the top flat surface, what is the paperweight’s true thickness s in centimeters?',
    displayAnswer: '9.00 cm',
    acceptedAnswers: ['9', '9.0', '9.00', '9 cm', '9.00 cm'],
    numericTolerance: 0.1,
    explanation: 's = −(n_a / n_b) s′ = −(1.50 / 1.00)(−6.00 cm) = 9.00 cm.',
    ladder: [
      { label: 'Given', detail: 'Apparent virtual location is negative.', math: 's′ = −6.00 cm,  n_a = 1.50,  n_b = 1.00' },
      { label: 'Formula', detail: 'Plane refracting equation.', math: 'n_a/s + n_b/s′ = 0  ⇒  s = −(n_a/n_b) s′' },
      { label: 'Substitute', detail: 'Compute true depth.', math: 's = −1.50 × (−6.00) = 9.00 cm' },
      { label: 'Final Answer', detail: 'True thickness.', math: '9.00 cm' }
    ]
  },

  // ==================== MODULE 6 (10 MCQs: 3 A, 2 B, 3 C, 2 D) ====================
  {
    id: 'q-m6-mcq1',
    type: 'mcq',
    moduleId: 'm6',
    prompt:
      'A lab student measures a plano-convex glass lens whose curved side has radius +20 cm and flat back side has R₂ = ∞. How does its first focal length compare with its second focal length in air?',
    options: [
      'Both focal lengths F₁ and F₂ have the exact same magnitude despite asymmetry',
      'The curved side has half the focal length of the flat side',
      'Only the curved side possesses a defined focal point in air',
      'The flat side places its focal point at infinity instead of at |f|'
    ],
    correctIndex: 0,
    explanation:
      'For any thin lens in air, F₁ and F₂ are ALWAYS equal in magnitude even when the two lens faces have completely different curvatures.'
  },
  {
    id: 'q-m6-mcq2',
    type: 'mcq',
    moduleId: 'm6',
    prompt:
      'A jeweler inspects a diamond ring by holding a converging magnifying lens (f = +10 cm) so the ring lies 6.0 cm from the lens. What image does the jeweler see?',
    options: [
      'Real, inverted, and diminished between F₂ and 2F₂ on the far side',
      'Virtual, upright, and enlarged on the same side as the ring',
      'Real, inverted, and enlarged past 2F₂ on the far side',
      'Virtual, upright, and diminished closer than F₁ to the lens'
    ],
    correctIndex: 1,
    explanation:
      'When 0 < s < f (6.0 < 10 cm) in a converging lens (Case 5), 1/s′ = 1/10 − 1/6 = −1/15 ⇒ s′ = −15 cm (virtual, upright, enlarged with m = +2.5).'
  },
  {
    id: 'q-m6-mcq3',
    type: 'mcq',
    moduleId: 'm6',
    prompt:
      'You are handed an unmarked glass meniscus lens that is thicker in the center than around its rim. How will this lens refract a beam of parallel sunlight in air?',
    options: [
      'It spreads the beam outward as if emerging from a virtual point',
      'It reflects the beam backward without transmitting any light',
      'It converges the parallel rays to a real second focal point F₂',
      'It passes the parallel beam straight through without bending rays'
    ],
    correctIndex: 2,
    explanation:
      'Any glass lens in air that is thicker at its center than at its edges—even a convex meniscus—is a converging (+) lens with f > 0.'
  },
  {
    id: 'q-m6-mcq4',
    type: 'mcq',
    moduleId: 'm6',
    prompt:
      'While projecting slides with a converging lens onto a screen, a student slides the lens closer to the slide until s drops from 18 cm toward f = 12 cm. How do image distance and height evolve?',
    options: [
      'The image moves closer to the lens and shrinks smaller than before',
      'The image flips upright while staying fixed at the second focal point',
      'The image stays fixed on the screen while brightness decreases linearly',
      'The image moves farther downstream and grows steadily larger'
    ],
    correctIndex: 3,
    explanation:
      'Moving a real object closer toward F₁ (Cases 1 → 2 → 3) pushes the real inverted image farther away toward infinity while increasing magnification |m|.'
  },
  {
    id: 'q-m6-mcq5',
    type: 'mcq',
    moduleId: 'm6',
    prompt:
      'A student computes the focal length of a symmetric bi-convex lens (n = 1.50, |R₁| = |R₂| = 20 cm) using 1/f = (n − 1)(1/20 − 1/20) = 0. What sign error occurred in the Lensmaker’s equation?',
    options: [
      'Failing to enter R₂ as negative (−20 cm) because C₂ lies on the incoming side',
      'Using (n − 1) instead of (n + 1) for a double-convex glass lens',
      'Omitting a factor of 2 in front of the refractive index term',
      'Adding R₁ and R₂ before taking their individual reciprocals'
    ],
    correctIndex: 0,
    explanation:
      'For a symmetric bi-convex lens, surface 1 has C₁ in back (R₁ = +20 cm) and surface 2 has C₂ in front (R₂ = −20 cm), giving 1/f = (0.50)(1/20 − (−1/20)) = 0.05 ⇒ f = +20 cm.'
  },
  {
    id: 'q-m6-mcq6',
    type: 'mcq',
    moduleId: 'm6',
    prompt:
      'In a ray-tracing diagram for a diverging thin lens (f < 0), an incoming ray aimed toward the far-side focal point F₁ strikes the lens. How does it emerge?',
    options: [
      'Straight through the vertex without any angular deflection',
      'Parallel to the optical axis on the outgoing side of the lens',
      'Bent sharply downward through the near-side focal point F₂',
      'Reflected back symmetrically across the incoming optical axis'
    ],
    correctIndex: 1,
    explanation:
      'By definition of F₁ for a diverging lens, incoming rays converging toward F₁ emerge from the lens parallel to the optical axis.'
  },
  {
    id: 'q-m6-mcq7',
    type: 'mcq',
    moduleId: 'm6',
    prompt:
      'An optics student places a real glowing candle in front of a diverging lens (f = −15 cm) and checks whether moving the candle closer than 15 cm turns the image upright vs. inverted. What actually occurs?',
    options: [
      'Moving closer than |f| switches the image from real inverted to virtual upright',
      'At s = 15 cm the image vanishes to infinity just like a converging lens',
      'For every real object distance, the image stays virtual, upright, and diminished',
      'At s > 30 cm the diverging lens projects a real inverted image on a screen'
    ],
    correctIndex: 2,
    explanation:
      'For any real object (s > 0) in front of a diverging lens (f < 0), 1/s′ = −1/|f| − 1/s is strictly negative and |s′| < s, so the image is always virtual, upright, and diminished.'
  },
  {
    id: 'q-m6-mcq8',
    type: 'mcq',
    moduleId: 'm6',
    prompt:
      'An unknown single thin lens produces an upright image 8.0 cm away on the SAME side as an object placed 20.0 cm away. Which lens type produced this image?',
    options: [
      'A converging lens with positive focal length near +13.3 cm',
      'A converging lens with positive focal length near +5.71 cm',
      'A diverging lens with negative focal length near −5.71 cm',
      'A diverging lens with negative focal length near −13.3 cm'
    ],
    correctIndex: 3,
    explanation:
      'Same side means s′ = −8.0 cm (virtual, diminished since |s′| < s). 1/f = 1/20.0 + 1/(−8.0) = −3/40 ⇒ f = −13.3 cm (diverging lens).'
  },
  {
    id: 'q-m6-mcq9',
    type: 'mcq',
    moduleId: 'm6',
    prompt:
      'In Case 6 of a converging thin lens, converging rays arrive from upstream aimed at a virtual object 15 cm behind the lens (s = −15 cm). Where does the converging lens (f = +10 cm) focus the light?',
    options: [
      'To a real inverted enlarged image 30 cm downstream of the lens',
      'To a virtual inverted enlarged image 30 cm upstream of the lens',
      'To a real upright diminished image 6.0 cm downstream of the lens',
      'To a virtual upright diminished image 6.0 cm upstream of the lens'
    ],
    correctIndex: 2,
    explanation:
      'With s = −15 cm and f = +10 cm: 1/s′ = 1/10 − 1/(−15) = 1/10 + 1/15 = 1/6 ⇒ s′ = +6.0 cm (real), m = −6/(−15) = +0.40 (upright, diminished).'
  },
  {
    id: 'q-m6-mcq10',
    type: 'mcq',
    moduleId: 'm6',
    prompt:
      'A diver wears a glass magnifying mask underwater, noticing that a converging glass lens (n = 1.50) focuses much more weakly in water (n = 1.333) than in air. Why did its focal length increase?',
    options: [
      'Water absorbs half of the lens curvature by dissolving glass edges',
      'The smaller index ratio between glass and water weakens refraction',
      'Underwater rays bend away from the axis instead of toward the center',
      'Total internal reflection traps parallel rays inside the glass rim'
    ],
    correctIndex: 1,
    explanation:
      'Lens power depends on (n_lens / n_medium − 1). Replacing air (1.00) with water (1.333) shrinks (n_lens/n_med − 1) from 0.50 to 0.125, increasing focal length fourfold!'
  },

  // ==================== MODULE 6 (10 Identifications) ====================
  {
    id: 'q-m6-id1',
    type: 'id',
    moduleId: 'm6',
    prompt:
      'A converging lens (f = +12.0 cm) images an object placed at s = 18.0 cm. Calculate the signed image distance s′ in centimeters.',
    displayAnswer: '+36.0 cm',
    acceptedAnswers: ['36', '36.0', '+36', '+36.0', '36 cm', '+36.0 cm'],
    numericTolerance: 0.2,
    explanation: '1/s′ = 1/12.0 − 1/18.0 = 1/36.0 ⇒ s′ = +36.0 cm.',
    ladder: [
      { label: 'Given', detail: 'Converging lens and object.', math: 'f = +12.0 cm,  s = 18.0 cm' },
      { label: 'Formula', detail: 'Thin-lens equation.', math: '1/s′ = 1/f − 1/s' },
      { label: 'Substitute', detail: 'Subtract reciprocals.', math: '1/s′ = 1/12.0 − 1/18.0 = 1/36.0 cm⁻¹' },
      { label: 'Final Answer', detail: 'Real image distance.', math: '+36.0 cm' }
    ]
  },
  {
    id: 'q-m6-id2',
    type: 'id',
    moduleId: 'm6',
    prompt:
      'An object 0.400 cm tall sits 20.0 cm in front of a thin lens and produces an image 8.00 cm away on the SAME side as the object. Calculate the image height y′ in centimeters.',
    displayAnswer: '+0.160 cm',
    acceptedAnswers: ['0.16', '0.160', '+0.16', '+0.160', '0.16 cm', '0.160 cm', '+0.160 cm'],
    numericTolerance: 0.01,
    explanation: 's′ = −8.00 cm ⇒ m = −(−8.00)/20.0 = +0.400; y′ = (0.400)(0.400 cm) = +0.160 cm.',
    ladder: [
      { label: 'Given', detail: 'Same-side virtual image.', math: 's = 20.0 cm,  s′ = −8.00 cm,  y = 0.400 cm' },
      { label: 'Magnification', detail: 'Compute m = −s′/s.', math: 'm = −(−8.00)/20.0 = +0.400' },
      { label: 'Height', detail: 'Multiply m by y.', math: 'y′ = 0.400 × 0.400 = +0.160 cm' },
      { label: 'Final Answer', detail: 'Upright image height.', math: '+0.160 cm' }
    ]
  },
  {
    id: 'q-m6-id3',
    type: 'id',
    moduleId: 'm6',
    prompt:
      'A symmetric bi-convex lens made of glass (n = 1.50) has surface curvature radii R₁ = +15.0 cm and R₂ = −15.0 cm. Use the Lensmaker’s equation to find its focal length f in air (in cm).',
    displayAnswer: '+15.0 cm',
    acceptedAnswers: ['15', '15.0', '+15', '+15.0', '15 cm', '+15.0 cm'],
    numericTolerance: 0.2,
    explanation: '1/f = (1.50 − 1)(1/15.0 − (−1/15.0)) = 0.50(2/15.0) = 1/15.0 ⇒ f = +15.0 cm.',
    ladder: [
      { label: 'Given', detail: 'Lensmaker parameters.', math: 'n = 1.50,  R₁ = +15.0 cm,  R₂ = −15.0 cm' },
      { label: 'Formula', detail: 'Lensmaker’s equation.', math: '1/f = (n − 1)(1/R₁ − 1/R₂)' },
      { label: 'Substitute', detail: 'Evaluate curvature difference.', math: '1/f = (0.50)(2/15.0) = 1/15.0 cm⁻¹' },
      { label: 'Final Answer', detail: 'Invert for focal length.', math: '+15.0 cm' }
    ]
  },
  {
    id: 'q-m6-id4',
    type: 'id',
    moduleId: 'm6',
    prompt:
      'A diverging lens has focal length f = −15.0 cm. An object sits at s = 30.0 cm in front of it. Find the signed image distance s′ in centimeters.',
    displayAnswer: '-10.0 cm',
    acceptedAnswers: ['-10', '-10.0', '-10 cm', '-10.0 cm', '−10.0 cm'],
    numericTolerance: 0.2,
    explanation: '1/s′ = 1/(−15.0) − 1/30.0 = −3/30.0 = −1/10.0 ⇒ s′ = −10.0 cm.',
    ladder: [
      { label: 'Given', detail: 'Diverging lens.', math: 'f = −15.0 cm,  s = 30.0 cm' },
      { label: 'Formula', detail: 'Thin-lens equation.', math: '1/s′ = 1/f − 1/s' },
      { label: 'Substitute', detail: 'Combine fractions.', math: '1/s′ = −2/30.0 − 1/30.0 = −1/10.0 cm⁻¹' },
      { label: 'Final Answer', detail: 'Virtual image location.', math: '-10.0 cm' }
    ]
  },
  {
    id: 'q-m6-id5',
    type: 'id',
    moduleId: 'm6',
    prompt:
      'Name the principal ray in a thin-lens diagram that passes straight through the optical center/vertex without any angular bending.',
    displayAnswer: 'central ray',
    acceptedAnswers: ['central ray', 'central', 'chief ray'],
    explanation:
      'The central ray passes through the thin-lens vertex undeflected because the front and back surfaces are parallel at the optical axis.'
  },
  {
    id: 'q-m6-id6',
    type: 'id',
    moduleId: 'm6',
    prompt:
      'A plano-convex crown-glass lens (n = 1.52) has first surface R₁ = +26.0 cm and flat second surface R₂ = ∞. Calculate its focal length f in centimeters.',
    displayAnswer: '+50.0 cm',
    acceptedAnswers: ['50', '50.0', '+50', '+50.0', '50 cm', '+50.0 cm'],
    numericTolerance: 0.3,
    explanation: '1/f = (1.52 − 1)(1/26.0 − 0) = 0.52 / 26.0 = 0.020 ⇒ f = +50.0 cm.',
    ladder: [
      { label: 'Given', detail: 'Flat second face has 1/R₂ = 0.', math: 'n = 1.52,  R₁ = +26.0 cm,  1/R₂ = 0' },
      { label: 'Formula', detail: 'Lensmaker’s equation.', math: '1/f = (n − 1)(1/R₁ − 1/R₂)' },
      { label: 'Substitute', detail: 'Compute 0.52 / 26.0.', math: '1/f = 0.52 / 26.0 = 0.020 cm⁻¹' },
      { label: 'Final Answer', detail: 'Focal length.', math: '+50.0 cm' }
    ]
  },
  {
    id: 'q-m6-id7',
    type: 'id',
    moduleId: 'm6',
    prompt:
      'Which lens type—converging or diverging—is thicker around its outer edges than at its optical center?',
    displayAnswer: 'diverging',
    acceptedAnswers: ['diverging', 'diverging lens', 'concave lens', 'negative lens'],
    explanation:
      'Diverging (−) lenses—double concave, planoconcave, and diverging meniscus—are all thinner at the center and thicker at the edges.'
  },
  {
    id: 'q-m6-id8',
    type: 'id',
    moduleId: 'm6',
    prompt:
      'A converging lens (f = +20.0 cm) acts as a magnifying glass for a stamp held 15.0 cm from the lens. Calculate the signed lateral magnification m.',
    displayAnswer: '+4.00',
    acceptedAnswers: ['4', '4.0', '4.00', '+4', '+4.0', '+4.00'],
    numericTolerance: 0.05,
    explanation: '1/s′ = 1/20.0 − 1/15.0 = −1/60.0 ⇒ s′ = −60.0 cm; m = −(−60.0)/15.0 = +4.00.',
    ladder: [
      { label: 'Image s′', detail: 'Thin-lens equation.', math: '1/s′ = 1/20.0 − 1/15.0 = −1/60.0 ⇒ s′ = −60.0 cm' },
      { label: 'Formula', detail: 'Magnification.', math: 'm = −s′ / s' },
      { label: 'Substitute', detail: 'Compute ratio.', math: 'm = −(−60.0) / 15.0' },
      { label: 'Final Answer', detail: 'Magnification.', math: '+4.00' }
    ]
  },
  {
    id: 'q-m6-id9',
    type: 'id',
    moduleId: 'm6',
    prompt:
      'For a converging lens in the course’s ray-tracing notation, which focal point (F₁ or F₂) do parallel incoming rays pass through after refracting?',
    displayAnswer: 'F2',
    acceptedAnswers: ['f2', 'f₂', 'second focal point'],
    explanation:
      'Parallel incoming rays refract through the second focal point F₂ on the outgoing side of a converging lens.'
  },
  {
    id: 'q-m6-id10',
    type: 'id',
    moduleId: 'm6',
    prompt:
      'A symmetric bi-concave lens (n = 1.60) has R₁ = −24.0 cm and R₂ = +24.0 cm. Compute its signed focal length f in air (in cm).',
    displayAnswer: '-20.0 cm',
    acceptedAnswers: ['-20', '-20.0', '-20 cm', '-20.0 cm', '−20.0 cm'],
    numericTolerance: 0.2,
    explanation: '1/f = (1.60 − 1)(−1/24.0 − 1/24.0) = 0.60(−2/24.0) = −0.050 ⇒ f = −20.0 cm.',
    ladder: [
      { label: 'Given', detail: 'Bi-concave radii.', math: 'n = 1.60,  R₁ = −24.0 cm,  R₂ = +24.0 cm' },
      { label: 'Formula', detail: 'Lensmaker’s equation.', math: '1/f = (n − 1)(1/R₁ − 1/R₂)' },
      { label: 'Substitute', detail: 'Multiply difference.', math: '1/f = 0.60 × (−2/24.0) = −1/20.0 cm⁻¹' },
      { label: 'Final Answer', detail: 'Negative focal length.', math: '-20.0 cm' }
    ]
  },

  // ==================== MODULE 7 (10 MCQs: 2 A, 3 B, 2 C, 3 D) ====================
  {
    id: 'q-m7-mcq1',
    type: 'mcq',
    moduleId: 'm7',
    prompt:
      'In a two-lens optical bench separated by d = 15 cm, Lens 1 projects a real image at s₁′ = +30 cm downstream. How must s₂ be entered when applying the thin-lens equation to Lens 2?',
    options: [
      'As s₂ = −15 cm because Image 1 acts as a virtual object past Lens 2',
      'As s₂ = +15 cm because Lens 1 and Lens 2 are separated by 15 cm',
      'As s₂ = +45 cm by adding the separation distance to s₁′',
      'As s₂ = −30 cm because Lens 2 sits in front of the primary object'
    ],
    correctIndex: 0,
    explanation:
      'Because s₁′ = +30 cm exceeds lens spacing d = 15 cm, rays converge 15 cm downstream past Lens 2, making Image 1 a virtual object with s₂ = d − s₁′ = 15 − 30 = −15 cm.'
  },
  {
    id: 'q-m7-mcq2',
    type: 'mcq',
    moduleId: 'm7',
    prompt:
      'An optometrist diagnoses a patient with myopia (shortsightedness): distant scenery blurs because parallel rays focus in front of the retina. Which lens corrects this defect?',
    options: [
      'A converging (+) lens to focus parallel light even closer forward',
      'A diverging (−) lens to spread incoming rays onto the retina back',
      'A flat glass plate to halve incoming intensity before the pupil',
      'A vertical Polaroid lens to absorb scattered peripheral light'
    ],
    correctIndex: 1,
    explanation:
      'A myopic eye over-converges light in front of the retina, so a diverging (−) lens pre-diverges incoming rays back onto the retina.'
  },
  {
    id: 'q-m7-mcq3',
    type: 'mcq',
    moduleId: 'm7',
    prompt:
      'In a compound microscope bench, Objective Lens 1 produces m₁ = −12 and Eyepiece Lens 2 produces m₂ = +5.0. What is the overall magnification and orientation of the final image?',
    options: [
      'Overall magnification −7.0, meaning final image is inverted',
      'Overall magnification +60, meaning final image is upright',
      'Overall magnification −60, meaning final image is inverted',
      'Overall magnification −2.4, meaning final image is diminished'
    ],
    correctIndex: 2,
    explanation:
      'Compound magnification multiplies stage by stage: m_total = m₁ × m₂ = (−12)(+5.0) = −60 (enlarged 60× and inverted).'
  },
  {
    id: 'q-m7-mcq4',
    type: 'mcq',
    moduleId: 'm7',
    prompt:
      'A farsighted (hyperopic) patient struggles to read fine print held at 25 cm because rays from nearby text converge behind the retina. What corrective eyewear restores sharp near vision?',
    options: [
      'A diverging (−) lens pushing the focal point farther behind retina',
      'A double-concave lens decreasing overall corneal refractive power',
      'A cylindrical mirror reversing horizontal orientation across the eye',
      'A converging (+) lens adding extra focusing power to pull focus onto retina'
    ],
    correctIndex: 3,
    explanation:
      'Hyperopia focuses near rays behind the retina; a converging (+) lens supplies extra focusing power to bring the image forward onto the retina.'
  },
  {
    id: 'q-m7-mcq5',
    type: 'mcq',
    moduleId: 'm7',
    prompt:
      'In Seatwork 2, a converging lens (f₁ = +18.8 cm) is followed 53.6 cm later by a diverging lens (f₂ = −88 cm). If you physically swap the positions of the two lenses without moving the object or spacing, what happens?',
    options: [
      'The final image location, magnification, and real/virtual nature all change',
      'The final image sits at the exact same location with inverted sign',
      'Total magnification stays strictly identical because both lenses remain present',
      'No image can form because the diverging lens comes first in the train'
    ],
    correctIndex: 0,
    explanation:
      'Swapping lenses alters both s₁′ and s₂ = d − s₁′: converging-first yields a virtual final image (−11.8 cm, m = −0.97), whereas diverging-first yields a real final image (+24.7 cm, m = −0.22).'
  },
  {
    id: 'q-m7-mcq6',
    type: 'mcq',
    moduleId: 'm7',
    prompt:
      'A diverging lens (f₁ = −10 cm) forms a virtual image at s₁′ = −6.67 cm. A converging lens sits d = 20.0 cm to its right. What is the object distance s₂ seen by the converging lens?',
    options: [
      's₂ = +13.33 cm because you subtract 6.67 cm from 20.0 cm',
      's₂ = +26.67 cm because Image 1 lies 6.67 cm left of Lens 1',
      's₂ = −26.67 cm because Image 1 is virtual and requires a minus sign',
      's₂ = −13.33 cm because light moves right toward the converging lens'
    ],
    correctIndex: 1,
    explanation:
      'Because s₁′ = −6.67 cm lies upstream (to the left of Lens 1), its distance to Lens 2 is s₂ = d − s₁′ = 20.0 − (−6.67) = +26.67 cm (a real object for Lens 2).'
  },
  {
    id: 'q-m7-mcq7',
    type: 'mcq',
    moduleId: 'm7',
    prompt:
      'In Homework 1, light travels from an object toward a convex mirror (f = −6 cm), reflects rightward through a convex lens (f = +10 cm), and passes through a concave lens (f = −15 cm). Which rule governs each step?',
    options: [
      'Trace all elements simultaneously using the sum of their three focal lengths',
      'Ignore the convex mirror and evaluate only the two thin lenses in series',
      'Compute each reflection or refraction sequentially in exact ray-travel order',
      'Treat all three focal lengths as positive because light finishes on the right'
    ],
    correctIndex: 2,
    explanation:
      'Multi-element mirror-lens trains must be solved one surface at a time in the exact chronological sequence the rays hit each element.'
  },
  {
    id: 'q-m7-mcq8',
    type: 'mcq',
    moduleId: 'm7',
    prompt:
      'When two thin lenses are placed directly in contact (d = 0), a student calculates s₂ = −s₁′ and finds 1/f_eff = 1/f₁ + 1/f₂. When does that shortcut formula fail?',
    options: [
      'Whenever one of the two contacting lenses is diverging with negative f',
      'Whenever the object stands farther than twice the first focal length',
      'Whenever both contacting lenses share the same refractive glass index',
      'Whenever a nonzero air gap d separates the two lenses on the bench'
    ],
    correctIndex: 3,
    explanation:
      '1/f_eff = 1/f₁ + 1/f₂ holds ONLY when lens separation d ≈ 0; any appreciable separation d requires sequential tracing via s₂ = d − s₁′.'
  },
  {
    id: 'q-m7-mcq9',
    type: 'mcq',
    moduleId: 'm7',
    prompt:
      'An optical train produces m₁ = −0.50 from Lens 1 and m₂ = −3.00 from Lens 2. Compared with the original upright object, how does the final image look?',
    options: [
      'Upright and enlarged by 1.50× relative to the original object',
      'Inverted and enlarged by 1.50× relative to the original object',
      'Inverted and diminished to 0.33× relative to the original object',
      'Upright and diminished to 0.50× relative to the original object'
    ],
    correctIndex: 0,
    explanation:
      'm_total = m₁ × m₂ = (−0.50)(−3.00) = +1.50. Two inversions cancel, leaving the final image upright and 1.50× taller.'
  },
  {
    id: 'q-m7-mcq10',
    type: 'mcq',
    moduleId: 'm7',
    prompt:
      'In Example 5, a negative lens (f₁ = −10 cm) precedes a positive lens (f₂ = +20 cm) separated by 20 cm, yielding m₁ = +1/3 and m₂ = −3.0. What does the combined result m_total = −1.0 indicate?',
    options: [
      'A virtual image that matches the exact position of the initial object',
      'A collimated exit beam that never converges to a finite image plane',
      'An upright final image smaller than the original object by one-third',
      'An inverted final image whose height equals the original object height'
    ],
    correctIndex: 3,
    explanation:
      'm_total = (1/3)(−3.0) = −1.0 means |y′| = y (same size, 3.00 cm) and inverted relative to the original object.'
  },

  // ==================== MODULE 7 (10 Identifications) ====================
  {
    id: 'q-m7-id1',
    type: 'id',
    moduleId: 'm7',
    prompt:
      'Two converging lenses (f₁ = +10.0 cm, f₂ = +10.0 cm) sit d = 15.0 cm apart. An object stands 15.0 cm left of Lens 1. Find the final image distance s₂′ relative to Lens 2 (in cm).',
    displayAnswer: '+6.00 cm',
    acceptedAnswers: ['6', '6.0', '6.00', '+6', '+6.0', '+6.00', '6 cm', '+6.00 cm'],
    numericTolerance: 0.15,
    explanation: 's₁′ = +30.0 cm ⇒ s₂ = 15.0 − 30.0 = −15.0 cm ⇒ 1/s₂′ = 1/10.0 − 1/(−15.0) = 1/6.0 ⇒ s₂′ = +6.00 cm.',
    ladder: [
      { label: 'Lens 1', detail: 'Find first image.', math: '1/s₁′ = 1/10.0 − 1/15.0 = 1/30.0 ⇒ s₁′ = +30.0 cm' },
      { label: 'Transfer s₂', detail: 'Image 1 is past Lens 2 (virtual object).', math: 's₂ = 15.0 − 30.0 = −15.0 cm' },
      { label: 'Lens 2', detail: 'Solve thin-lens equation.', math: '1/s₂′ = 1/10.0 + 1/15.0 = 5/30.0 = 1/6.0' },
      { label: 'Final Answer', detail: 'Final real image distance.', math: '+6.00 cm' }
    ]
  },
  {
    id: 'q-m7-id2',
    type: 'id',
    moduleId: 'm7',
    prompt:
      'For the two-lens system above (s₁ = 15.0 cm, s₁′ = +30.0 cm, s₂ = −15.0 cm, s₂′ = +6.00 cm), calculate the total lateral magnification m_total.',
    displayAnswer: '-0.80',
    acceptedAnswers: ['-0.8', '-0.80', '−0.80', '−0.8'],
    numericTolerance: 0.03,
    explanation: 'm₁ = −30.0/15.0 = −2.0; m₂ = −6.00/(−15.0) = +0.40; m_total = (−2.0)(+0.40) = −0.80.',
    ladder: [
      { label: 'Stage 1', detail: 'Magnification of Lens 1.', math: 'm₁ = −30.0 / 15.0 = −2.00' },
      { label: 'Stage 2', detail: 'Magnification of Lens 2.', math: 'm₂ = −6.00 / (−15.0) = +0.40' },
      { label: 'Multiply', detail: 'm_total = m₁ × m₂.', math: 'm_total = (−2.00)(+0.40) = −0.80' },
      { label: 'Final Answer', detail: 'Total magnification.', math: '-0.80' }
    ]
  },
  {
    id: 'q-m7-id3',
    type: 'id',
    moduleId: 'm7',
    prompt:
      'Identify the vision defect in which parallel rays focus IN FRONT OF the retina, requiring a diverging (−) corrective lens.',
    displayAnswer: 'myopia',
    acceptedAnswers: ['myopia', 'shortsightedness', 'nearsightedness', 'myopic eye'],
    explanation:
      'Myopia (shortsightedness) causes distant rays to focus too early in front of the retina and is corrected by diverging (−) lenses.'
  },
  {
    id: 'q-m7-id4',
    type: 'id',
    moduleId: 'm7',
    prompt:
      'An object stands 35.5 cm left of a converging lens (f₁ = +18.8 cm). A diverging lens (f₂ = −88.0 cm) sits 53.6 cm right of Lens 1. Find the signed final image distance s₂′ relative to the diverging lens (in cm).',
    displayAnswer: '-11.8 cm',
    acceptedAnswers: ['-11.8', '-11.81', '−11.8', '-11.8 cm', '−11.81 cm'],
    numericTolerance: 0.3,
    explanation: 's₁′ = 39.96 cm ⇒ s₂ = 53.6 − 39.96 = 13.64 cm ⇒ 1/s₂′ = −1/88.0 − 1/13.64 ⇒ s₂′ = −11.81 cm.',
    ladder: [
      { label: 'Lens 1', detail: 'Find intermediate image.', math: 's₁′ = (1/18.8 − 1/35.5)⁻¹ = +39.96 cm' },
      { label: 'Transfer s₂', detail: 'Distance to Lens 2.', math: 's₂ = 53.6 − 39.96 = 13.64 cm' },
      { label: 'Lens 2', detail: 'Apply diverging focal length.', math: 's₂′ = (1/(−88.0) − 1/13.64)⁻¹ = −11.81 cm' },
      { label: 'Final Answer', detail: 'Virtual final image distance.', math: '-11.8 cm' }
    ]
  },
  {
    id: 'q-m7-id5',
    type: 'id',
    moduleId: 'm7',
    prompt:
      'Identify the vision defect in which near-object rays focus BEHIND the retina, requiring a converging (+) corrective lens.',
    displayAnswer: 'hyperopia',
    acceptedAnswers: ['hyperopia', 'farsightedness', 'hyperopic eye', 'hypermetropia'],
    explanation:
      'Hyperopia (farsightedness) focuses near light behind the retina and is corrected with a converging (+) lens.'
  },
  {
    id: 'q-m7-id6',
    type: 'id',
    moduleId: 'm7',
    prompt:
      'Two thin lenses have individual magnifications m₁ = −1.50 and m₂ = −0.60 and sit in series. Compute the total magnification m_total.',
    displayAnswer: '+0.90',
    acceptedAnswers: ['0.9', '0.90', '+0.9', '+0.90'],
    numericTolerance: 0.02,
    explanation: 'm_total = m₁ · m₂ = (−1.50)(−0.60) = +0.90.',
    ladder: [
      { label: 'Given', detail: 'Stage magnifications.', math: 'm₁ = −1.50,  m₂ = −0.60' },
      { label: 'Formula', detail: 'Compound magnification.', math: 'm_total = m₁ × m₂' },
      { label: 'Substitute', detail: 'Multiply signs carefully.', math: 'm_total = (−1.50)(−0.60) = +0.90' },
      { label: 'Final Answer', detail: 'Upright slightly diminished.', math: '+0.90' }
    ]
  },
  {
    id: 'q-m7-id7',
    type: 'id',
    moduleId: 'm7',
    prompt:
      'In Example 5, a negative lens (f₁ = −10.0 cm) and positive lens (f₂ = +20.0 cm) are 20.0 cm apart with an object 20.0 cm left of the negative lens. Find the final image distance s₂′ (in cm) from the positive lens.',
    displayAnswer: '+80.0 cm',
    acceptedAnswers: ['80', '80.0', '+80', '+80.0', '80 cm', '+80.0 cm'],
    numericTolerance: 0.4,
    explanation: 's₁′ = −6.67 cm ⇒ s₂ = 26.67 cm ⇒ 1/s₂′ = 1/20.0 − 3/80.0 = 1/80.0 ⇒ s₂′ = +80.0 cm.',
    ladder: [
      { label: 'Lens 1', detail: 'Negative lens virtual image.', math: '1/s₁′ = −1/10 − 1/20 = −3/20 ⇒ s₁′ = −6.67 cm' },
      { label: 'Transfer s₂', detail: 's₂ = d − s₁′.', math: 's₂ = 20.0 − (−6.67) = 26.67 cm' },
      { label: 'Lens 2', detail: 'Positive lens imaging.', math: '1/s₂′ = 1/20.0 − 1/26.67 = 1/80.0' },
      { label: 'Final Answer', detail: 'Final real image distance.', math: '+80.0 cm' }
    ]
  },
  {
    id: 'q-m7-id8',
    type: 'id',
    moduleId: 'm7',
    prompt:
      'In Homework 1 (convex mirror f_M = −6.0 cm, object 8.0 cm right of mirror, convex lens f_L1 = +10.0 cm located 16.0 cm right of mirror), what is the object distance s₂ (in cm) entering the convex lens after reflecting off the mirror?',
    displayAnswer: '19.4 cm',
    acceptedAnswers: ['19.4', '19.43', '19.4 cm', '19.43 cm', '136/7'],
    numericTolerance: 0.15,
    explanation: 'Mirror forms s₁′ = (1/(−6) − 1/8)⁻¹ = −24/7 = −3.43 cm behind mirror; distance to convex lens is 16.0 + 3.43 = 19.43 cm.',
    ladder: [
      { label: 'Mirror Step', detail: 'Convex mirror virtual image.', math: '1/s₁′ = −1/6.0 − 1/8.0 = −7/24 ⇒ s₁′ = −3.43 cm' },
      { label: 'Geometry', detail: 'Lens is 16.0 cm in front of mirror.', math: 's₂ = 16.0 − (−3.43)' },
      { label: 'Evaluate', detail: 'Add distances.', math: 's₂ = 19.43 cm' },
      { label: 'Final Answer', detail: 'Object distance to convex lens.', math: '19.4 cm' }
    ]
  },
  {
    id: 'q-m7-id9',
    type: 'id',
    moduleId: 'm7',
    prompt:
      'In the same Homework 1 train, the convex lens (f = +10.0 cm, s₂ = 19.43 cm) forms an image at s₂′ = +20.61 cm. If the third concave lens (f = −15.0 cm) sits 15.0 cm right of the convex lens, find the signed final image distance s₃′ (in cm).',
    displayAnswer: '+8.95 cm',
    acceptedAnswers: ['8.95', '+8.95', '8.95 cm', '+8.95 cm', '9.0', '8.96'],
    numericTolerance: 0.2,
    explanation: 's₃ = 15.0 − 20.61 = −5.61 cm (virtual object); 1/s₃′ = −1/15.0 − 1/(−5.606) = +0.1117 ⇒ s₃′ = +8.95 cm.',
    ladder: [
      { label: 'Transfer s₃', detail: 'Image 2 lies 5.61 cm past Lens 3.', math: 's₃ = 15.0 − 20.61 = −5.606 cm' },
      { label: 'Lens 3', detail: 'Concave lens with virtual object.', math: '1/s₃′ = 1/(−15.0) − 1/(−5.606)' },
      { label: 'Evaluate', detail: '−0.06667 + 0.17838 = +0.11171 cm⁻¹.', math: 's₃′ = 1 / 0.11171 = +8.95 cm' },
      { label: 'Final Answer', detail: 'Final real image distance.', math: '+8.95 cm' }
    ]
  },
  {
    id: 'q-m7-id10',
    type: 'id',
    moduleId: 'm7',
    prompt:
      'What two-word term describes an intermediate image formed downstream past the next lens, producing a negative object distance s₂ < 0?',
    displayAnswer: 'virtual object',
    acceptedAnswers: ['virtual object', 'a virtual object'],
    explanation:
      'When converging rays aim past a lens before reaching focus, the downstream focus acts as a virtual object (s < 0).'
  }
];
