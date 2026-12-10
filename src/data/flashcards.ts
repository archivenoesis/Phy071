import { FlashcardItem } from '../types/optics';

export const FLASHCARDS: FlashcardItem[] = [
  {
    id: 'fc-01',
    moduleId: 'm0',
    front: 'Approximate wavelength span of the visible spectrum in vacuum?',
    back: '400 nm (violet, highest visible frequency) to 700 nm (red, lowest visible frequency).',
    formula: 'c = f λ₀  (c = 3.00 × 10⁸ m/s)'
  },
  {
    id: 'fc-02',
    moduleId: 'm0',
    front: 'Why does light travel slower inside transparent glass than in vacuum?',
    back: 'Photons are repeatedly absorbed and re-emitted by bound electrons; each microscopic delay reduces the average macroscopic speed v < c while keeping frequency f unchanged.'
  },
  {
    id: 'fc-03',
    moduleId: 'm0',
    front: 'What does Huygens’ Principle state?',
    back: 'Every point on a wave front acts as a source of secondary spherical wavelets advancing at speed v; the new wave front after Δt is their common tangent envelope.',
    formula: 'r = v Δt'
  },
  {
    id: 'fc-04',
    moduleId: 'm0',
    front: 'What is the geometric angle between a wave front and a light ray?',
    back: '90° (perpendicular). Light rays always point along the propagation direction normal to the surface of constant phase.'
  },
  {
    id: 'fc-05',
    moduleId: 'm1',
    front: 'When a ray enters a higher-index medium (n_b > n_a), which way does it bend and what happens to f and λ?',
    back: 'It bends TOWARD the normal; frequency f stays strictly constant while wavelength shrinks (λ = λ₀ / n) and speed drops (v = c / n).',
    formula: 'n_a sin θ_a = n_b sin θ_b'
  },
  {
    id: 'fc-06',
    moduleId: 'm1',
    front: 'Standard Table 33.1 refractive indices to memorize (Water, Crown Glass, Diamond)?',
    back: 'Water = 1.333, Crown Glass = 1.52, Diamond = 2.417 (at λ₀ = 589 nm).'
  },
  {
    id: 'fc-07',
    moduleId: 'm1',
    front: 'How do you compute apparent depth h′ when looking down from air (n_b = 1) into water (n_a = 1.333)?',
    back: 'Multiply actual depth h by (n_b / n_a). Objects in water appear shallower at roughly 3/4 of their true depth.',
    formula: 'h′ / h = n_b / n_a'
  },
  {
    id: 'fc-08',
    moduleId: 'm1',
    front: 'In chromatic dispersion through a glass prism, which visible color deviates most and why?',
    back: 'Violet light deviates most because glass has a slightly higher refractive index n (lower speed v) for shorter wavelengths.'
  },
  {
    id: 'fc-09',
    moduleId: 'm2',
    front: 'What two conditions must BOTH hold for Total Internal Reflection (TIR)?',
    back: '(1) Light travels from a denser to less dense medium (n_a > n_b), AND (2) angle of incidence exceeds the critical angle (θ_i > θ_crit).',
    formula: 'sin θ_crit = n_b / n_a'
  },
  {
    id: 'fc-10',
    moduleId: 'm2',
    front: 'Why does a 45°–45°–90° Porro prism reflect light completely in air without silvering?',
    back: 'Crown glass has θ_crit = arcsin(1/1.52) = 41.1°, so rays hitting the internal face at 45° exceed θ_crit and undergo 100% TIR.'
  },
  {
    id: 'fc-11',
    moduleId: 'm2',
    front: 'How do primary and secondary rainbows differ in reflections and color order?',
    back: 'Primary: 2 refractions + 1 internal reflection (~40°–42.5°), red on TOP. Secondary: 2 refractions + 2 internal reflections (~50°–53°), reversed colors with violet on TOP.'
  },
  {
    id: 'fc-12',
    moduleId: 'm3',
    front: 'Which field vector defines the direction of polarization of an EM wave?',
    back: 'The electric field vector E (transverse to propagation).'
  },
  {
    id: 'fc-13',
    moduleId: 'm3',
    front: 'What happens when unpolarized light I₀ passes through two polarizers at 0° and 90°—and if a 60° filter is inserted in between?',
    back: 'Two crossed filters (0° and 90°) block all light (I = 0). Inserting a 60° filter in between restores transmission: I = 0.5 I₀ cos²60° cos²30° = 0.09375 I₀!',
    formula: 'I = I_max cos²φ'
  },
  {
    id: 'fc-14',
    moduleId: 'm3',
    front: 'What geometric relation holds between reflected and refracted rays at Brewster’s angle θ_p?',
    back: 'The reflected and refracted rays are perpendicular (θ_p + θ_b = 90°), making reflected glare 100% linearly polarized parallel to the surface.',
    formula: 'tan θ_p = n_b / n_a'
  },
  {
    id: 'fc-15',
    moduleId: 'm3',
    front: 'Distinguish circular vs. elliptical polarization.',
    back: 'Circular: two orthogonal waves of EQUAL amplitude with a 90° (quarter-cycle) phase difference. Elliptical: unequal amplitudes OR non-quarter-cycle phase difference.'
  },
  {
    id: 'fc-16',
    moduleId: 'm4',
    front: 'Sign convention for Spherical Mirrors (s, s′, f, R, m)?',
    back: 'Front of mirror is + (real s, real s′); back is − (virtual). f and R are + for concave mirrors, − for convex mirrors. +m upright, −m inverted.',
    formula: '1/s + 1/s′ = 2/R = 1/f'
  },
  {
    id: 'fc-17',
    moduleId: 'm4',
    front: 'Describe the 4 Principal Rays for spherical mirrors.',
    back: '1. Parallel → through/from F. 2. Focal (through/toward F) → parallel. 3. Radial (through/toward C) → reflects straight back. 4. Central (to vertex V) → symmetric angle.'
  },
  {
    id: 'fc-18',
    moduleId: 'm4',
    front: 'What kind of image does a CONVEX mirror form for any real object (s > 0)?',
    back: 'Always virtual (s′ < 0, behind mirror), upright (+m), and diminished (0 < m < 1).'
  },
  {
    id: 'fc-19',
    moduleId: 'm5',
    front: 'How do spherical refracting surface signs differ from spherical mirror signs?',
    back: 'For refracting surfaces, REAL images (s′ > 0) lie in the BACK (outgoing side) and R > 0 when C is in the BACK; mirrors put real s′ and +R in the FRONT!'
  },
  {
    id: 'fc-20',
    moduleId: 'm5',
    front: 'Formula for lateral magnification at a spherical refracting surface?',
    back: 'Include the refractive index ratio n_a / n_b alongside distances!',
    formula: 'm = − (n_a s′) / (n_b s)'
  },
  {
    id: 'fc-21',
    moduleId: 'm6',
    front: 'In the Lensmaker’s equation, are F₁ and F₂ ever different distances when |R₁| ≠ |R₂|?',
    back: 'No! The two focal lengths F₁ and F₂ of a thin lens in air are ALWAYS equal in magnitude, even when the front and back radii differ.',
    formula: '1/f = (n − 1)(1/R₁ − 1/R₂)'
  },
  {
    id: 'fc-22',
    moduleId: 'm6',
    front: 'When does a converging thin lens (f > 0) produce a virtual, upright, enlarged image?',
    back: 'Whenever the object sits inside the first focal point (0 < s < f), acting as a magnifying glass.'
  },
  {
    id: 'fc-23',
    moduleId: 'm6',
    front: 'When does a diverging thin lens (f < 0) form a real image?',
    back: 'Never for a real object (s > 0 → always virtual, upright, diminished); it can only form a real image from a virtual converging object with −|f| < s < 0.'
  },
  {
    id: 'fc-24',
    moduleId: 'm7',
    front: 'How do you identify a virtual object in a two-lens optical train?',
    back: 'If Lens 1 forms a real image at s₁′ greater than lens separation d (s₁′ > d), rays converge past Lens 2, so s₂ = d − s₁′ is NEGATIVE.',
    formula: 's₂ = d − s₁′   and   m_tot = m₁ m₂'
  },
  {
    id: 'fc-25',
    moduleId: 'm7',
    front: 'Which corrective lenses treat myopia vs. hyperopia?',
    back: 'Myopia (shortsighted, focuses in front of retina) → diverging (−) lens. Hyperopia (farsighted, focuses behind retina) → converging (+) lens.'
  }
];
