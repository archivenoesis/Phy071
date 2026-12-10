import { QuizQuestion } from '../types/optics';

// Unit 1: Modules m0, m1, m2, m3 -> 40 MCQs (10 A, 10 B, 10 C, 10 D) + 40 Identifications
export const UNIT1_QUIZZES: QuizQuestion[] = [
  // ==================== MODULE 0 (10 MCQs: 3 A, 2 B, 3 C, 2 D) ====================
  {
    id: 'q-m0-mcq1',
    type: 'mcq',
    moduleId: 'm0',
    prompt:
      'In a spectroscopy lab, a technician replaces a 650 nm red diode laser with a 450 nm blue diode laser running at the same total optical power (watts). How does the beam’s photon stream change?',
    options: [
      'Each blue photon carries more energy, so fewer photons arrive each second',
      'Each blue photon carries less energy, so more photons arrive each second',
      'Each blue photon moves faster through air, so power rises automatically',
      'Each blue photon carries equal energy, so photon emission rate stays fixed'
    ],
    correctIndex: 0,
    explanation:
      'Photon energy E = hc/λ is larger for 450 nm blue light than for 650 nm red light. At constant power (watts = photons/s × E), fewer photons per second are emitted.'
  },
  {
    id: 'q-m0-mcq2',
    type: 'mcq',
    moduleId: 'm0',
    prompt:
      'While studying mercury-vapor street lamps, a student wonders why the lamp produces sharp bright lines rather than a smooth continuous rainbow. Which physical mechanism explains those discrete colors?',
    options: [
      'Surface scratches scatter only narrow bands of infrared heat',
      'Excited mercury electrons drop between quantized atomic energy levels',
      'Glass envelopes absorb every wavelength except green and yellow',
      'Alternating current forces free ions to radiate only at 60 Hz harmonics'
    ],
    correctIndex: 1,
    explanation:
      'Gas discharge lamps ionize vapor atoms; electrons transition between discrete quantized energy states, emitting photons with specific frequencies f = ΔE/h.'
  },
  {
    id: 'q-m0-mcq3',
    type: 'mcq',
    moduleId: 'm0',
    prompt:
      'During an optics demonstration, a light ray diagram is drawn passing obliquely through a thick glass plate. How must the wave fronts be oriented relative to the ray inside the glass?',
    options: [
      'Parallel to the ray direction everywhere along the beam path',
      'Tilted 45° forward in the direction of wave propagation speed',
      'Perpendicular to the ray direction at every point along the beam',
      'Aligned vertically regardless of how steeply the ray is refracted'
    ],
    correctIndex: 2,
    explanation:
      'By definition, light rays point along the local direction of wave propagation and are always perpendicular (90°) to surfaces of constant phase (wave fronts).'
  },
  {
    id: 'q-m0-mcq4',
    type: 'mcq',
    moduleId: 'm0',
    prompt:
      'A student claims that light literally slows down to 2.0 × 10⁸ m/s between glass atoms because photons lose kinetic energy permanently inside quartz. Which correction best addresses this misconception?',
    options: [
      'Photons travel faster than c between atoms to cancel surface friction',
      'Photons lose frequency inside glass and regain it only upon hitting air',
      'Glass increases the magnetic permeability while leaving photon motion free',
      'Photons still move at c between atoms, but absorption and re-emission cause delay'
    ],
    correctIndex: 3,
    explanation:
      'Between atoms in empty space, electromagnetic energy travels at c, but successive absorption and re-emission by bound electrons introduce microscopic time delays that lower average macroscopic speed v.'
  },
  {
    id: 'q-m0-mcq5',
    type: 'mcq',
    moduleId: 'm0',
    prompt:
      'In a geometric optics exercise using Huygens’ principle, a circular wave front of radius 4.0 cm expands through water (v = 2.25 × 10⁸ m/s) for Δt = 2.0 × 10⁻¹⁰ s. What is the new tangent envelope’s radius?',
    options: [
      '8.5 cm centered at the original wave-front source',
      '6.0 cm centered at the original wave-front source',
      '10.0 cm centered at the original wave-front source',
      '4.5 cm centered at the original wave-front source'
    ],
    correctIndex: 0,
    explanation:
      'Secondary wavelets expand by r = v Δt = (2.25 × 10⁸ m/s)(2.0 × 10⁻¹⁰ s) = 0.045 m = 4.5 cm. Added to the 4.0 cm initial radius gives 8.5 cm.'
  },
  {
    id: 'q-m0-mcq6',
    type: 'mcq',
    moduleId: 'm0',
    prompt:
      'A biology lab shines a 550 nm green beam onto a dark ceramic plate that warms up without transmitting light. What microscopic process dominates inside the opaque ceramic?',
    options: [
      'Bound electrons re-emit identical photons strictly forward along the beam',
      'Absorbed photon energy converts into random atomic vibrations and heat',
      'Surface atoms reflect 100% of photons specularly at zero energy loss',
      'Huygens wavelets cancel each other constructively inside the crystal'
    ],
    correctIndex: 1,
    explanation:
      'In opaque materials, absorbed photon energy dissipates into internal vibrational (thermal) kinetic energy rather than being re-emitted forward as light.'
  },
  {
    id: 'q-m0-mcq7',
    type: 'mcq',
    moduleId: 'm0',
    prompt:
      'An antenna engineer tunes an oscillator so electric charges accelerate sinusoidally at higher frequency without changing peak voltage. Which fundamental wave property is generated by any accelerated charge?',
    options: [
      'Static magnetic monopoles that remain stationary near the antenna',
      'Longitudinal acoustic compression waves through empty vacuum',
      'Self-propagating electromagnetic waves carrying radiant energy',
      'Steady direct current that decays exponentially inside free space'
    ],
    correctIndex: 2,
    explanation:
      'Accelerated electric charges produce time-varying electric and magnetic fields that propagate outward as electromagnetic radiation.'
  },
  {
    id: 'q-m0-mcq8',
    type: 'mcq',
    moduleId: 'm0',
    prompt:
      'Two astronomy filters pass narrow bands centered at 410 nm and 680 nm respectively. Compared with the 680 nm beam in vacuum, how do speed and frequency of the 410 nm beam behave?',
    options: [
      'It travels at a higher speed and has a lower oscillation frequency',
      'It travels at a lower speed and has a lower oscillation frequency',
      'It travels at the same speed and has a lower oscillation frequency',
      'It travels at the same speed and has a higher oscillation frequency'
    ],
    correctIndex: 3,
    explanation:
      'All electromagnetic waves move at speed c = 3.00 × 10⁸ m/s in vacuum. Because f = c/λ, the shorter 410 nm violet wavelength has a higher frequency.'
  },
  {
    id: 'q-m0-mcq9',
    type: 'mcq',
    moduleId: 'm0',
    prompt:
      'A researcher needs to prove geometrically why a flat light beam refracts when one side enters a slower medium first. Which construction method directly models every point on the wave front as a new wavelet emitter?',
    options: [
      'Newton’s corpuscular linear momentum construction',
      'Brewster’s perpendicular polarization construction',
      'Huygens’ secondary wavelet envelope construction',
      'Malus’s cosine-squared analyzer construction'
    ],
    correctIndex: 2,
    explanation:
      'Huygens’ principle treats every point on a wave front as a source of secondary spherical wavelets whose tangent envelope gives the new refracted wave front.'
  },
  {
    id: 'q-m0-mcq10',
    type: 'mcq',
    moduleId: 'm0',
    prompt:
      'A chemistry photolysis setup requires photons with at least 3.10 eV of energy to break a molecular bond. Using hc ≈ 1240 eV·nm, which laser wavelength just meets this threshold?',
    options: [
      '550 nm green diode laser',
      '400 nm violet diode laser',
      '633 nm helium-neon laser',
      '700 nm deep-red diode laser'
    ],
    correctIndex: 1,
    explanation:
      'Using E = 1240 eV·nm / λ, λ = 1240 / 3.10 = 400 nm. Longer wavelengths (550, 633, 700 nm) carry less than 3.10 eV per photon.'
  },

  // ==================== MODULE 0 (10 Identifications) ====================
  {
    id: 'q-m0-id1',
    type: 'id',
    moduleId: 'm0',
    prompt:
      'A helium-neon laser emits red light with vacuum wavelength λ₀ = 632.8 nm. Calculate its wave frequency in units of 10¹⁴ Hz (give the coefficient to two decimal places).',
    displayAnswer: '4.74',
    acceptedAnswers: ['4.74', '4.74e14', '4.74 x 10^14 hz', '4.74 × 10^14 hz', '4.74e14 hz'],
    numericTolerance: 0.05,
    explanation: 'Frequency f = c / λ₀ = (3.00 × 10⁸) / (632.8 × 10⁻⁹) = 4.74 × 10¹⁴ Hz.',
    ladder: [
      { label: 'Given', detail: 'Convert nm to meters.', math: 'λ₀ = 632.8 × 10⁻⁹ m,  c = 3.00 × 10⁸ m/s' },
      { label: 'Formula', detail: 'Wave speed relation.', math: 'f = c / λ₀' },
      { label: 'Substitute', detail: 'Divide c by λ₀.', math: 'f = (3.00 × 10⁸) / (6.328 × 10⁻⁷) = 4.741 × 10¹⁴ Hz' },
      { label: 'Final Answer', detail: 'Coefficient in 10¹⁴ Hz.', math: '4.74' }
    ]
  },
  {
    id: 'q-m0-id2',
    type: 'id',
    moduleId: 'm0',
    prompt:
      'Name the 17th-century wave-front construction principle stating that every point on a primary wave front serves as a source of secondary spherical wavelets.',
    displayAnswer: "Huygens' principle",
    acceptedAnswers: ["huygens' principle", 'huygens principle', 'huygens', "huygen's principle"],
    explanation:
      'Huygens’ principle constructs the future wave front after time Δt as the tangent envelope to secondary wavelets of radius vΔt.'
  },
  {
    id: 'q-m0-id3',
    type: 'id',
    moduleId: 'm0',
    prompt:
      'A mercury-vapor lamp emits a strong violet spectral line at λ₀ = 436 nm. Calculate the energy of a single photon in electron-volts (eV).',
    displayAnswer: '2.84 eV',
    acceptedAnswers: ['2.84', '2.84 ev', '2.85', '2.85 ev'],
    numericTolerance: 0.04,
    explanation: 'E = hc / (λ₀ · e) ≈ 1240 eV·nm / 436 nm = 2.84 eV.',
    ladder: [
      { label: 'Given', detail: 'Convert wavelength and constants.', math: 'λ₀ = 4.36 × 10⁻⁷ m,  h = 6.626 × 10⁻³⁴ J·s' },
      { label: 'Formula', detail: 'Planck-Einstein photon energy.', math: 'E = h c / λ₀' },
      {
        label: 'Substitute',
        detail: 'Compute J then divide by 1.602 × 10⁻¹⁹ J/eV.',
        math: 'E = (6.626×10⁻³⁴ × 3.00×10⁸) / (4.36×10⁻⁷ × 1.602×10⁻¹⁹)'
      },
      { label: 'Final Answer', detail: 'Photon energy in eV.', math: '2.84 eV' }
    ]
  },
  {
    id: 'q-m0-id4',
    type: 'id',
    moduleId: 'm0',
    prompt:
      'What geometric term describes a continuous surface connecting all adjacent points of an electromagnetic wave that oscillate in phase at a given instant?',
    displayAnswer: 'wave front',
    acceptedAnswers: ['wave front', 'wavefront', 'wave fronts', 'wavefronts'],
    explanation:
      'A wave front is the locus of points vibrating in unison (constant phase), perpendicular everywhere to the light rays.'
  },
  {
    id: 'q-m0-id5',
    type: 'id',
    moduleId: 'm0',
    prompt:
      'A single blue photon carries energy E = 4.14 × 10⁻¹⁹ J. Determine its vacuum wavelength λ₀ in nanometers (nm).',
    displayAnswer: '480 nm',
    acceptedAnswers: ['480', '480 nm', '480.1', '480.1 nm'],
    numericTolerance: 2.0,
    explanation: 'λ₀ = hc / E = (6.626×10⁻³⁴ × 3.00×10⁸) / (4.14×10⁻¹⁹) = 4.801 × 10⁻⁷ m = 480 nm.',
    ladder: [
      { label: 'Given', detail: 'Photon energy in joules.', math: 'E = 4.14 × 10⁻¹⁹ J' },
      { label: 'Formula', detail: 'Solve Planck-Einstein equation for λ₀.', math: 'λ₀ = h c / E' },
      {
        label: 'Substitute',
        detail: 'Multiply h c and divide by E.',
        math: 'λ₀ = (1.9878 × 10⁻²⁵ J·m) / (4.14 × 10⁻¹⁹ J) = 4.801 × 10⁻⁷ m'
      },
      { label: 'Final Answer', detail: 'Convert meters to nanometers.', math: '480 nm' }
    ]
  },
  {
    id: 'q-m0-id6',
    type: 'id',
    moduleId: 'm0',
    prompt:
      'What physical property of electric charges is strictly required to radiate self-propagating electromagnetic waves?',
    displayAnswer: 'acceleration',
    acceptedAnswers: ['acceleration', 'accelerated charge', 'accelerated charges', 'accelerating charge'],
    explanation:
      'Stationary charges produce static electric fields and steady currents produce static magnetic fields; only accelerated electric charges radiate EM waves.'
  },
  {
    id: 'q-m0-id7',
    type: 'id',
    moduleId: 'm0',
    prompt:
      'If a light pulse moves at v = 2.00 × 10⁸ m/s inside crown glass, how far (in millimeters) does a Huygens secondary wavelet expand during Δt = 1.50 × 10⁻¹¹ s?',
    displayAnswer: '3.00 mm',
    acceptedAnswers: ['3', '3.0', '3.00', '3 mm', '3.0 mm', '3.00 mm'],
    numericTolerance: 0.05,
    explanation: 'r = v Δt = (2.00 × 10⁸ m/s)(1.50 × 10⁻¹¹ s) = 0.00300 m = 3.00 mm.',
    ladder: [
      { label: 'Given', detail: 'Speed and propagation interval.', math: 'v = 2.00 × 10⁸ m/s,  Δt = 1.50 × 10⁻¹¹ s' },
      { label: 'Formula', detail: 'Huygens wavelet radius.', math: 'r = v Δt' },
      { label: 'Substitute', detail: 'Multiply speed by time.', math: 'r = (2.00 × 10⁸)(1.50 × 10⁻¹¹) = 3.00 × 10⁻³ m' },
      { label: 'Final Answer', detail: 'Convert to millimeters.', math: '3.00 mm' }
    ]
  },
  {
    id: 'q-m0-id8',
    type: 'id',
    moduleId: 'm0',
    prompt:
      'An emission lamp operates at frequency f = 5.00 × 10¹⁴ Hz. Compute the energy of one emitted photon in units of 10⁻¹⁹ J (give the coefficient to two decimal places).',
    displayAnswer: '3.31',
    acceptedAnswers: ['3.31', '3.31e-19', '3.31 x 10^-19 j', '3.313'],
    numericTolerance: 0.04,
    explanation: 'E = h f = (6.626 × 10⁻³⁴ J·s)(5.00 × 10¹⁴ Hz) = 3.313 × 10⁻¹⁹ J.',
    ladder: [
      { label: 'Given', detail: 'Wave frequency and Planck constant.', math: 'f = 5.00 × 10¹⁴ Hz,  h = 6.626 × 10⁻³⁴ J·s' },
      { label: 'Formula', detail: 'Planck photon energy.', math: 'E = h f' },
      { label: 'Substitute', detail: 'Multiply h by f.', math: 'E = (6.626 × 10⁻³⁴)(5.00 × 10¹⁴) = 3.313 × 10⁻¹⁹ J' },
      { label: 'Final Answer', detail: 'Coefficient in 10⁻¹⁹ J.', math: '3.31' }
    ]
  },
  {
    id: 'q-m0-id9',
    type: 'id',
    moduleId: 'm0',
    prompt:
      'Identify the two-word physics concept stating that light exhibits continuous wave interference yet exchanges energy in localized discrete packets.',
    displayAnswer: 'wave-particle duality',
    acceptedAnswers: ['wave-particle duality', 'wave particle duality', 'duality'],
    explanation:
      'Wave-particle duality captures light propagating as an electromagnetic wave while absorbing and emitting energy as quantized photons.'
  },
  {
    id: 'q-m0-id10',
    type: 'id',
    moduleId: 'm0',
    prompt:
      'State the short-wavelength boundary (in nanometers) typically cited as the violet edge of the human visible spectrum.',
    displayAnswer: '400 nm',
    acceptedAnswers: ['400', '400 nm'],
    numericTolerance: 5,
    explanation:
      'The human visible spectrum extends approximately from 400 nm (violet) to 700 nm (red).'
  },

  // ==================== MODULE 1 (10 MCQs: 2 A, 3 B, 2 C, 3 D) ====================
  {
    id: 'q-m1-mcq1',
    type: 'mcq',
    moduleId: 'm1',
    prompt:
      'In a refraction lab, a student records an angle of 62° between an incoming laser beam and the glass surface, then enters sin(62°) into Snell’s law. What correction fixes this procedural mistake?',
    options: [
      'Measure the angle from the surface normal by taking 90° minus 62°',
      'Double the measured angle so it matches the total deviation angle',
      'Divide the sine value by the surface roughness before using Snell’s law',
      'Keep 62° as recorded because sine and cosine exchange automatically'
    ],
    correctIndex: 0,
    explanation:
      'Snell’s law angles θ_a and θ_b are always measured from the normal perpendicular to the boundary, so 62° from the surface corresponds to 90° − 62° = 28° from the normal.'
  },
  {
    id: 'q-m1-mcq2',
    type: 'mcq',
    moduleId: 'm1',
    prompt:
      'A submarine camera underwater (n = 1.333) illuminates a glass viewport (n = 1.52) with a green 532 nm laser. Which pair of quantities both decrease as the beam enters the glass?',
    options: [
      'Wave frequency and photon energy inside the glass',
      'Propagation speed and wavelength inside the glass',
      'Wave frequency and refraction angle relative to air',
      'Refractive index and speed relative to vacuum'
    ],
    correctIndex: 1,
    explanation:
      'Entering higher-index glass slows light (v = c/n) and compresses its wavelength (λ = λ₀/n), while frequency f remains strictly invariant across the boundary.'
  },
  {
    id: 'q-m1-mcq3',
    type: 'mcq',
    moduleId: 'm1',
    prompt:
      'A homeowner installs a two-way surveillance mirror between a bright interrogation room and a dark observation room. Which combination of optical behaviors allows observers in the dark room to see through it?',
    options: [
      'Total internal reflection on the bright side combined with complete opacity',
      'Diffuse reflection from rough aluminum combined with high dispersion',
      'Partial specular reflection paired with partial transmission through thin coating',
      'Complete refraction on both sides combined with zero surface reflection'
    ],
    correctIndex: 2,
    explanation:
      'A half-silvered two-way mirror partially reflects and partially transmits light simultaneously; bright ambient light on one side masks the faint transmitted light from the dark side.'
  },
  {
    id: 'q-m1-mcq4',
    type: 'mcq',
    moduleId: 'm1',
    prompt:
      'A pearl diver looks nearly straight down from air (n = 1.00) at a shell resting on a 4.00 m deep sandy seabed (water n = 1.333). Where does the shell appear to sit?',
    options: [
      'At 5.33 m below the surface because water magnifies depth downward',
      'At 4.00 m below the surface because normal incidence causes no bending',
      'At 2.00 m below the surface because refraction halves every apparent depth',
      'At 3.00 m below the surface because apparent depth scales by n_air / n_water'
    ],
    correctIndex: 3,
    explanation:
      'By h′/h = n_b / n_a, h′ = 4.00 m × (1.00 / 1.333) = 3.00 m, making submerged objects appear shallower.'
  },
  {
    id: 'q-m1-mcq5',
    type: 'mcq',
    moduleId: 'm1',
    prompt:
      'White sunlight enters a triangular crown-glass prism and fans out into a spectrum on a wall. Why does violet light end up bent farther from the original direction than red light?',
    options: [
      'Violet travels slightly slower in glass, giving it a higher refractive index',
      'Red travels slower in glass, giving it a smaller critical angle at exit',
      'Violet carries higher intensity, pushing it downward through the base',
      'Red skips the second face refraction because its wavelength exceeds glass pores'
    ],
    correctIndex: 0,
    explanation:
      'In normal chromatic dispersion, glass has a slightly higher refractive index n for shorter violet wavelengths than for red, causing violet to slow more and refract through a larger angle.'
  },
  {
    id: 'q-m1-mcq6',
    type: 'mcq',
    moduleId: 'm1',
    prompt:
      'You shine a white flashlight through a clean sheet of blue stained glass onto a white screen. Why does the screen turn blue?',
    options: [
      'The glass reflects blue rays forward and emits red rays backward',
      'The glass absorbs other visible colors and transmits primarily blue wavelengths',
      'The glass shifts every incoming red photon upward to blue frequency',
      'The glass scatters blue light diffusely only along the back surface'
    ],
    correctIndex: 1,
    explanation:
      'The color of a transparent object is determined by the wavelengths it transmits while selectively absorbing other bands.'
  },
  {
    id: 'q-m1-mcq7',
    type: 'mcq',
    moduleId: 'm1',
    prompt:
      'When headlights strike a wet asphalt road at night, visibility improves compared with dry asphalt because water fills rough surface pits. What transition occurred on the road surface?',
    options: [
      'Total internal reflection transformed into chromatic prism dispersion',
      'Specular reflection transformed into isotropic diffuse scattering',
      'Diffuse reflection transformed into stronger directional specular reflection',
      'Refraction into air transformed into complete absorption by water'
    ],
    correctIndex: 2,
    explanation:
      'Dry rough asphalt scatters headlights diffusely in all directions, whereas a smooth water film turns the road surface specular, reflecting glare forward like a mirror.'
  },
  {
    id: 'q-m1-mcq8',
    type: 'mcq',
    moduleId: 'm1',
    prompt:
      'A beam passes from air (n = 1.00) through a flat horizontal plate of benzene (n = 1.501) and exits back into air below. How does the exiting ray compare with the incident ray?',
    options: [
      'It bends permanently closer to the normal than the original angle',
      'It emerges at twice the incident angle due to double refraction',
      'It reverses direction toward the upper side of the benzene layer',
      'It emerges parallel to the original ray, shifted laterally to one side'
    ],
    correctIndex: 3,
    explanation:
      'Applying Snell’s law across parallel boundaries gives n_air sin θ₁ = n_benzene sin θ₂ = n_air sin θ₃, so θ₃ = θ₁; the ray exits parallel but laterally displaced.'
  },
  {
    id: 'q-m1-mcq9',
    type: 'mcq',
    moduleId: 'm1',
    prompt:
      'A jeweler compares light speed inside quartz (n = 1.544) against speed inside zircon (n = 1.923). What happens when a ray crosses directly from quartz into zircon at 30° incidence?',
    options: [
      'It bends toward the normal as its speed drops further in zircon',
      'It bends away from the normal because quartz is a solid crystal',
      'It undergoes total internal reflection back into the quartz crystal',
      'It passes undeflected because both media have refractive index above 1.5'
    ],
    correctIndex: 0,
    explanation:
      'Because n_zircon (1.923) > n_quartz (1.544), the ray enters a higher-index medium, slows down, and bends toward the normal.'
  },
  {
    id: 'q-m1-mcq10',
    type: 'mcq',
    moduleId: 'm1',
    prompt:
      'A laser hits an unknown liquid boundary from air at 45.0° from the normal and refracts to 28.0° from the normal. Which Table 33.1 liquid matches this measured refraction?',
    options: [
      'Water with refractive index near 1.333',
      'Carbon disulfide with refractive index near 1.628',
      'Methanol with refractive index near 1.329',
      'Benzene with refractive index near 1.506'
    ],
    correctIndex: 3,
    explanation:
      'n_b = sin(45.0°) / sin(28.0°) = 0.7071 / 0.4695 = 1.506, closely matching benzene (1.501).'
  },

  // ==================== MODULE 1 (10 Identifications) ====================
  {
    id: 'q-m1-id1',
    type: 'id',
    moduleId: 'm1',
    prompt:
      'A light ray in water (n = 1.333) strikes an unknown transparent crystal at 48.0° from the normal and refracts to 25.0° from the normal inside the crystal. Calculate the crystal’s refractive index.',
    displayAnswer: '2.34',
    acceptedAnswers: ['2.34', '2.35'],
    numericTolerance: 0.04,
    explanation: 'n_b = n_a sin θ_a / sin θ_b = 1.333 sin(48.0°) / sin(25.0°) = 2.34.',
    ladder: [
      { label: 'Given', detail: 'Snell parameters.', math: 'n_a = 1.333, θ_a = 48.0°, θ_b = 25.0°' },
      { label: 'Formula', detail: 'Snell’s law solved for n_b.', math: 'n_b = (n_a sin θ_a) / sin θ_b' },
      { label: 'Substitute', detail: 'Evaluate trigonometric ratio.', math: 'n_b = (1.333 × 0.7431) / 0.4226 = 2.344' },
      { label: 'Final Answer', detail: 'Refractive index.', math: '2.34' }
    ]
  },
  {
    id: 'q-m1-id2',
    type: 'id',
    moduleId: 'm1',
    prompt:
      'What optical phenomenon causes a prism to fan white sunlight into separate spectral colors because n varies slightly with wavelength?',
    displayAnswer: 'dispersion',
    acceptedAnswers: ['dispersion', 'chromatic dispersion'],
    explanation:
      'Dispersion is the wavelength dependence of refractive index n(λ), bending violet more strongly than red.'
  },
  {
    id: 'q-m1-id3',
    type: 'id',
    moduleId: 'm1',
    prompt:
      'A 600.0 nm red beam in vacuum enters crown glass (n = 1.52). Compute its contracted wavelength inside the glass in nanometers.',
    displayAnswer: '394.7 nm',
    acceptedAnswers: ['394.7', '394.7 nm', '395', '395 nm', '394.74'],
    numericTolerance: 1.0,
    explanation: 'λ = λ₀ / n = 600.0 nm / 1.52 = 394.7 nm.',
    ladder: [
      { label: 'Given', detail: 'Vacuum wavelength and glass index.', math: 'λ₀ = 600.0 nm,  n = 1.52' },
      { label: 'Formula', detail: 'Frequency invariance wavelength shift.', math: 'λ = λ₀ / n' },
      { label: 'Substitute', detail: 'Divide by n.', math: 'λ = 600.0 / 1.52 = 394.74 nm' },
      { label: 'Final Answer', detail: 'Wavelength in crown glass.', math: '394.7 nm' }
    ]
  },
  {
    id: 'q-m1-id4',
    type: 'id',
    moduleId: 'm1',
    prompt:
      'A coin rests at the bottom of a swimming pool filled with water (n = 1.333) to a true depth of 2.40 m. What is its apparent depth (in meters) when viewed straight down from air?',
    displayAnswer: '1.80 m',
    acceptedAnswers: ['1.8', '1.80', '1.8 m', '1.80 m'],
    numericTolerance: 0.03,
    explanation: 'h′ = h (n_air / n_water) = 2.40 m × (1.00 / 1.333) = 1.80 m.',
    ladder: [
      { label: 'Given', detail: 'True depth and water index.', math: 'h = 2.40 m,  n_a = 1.333,  n_b = 1.00' },
      { label: 'Formula', detail: 'Apparent depth ratio.', math: 'h′ = h (n_b / n_a)' },
      { label: 'Substitute', detail: 'Multiply depth by index ratio.', math: 'h′ = 2.40 × (1.00 / 1.333) = 1.800 m' },
      { label: 'Final Answer', detail: 'Apparent depth.', math: '1.80 m' }
    ]
  },
  {
    id: 'q-m1-id5',
    type: 'id',
    moduleId: 'm1',
    prompt:
      'What type of reflection occurs on a rough wall or sheet of paper, scattering incident rays into many angles despite obeying θ_r = θ_i at each microscopic facet?',
    displayAnswer: 'diffuse reflection',
    acceptedAnswers: ['diffuse reflection', 'diffuse'],
    explanation:
      'Diffuse reflection scatters light in many directions off irregular microscopic surface normals.'
  },
  {
    id: 'q-m1-id6',
    type: 'id',
    moduleId: 'm1',
    prompt:
      'Inside diamond (n = 2.417), compute the propagation speed of light in units of 10⁸ m/s (to two decimal places).',
    displayAnswer: '1.24',
    acceptedAnswers: ['1.24', '1.24e8', '1.24 x 10^8 m/s'],
    numericTolerance: 0.03,
    explanation: 'v = c / n = (3.00 × 10⁸ m/s) / 2.417 = 1.241 × 10⁸ m/s.',
    ladder: [
      { label: 'Given', detail: 'Vacuum speed and diamond index.', math: 'c = 3.00 × 10⁸ m/s,  n = 2.417' },
      { label: 'Formula', detail: 'Index of refraction definition.', math: 'v = c / n' },
      { label: 'Substitute', detail: 'Divide c by 2.417.', math: 'v = 3.00 × 10⁸ / 2.417 = 1.241 × 10⁸ m/s' },
      { label: 'Final Answer', detail: 'Coefficient in 10⁸ m/s.', math: '1.24' }
    ]
  },
  {
    id: 'q-m1-id7',
    type: 'id',
    moduleId: 'm1',
    prompt:
      'A ray in air strikes a calm pond (n = 1.333) at an angle of 32.0° measured from the WATER SURFACE (horizontal). What angle (in degrees) does the refracted ray make with the surface normal inside the water?',
    displayAnswer: '39.6°',
    acceptedAnswers: ['39.6', '39.6°', '39.58', '39.6 deg'],
    numericTolerance: 0.3,
    explanation: 'θ_a = 90° − 32.0° = 58.0°; sin θ_b = sin(58.0°)/1.333 = 0.6362 ⇒ θ_b = 39.5° (39.58°).',
    ladder: [
      { label: 'Normal Angle', detail: 'Convert surface angle to normal angle.', math: 'θ_a = 90.0° − 32.0° = 58.0°' },
      { label: 'Formula', detail: 'Snell’s law.', math: 'sin θ_b = (1.00 sin 58.0°) / 1.333' },
      { label: 'Substitute', detail: 'Evaluate ratio and arcsin.', math: 'sin θ_b = 0.8480 / 1.333 = 0.6362 ⇒ θ_b = 39.51°' },
      { label: 'Final Answer', detail: 'Angle from normal in water.', math: '39.5°' }
    ]
  },
  {
    id: 'q-m1-id8',
    type: 'id',
    moduleId: 'm1',
    prompt:
      'Which single wave quantity remains strictly unchanged as light crosses from air into dense flint glass?',
    displayAnswer: 'frequency',
    acceptedAnswers: ['frequency', 'wave frequency', 'f'],
    explanation:
      'Frequency f stays constant across any boundary between media because wave crests cannot accumulate or vanish at the interface.'
  },
  {
    id: 'q-m1-id9',
    type: 'id',
    moduleId: 'm1',
    prompt:
      'A ray passes from air (n = 1.00) into glass (n = 1.60) such that the refracted angle inside glass equals half the incident angle in air (θ_r = φ/2). Determine the incident angle φ in degrees.',
    displayAnswer: '73.7°',
    acceptedAnswers: ['73.7', '73.74', '74', '73.7°', '74°'],
    numericTolerance: 0.5,
    explanation:
      'sin φ = 1.60 sin(φ/2) ⇒ 2 sin(φ/2) cos(φ/2) = 1.60 sin(φ/2) ⇒ cos(φ/2) = 0.80 ⇒ φ/2 = 36.87° ⇒ φ = 73.74°.',
    ladder: [
      { label: 'Given', detail: 'Half-angle refraction condition.', math: 'sin φ = 1.60 sin(φ/2)' },
      { label: 'Trig Identity', detail: 'Expand sin φ = 2 sin(φ/2) cos(φ/2).', math: '2 sin(φ/2) cos(φ/2) = 1.60 sin(φ/2)' },
      { label: 'Solve φ/2', detail: 'Cancel sin(φ/2) ≠ 0.', math: 'cos(φ/2) = 0.800  ⇒  φ/2 = 36.87°' },
      { label: 'Final Answer', detail: 'Double to get φ.', math: '73.74°' }
    ]
  },
  {
    id: 'q-m1-id10',
    type: 'id',
    moduleId: 'm1',
    prompt:
      'Name the reference line drawn perpendicular to an optical boundary at the point where an incident ray strikes.',
    displayAnswer: 'normal',
    acceptedAnswers: ['normal', 'surface normal', 'the normal'],
    explanation: 'All reflection and refraction angles are measured relative to the surface normal.'
  },

  // ==================== MODULE 2 (10 MCQs: 3 A, 2 B, 3 C, 2 D) ====================
  {
    id: 'q-m2-mcq1',
    type: 'mcq',
    moduleId: 'm2',
    prompt:
      'An engineer submerges a crown-glass Porro prism (n = 1.52) designed for 45° internal reflection inside water (n = 1.333) and notices the image suddenly dims. Why did total internal reflection fail?',
    options: [
      'The glass-water critical angle jumped to 61.3°, exceeding the 45° incidence',
      'Water cannot satisfy the denser-to-less-dense condition for crown glass',
      'Light inside water speeds up above c and eliminates internal bending',
      'Submerging the prism reversed the sign of the 90° prism corner angle'
    ],
    correctIndex: 0,
    explanation:
      'In air, θ_crit = arcsin(1.00/1.52) = 41.1° < 45° (TIR occurs). In water, θ_crit = arcsin(1.333/1.52) = 61.3° > 45°, so light refracts out into the water.'
  },
  {
    id: 'q-m2-mcq2',
    type: 'mcq',
    moduleId: 'm2',
    prompt:
      'A telecom designer builds an optical fiber with a glass core of index n_core = 1.50. To guarantee total internal reflection inside the core, what constraint must the outer cladding satisfy?',
    options: [
      'The cladding must have a higher refractive index than the glass core',
      'The cladding must have a lower refractive index than the glass core',
      'The cladding must match the core index exactly to prevent dispersion',
      'The cladding must be metallic to enforce Brewster reflection at all angles'
    ],
    correctIndex: 1,
    explanation:
      'Total internal reflection requires light to strike a boundary moving from higher index to lower index (n_core > n_cladding).'
  },
  {
    id: 'q-m2-mcq3',
    type: 'mcq',
    moduleId: 'm2',
    prompt:
      'During a misty afternoon, you spot both a bright inner rainbow and a fainter outer secondary rainbow. How can you immediately recognize the secondary bow by its colors?',
    options: [
      'Both bows show red on top, but the secondary appears at half the radius',
      'The secondary bow loses all green wavelengths during two refractions',
      'The secondary bow has inverted order with violet on top and red below',
      'The secondary bow appears purely white due to destructive interference'
    ],
    correctIndex: 2,
    explanation:
      'Two internal reflections inside raindrops invert the angular exit order of dispersed colors, placing violet on the outer top edge and red on the inner bottom edge.'
  },
  {
    id: 'q-m2-mcq4',
    type: 'mcq',
    moduleId: 'm2',
    prompt:
      'A gemologist compares cubic zirconia (n = 2.15) with cut crown glass (n = 1.52) of the same facet angles. Why does a diamond or zircon sparkle dramatically more than glass?',
    options: [
      'Higher density prevents light from entering the front crown facets at all',
      'Glass undergoes twice as many internal reflections as high-index crystals',
      'Diamond absorbs red wavelengths and converts them into blue flashes',
      'A much smaller critical angle traps rays for multiple internal bounces'
    ],
    correctIndex: 3,
    explanation:
      'High refractive index (2.417 for diamond) lowers θ_crit to ~24.4°, trapping light inside through repeated total internal reflections while dispersing bright colors.'
  },
  {
    id: 'q-m2-mcq5',
    type: 'mcq',
    moduleId: 'm2',
    prompt:
      'A student enters θ_crit = arcsin(1.52 / 1.00) on a calculator while solving a glass-to-air problem and gets a domain error. What conceptual mistake caused the invalid ratio?',
    options: [
      'Placing the denser medium index in the numerator instead of the denominator',
      'Forgetting to switch the scientific calculator from degrees into radians',
      'Using sine instead of tangent when computing the total internal threshold',
      'Assuming air has a refractive index equal to zero in Snell’s equation'
    ],
    correctIndex: 0,
    explanation:
      'Because sin θ_crit = n_b / n_a ≤ 1 requires n_a > n_b, the smaller refractive index (n_b) must always go in the numerator.'
  },
  {
    id: 'q-m2-mcq6',
    type: 'mcq',
    moduleId: 'm2',
    prompt:
      'A ray in air strikes a water pool at 75° from the normal. Will total internal reflection occur at the air-to-water surface?',
    options: [
      'Yes, because 75° easily exceeds water’s 48.6° critical angle',
      'No, because light is moving from lower index into higher index',
      'Yes, whenever the incident angle exceeds Brewster’s polarizing angle',
      'No, unless the incident ray is polarized perpendicular to the plane'
    ],
    correctIndex: 1,
    explanation:
      'TIR can never occur from air (n = 1.00) into water (n = 1.333) because condition 1 requires traveling from higher to lower index (n_a > n_b).'
  },
  {
    id: 'q-m2-mcq7',
    type: 'mcq',
    moduleId: 'm2',
    prompt:
      'In a medical endoscope, a flexible bundle of glass fibers illuminates internal tissue even when bent around tight curves. Which principle prevents light from leaking out along bent sections?',
    options: [
      'Specular reflection off silver paint applied to the inside wall',
      'Brewster-angle refraction keeping rays perpendicular to the fiber axis',
      'Repeated total internal reflection exceeding the core-cladding critical angle',
      'Chromatic dispersion funneling only green light toward the center'
    ],
    correctIndex: 2,
    explanation:
      'Optical fibers rely on continuous total internal reflection at the core-cladding interface whenever bends keep internal incidence angles above θ_crit.'
  },
  {
    id: 'q-m2-mcq8',
    type: 'mcq',
    moduleId: 'm2',
    prompt:
      'At what approximate viewing angle relative to the antisolar line (opposite the Sun) does a bright primary rainbow appear in the sky?',
    options: [
      'Between 12° and 15° above the horizon opposite the Sun',
      'Between 24° and 26° around the direct solar disk in front',
      'Between 85° and 90° directly overhead near the solar zenith',
      'Between 40° and 42.5° from the line opposite the Sun'
    ],
    correctIndex: 3,
    explanation:
      'A primary rainbow forms via 2 refractions and 1 internal reflection in spherical raindrops, concentrating emergent light between 40° (violet) and 42.5° (red).'
  },
  {
    id: 'q-m2-mcq9',
    type: 'mcq',
    moduleId: 'm2',
    prompt:
      'A beam enters face 1 of a 60.0° glass prism and refracts to θ₂ = 22.0° inside the glass. If the prism’s critical angle in air is 41.1°, what happens when the beam reaches face 2?',
    options: [
      'It strikes face 2 at 60.0° and skims along the boundary face',
      'It strikes face 2 at 38.0° and reflects 100% internally',
      'It strikes face 2 at 38.0° and refracts out into the air',
      'It strikes face 2 at 22.0° and splits equally into two beams'
    ],
    correctIndex: 2,
    explanation:
      'By prism geometry θ₃ = A − θ₂ = 60.0° − 22.0° = 38.0°. Because 38.0° < θ_crit (41.1°), TIR does NOT occur and the ray refracts out into air.'
  },
  {
    id: 'q-m2-mcq10',
    type: 'mcq',
    moduleId: 'm2',
    prompt:
      'Why do optical engineers prefer 45°–45°–90° Porro glass prisms over standard silvered mirrors in precision binoculars?',
    options: [
      'Glass prisms increase image brightness by amplifying photon energy',
      'Total internal reflection reflects virtually 100% without metallic tarnish',
      'Prisms eliminate all chromatic aberration without needing extra lenses',
      'Glass prisms reflect light even when coated uniformly with water'
    ],
    correctIndex: 1,
    explanation:
      'Metallic mirror coatings absorb a small percentage of light and can tarnish, whereas TIR inside a Porro prism achieves nearly 100% lossless reflection.'
  },

  // ==================== MODULE 2 (10 Identifications) ====================
  {
    id: 'q-m2-id1',
    type: 'id',
    moduleId: 'm2',
    prompt:
      'Calculate the critical angle (in degrees) for light traveling inside diamond (n = 2.417) toward a diamond–air boundary (n_air = 1.00).',
    displayAnswer: '24.4°',
    acceptedAnswers: ['24.4', '24.44', '24.4°', '24.44°', '24.5'],
    numericTolerance: 0.3,
    explanation: 'sin θ_crit = 1.00 / 2.417 = 0.4137 ⇒ θ_crit = 24.44°.',
    ladder: [
      { label: 'Given', detail: 'Denser to less dense boundary.', math: 'n_a = 2.417,  n_b = 1.00' },
      { label: 'Formula', detail: 'Critical angle threshold.', math: 'sin θ_crit = n_b / n_a' },
      { label: 'Substitute', detail: 'Compute arcsin.', math: 'θ_crit = arcsin(1.00 / 2.417) = arcsin(0.4137)' },
      { label: 'Final Answer', detail: 'Critical angle in degrees.', math: '24.44°' }
    ]
  },
  {
    id: 'q-m2-id2',
    type: 'id',
    moduleId: 'm2',
    prompt:
      'Name the 45°–45°–90° prism component commonly arranged in pairs inside binoculars to fold the beam path via total internal reflection.',
    displayAnswer: 'Porro prism',
    acceptedAnswers: ['porro prism', 'porro', 'porro prisms'],
    explanation:
      'Porro prisms use 45° internal incidence (> 41.1° critical angle for crown glass) to redirect light through 90° or 180°.'
  },
  {
    id: 'q-m2-id3',
    type: 'id',
    moduleId: 'm2',
    prompt:
      'A glass core (n = 1.52) is surrounded by cladding of refractive index n = 1.44. Find the critical angle (in degrees) at the core–cladding interface.',
    displayAnswer: '71.3°',
    acceptedAnswers: ['71.3', '71.33', '71.3°', '71.33°'],
    numericTolerance: 0.4,
    explanation: 'sin θ_crit = 1.44 / 1.52 = 0.9474 ⇒ θ_crit = 71.33°.',
    ladder: [
      { label: 'Given', detail: 'Core and cladding indices.', math: 'n_a = 1.52,  n_b = 1.44' },
      { label: 'Formula', detail: 'Critical angle.', math: 'sin θ_crit = n_b / n_a' },
      { label: 'Substitute', detail: 'Take inverse sine.', math: 'θ_crit = arcsin(1.44 / 1.52) = arcsin(0.9474)' },
      { label: 'Final Answer', detail: 'Core–cladding critical angle.', math: '71.3°' }
    ]
  },
  {
    id: 'q-m2-id4',
    type: 'id',
    moduleId: 'm2',
    prompt:
      'How many internal reflections inside each spherical raindrop produce a primary rainbow?',
    displayAnswer: '1',
    acceptedAnswers: ['1', 'one', '1 reflection'],
    explanation:
      'A primary rainbow arises from two refractions (entry and exit) and exactly one internal reflection at the back of the raindrop.'
  },
  {
    id: 'q-m2-id5',
    type: 'id',
    moduleId: 'm2',
    prompt:
      'Light enters a 90° right-angle prism in air at incidence angle φ₁ = 45.0° and emerges along the second face at grazing exit (φ₄ = 90°). Compute the prism refractive index n.',
    displayAnswer: '1.22',
    acceptedAnswers: ['1.22', '1.225', '1.23'],
    numericTolerance: 0.03,
    explanation: 'tan φ₂ = sin 45.0° = 0.7071 ⇒ φ₂ = 35.26°; n = 1 / cos(35.26°) = √(1 + sin²45°) = √1.5 = 1.225.',
    ladder: [
      { label: 'Geometry', detail: '90° corner gives φ₃ = 90° − φ₂.', math: 'n cos φ₂ = 1  and  n sin φ₂ = sin 45°' },
      { label: 'Formula', detail: 'Square and add both equations (or divide for tan φ₂).', math: 'n² = 1 + sin²(45°) = 1.50' },
      { label: 'Evaluate', detail: 'Take square root.', math: 'n = √1.50 = 1.2247' },
      { label: 'Final Answer', detail: 'Prism refractive index.', math: '1.22' }
    ]
  },
  {
    id: 'q-m2-id6',
    type: 'id',
    moduleId: 'm2',
    prompt:
      'In a secondary rainbow formed by two internal reflections, which visible color appears along the outer (top) edge of the arc?',
    displayAnswer: 'violet',
    acceptedAnswers: ['violet', 'purple'],
    explanation:
      'Two internal reflections invert the primary spectrum, placing violet on the outside (~53°) and red on the inside (~50°).'
  },
  {
    id: 'q-m2-id7',
    type: 'id',
    moduleId: 'm2',
    prompt:
      'An underwater diver shines a laser upward inside water (n = 1.333) toward air (n = 1.00). What is the critical angle (in degrees) beyond which the beam reflects back down into the pool?',
    displayAnswer: '48.6°',
    acceptedAnswers: ['48.6', '48.61', '48.6°', '48.61°', '48.8'],
    numericTolerance: 0.4,
    explanation: 'θ_crit = arcsin(1.00 / 1.333) = 48.61°.',
    ladder: [
      { label: 'Given', detail: 'Water to air boundary.', math: 'n_a = 1.333,  n_b = 1.00' },
      { label: 'Formula', detail: 'Critical angle.', math: 'θ_crit = arcsin(n_b / n_a)' },
      { label: 'Substitute', detail: 'Compute arcsin(0.7502).', math: 'θ_crit = arcsin(1.00 / 1.333) = 48.61°' },
      { label: 'Final Answer', detail: 'Critical angle in water.', math: '48.6°' }
    ]
  },
  {
    id: 'q-m2-id8',
    type: 'id',
    moduleId: 'm2',
    prompt:
      'Light enters a 60.0° prism from air and strikes the second face right at its critical angle θ_crit = 40.0°. Find the required entry angle of incidence θ₁ in air (in degrees).',
    displayAnswer: '32.1°',
    acceptedAnswers: ['32.1', '32.14', '32.1°', '32.14°', '32.2'],
    numericTolerance: 0.4,
    explanation: 'n = 1/sin(40.0°) = 1.5557; θ₂ = 60.0° − 40.0° = 20.0°; sin θ₁ = 1.5557 sin(20.0°) = 0.5321 ⇒ θ₁ = 32.14°.',
    ladder: [
      { label: 'Index n', detail: 'From critical angle at face 2.', math: 'n = 1 / sin(40.0°) = 1.5557' },
      { label: 'Geometry', detail: 'Entry refracted angle.', math: 'θ₂ = 60.0° − 40.0° = 20.0°' },
      { label: 'Snell Entry', detail: 'Solve for θ₁ in air.', math: 'sin θ₁ = 1.5557 × sin(20.0°) = 0.5321' },
      { label: 'Final Answer', detail: 'Take inverse sine.', math: '32.1°' }
    ]
  },
  {
    id: 'q-m2-id9',
    type: 'id',
    moduleId: 'm2',
    prompt:
      'Name the flexible optical-fiber medical imaging instrument that relies on total internal reflection to inspect inside the human body.',
    displayAnswer: 'endoscope',
    acceptedAnswers: ['endoscope', 'fiber endoscope', 'optical endoscope'],
    explanation:
      'Endoscopes bundle flexible glass optical fibers using total internal reflection to illuminate and view internal organs.'
  },
  {
    id: 'q-m2-id10',
    type: 'id',
    moduleId: 'm2',
    prompt:
      'A transparent cube resting in air exhibits a critical angle of 38.0° at its glass–air interface. Determine the cube’s refractive index n.',
    displayAnswer: '1.62',
    acceptedAnswers: ['1.62', '1.624', '1.63'],
    numericTolerance: 0.03,
    explanation: 'n = 1.00 / sin(38.0°) = 1.00 / 0.6157 = 1.624.',
    ladder: [
      { label: 'Given', detail: 'Critical angle in air.', math: 'θ_crit = 38.0°,  n_b = 1.00' },
      { label: 'Formula', detail: 'Invert critical angle equation.', math: 'n_a = n_b / sin θ_crit' },
      { label: 'Substitute', detail: 'Divide 1.00 by sin 38.0°.', math: 'n_a = 1.00 / 0.61566 = 1.624' },
      { label: 'Final Answer', detail: 'Refractive index.', math: '1.62' }
    ]
  },

  // ==================== MODULE 3 (10 MCQs: 2 A, 3 B, 2 C, 3 D) ====================
  {
    id: 'q-m3-mcq1',
    type: 'mcq',
    moduleId: 'm3',
    prompt:
      'A student sets up two Polaroid filters at 0° and 90° so zero light exits, then inserts a third Polaroid tilted at 45° between them. What happens on the detector screen?',
    options: [
      'Light reappears at one-eighth of the original unpolarized intensity',
      'The screen stays completely dark because the outer pair remains crossed',
      'Light reappears at one-half of the original unpolarized intensity',
      'Only circularly polarized red light leaks through the middle filter'
    ],
    correctIndex: 0,
    explanation:
      'Filter 1 passes 0.5 I₀ at 0°; the 45° middle filter passes 0.5 I₀ cos²(45°) = 0.25 I₀ at 45°; the 90° filter sees Δθ = 45° and passes 0.25 I₀ cos²(45°) = 0.125 I₀ = I₀/8.'
  },
  {
    id: 'q-m3-mcq2',
    type: 'mcq',
    moduleId: 'm3',
    prompt:
      'A photographer wants to cut blinding horizontal glare off a calm lake without darkening the sky behind it. How should the polarizing lens axis be rotated?',
    options: [
      'Horizontal, so parallel reflected E-field glare enters freely',
      'Vertical, so horizontally polarized reflected glare is absorbed',
      'Tilted 45°, because lake glare is always circularly polarized',
      'Any angle, because water reflects purely unpolarized radiation'
    ],
    correctIndex: 1,
    explanation:
      'Reflection off nonmetallic horizontal surfaces like water concentrates vibrations horizontally (parallel to the surface), so a vertical polarizing axis blocks the glare.'
  },
  {
    id: 'q-m3-mcq3',
    type: 'mcq',
    moduleId: 'm3',
    prompt:
      'During a wave bench experiment, two equal-amplitude perpendicular electric field components overlap with a quarter-cycle (90°) phase difference. What polarization state emerges?',
    options: [
      'Unpolarized thermal radiation with random instantaneous directions',
      'Linearly polarized wave tilted 45° in one fixed oscillation plane',
      'Circularly polarized wave whose E-field tip traces a steady circle',
      'Elliptically polarized wave requiring unequal component amplitudes'
    ],
    correctIndex: 2,
    explanation:
      'Equal-amplitude orthogonal waves separated by a quarter-cycle (90°) phase difference generate circular polarization.'
  },
  {
    id: 'q-m3-mcq4',
    type: 'mcq',
    moduleId: 'm3',
    prompt:
      'A laser engineer tests Brewster reflection off both a smooth glass plate and a polished silver mirror. Why does the silver mirror fail to produce a polarized reflected beam?',
    options: [
      'Metals have infinite refractive index, giving a zero Brewster angle',
      'Silver absorbs 100% of incident light before reflection occurs',
      'Free electrons in silver radiate waves polarized perpendicular to glass',
      'Metallic surfaces reflect light unpolarized without dielectric dipoles'
    ],
    correctIndex: 3,
    explanation:
      'Polarization by reflection (Brewster’s law) occurs at nonmetallic dielectric interfaces; metallic surfaces reflect unpolarized light.'
  },
  {
    id: 'q-m3-mcq5',
    type: 'mcq',
    moduleId: 'm3',
    prompt:
      'When unpolarized sunlight strikes a flat crown-glass window (n = 1.52) in air at Brewster’s angle θ_p, what geometric relation connects the reflected and refracted rays?',
    options: [
      'They meet at 90°, so θ_p plus the refracted angle equals 90°',
      'They meet at 180°, so both travel back into the surrounding air',
      'They overlap at 0°, meaning zero light refracts into the glass',
      'They separate by 45°, matching half the critical angle of glass'
    ],
    correctIndex: 0,
    explanation:
      'At Brewster’s polarizing angle, the reflected and refracted rays are perpendicular (θ_p + θ_b = 90°).'
  },
  {
    id: 'q-m3-mcq6',
    type: 'mcq',
    moduleId: 'm3',
    prompt:
      'An astronomy student notes that Earth’s daytime sky looks deep blue overhead and partially polarized 90° from the Sun. Which physical mechanism causes both effects?',
    options: [
      'Total internal reflection off upper-troposphere ice crystals',
      'Selective Rayleigh scattering by small air molecules favoring short wavelengths',
      'Chromatic dispersion inside suspended liquid water droplets',
      'Dichroic absorption of red photons by atmospheric nitrogen gas'
    ],
    correctIndex: 1,
    explanation:
      'Air molecules absorb and re-radiate incident sunlight strongly at short blue wavelengths (scattering), turning the clear sky blue and partially polarized.'
  },
  {
    id: 'q-m3-mcq7',
    type: 'mcq',
    moduleId: 'm3',
    prompt:
      'In a Polaroid specification sheet, an ideal filter passes I₀/2 for unpolarized light, whereas a real commercial dichroic sheet transmits 42% of unpolarized power. What property describes this selective absorption?',
    options: [
      'Optical dispersion of transverse magnetic components',
      'Birefringent critical reflection inside polymer chains',
      'Dichroism absorbing one E-field orientation far more strongly',
      'Elliptical phase retardation through non-uniform thickness'
    ],
    correctIndex: 2,
    explanation:
      'Dichroic Polaroid sheets transmit ≥ 80% of the parallel E-field component and absorb ≥ 99% (transmit ≤ 1%) of the perpendicular component.'
  },
  {
    id: 'q-m3-mcq8',
    type: 'mcq',
    moduleId: 'm3',
    prompt:
      'Unpolarized intensity I₀ = 160 W/m² strikes Polarizer 1 (vertical) and then Polarizer 2 tilted at 60° from vertical. A student computes 160 cos²(60°) = 40 W/m². What step was skipped?',
    options: [
      'Multiplying by tan²(60°) to account for Brewster glare loss',
      'Using sin²(60°) instead of cos²(60°) for the vertical polarizer',
      'Dividing by the refractive index of the glass substrate plate',
      'Halving I₀ to 80 W/m² after Polarizer 1 before applying Malus’s law'
    ],
    correctIndex: 3,
    explanation:
      'Polarizer 1 halves unpolarized light to I₁ = 0.5 I₀ = 80 W/m²; then Polarizer 2 passes 80 cos²(60°) = 20 W/m².'
  },
  {
    id: 'q-m3-mcq9',
    type: 'mcq',
    moduleId: 'm3',
    prompt:
      'Can Brewster’s polarizing reflection angle exist when light travels from water (n = 1.333) toward air (n = 1.00), unlike total internal reflection’s restriction?',
    options: [
      'Yes, because tan θ_p = 1.00 / 1.333 always yields a valid real angle',
      'No, because Brewster’s law fails whenever n_a exceeds n_b',
      'Yes, provided the angle of incidence exceeds the 48.6° critical angle',
      'No, because reflected and refracted rays cannot cross into air'
    ],
    correctIndex: 0,
    explanation:
      'Unlike arcsin(n_b/n_a) which requires n_b ≤ n_a, tan θ_p = n_b / n_a has a real solution for every positive ratio, both external and internal.'
  },
  {
    id: 'q-m3-mcq10',
    type: 'mcq',
    moduleId: 'm3',
    prompt:
      'In a polarization optics quiz, a wave has two orthogonal E-field sinusoids with amplitudes E_x = 3 V/m and E_y = 5 V/m at a 90° phase difference. How is this beam classified?',
    options: [
      'Circularly polarized because the phase difference equals 90°',
      'Unpolarized because the electric field magnitude varies with time',
      'Linearly polarized because 3 V/m and 5 V/m add along a fixed diagonal',
      'Elliptically polarized because the two orthogonal amplitudes differ'
    ],
    correctIndex: 3,
    explanation:
      'Circular polarization requires BOTH a 90° phase difference AND equal amplitudes; unequal orthogonal amplitudes produce elliptical polarization.'
  },

  // ==================== MODULE 3 (10 Identifications) ====================
  {
    id: 'q-m3-id1',
    type: 'id',
    moduleId: 'm3',
    prompt:
      'By electromagnetic convention, which specific field vector defines the direction of polarization of a light wave?',
    displayAnswer: 'electric field vector',
    acceptedAnswers: ['electric field', 'electric field vector', 'e field', 'e-field', 'e'],
    explanation:
      'By convention, the polarization direction of an electromagnetic wave is specified by its oscillating electric field vector E.'
  },
  {
    id: 'q-m3-id2',
    type: 'id',
    moduleId: 'm3',
    prompt:
      'Calculate Brewster’s polarizing angle (in degrees) for unpolarized light in air (n_a = 1.00) reflecting off water (n_b = 1.333).',
    displayAnswer: '53.1°',
    acceptedAnswers: ['53.1', '53.12', '53.1°', '53.12°', '53.13'],
    numericTolerance: 0.3,
    explanation: 'tan θ_p = 1.333 / 1.00 ⇒ θ_p = arctan(1.333) = 53.12°.',
    ladder: [
      { label: 'Given', detail: 'Air to water reflection.', math: 'n_a = 1.00,  n_b = 1.333' },
      { label: 'Formula', detail: 'Brewster’s law.', math: 'tan θ_p = n_b / n_a' },
      { label: 'Substitute', detail: 'Evaluate inverse tangent.', math: 'θ_p = arctan(1.333 / 1.00) = 53.12°' },
      { label: 'Final Answer', detail: 'Brewster angle.', math: '53.1°' }
    ]
  },
  {
    id: 'q-m3-id3',
    type: 'id',
    moduleId: 'm3',
    prompt:
      'Linearly polarized light of intensity 120 W/m² passes through an ideal analyzer oriented at 30.0° to the incoming polarization axis. Find the transmitted intensity in W/m².',
    displayAnswer: '90.0 W/m²',
    acceptedAnswers: ['90', '90.0', '90 w/m2', '90.0 w/m2', '90 w/m²'],
    numericTolerance: 0.5,
    explanation: 'I = I_max cos²(30.0°) = 120 × (√3/2)² = 120 × 0.75 = 90.0 W/m².',
    ladder: [
      { label: 'Given', detail: 'Polarized intensity and analyzer angle.', math: 'I_max = 120 W/m²,  φ = 30.0°' },
      { label: 'Formula', detail: 'Malus’s law.', math: 'I = I_max cos²φ' },
      { label: 'Substitute', detail: 'Square cos 30° = 0.8660.', math: 'I = 120 × (0.750) = 90.0 W/m²' },
      { label: 'Final Answer', detail: 'Transmitted intensity.', math: '90.0 W/m²' }
    ]
  },
  {
    id: 'q-m3-id4',
    type: 'id',
    moduleId: 'm3',
    prompt:
      'Unpolarized light of intensity 200 W/m² passes through two ideal polarizers whose axes are oriented at 0° and 60.0°. Find the emerging intensity in W/m².',
    displayAnswer: '25.0 W/m²',
    acceptedAnswers: ['25', '25.0', '25 w/m2', '25.0 w/m2', '25 w/m²'],
    numericTolerance: 0.4,
    explanation: 'I₁ = 0.5(200) = 100 W/m²; I₂ = 100 cos²(60°) = 100(0.25) = 25.0 W/m².',
    ladder: [
      { label: 'Filter 1', detail: 'Halve unpolarized beam.', math: 'I₁ = 0.5 × 200 = 100 W/m²' },
      { label: 'Filter 2', detail: 'Apply Malus’s law at Δθ = 60.0°.', math: 'I₂ = 100 × cos²(60.0°)' },
      { label: 'Evaluate', detail: 'cos 60° = 0.5 ⇒ cos²60° = 0.25.', math: 'I₂ = 100 × 0.25 = 25.0 W/m²' },
      { label: 'Final Answer', detail: 'Emerging intensity.', math: '25.0 W/m²' }
    ]
  },
  {
    id: 'q-m3-id5',
    type: 'id',
    moduleId: 'm3',
    prompt:
      'Name the selective absorption property of Polaroid plastic sheets that transmits one electric-field component while strongly absorbing the perpendicular component.',
    displayAnswer: 'dichroism',
    acceptedAnswers: ['dichroism', 'dichroic absorption'],
    explanation:
      'Dichroism selectively absorbs E-field vibrations along one crystal/polymer axis and transmits the orthogonal axis.'
  },
  {
    id: 'q-m3-id6',
    type: 'id',
    moduleId: 'm3',
    prompt:
      'At a flat glass boundary in air, unpolarized light becomes completely polarized upon reflection at Brewster angle θ_p = 56.7°. What is the refracted angle θ_b (in degrees) inside the glass?',
    displayAnswer: '33.3°',
    acceptedAnswers: ['33.3', '33.3°', '33.3 deg'],
    numericTolerance: 0.2,
    explanation: 'At Brewster’s angle, θ_p + θ_b = 90.0° ⇒ θ_b = 90.0° − 56.7° = 33.3°.',
    ladder: [
      { label: 'Given', detail: 'Polarizing incidence angle.', math: 'θ_p = 56.7°' },
      { label: 'Formula', detail: 'Reflected and refracted rays are perpendicular.', math: 'θ_p + θ_b = 90.0°' },
      { label: 'Substitute', detail: 'Subtract from 90°.', math: 'θ_b = 90.0° − 56.7° = 33.3°' },
      { label: 'Final Answer', detail: 'Refracted angle in glass.', math: '33.3°' }
    ]
  },
  {
    id: 'q-m3-id7',
    type: 'id',
    moduleId: 'm3',
    prompt:
      'Unpolarized light (I₀ = 160 W/m²) enters three ideal polarizers at 0°, 60°, and 90°. Calculate the final intensity exiting the third filter in W/m².',
    displayAnswer: '15.0 W/m²',
    acceptedAnswers: ['15', '15.0', '15 w/m2', '15.0 w/m2', '15 w/m²'],
    numericTolerance: 0.2,
    explanation: 'I_A = 80; I_B = 80 cos²60° = 20; I_C = 20 cos²(90°−60°) = 20 cos²30° = 15.0 W/m².',
    ladder: [
      { label: 'Filter 1', detail: 'Unpolarized → polarized.', math: 'I_A = 0.5 × 160 = 80.0 W/m²' },
      { label: 'Filter 2', detail: 'Δθ = 60°.', math: 'I_B = 80.0 cos²(60°) = 20.0 W/m²' },
      { label: 'Filter 3', detail: 'Δθ = 90° − 60° = 30°.', math: 'I_C = 20.0 cos²(30°) = 20.0 × 0.75' },
      { label: 'Final Answer', detail: 'Transmitted intensity.', math: '15.0 W/m²' }
    ]
  },
  {
    id: 'q-m3-id8',
    type: 'id',
    moduleId: 'm3',
    prompt:
      'What optical phenomenon explains why the daytime sky appears blue and becomes partially polarized perpendicular to sunlight?',
    displayAnswer: 'scattering',
    acceptedAnswers: ['scattering', 'rayleigh scattering', 'light scattering', 'atmospheric scattering'],
    explanation:
      'Rayleigh scattering by atmospheric gas molecules redirects short blue wavelengths far more strongly than red and polarizes light scattered at 90°.'
  },
  {
    id: 'q-m3-id9',
    type: 'id',
    moduleId: 'm3',
    prompt:
      'Light in air reflects completely polarized off an acrylic slab at Brewster’s angle θ_p = 56.1°. Calculate the acrylic’s refractive index.',
    displayAnswer: '1.49',
    acceptedAnswers: ['1.49', '1.488', '1.489'],
    numericTolerance: 0.03,
    explanation: 'n_b = n_a tan θ_p = 1.00 × tan(56.1°) = 1.488 ≈ 1.49.',
    ladder: [
      { label: 'Given', detail: 'Air to acrylic Brewster angle.', math: 'n_a = 1.00,  θ_p = 56.1°' },
      { label: 'Formula', detail: 'Brewster’s law.', math: 'n_b = n_a tan θ_p' },
      { label: 'Substitute', detail: 'Evaluate tangent.', math: 'n_b = 1.00 × tan(56.1°) = 1.488' },
      { label: 'Final Answer', detail: 'Refractive index.', math: '1.49' }
    ]
  },
  {
    id: 'q-m3-id10',
    type: 'id',
    moduleId: 'm3',
    prompt:
      'Two orthogonal electric-field waves share equal peak amplitudes and differ in phase by one-quarter cycle (90°). What geometric shape does the tip of the resultant E-field vector trace?',
    displayAnswer: 'circle',
    acceptedAnswers: ['circle', 'a circle', 'circular', 'circular polarization'],
    explanation:
      'Equal orthogonal amplitudes at 90° phase difference trace a circle of constant magnitude, producing circular polarization.'
  }
];
