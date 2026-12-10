import { LessonModule } from '../types/optics';

export const LESSONS_UNIT_1: LessonModule[] = [
  {
    id: 'm0',
    code: '007 · Light',
    unit: 'Light & Wave Propagation',
    title: 'Nature of Light, Photons & Wave Fronts',
    subtitle: 'Electromagnetic spectrum, atomic emission, wave-particle duality, medium propagation, and Huygens’ principle',
    estimatedMinutes: 25,
    slidesUrl: '/slides/01-nature-of-light.pdf',
    slideSourceLabel: 'PHY081 007 Light · Slides 1–24, 69–71',
    summary:
      'Establishes the physical foundation of optics: what electromagnetic light is, how accelerating charges and atomic electron transitions generate visible radiation, why light behaves as both a wave and a quantized stream of photons, why light slows inside transparent matter, and how Huygens’ geometric construction predicts advancing wave fronts.',
    objectives: [
      'Relate wavelength, frequency, and vacuum speed c = 3.00 × 10⁸ m/s across the electromagnetic spectrum and the 400–700 nm visible window.',
      'Explain how accelerating charges and quantized atomic energy transitions generate light in incandescent and gas-discharge lamps.',
      'Compute discrete photon energies using Planck’s constant h = 6.626 × 10⁻³⁴ J·s in both joules and electron-volts (eV).',
      'Account for lower light speed v < c in transparent media via electron absorption–reemission delays while frequency f stays invariant.',
      'Construct propagating wave fronts and perpendicular light rays using Huygens’ secondary spherical wavelets.'
    ],
    concepts: [
      {
        sectionNumber: '1.1',
        heading: 'Optics, Human Sight & the Electromagnetic Spectrum',
        body: 'Optics is the branch of physics devoted to the generation, propagation, interaction, and detection of light. Without light reaching the eye—either directly from a luminous source or reflected off an illuminated surface—human sight is impossible; darkness is simply the physical absence of visible radiation.',
        paragraphs: [
          'Visible light occupies only a narrow slice of the continuous electromagnetic (EM) spectrum, stretching approximately from 400 nm (violet) to 700 nm (red). Every electromagnetic wave consists of mutually perpendicular, oscillating electric (E) and magnetic (B) fields that are transverse to the direction of travel and require no material medium to propagate.',
          'In free space (vacuum), all electromagnetic waves—whether radio waves, microwaves, infrared, visible light, ultraviolet, X-rays, or gamma rays—travel at one universal constant speed: c = 3.00 × 10⁸ m/s. Because c = f λ₀ is fixed in vacuum, shorter wavelengths correspond directly to higher frequencies, and longer wavelengths correspond to lower frequencies.'
        ],
        keyPoints: [
          'Visible wavelength order (longest to shortest): Red (~700 nm) → Orange → Yellow → Green → Blue → Violet (~400 nm).',
          'Violet light has the highest frequency and highest photon energy within the visible band; red light has the lowest.',
          'All EM bands travel at exact vacuum speed c = 2.998 × 10⁸ m/s ≈ 3.00 × 10⁸ m/s.'
        ],
        table: {
          caption: 'Table 1.1 — Electromagnetic Radiation Bands & Visible Wavelength Reference',
          headers: ['Spectral Region', 'Typical Wavelength (λ₀)', 'Relative Frequency / Photon Energy'],
          rows: [
            ['Radio & Television', '> 0.1 m', 'Lowest frequency & lowest photon energy'],
            ['Microwaves', '0.1 m – 1 mm', 'Rotational molecular excitations'],
            ['Infrared (IR)', '1 mm – 700 nm', 'Thermal vibration / radiant heat'],
            ['Visible Light', '700 nm (Red) – 400 nm (Violet)', '4.3 × 10¹⁴ Hz to 7.5 × 10¹⁴ Hz'],
            ['Ultraviolet (UV)', '400 nm – 10 nm', 'Electronic excitations & fluorescence'],
            ['X-rays & Gamma Rays', '< 10 nm', 'Highest frequency & highest photon energy']
          ]
        }
      },
      {
        sectionNumber: '1.2',
        heading: 'Physical Origins of Light: Accelerated Charges & Gas Discharge Lamps',
        body: 'All electromagnetic radiation originates whenever electric charges accelerate. At the macroscopic scale, oscillating currents in radio antennas radiate radio waves; at the microscopic scale, thermally vibrating atoms and leaping orbital electrons radiate infrared, visible, and ultraviolet light.',
        paragraphs: [
          'In incandescent bulbs, a metal filament is heated until thermal agitation accelerates countless electrons across a continuous range of energies, producing a broad, continuous white spectrum. By contrast, gas-discharge lamps—such as mercury-vapor streetlamps, sodium-vapor lamps, and neon signs—produce light through electrical discharge inside low-pressure ionized gases.',
          'When high-voltage electrons collide with gas atoms inside a discharge tube, bound orbital electrons are excited to higher discrete energy levels. As each electron drops back down to a lower allowed energy state, the atom emits a photon whose energy ΔE equals the exact energy gap between those two orbits, giving mercury, sodium, and neon their signature line colors.'
        ],
        keyPoints: [
          'Stationary charges produce electrostatic fields; steady currents produce static magnetic fields; ONLY accelerating charges radiate EM waves.',
          'Gas-discharge lamps emit characteristic discrete spectral lines determined by quantized atomic energy gaps.',
          'Mercury vapor emits bluish-white lines (plus UV used in fluorescent coatings); sodium vapor emits bright yellow (~589 nm); neon emits vivid red-orange.'
        ]
      },
      {
        sectionNumber: '1.3',
        heading: 'Wave–Particle Duality & Photon Energy Quantization',
        body: 'Historically, physics wrestled with whether light is a stream of particles or a continuous wave. Modern physics shows light possesses wave–particle duality: it propagates through space like a continuous transverse electromagnetic wave (exhibiting interference, diffraction, and polarization), yet it emits and absorbs energy in discrete, localized packets called photons.',
        paragraphs: [
          'Every individual photon carries a fixed, quantized energy E = h f = hc / λ₀, where h = 6.626 × 10⁻³⁴ J·s is Planck’s constant. Because each color corresponds to a specific frequency f, every color of monochromatic light consists of photons carrying a unique, fixed energy level.',
          'Be careful not to confuse beam brightness (intensity) with photon energy. Increasing the intensity of a red laser beam increases the number of red photons arriving per second, NOT the energy of each individual photon. A single violet photon at 400 nm still carries nearly twice the energy of a 700 nm red photon regardless of how dim the violet beam is.'
        ],
        keyPoints: [
          'Photon energy in joules: E = h f = (6.626 × 10⁻³⁴ J·s)(f).',
          'Useful electron-volt conversion: 1 eV = 1.602 × 10⁻¹⁹ J, and the product hc ≈ 1240 eV·nm.',
          'Higher intensity = more photons per second; higher frequency (shorter λ₀) = more energy per individual photon.'
        ],
        insight: {
          title: 'Physical Intuition: Why Dim UV Triggers Reactions That Bright Red Cannot',
          body: 'Photochemical and photoelectric reactions depend on whether one single photon carries enough threshold energy to eject or excite an electron. Even an intensely bright red lamp delivers millions of low-energy (~1.8 eV) photons, whereas a faint ultraviolet source delivers > 3.1 eV per photon.'
        }
      },
      {
        sectionNumber: '1.4',
        heading: 'How Light Penetrates Transparent vs. Opaque Matter',
        body: 'Even though electromagnetic waves travel at c = 3.00 × 10⁸ m/s in the empty space between atoms, light measurably slows down when propagating through glass, water, or diamond. Understanding the atomic mechanism behind this slowdown prevents one of the most common misconceptions in optics.',
        paragraphs: [
          'When an incident light wave enters a transparent solid such as glass, its oscillating electric field forces bound electrons in the glass molecules into forced vibration. The energy of an incoming photon is momentarily absorbed by an electron, setting it into oscillation.',
          'In a transparent material, the excited electron does not match a permanent dissipative atomic transition; instead, after a brief microscopic time delay, the vibrating electron re-emits a photon of identical frequency f forward to the next atom, which repeats the process. In an opaque material, by contrast, the absorbed vibrational energy is transferred via collisions into random atomic motion (thermal heat) rather than being re-emitted forward as coherent light.'
        ],
        keyPoints: [
          'Between adjacent atoms, light still moves at c; the lower macroscopic average speed v = c / n arises strictly from cumulative absorption–reemission time delays.',
          'Because electrons oscillate at the driving wave’s exact frequency, frequency f NEVER changes when light enters glass or water.',
          'Opaque materials dissipate absorbed light energy as internal heat instead of transmitting re-emitted photons.'
        ]
      },
      {
        sectionNumber: '1.5',
        heading: 'Wave Fronts, Light Rays & Huygens’ Principle',
        body: 'To bridge wave optics and ray geometry, we represent propagating light using two complementary geometric tools: wave fronts and light rays. In geometric optics, rays simplify complex wave propagation into straight-line geometry whenever apertures and mirrors are much larger than the wavelength λ.',
        paragraphs: [
          'A wave front is a continuous surface joining all neighboring points of a wave that vibrate in unison (in phase)—for example, the spherical crests expanding outward from a point bulb or flat parallel planes arriving from a distant star. A light ray is an imaginary directed line drawn along the direction of energy travel, and it is ALWAYS perpendicular (90°) to the wave fronts.',
          'In 1678, Christian Huygens introduced a powerful geometric rule for predicting future wave fronts: every point on an existing wave front acts as a localized source of secondary spherical wavelets spreading outward in all directions at the medium’s propagation speed v. After an elapsed time Δt, each wavelet grows to radius r = v Δt, and the new advanced wave front is the common tangent envelope touching all secondary wavelets.'
        ],
        keyPoints: [
          'Point source → spherical wave fronts with radial diverging rays; far-away source → planar wave fronts with parallel rays.',
          'Huygens’ wavelet radius after interval Δt: r = v Δt.',
          'Huygens’ principle naturally predicts both reflection (θ_r = θ_i) and Snell’s refraction when wavelets change speed across a boundary.'
        ]
      }
    ],
    textbookExamples: [
      {
        id: 'tb-m0-1',
        title: 'Textbook Example 1.1 — Frequency & Photon Energy of a 532 nm Green Laser',
        problem:
          'A frequency-doubled Nd:YAG green laser emits light with vacuum wavelength λ₀ = 532 nm. Compute (a) its wave frequency f, (b) the energy of a single photon in joules, and (c) the energy of that photon in electron-volts (eV).',
        steps: [
          'Convert wavelength to SI meters: λ₀ = 532 nm = 532 × 10⁻⁹ m = 5.32 × 10⁻⁷ m.',
          'Apply c = f λ₀: f = c / λ₀ = (3.00 × 10⁸ m/s) / (5.32 × 10⁻⁷ m) = 5.64 × 10¹⁴ Hz.',
          'Compute photon energy in joules: E = h f = (6.626 × 10⁻³⁴ J·s)(5.639 × 10¹⁴ s⁻¹) = 3.74 × 10⁻¹⁹ J.',
          'Convert to electron-volts: E_eV = (3.736 × 10⁻¹⁹ J) / (1.602 × 10⁻¹⁹ J/eV) = 2.33 eV (cross-check: 1240 / 532 = 2.33 eV).'
        ],
        answer: 'f = 5.64 × 10¹⁴ Hz,  E = 3.74 × 10⁻¹⁹ J = 2.33 eV'
      },
      {
        id: 'tb-m0-2',
        title: 'Textbook Example 1.2 — Huygens’ Wavelet Radius Inside Crown Glass',
        problem:
          'A planar light wave enters crown glass (n = 1.52). How far does a secondary Huygens spherical wavelet expand inside the glass during an elapsed interval Δt = 2.50 × 10⁻¹⁰ s?',
        steps: [
          'Find the propagation speed inside crown glass: v = c / n = (3.00 × 10⁸ m/s) / 1.52 = 1.974 × 10⁸ m/s.',
          'Apply Huygens’ wavelet radius formula r = v Δt: r = (1.974 × 10⁸ m/s)(2.50 × 10⁻¹⁰ s) = 0.0493 m = 4.93 cm.'
        ],
        answer: 'r = 4.93 cm (4.93 × 10⁻² m)'
      }
    ],
    formulas: [
      {
        id: 'm0-f1',
        name: 'Vacuum Wave Speed Relation',
        expression: 'c = f λ₀',
        variables: [
          { symbol: 'c', meaning: 'Speed of light in vacuum', unit: '3.00 × 10⁸ m/s' },
          { symbol: 'f', meaning: 'Wave frequency (invariant across media)', unit: 'Hz (s⁻¹)' },
          { symbol: 'λ₀', meaning: 'Wavelength in vacuum', unit: 'm (1 nm = 10⁻⁹ m)' }
        ],
        note: 'Always convert nanometers to meters (× 10⁻⁹) before solving for f.'
      },
      {
        id: 'm0-f2',
        name: 'Planck–Einstein Photon Energy',
        expression: 'E = h f = (h c) / λ₀',
        variables: [
          { symbol: 'E', meaning: 'Energy of a single photon', unit: 'J (1 eV = 1.602 × 10⁻¹⁹ J)' },
          { symbol: 'h', meaning: 'Planck’s constant', unit: '6.626 × 10⁻³⁴ J·s' },
          { symbol: 'λ₀', meaning: 'Vacuum wavelength', unit: 'm' }
        ],
        note: 'Quick check: hc ≈ 1.988 × 10⁻²⁵ J·m ≈ 1240 eV·nm.'
      },
      {
        id: 'm0-f3',
        name: 'Huygens’ Secondary Wavelet Radius',
        expression: 'r = v Δt',
        variables: [
          { symbol: 'r', meaning: 'Radius of spherical wavelet envelope', unit: 'm' },
          { symbol: 'v', meaning: 'Wave speed inside medium (v = c / n)', unit: 'm/s' },
          { symbol: 'Δt', meaning: 'Propagation time interval', unit: 's' }
        ]
      }
    ],
    examTraps: [
      'Forgetting to convert nm to m (× 10⁻⁹) when computing frequency f or photon energy E.',
      'Confusing intensity with photon energy—increasing brightness increases photon flux (number per second), never the energy per photon.',
      'Drawing light rays parallel to wave fronts instead of strictly perpendicular (90°) to wave fronts.'
    ],
    diagramType: 'spectrum-photon'
  },
  {
    id: 'm1',
    code: '007 · Light',
    unit: 'Light & Wave Propagation',
    title: 'Reflection, Refraction & Dispersion',
    subtitle: 'Specular vs. diffuse reflection, plane mirrors, Snell’s law, apparent depth, two-way mirrors, and dispersion',
    estimatedMinutes: 28,
    slidesUrl: '/slides/02-reflection-refraction.pdf',
    slideSourceLabel: 'PHY081 007 Light · Slides 25–42, 73–76, 84–93',
    summary:
      'Explores what happens when light encounters an interface between two media. Part of the wave bounces back (reflection) while part transmits across into the new medium and bends (refraction). You will master measuring angles from the surface normal, applying Snell’s law across multi-layer slabs, calculating apparent depth, and explaining prism dispersion.',
    objectives: [
      'Distinguish specular reflection from diffuse reflection and recognize that both obey θ_r = θ_i locally.',
      'Always reference incident, reflected, and refracted angles to the surface normal (θ = 90° − φ when surface angle φ is given).',
      'Relate refractive index n = c / v = λ₀ / λ to wave speed and wavelength contraction while frequency f remains invariant.',
      'Solve multi-boundary Snell’s law problems and compute apparent depth h′ = h (n_b / n_a) for near-normal viewing.',
      'Explain chromatic dispersion in prisms and color selectivity in transparent filters.'
    ],
    concepts: [
      {
        sectionNumber: '2.1',
        heading: 'Reflection at Boundaries: Specular vs. Diffuse Reflection',
        body: 'Reflection occurs when light waves strike a boundary that does not absorb them and bounce back into the original medium. Regardless of how rough or polished the material is, the incident ray, reflected ray, and surface normal all lie within a single flat plane called the plane of incidence.',
        paragraphs: [
          'The Law of Reflection states that the angle of reflection equals the angle of incidence: θ_r = θ_i. Crucially, every angle in geometric optics is measured from the surface normal—the dashed perpendicular line (90°) drawn right at the point where the ray strikes the surface.',
          'When a beam hits a very smooth optical surface (such as polished silvered glass or calm water), adjacent parallel rays encounter the same normal direction and reflect cleanly parallel to one another; this is specular reflection and produces crisp mirror images. When light strikes a rough surface (such as paper, concrete, or painted walls), microscopic bumps tilt the local surface normal randomly from point to point, scattering reflected rays in all directions; this is diffuse reflection, which allows us to read pages from any angle.'
        ],
        keyPoints: [
          'Both specular and diffuse reflection obey θ_r = θ_i at every microscopic point of contact.',
          'Surface-angle trap: if a ray strikes at angle φ measured from the mirror surface itself, θ_i = 90° − φ.',
          'Plane of incidence: incident ray, reflected ray, refracted ray, and normal are strictly coplanar.'
        ]
      },
      {
        sectionNumber: '2.2',
        heading: 'Plane Mirror Imaging & Two-Way Mirrors',
        body: 'When diverging light rays from an object strike a flat (plane) mirror, each ray reflects symmetrically at θ_r = θ_i. To an observer’s eye catching those diverging reflected rays, the brain traces them straight backward behind the mirror until they intersect at a virtual image point.',
        paragraphs: [
          'Because no light rays actually travel behind the opaque mirror backing, this image is virtual (it cannot be projected onto a card placed behind the mirror). By congruent right triangles, the virtual image lies exactly as far behind the mirror as the object sits in front (|s′| = s, or signed s′ = −s), is strictly upright (m = +1), and has the exact same height as the object.',
          'Not all mirrors reflect 100% of light. A two-way (half-silvered) mirror simultaneously reflects part of the incident beam and refracts/transmits the rest into the adjacent glass/air region. On a well-lit room side, bright reflected interior light overwhelms faint transmitted light from the darker room behind, acting like a mirror; from the darkened side, transmitted light dominates, acting like a window.'
        ],
        keyPoints: [
          'Plane mirror image attributes: Virtual, Upright, Same Size (m = +1), Located at s′ = −s behind mirror.',
          'Left-to-right “mirror reversal” is actually front-to-back inversion along the normal axis perpendicular to the glass.',
          'Two-way mirrors demonstrate simultaneous reflection and refraction at a single partially coated dielectric interface.'
        ]
      },
      {
        sectionNumber: '2.3',
        heading: 'Refraction, Refractive Index & Wavelength Contraction',
        body: 'Refraction is the bending of a wave’s propagation direction caused by a change in transmission speed as it crosses obliquely from one transparent medium into another. Because wave crests cannot pile up or disappear at the boundary, the number of crests crossing per second—the frequency f—must remain identical on both sides.',
        paragraphs: [
          'We quantify the optical density of any transparent material using its absolute index of refraction, defined as the dimensionless ratio n = c / v (always ≥ 1, with n = 1.000 in vacuum and ≈ 1.0003 in air). Since speed drops to v = c / n while frequency f is fixed, the wavelength inside the material shrinks proportionally: λ = v / f = (c / n) / f = λ₀ / n.',
          'Think of a marching band crossing obliquely from fast pavement onto slower mud: the front corner that enters mud first slows down while the side still on pavement keeps marching fast, wheeling the entire line toward the normal. Conversely, speeding up when exiting glass into air bends the ray away from the normal.'
        ],
        keyPoints: [
          'Entering higher index (n_b > n_a): wave slows down (v_b < v_a), wavelength shrinks (λ_b < λ_a), ray bends TOWARD normal (θ_b < θ_a).',
          'Entering lower index (n_b < n_a): wave speeds up (v_b > v_a), wavelength expands (λ_b > λ_a), ray bends AWAY from normal (θ_b > θ_a).',
          'Normal incidence (θ_a = 0°): ray does NOT bend (θ_b = 0°), even though speed and wavelength still change!'
        ],
        table: {
          caption: 'Table 2.1 — Standard Indices of Refraction (Table 33.1 at λ₀ = 589 nm)',
          headers: ['Medium', 'Index of Refraction (n)', 'Light Speed v = c / n (× 10⁸ m/s)'],
          rows: [
            ['Vacuum (exact) / Air (approx.)', '1.000 / 1.00029 ≈ 1.00', '3.00'],
            ['Water (20 °C)', '1.333', '2.25'],
            ['Ethanol / Ethyl Alcohol', '1.36', '2.21'],
            ['Fused Quartz / Acrylic', '1.46 / 1.49', '2.05 / 2.01'],
            ['Crown Glass (typical)', '1.52', '1.97'],
            ['Flint Glass (dense)', '1.58 – 1.80', '1.90 – 1.67'],
            ['Diamond', '2.417', '1.24']
          ]
        }
      },
      {
        sectionNumber: '2.4',
        heading: 'Snell’s Law & Apparent Depth',
        body: 'In 1621, Willebrord Snell formulated the exact trigonometric relationship linking incident angle θ_a and refracted angle θ_b across an interface between indices n_a and n_b: n_a sin θ_a = n_b sin θ_b.',
        paragraphs: [
          'For multi-layer parallel slabs (say water floating atop glass in a tank), you can trace Snell’s law boundary by boundary—noting that because parallel slab walls share parallel normals, the angle leaving one interface equals the incidence angle hitting the next parallel interface (n₁ sin θ₁ = n₂ sin θ₂ = n₃ sin θ₃). Thus, intermediate parallel layers cancel when solving directly from first to final parallel layer.',
          'Refraction also shifts where submerged objects appear to sit. When you look nearly straight down from medium b (air, n_b = 1.00) at a coin resting at true depth h in medium a (water, n_a = 1.333), rays leaving the coin bend away from the normal at the surface. Extending those refracted rays straight back places the virtual coin at a shallower apparent depth h′ = h (n_b / n_a) ≈ 0.75 h.'
        ],
        keyPoints: [
          'Snell’s Law holds reversibly: light retraces the exact same path if direction is reversed.',
          'For stacked parallel slabs: n₁ sin θ₁ = n₂ sin θ₂ = n₃ sin θ₃.',
          'Apparent depth from air into water: objects appear ~25% shallower than their true depth (h′ = h / 1.333).'
        ]
      },
      {
        sectionNumber: '2.5',
        heading: 'Chromatic Dispersion & Selective Color Transmission',
        body: 'Ordinary white sunlight is a superposition of electromagnetic waves spanning the entire 400–700 nm visible spectrum. While every wavelength travels at identical speed c in vacuum, inside dispersive materials such as glass, electron interaction delays vary slightly with frequency.',
        paragraphs: [
          'Specifically, higher-frequency violet light drives bound electrons closer to ultraviolet resonance, giving violet a slightly larger refractive index n_violet than n_red (and therefore a slightly slower speed v_violet < v_red in glass). By Snell’s law, a larger index bends violet light through a larger deviation angle than red light, fanning white light into a rainbow spectrum through a triangular prism.',
          'Color appearance in transparent materials works by selective absorption and transmission: a piece of blue stained glass absorbs red, orange, yellow, and green wavelengths while transmitting blue light cleanly to your eye.'
        ],
        keyPoints: [
          'Chromatic dispersion: n increases slightly as wavelength λ₀ decreases (n_violet > n_red in glass).',
          'Violet light bends (deviates) MOST in glass because its speed in glass is lowest; red deviates LEAST.',
          'A transparent object’s color is determined strictly by the wavelengths it transmits rather than absorbs.'
        ],
        insight: {
          title: 'Why Parallel Windowpanes Don’t Show Rainbows',
          body: 'Although dispersion splits red and violet inside flat window glass, the parallel back face bends each ray back by the exact opposite angle into air—emerging parallel to one another with negligible spatial separation unless the two faces are angled like a prism.'
        }
      }
    ],
    textbookExamples: [
      {
        id: 'tb-m1-1',
        title: 'Lecture Example 1 — Two-Layer Water & Unknown Slab X (Slide 20 / Orig. 74)',
        problem:
          'A layer of water (n_w = 1.33) rests on top of a flat slab of unknown transparent material X inside a beaker. A laser ray travels upward from inside material X making a 65° angle with the horizontal boundary (interface), refracts into the water at θ_w = 48° from the normal, and then exits from the water into air (n_air = 1.00). Find (a) the refractive index n_X of material X and (b) the exit angle θ_air with the normal in air.',
        steps: [
          'Convert the 65° interface angle in slab X to the normal angle: θ_X = 90° − 65° = 25°.',
          'At the X–water interface, apply Snell’s law: n_X sin 25° = n_w sin 48°.',
          'Solve for n_X: n_X = (1.33 × sin 48°) / sin 25° = (1.33 × 0.74314) / 0.42262 = 2.34.',
          'At the water–air parallel interface, the incidence angle in water equals θ_w = 48°. Apply Snell’s law into air: 1.00 sin θ_air = 1.33 sin 48° = 0.98838 ⇒ θ_air = arcsin(0.98838) = 81.26°.'
        ],
        answer: '(a) n_X = 2.34,   (b) θ_air = 81.26°'
      },
      {
        id: 'tb-m1-2',
        title: 'Lecture Seatwork I — Mirrored-Bottom Beaker (Slide 27 / Orig. 77)',
        problem:
          'A beaker with a flat mirrored bottom holds a liquid of index n = 1.63. A laser ray enters the top liquid surface from air at 42.5° from the normal. (a) At what angle from the normal does it strike the mirrored bottom? (b) At what angle from the normal does it exit back into air after reflecting off the bottom?',
        steps: [
          'At top entry (air → liquid): 1.00 sin 42.5° = 1.63 sin θ_liq.',
          'Solve for refracted angle: sin θ_liq = sin 42.5° / 1.63 = 0.67559 / 1.63 = 0.41447 ⇒ θ_liq = 24.49° ≈ 24.5°.',
          'Because the top surface and mirrored bottom are parallel, alternate interior angles give strike angle θ_mirror = 24.5°.',
          'By the Law of Reflection, the ray reflects off the bottom at 24.5° and hits the top liquid-air surface at 24.5°.',
          'By reversibility of Snell’s law: 1.63 sin 24.49° = 1.00 sin θ_exit ⇒ θ_exit = 42.5°.'
        ],
        answer: '(a) 24.5° from normal,   (b) 42.5° from normal'
      },
      {
        id: 'tb-m1-3',
        title: 'Lecture Example 3 — Half-Angle Refraction in Glass (Slide 23 / Orig. 76)',
        problem:
          'What should be the angle of incidence φ in air (n_air = 1.00) for glass (n = 1.60) so that the angle of refraction inside the glass equals φ/2?',
        steps: [
          'Apply Snell’s law: 1.00 sin φ = 1.60 sin(φ/2).',
          'Substitute the half-angle identity sin(φ/2) = √[(1 − cos φ)/2] and square both sides: sin²φ = (1.60)² (1 − cos φ) / 2 ⇒ 2 sin²φ = 2.56 (1 − cos φ).',
          'Use sin²φ = 1 − cos²φ = (1 − cos φ)(1 + cos φ): 2(1 − cos φ)(1 + cos φ) = 2.56 (1 − cos φ).',
          'Divide out (1 − cos φ) for φ ≠ 0: 2(1 + cos φ) = 2.56 ⇒ 1 + cos φ = 1.28 ⇒ cos φ = 0.28 ⇒ φ = arccos(0.28) = 73.74° ≈ 74°.'
        ],
        answer: 'φ = 73.7° (≈ 74°)'
      }
    ],
    formulas: [
      {
        id: 'm1-f1',
        name: 'Law of Reflection',
        expression: 'θ_r = θ_i',
        variables: [
          { symbol: 'θ_i', meaning: 'Angle of incidence from surface normal', unit: 'deg' },
          { symbol: 'θ_r', meaning: 'Angle of reflection from surface normal', unit: 'deg' }
        ]
      },
      {
        id: 'm1-f2',
        name: 'Absolute Index of Refraction & Medium Wavelength',
        expression: 'n = c / v = λ₀ / λ',
        variables: [
          { symbol: 'n', meaning: 'Refractive index of transparent medium (n ≥ 1)', unit: 'dimensionless' },
          { symbol: 'v', meaning: 'Phase speed inside medium', unit: 'm/s' },
          { symbol: 'λ', meaning: 'Wavelength inside medium', unit: 'm or nm' }
        ],
        note: 'Frequency f is strictly unchanged when crossing into any optical medium.'
      },
      {
        id: 'm1-f3',
        name: 'Snell’s Law of Refraction',
        expression: 'n_a sin θ_a = n_b sin θ_b',
        variables: [
          { symbol: 'n_a, n_b', meaning: 'Indices of incident and transmitting media', unit: 'dimensionless' },
          { symbol: 'θ_a, θ_b', meaning: 'Angles from surface normal in each medium', unit: 'deg' }
        ]
      },
      {
        id: 'm1-f4',
        name: 'Apparent Depth (Near-Normal Viewing)',
        expression: 'h′ / h = n_b / n_a',
        variables: [
          { symbol: 'h′', meaning: 'Apparent depth viewed by observer in medium b', unit: 'cm or m' },
          { symbol: 'h', meaning: 'Actual vertical depth in medium a', unit: 'cm or m' }
        ]
      }
    ],
    examTraps: [
      'Using an angle measured from the horizontal surface instead of subtracting from 90° to get the angle from the normal.',
      'Inverting n_a and n_b in apparent depth—an underwater fish viewed from air always looks shallower (h′ < h).',
      'Thinking light changes color (frequency) when entering water or glass—only speed v and wavelength λ change.'
    ],
    diagramType: 'snell-refraction'
  },
  {
    id: 'm2',
    code: '007 · Light',
    unit: 'Light & Wave Propagation',
    title: 'Total Internal Reflection & Atmospheric Optics',
    subtitle: 'Critical angle threshold, Porro prisms, diamonds, optical fibers, endoscopes, and primary vs. secondary rainbows',
    estimatedMinutes: 22,
    slidesUrl: '/slides/03-tir-and-rainbows.pdf',
    slideSourceLabel: 'PHY081 007 Light · Slides 43–53, 77–83, 102–106',
    summary:
      'Examines what happens when light traveling inside an optically denser medium strikes a lower-index boundary at steep angles. Past the critical threshold, refraction becomes physically impossible and 100% of the beam reflects internally—the working engine behind binoculars, broadband fiber optics, medical endoscopes, diamond brilliance, and atmospheric rainbows.',
    objectives: [
      'State both necessary and sufficient conditions for Total Internal Reflection (TIR) to occur.',
      'Derive and compute the critical angle θ_crit = arcsin(n_b / n_a) for arbitrary core–cladding or prism–fluid pairs.',
      'Track internal prism ray geometry using apex corner angles (45° Porro prisms, 60° equilateral prisms, 90° right-angle prisms).',
      'Explain how diamond sparkle and fiber-optic waveguides harness repeated TIR bounces.',
      'Contrast primary and secondary rainbows by internal reflection count, viewing elevation, and color order.'
    ],
    concepts: [
      {
        sectionNumber: '3.1',
        heading: 'Physical Mechanism & Two Conditions for Total Internal Reflection',
        body: 'When light crosses from a higher refractive index into a lower refractive index (n_a > n_b), Snell’s law shows that θ_b is always larger than θ_a because sin θ_b = (n_a / n_b) sin θ_a > sin θ_a. As you tilt the incoming ray further away from the normal inside the denser medium, the refracted ray swings closer and closer to the interface itself.',
        paragraphs: [
          'At a specific threshold called the critical angle θ_crit, the refracted angle reaches θ_b = 90° (sin θ_b = 1), meaning the emerging ray skims right along the boundary. If you increase the incidence angle any further (θ_i > θ_crit), Snell’s law would demand sin θ_b > 1, which has no real solution: refraction vanishes completely, and 100% of the incident energy bounces back into the dense medium as if off a flawless mirror.',
          'Therefore, Total Internal Reflection can occur ONLY when BOTH conditions are simultaneously satisfied: (1) light travels from a denser medium toward a less dense medium (n_a > n_b), and (2) the angle of incidence measured from the normal exceeds the critical angle (θ_i > θ_crit).'
        ],
        keyPoints: [
          'TIR is IMPOSSIBLE when traveling from lower index into higher index (e.g., air → glass or water → diamond).',
          'At exact θ_i = θ_crit, the transmitted ray grazes at 90° along the boundary; TIR strictly holds for θ_i > θ_crit.',
          'TIR reflects 100% of energy—far higher efficiency than metallic silvered mirrors (~90–95%), which absorb a small fraction each bounce.'
        ]
      },
      {
        sectionNumber: '3.2',
        heading: 'Critical Angle Formula & Surrounding-Medium Sensitivity',
        body: 'Setting θ_b = 90° inside Snell’s law (n_a sin θ_crit = n_b sin 90°) yields the critical angle equation: sin θ_crit = n_b / n_a, so θ_crit = arcsin(n_b / n_a). Notice that the smaller index n_b always sits in the numerator so the ratio remains ≤ 1.',
        paragraphs: [
          'Because θ_crit depends on the ratio n_b / n_a, changing the surrounding medium dramatically alters whether a prism reflects internally! For crown glass (n = 1.52) surrounded by air (n_b = 1.00), θ_crit = arcsin(1/1.52) = 41.1°.',
          'However, if that exact same crown glass prism is submerged in water (n_b = 1.333), the index ratio rises to 1.333 / 1.52 = 0.877, pushing θ_crit up to 61.3°. Rays striking at 45° will reflect completely in air but leak straight out into water!'
        ],
        keyPoints: [
          'Always verify n_a > n_b before plugging into arcsin(n_b / n_a).',
          'In air: Water θ_crit = 48.6°, Crown Glass θ_crit = 41.1°, Flint Glass (1.66) θ_crit = 37.0°, Diamond θ_crit = 24.4°.',
          'Raising exterior n_b always INCREASES θ_crit, making TIR harder to achieve.'
        ],
        table: {
          caption: 'Table 3.1 — Critical Angles in Air vs. Submerged in Water',
          headers: ['Dense Medium (n_a)', 'θ_crit into Air (n_b = 1.00)', 'θ_crit into Water (n_b = 1.333)'],
          rows: [
            ['Water (1.333)', '48.6°', 'No TIR (n_a = n_b)'],
            ['Crown Glass (1.52)', '41.1°', '61.3°'],
            ['Dense Flint Glass (1.66)', '37.0°', '53.4°'],
            ['Diamond (2.417)', '24.4°', '33.5°']
          ]
        }
      },
      {
        sectionNumber: '3.3',
        heading: 'Porro Prisms, Diamond Brilliance, Fiber Optics & Endoscopes',
        body: 'Total internal reflection drives both precision optical instruments and everyday spectacles of nature. Because TIR has virtually zero reflection loss, engineers rely on glass–air boundaries wherever beams must turn corners cleanly.',
        paragraphs: [
          'Binoculars use pairs of 45°–45°–90° crown-glass Porro prisms. Light enters perpendicular to the hypotenuse or leg, strikes internal 45° faces (exceeding the 41.1° critical angle in air), and folds back 180° with zero metallic coating needed. Diamonds combine an exceptionally high refractive index (n = 2.417 → tiny θ_crit = 24.4°) with strong chromatic dispersion: light entering the crown reflects internally off multiple pavilion facets before dispersing vivid spectral flashes.',
          'Fiber-optic cables trap optical signals inside an ultra-pure glass core surrounded by a lower-index cladding layer (n_core > n_cladding). Even when bent smoothly around curves, light rays continue striking the core–cladding wall at shallow grazing angles greater than θ_crit, propagating kilometers with minimal attenuation. Medical endoscopes bundle thousands of flexible optical fibers into lighted shafts inserted through natural body openings to inspect internal organs non-invasively.'
        ],
        keyPoints: [
          'Porro prism (45°–45°–90°): internal incidence angle 45° > 41.1° gives lossless 90° or 180° beam folding.',
          'Diamond brilliance = tiny θ_crit (24.4°) trapping rays + strong dispersion splitting white light into colors.',
          'Optical fiber cladding prevents core light from leaking even if dust, water, or neighboring fibers touch the cable exterior.'
        ]
      },
      {
        sectionNumber: '3.4',
        heading: 'Atmospheric Optics: Primary vs. Secondary Rainbows',
        body: 'Rainbows are nature’s grand combination of chromatic dispersion and internal reflection inside millions of tiny spherical raindrops suspended in sunlit air. To see a rainbow, the sun must be behind the observer while rain curtains stand ahead.',
        paragraphs: [
          'A bright Primary Rainbow is formed by rays undergoing TWO refractions (entering and exiting the raindrop) and ONE internal reflection at the back wall of the sphere. Because water disperses shorter violet waves more strongly than red waves, red light emerges concentrated near 42°–42.5° from the antisolar line while violet emerges near 40°. Consequently, in a primary rainbow, RED sits on the outer top edge and VIOLET sits on the inner bottom edge.',
          'A dimmer Secondary Rainbow appears higher in the sky at 50°–53° and is formed by rays undergoing TWO refractions and TWO internal reflections inside each drop. The extra internal bounce loses intensity and reverses the angular ordering of the colors, placing VIOLET on the outer top edge and RED on the inner bottom edge. The darker strip of sky between 42.5° and 50° (where neither primary nor secondary rays emerge) is known as Alexander’s dark band.'
        ],
        keyPoints: [
          'Primary rainbow: 2 refractions + 1 internal reflection (~40°–42.5°); bright; RED outer/top, VIOLET inner/bottom.',
          'Secondary rainbow: 2 refractions + 2 internal reflections (~50°–53°); dimmer; VIOLET outer/top, RED inner/bottom.',
          'Every observer sees their own unique rainbow cone centered on the line from the sun through their head.'
        ],
        insight: {
          title: 'Memory Trick for Rainbow Order',
          body: 'One internal reflection leaves RED on top (like a primary arc). Adding a second internal reflection flips the spectrum upside down just like a mirror inversion—so secondary rainbows put VIOLET on top and RED underneath!'
        }
      }
    ],
    textbookExamples: [
      {
        id: 'tb-m2-1',
        title: 'Lecture Example 2 — 90° Right-Angle Prism Grazing Exit (Slide 12 / Orig. 75)',
        problem:
          'Light strikes one face of a 90° corner prism in air at incidence angle φ₁ = 40.0°, refracts across to the perpendicular second face, and emerges grazing right along that second face (φ₄ = 90°). Determine the refractive index n of the prism.',
        steps: [
          'At the entry face: 1.00 sin 40.0° = n sin φ₂.',
          'Inside the 90° corner prism, normal geometry gives φ₂ + φ₃ = 90.0° ⇒ φ₃ = 90.0° − φ₂.',
          'At the second face (grazing exit at critical angle): n sin(90.0° − φ₂) = 1.00 sin 90° = 1 ⇒ n cos φ₂ = 1.',
          'Divide the two equations: (n sin φ₂) / (n cos φ₂) = tan φ₂ = sin 40.0° = 0.64279 ⇒ φ₂ = arctan(0.64279) = 32.73°.',
          'Compute refractive index: n = 1 / cos(32.73°) = 1.19.'
        ],
        answer: 'n = 1.19'
      },
      {
        id: 'tb-m2-2',
        title: 'Lecture Example 6 — 60° Prism Critical Angle & Entry Incidence (Slide 19 / Orig. 81)',
        problem:
          'Light enters a prism with a 60.0° apex angle from air and strikes the second face right at its critical angle θ_crit = 42.0°. Find the required entry angle of incidence θ₁ in air.',
        steps: [
          'Compute the prism refractive index from the critical angle at face 2: n = 1.00 / sin 42.0° = 1.494.',
          'Use prism apex geometry (θ₂ + θ₃ = A = 60.0°): θ₂ = 60.0° − 42.0° = 18.0°.',
          'Apply Snell’s law at entry face 1: 1.00 sin θ₁ = 1.494 sin 18.0° = 0.4618 ⇒ θ₁ = arcsin(0.4618) = 27.5°.'
        ],
        answer: 'θ₁ = 27.5°'
      },
      {
        id: 'tb-m2-3',
        title: 'Textbook Example 3.3 — Minimum Index for 45° Porro Prism TIR',
        problem:
          'A horizontal ray enters normal to the leg of a 45°–45°–90° Porro prism and strikes the 45° hypotenuse internally. What minimum refractive index n is required for total internal reflection back in air?',
        steps: [
          'Normal entry onto the vertical leg gives θ₁ = 0° → θ₂ = 0°, so internal incidence on the hypotenuse is θ_i = 45.0°.',
          'For TIR threshold, set θ_crit ≤ 45.0°: sin 45.0° ≥ 1.00 / n ⇒ n ≥ 1.00 / sin 45.0° = √2 = 1.414.'
        ],
        answer: 'n ≥ 1.414 (≈ √2)'
      }
    ],
    formulas: [
      {
        id: 'm2-f1',
        name: 'Critical Angle Formula',
        expression: 'sin θ_crit = n_b / n_a   (valid only when n_a > n_b)',
        variables: [
          { symbol: 'θ_crit', meaning: 'Critical incidence angle for 90° grazing exit', unit: 'deg' },
          { symbol: 'n_a', meaning: 'Index of denser incident medium', unit: 'dimensionless' },
          { symbol: 'n_b', meaning: 'Index of less dense outer medium', unit: 'dimensionless' }
        ],
        note: 'If n_b > n_a, no critical angle exists because light always refracts toward the normal.'
      },
      {
        id: 'm2-f2',
        name: 'Prism Internal Angle Relation (Apex Angle A)',
        expression: 'θ₂ + θ₃ = A',
        variables: [
          { symbol: 'θ₂', meaning: 'Refracted angle from normal at entry face', unit: 'deg' },
          { symbol: 'θ₃', meaning: 'Incident angle from normal at exit face', unit: 'deg' },
          { symbol: 'A', meaning: 'Apex angle between entry and exit prism faces', unit: 'deg' }
        ]
      }
    ],
    examTraps: [
      'Putting n_a / n_b inside arcsin when n_a > n_b, yielding a calculator domain error (> 1).',
      'Using n_b = 1.00 by habit even when the prism or optical fiber is immersed in water (1.333) or cladding (1.46).',
      'Reversing primary vs. secondary rainbow color orders: 1 bounce keeps red outside; 2 bounces invert violet outside.'
    ],
    diagramType: 'tir-prism'
  },
  {
    id: 'm3',
    code: '007 · Light',
    unit: 'Light & Wave Propagation',
    title: 'Polarization, Malus’s Law & Brewster’s Angle',
    subtitle: 'Linear, circular & elliptical states, dichroism, stacked polarizers, reflection glare, and Rayleigh scattering',
    estimatedMinutes: 26,
    slidesUrl: '/slides/04-polarization-scattering.pdf',
    slideSourceLabel: 'PHY081 007 Light · Slides 54–68, 94–101, 107–113',
    summary:
      'Investigates the transverse geometry of light waves—how the electric field E oscillates perpendicular to propagation. You will compute exact transmitted intensities through multi-filter Polaroid stacks using Malus’s law, find Brewster’s glare-eliminating angle for dielectric surfaces, distinguish circular from elliptical polarization, and explain why daytime skies appear blue.',
    objectives: [
      'Define linear polarization using the electric field vector E and contrast unpolarized vs. linearly polarized beams.',
      'Calculate transmitted intensity step-by-step through 1, 2, or 3 ideal Polaroid sheets using I₁ = I₀ / 2 and Malus’s law.',
      'Explain why placing an intermediate angled polarizer between two crossed polarizers restores transmission.',
      'Apply Brewster’s law tan θ_p = n_b / n_a and the perpendicular-ray condition θ_p + θ_b = 90° to glare elimination.',
      'Differentiate linear, circular, and elliptical polarization and explain atmospheric Rayleigh scattering.'
    ],
    concepts: [
      {
        sectionNumber: '4.1',
        heading: 'Transverse Electromagnetic Waves & Linear Polarization',
        body: 'Only transverse waves can be polarized, proving conclusively that light is a transverse rather than longitudinal wave. By electromagnetic convention, the direction of polarization of a light wave is defined as the line parallel to its oscillating electric field vector E (not B).',
        paragraphs: [
          'In a linearly polarized wave propagating along the x-axis, the electric field oscillates strictly along a single fixed transverse line—say the y-axis or z-axis—never wandering into other planes. Most everyday light sources (the Sun, incandescent bulbs, flames) emit unpolarized (natural) light: a rapid, random mixture of countless independent atomic emitters whose E vectors point equally in all transverse directions perpendicular to travel.',
          'When unpolarized light strikes an ideal polarizing sheet (commonly known by the brand name Polaroid), the polymer film acts as a selective directional filter that transmits only the electric-field component parallel to its built-in transmission axis (polarizing axis).'
        ],
        keyPoints: [
          'Polarization direction = oscillation axis of the electric field vector E.',
          'Unpolarized light contains uniform random transverse E orientations averaging to 50% along any chosen axis.',
          'An ideal first polarizer transforms unpolarized intensity I₀ into linearly polarized intensity I₁ = I₀ / 2.'
        ]
      },
      {
        sectionNumber: '4.2',
        heading: 'Dichroism, Analyzers & Malus’s Law',
        body: 'Commercial Polaroid films rely on dichroism—a material property in which aligned long-chain molecules strongly absorb light polarized parallel to the molecular chains while transmitting the perpendicular electric field component.',
        paragraphs: [
          'Real-world Polaroid sheets transmit roughly 80% or more of the intensity parallel to their polarizing axis and only 1% or less of the perpendicular component. For textbook calculations, ideal polarizers transmit 100% of the parallel E component and 0% of the perpendicular component.',
          'Once light is already linearly polarized with intensity I_max along axis θ₁, passing it through a second polarizer (called an analyzer) tilted at relative angle φ = |θ₂ − θ₁| projects the electric field amplitude by E_out = E_max cos φ. Because wave intensity is proportional to electric field amplitude squared (I ∝ E²), transmitted intensity follows Malus’s Law: I = I_max cos² φ.',
          'An analyzer rotated 90° from the incoming polarization (crossed polarizers) gives cos 90° = 0, blocking 100% of the beam—useful experimentally for locating an unknown polarization axis by rotating an analyzer until a photocell reads zero!'
        ],
        keyPoints: [
          'First polarizer on UNPOLARIZED beam: ALWAYS apply I₁ = 0.5 I₀ first (average of cos²φ over 0°–360° is 1/2).',
          'Subsequent analyzers on POLARIZED beam: apply Malus’s law I = I_prev cos²(Δθ) sequentially at every filter.',
          'Crossed 0° and 90° filters transmit 0%; inserting a third filter at e.g. 60° rotates the surviving E-field step-by-step and restores nonzero output!'
        ]
      },
      {
        sectionNumber: '4.3',
        heading: 'Polarization by Reflection & Brewster’s Angle',
        body: 'Unpolarized sunlight can also become strongly polarized simply by bouncing off smooth nonmetallic surfaces such as lakes, wet asphalt, or window glass. Notice how metallic surfaces (like chrome or aluminum) reflect light with all vibration directions intact, leaving reflected glare unpolarized, whereas nonmetallic dielectrics preferentially reflect vibrations parallel to the surface.',
        paragraphs: [
          'In 1812, Sir David Brewster discovered that at one special angle of incidence—Brewster’s polarizing angle θ_p—the reflected beam becomes 100% linearly polarized parallel to the reflecting surface (perpendicular to the plane of incidence). Physically, at θ_p, the refracted ray inside the dielectric and the reflected ray back into air meet at exactly 90° (θ_p + θ_b = 90°).',
          'Oscillating electrons inside the surface are driven parallel to the refracted wavefront—which happens to point straight along the reflected ray’s line of propagation! Because an oscillating dipole cannot radiate electromagnetic waves along its own axis of oscillation, zero in-plane E-component reflects back, leaving pure horizontal polarization in the glare. Substituting θ_b = 90° − θ_p into Snell’s law (n_a sin θ_p = n_b sin(90° − θ_p) = n_b cos θ_p) directly yields Brewster’s Law: tan θ_p = n_b / n_a.'
        ],
        keyPoints: [
          'Brewster’s Law: tan θ_p = n_b / n_a, and refracted angle satisfies θ_p + θ_b = 90°.',
          'Unlike critical angle (which only exists for n_a > n_b), Brewster’s angle exists for BOTH n_a < n_b and n_a > n_b!',
          'Polaroid sunglasses have vertical transmission axes specifically to block horizontally polarized road and water glare.'
        ]
      },
      {
        sectionNumber: '4.4',
        heading: 'Circular & Elliptical Polarization + Atmospheric Scattering',
        body: 'Linear polarization is just one special case of two orthogonal transverse wave components oscillating in phase (0° or 180° phase shift). More generally, superposing perpendicular E_y and E_z components with phase offsets generates circular or elliptical polarization.',
        paragraphs: [
          'Circular polarization occurs when two sinusoidal waves of EQUAL amplitude polarized along perpendicular axes are superposed with an exact quarter-cycle (90° or π/2 rad) phase difference: the tip of the total E vector sweeps a steady circle as the wave advances (used in 3D movie glasses and satellite antennas). Elliptical polarization is the general case occurring whenever the two orthogonal waves have DIFFERENT amplitudes OR a phase difference other than 0°, 90°, or 180°.',
          'Finally, atmospheric scattering explains why our daytime sky is bright blue and partially polarized. Gas molecules far smaller than visible wavelengths absorb and re-radiate sunlight (Rayleigh scattering) far more efficiently at short high-frequency wavelengths (blue/violet) than long red wavelengths. When looking 90° away from the sun, scattered skylight reaches you linearly polarized perpendicular to the sun’s rays.'
        ],
        keyPoints: [
          'Circular polarization: EQUAL amplitudes + 90° (quarter-cycle) phase difference.',
          'Elliptical polarization: unequal amplitudes OR phase shift other than 0°, 90°, 180°.',
          'Rayleigh scattering: shorter blue wavelengths scatter ~10× more strongly than red; sunsets look red because direct sunlight loses blue light along a long horizon path.'
        ],
        table: {
          caption: 'Table 4.1 — Polarization State Conditions (E_y and E_z Orthogonal Superposition)',
          headers: ['Polarization State', 'Component Amplitudes', 'Phase Difference (Δφ)'],
          rows: [
            ['Linear', 'Any E_y, E_z', '0° or 180° (0 or π rad)'],
            ['Circular', 'Equal (E_y = E_z)', '90° or 270° (quarter-cycle)'],
            ['Elliptical', 'Unequal OR general', 'Any other phase angle (not 0°, 90°, 180°)']
          ]
        }
      }
    ],
    textbookExamples: [
      {
        id: 'tb-m3-1',
        title: 'Lecture Example 4 — Polarizing Reflection on Unknown Glass (Slide 16 / Orig. 78)',
        problem:
          'A parallel beam of unpolarized light in air (n_a = 1.00) strikes a flat glass surface at 54.5° from the normal. The reflected beam is completely linearly polarized. Find (a) the refractive index n of the glass and (b) the angle of refraction θ_b of the transmitted beam.',
        steps: [
          'Since reflected light is 100% linearly polarized, incidence angle equals Brewster’s angle: θ_p = 54.5°.',
          'Apply Brewster’s Law tan θ_p = n_glass / n_air: n_glass = 1.00 × tan(54.5°) = 1.402 ≈ 1.40.',
          'Use the perpendicular reflected/refracted geometry at Brewster’s angle: θ_b = 90° − θ_p = 90° − 54.5° = 35.5°.',
          'Check via Snell’s law: 1.402 sin 35.5° = 0.814 = 1.00 sin 54.5° (verified).'
        ],
        answer: '(a) n = 1.40,   (b) θ_b = 35.5°'
      },
      {
        id: 'tb-m3-3',
        title: 'Lecture Example 5 — Two-Prism Plate with Brewster Reflection (Slide 19 / Orig. 80)',
        problem:
          'A 1.00-cm-thick by 4.00-cm-long rectangular glass block is formed from two joined right-triangle prisms: top prism index n′ = 1.486 and bottom prism index n″ = 1.878, surrounded by air (n = 1.00). Unpolarized light hits the top face so the reflected ray is completely linearly polarized. Determine the exit angle ε into air through the bottom face.',
        steps: [
          'At Interface A (air → top prism n′ = 1.486), complete reflection polarization means incidence is Brewster’s angle: tan θ_p = 1.486 / 1.00 ⇒ θ_p = arctan(1.486) = 56.06°.',
          'Refracted angle α at Interface A: α = 90° − θ_p = 33.94° (or via Snell: sin α = sin 56.06° / 1.486 ⇒ α = 33.94°).',
          'Prism diagonal tilt angle φ from block dimensions (1.00 cm × 4.00 cm): tan φ = 1.00 / 4.00 = 0.25 ⇒ φ = 14.04°.',
          'At Interface B (n′ → n″), triangle sum gives (90° − α) + β + 90° + φ = 180° ⇒ β = α − φ = 33.94° − 14.04° = 19.90°.',
          'Refract across Interface B: n′ sin β = n″ sin γ ⇒ γ = arcsin((1.486 / 1.878) sin 19.90°) = 15.63°.',
          'At bottom Interface C (n″ → air), triangle geometry gives δ = φ + γ = 14.04° + 15.63° = 29.66°; Snell’s law gives sin ε = 1.878 sin 29.66° ⇒ ε = 68.34°.'
        ],
        answer: 'ε = 68.34°'
      },
      {
        id: 'tb-m3-2',
        title: 'Lecture Example 7 — Three-Polarizer Stack & Removing Middle Filter (Slide 24 / Orig. 79)',
        problem:
          'Unpolarized light of intensity I₀ passes through three ideal polarizers stacked with transmission axes at 0° (filter 1), 60° (filter 2), and 90° (filter 3). (a) Find the transmitted intensity after filter 1 (I₁), filter 2 (I₂), and filter 3 (I₃) in terms of I₀. (b) What is I₃ if the middle 60° filter is removed?',
        steps: [
          'After filter 1 (unpolarized → polarized): I₁ = 0.50 I₀.',
          'After filter 2 (φ₁₂ = 60° − 0° = 60°): I₂ = I₁ cos²(60°) = (0.50 I₀)(0.5)² = 0.125 I₀.',
          'After filter 3 (φ₂₃ = 90° − 60° = 30°): I₃ = I₂ cos²(30°) = (0.125 I₀)(√3/2)² = 0.125 × 0.75 I₀ = 0.09375 I₀ (or 3/32 I₀).',
          'If middle filter 2 is removed, filter 3 receives light directly from filter 1 at φ₁₃ = 90° − 0° = 90° ⇒ I₃ = 0.50 I₀ cos²(90°) = 0.'
        ],
        answer: '(a) I₁ = 0.50 I₀, I₂ = 0.125 I₀, I₃ = 0.09375 I₀;   (b) 0 (complete darkness)'
      },
      {
        id: 'tb-m3-4',
        title: 'Lecture Seatwork II — Finding Incident I₀ from Three-Filter Output (Slide 27 / Orig. 79)',
        problem:
          'Unpolarized light of unknown intensity I₀ passes through three polarizing sheets oriented at 0°, 23.6°, and 62.2°. The emerging intensity at point C is I_C = 75.5 W/cm². (a) Determine I₀. (b) Find I_C if the middle (23.6°) filter is removed.',
        steps: [
          'After filter 1 (point A): I_A = I₀ / 2 = 0.50 I₀.',
          'After filter 2 (point B, Δθ = 23.6°): I_B = (0.50 I₀) cos²(23.6°) = 0.41986 I₀.',
          'After filter 3 (point C, relative Δθ = 62.2° − 23.6° = 38.6°): I_C = (0.41986 I₀) cos²(38.6°) = 0.25644 I₀ = 75.5 W/cm² ⇒ I₀ = 75.5 / 0.25644 = 294.4 W/cm².',
          'With middle filter removed (relative Δθ = 62.2° − 0° = 62.2°): I_C′ = (0.50 × 294.416) cos²(62.2°) = 32.02 W/cm².'
        ],
        answer: '(a) I₀ = 294.4 W/cm²,   (b) I_C′ = 32.02 W/cm²'
      }
    ],
    formulas: [
      {
        id: 'm3-f1',
        name: 'First Ideal Polarizer (Unpolarized Input)',
        expression: 'I₁ = I₀ / 2',
        variables: [
          { symbol: 'I₀', meaning: 'Incident unpolarized intensity', unit: 'W/m² or W/cm²' },
          { symbol: 'I₁', meaning: 'Transmitted linearly polarized intensity', unit: 'W/m² or W/cm²' }
        ]
      },
      {
        id: 'm3-f2',
        name: 'Malus’s Law (Polarized Input)',
        expression: 'I = I_max cos² φ',
        variables: [
          { symbol: 'I_max', meaning: 'Intensity leaving the preceding polarizer', unit: 'W/m² or W/cm²' },
          { symbol: 'φ', meaning: 'Relative angle |θ_next − θ_prev| between consecutive axes', unit: 'deg' }
        ],
        note: 'Square cos φ and always use the angle difference from the immediately preceding filter.'
      },
      {
        id: 'm3-f3',
        name: 'Brewster’s Law (Polarizing Reflection)',
        expression: 'tan θ_p = n_b / n_a   and   θ_p + θ_b = 90°',
        variables: [
          { symbol: 'θ_p', meaning: 'Brewster polarizing incidence angle', unit: 'deg' },
          { symbol: 'θ_b', meaning: 'Refracted beam angle in medium b', unit: 'deg' }
        ]
      }
    ],
    examTraps: [
      'Applying cos²φ directly to unpolarized input I₀ without first multiplying by 1/2 at the first polarizer.',
      'Forgetting to square cos φ, or using absolute angle θ₃ instead of relative angle (θ₃ − θ₂) in 3-filter stacks.',
      'Assuming Brewster’s angle fails when n_a < n_b—arctan(n_b / n_a) is always valid for any positive indices!'
    ],
    diagramType: 'malus-brewster'
  }
];
