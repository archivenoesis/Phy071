import { PracticeTable, WorkedExample } from '../types/optics';

const roundTo = (val: number, decimals = 2): number => {
  const factor = Math.pow(10, decimals);
  return Math.round(val * factor) / factor;
};

const degToRad = (deg: number): number => (deg * Math.PI) / 180;
const radToDeg = (rad: number): number => (rad * 180) / Math.PI;

export const WORKED_EXAMPLES: WorkedExample[] = [
  {
    id: 'ex-photon-energy',
    moduleId: 'm0',
    sourceTag: 'Light Unit · Photon Energy',
    title: 'Sodium Vapor Lamp Photon Energy & Frequency',
    problemStatement:
      'A sodium vapor street lamp emits yellow light at vacuum wavelength λ₀ = 589 nm. Find the frequency f of this wave and the energy E of a single photon in electron-volts (eV).',
    givens: [
      { label: 'Vacuum wavelength λ₀', value: '589 nm = 5.89 × 10⁻⁷ m' },
      { label: 'Speed of light c', value: '3.00 × 10⁸ m/s' },
      { label: 'Planck constant h', value: '6.626 × 10⁻³⁴ J·s' },
      { label: 'Conversion', value: '1 eV = 1.602 × 10⁻¹⁹ J' }
    ],
    formulaUsed: 'f = c / λ₀   and   E = h f = h c / λ₀',
    ladder: [
      {
        label: 'Given',
        detail: 'Convert wavelength from nanometers to meters.',
        math: 'λ₀ = 589 × 10⁻⁹ m = 5.89 × 10⁻⁷ m'
      },
      {
        label: 'Wave Frequency',
        detail: 'Divide c by λ₀.',
        math: 'f = (3.00 × 10⁸ m/s) / (5.89 × 10⁻⁷ m) = 5.093 × 10¹⁴ Hz'
      },
      {
        label: 'Energy in Joules',
        detail: 'Multiply frequency by Planck’s constant h.',
        math: 'E = (6.626 × 10⁻³⁴ J·s)(5.093 × 10¹⁴ s⁻¹) = 3.375 × 10⁻¹⁹ J'
      },
      {
        label: 'Final Answer (eV)',
        detail: 'Convert joules to electron-volts.',
        math: 'E = (3.375 × 10⁻¹⁹ J) / (1.602 × 10⁻¹⁹ J/eV) = 2.11 eV'
      }
    ],
    finalAnswer: '2.11 eV  (f = 5.09 × 10¹⁴ Hz)',
    numericAnswer: 2.11,
    answerUnit: 'eV',
    tolerance: 0.05,
    practice: {
      id: 'prac-photon-energy',
      promptTemplate:
        'A gas discharge lamp emits light at vacuum wavelength λ₀ = {lambda} nm. Calculate the energy E of one photon in electron-volts (eV).',
      unit: 'eV',
      tolerance: 0.06,
      generate: () => {
        const choices = [405, 436, 486, 532, 546, 633, 656];
        const lambda = choices[Math.floor(Math.random() * choices.length)];
        const f = 3.0e8 / (lambda * 1e-9);
        const eJ = 6.626e-34 * f;
        const eEv = roundTo(eJ / 1.602e-19, 2);
        return {
          params: { lambda },
          answer: eEv,
          ladder: [
            { label: 'Given', detail: 'Convert nm to m.', math: `λ₀ = ${lambda} × 10⁻⁹ m` },
            { label: 'Formula', detail: 'Use photon energy relation.', math: 'E = (h c) / λ₀' },
            {
              label: 'Substitute',
              detail: 'Compute in J then divide by 1.602 × 10⁻¹⁹ J/eV.',
              math: `E = (6.626×10⁻³⁴ × 3.00×10⁸) / (${lambda}×10⁻⁹ × 1.602×10⁻¹⁹)`
            },
            { label: 'Final Answer', detail: 'Photon energy in eV.', math: `E = ${eEv} eV` }
          ]
        };
      }
    }
  },
  {
    id: 'ex-light-1',
    moduleId: 'm1',
    sourceTag: 'Light Unit · Example 1 (Slide 74)',
    title: 'Layered Water & Unknown Slab X Refraction',
    problemStatement:
      'Water (n = 1.33) sits above a transparent slab X in a beaker. Inside slab X, a ray makes a 65.0° angle with the interface boundary, and after entering water it makes 48.0° with the normal. Find (a) the refractive index n_X of slab X, and (b) the angle θ_air when the ray exits water into air.',
    givens: [
      { label: 'Angle with interface in X', value: '65.0° ⇒ θ_X = 90° − 65.0° = 25.0°' },
      { label: 'Angle from normal in water', value: 'θ_w = 48.0°' },
      { label: 'Refractive indices', value: 'n_water = 1.33, n_air = 1.00' }
    ],
    formulaUsed: 'n_X sin θ_X = n_water sin θ_w = n_air sin θ_air',
    ladder: [
      {
        label: 'Given',
        detail: 'Convert interface angle in slab X to normal angle.',
        math: 'θ_X = 90° − 65.0° = 25.0°'
      },
      {
        label: 'Formula',
        detail: 'Apply Snell’s law between slab X and water.',
        math: 'n_X sin(25.0°) = 1.33 sin(48.0°)'
      },
      {
        label: 'Part (a) Index n_X',
        detail: 'Solve for n_X.',
        math: 'n_X = (1.33 × 0.7431) / 0.4226 = 2.34'
      },
      {
        label: 'Part (b) Exit to Air',
        detail: 'Apply Snell’s law from water to air (n_air = 1.00).',
        math: 'θ_air = arcsin(1.33 sin 48.0° / 1.00) = 81.26°'
      }
    ],
    finalAnswer: 'n_X = 2.34  (θ_air = 81.26°)',
    numericAnswer: 2.34,
    answerUnit: '',
    tolerance: 0.04,
    practice: {
      id: 'prac-light-1',
      promptTemplate:
        'Water (n = 1.33) rests above slab X. Inside slab X, a ray makes {surfAngle}° with the horizontal interface and refracts to {wAngle}° from the normal in water. Find the refractive index n_X.',
      unit: '',
      tolerance: 0.05,
      generate: () => {
        const surfAngle = 60 + Math.floor(Math.random() * 8);
        const thetaX = 90 - surfAngle;
        const wAngle = 42 + Math.floor(Math.random() * 6);
        const nx = roundTo((1.33 * Math.sin(degToRad(wAngle))) / Math.sin(degToRad(thetaX)), 2);
        return {
          params: { surfAngle, wAngle },
          answer: nx,
          ladder: [
            { label: 'Given', detail: 'Find angle from normal.', math: `θ_X = 90° − ${surfAngle}° = ${thetaX}°` },
            { label: 'Formula', detail: 'Snell’s law at X–water interface.', math: 'n_X sin θ_X = 1.33 sin θ_w' },
            {
              label: 'Substitute',
              detail: 'Evaluate ratio.',
              math: `n_X = (1.33 × sin ${wAngle}°) / sin ${thetaX}°`
            },
            { label: 'Final Answer', detail: 'Refractive index of slab X.', math: `n_X = ${nx}` }
          ]
        };
      }
    }
  },
  {
    id: 'ex-light-seatwork1',
    moduleId: 'm1',
    sourceTag: 'Light Unit · Seatwork I (Slide 77)',
    title: 'Mirrored-Bottom Liquid Tank Reflection & Refraction',
    problemStatement:
      'A flat mirrored-bottom tank is filled with liquid of refractive index n = 1.63. A laser beam enters from air at incidence angle θ₁ = 42.5° from the normal, reflects off the bottom mirror, and exits back into air. Find the refracted angle θ₂ inside the liquid.',
    givens: [
      { label: 'Incident angle in air θ₁', value: '42.5°' },
      { label: 'Refractive indices', value: 'n_air = 1.00, n_liquid = 1.63' }
    ],
    formulaUsed: 'n_air sin θ₁ = n_liquid sin θ₂   and   θ_exit = θ₁',
    ladder: [
      {
        label: 'Given',
        detail: 'Light enters liquid from air.',
        math: 'n₁ = 1.00, θ₁ = 42.5°, n₂ = 1.63'
      },
      {
        label: 'Snell’s Law (Entry)',
        detail: 'Compute refracted angle θ₂ in liquid.',
        math: 'sin θ₂ = (1.00 sin 42.5°) / 1.63 = 0.6756 / 1.63 = 0.4145'
      },
      {
        label: 'Mirror Reflection',
        detail: 'By symmetry of horizontal bottom mirror, incidence = reflection = θ₂.',
        math: 'θ_refl = 24.49°'
      },
      {
        label: 'Final Answer',
        detail: 'Exiting back to air restores φ = θ₁ = 42.5°; angle in liquid is 24.49°.',
        math: 'θ₂ = 24.49°  (exit angle φ = 42.5°)'
      }
    ],
    finalAnswer: '24.49° in liquid (exits at 42.5°)',
    numericAnswer: 24.49,
    answerUnit: '°',
    tolerance: 0.2,
    practice: {
      id: 'prac-light-sw1',
      promptTemplate:
        'A mirrored-bottom tank holds oil (n = {nLiq}). Light enters from air at θ₁ = {theta1}° from the normal. Find the refracted angle θ₂ inside the oil (in degrees).',
      unit: '°',
      tolerance: 0.25,
      generate: () => {
        const nList = [1.47, 1.52, 1.6, 1.63];
        const nLiq = nList[Math.floor(Math.random() * nList.length)];
        const theta1 = 35 + Math.floor(Math.random() * 20);
        const theta2 = roundTo(radToDeg(Math.asin(Math.sin(degToRad(theta1)) / nLiq)), 2);
        return {
          params: { nLiq, theta1 },
          answer: theta2,
          ladder: [
            { label: 'Given', detail: 'Air to liquid entry.', math: `n₁ = 1.00, θ₁ = ${theta1}°, n₂ = ${nLiq}` },
            { label: 'Formula', detail: 'Snell’s law.', math: 'sin θ₂ = sin θ₁ / n₂' },
            { label: 'Substitute', detail: 'Compute arcsin.', math: `θ₂ = arcsin(sin ${theta1}° / ${nLiq})` },
            { label: 'Final Answer', detail: 'Angle inside liquid.', math: `θ₂ = ${theta2}°` }
          ]
        };
      }
    }
  },
  {
    id: 'ex-light-2',
    moduleId: 'm2',
    sourceTag: 'Light Unit · Example 2 (Slide 75)',
    title: '90° Right-Angle Prism Grazing Exit (TIR Threshold)',
    problemStatement:
      'Light strikes one face of a 90° right-angle prism in air at incidence angle φ₁ = 40.0°, refracts across to the perpendicular face, and emerges at grazing incidence (φ₄ = 90°). Determine the refractive index n of the prism.',
    givens: [
      { label: 'Entry incidence angle φ₁', value: '40.0°' },
      { label: 'Corner angle A', value: '90.0° ⇒ φ₂ + φ₃ = 90.0°' },
      { label: 'Exit angle φ₄', value: '90.0° (critical angle at face 2)' }
    ],
    formulaUsed: 'sin φ₁ = n sin φ₂,   n sin(90° − φ₂) = 1 ⇒ tan φ₂ = sin φ₁',
    ladder: [
      {
        label: 'Given',
        detail: 'Apply grazing exit condition at second face.',
        math: 'n sin φ₃ = 1.00 sin 90° = 1  where φ₃ = 90° − φ₂'
      },
      {
        label: 'Combine Equations',
        detail: 'Substitute sin(90° − φ₂) = cos φ₂.',
        math: 'n cos φ₂ = 1  and  n sin φ₂ = sin 40.0°  ⇒  tan φ₂ = sin 40.0°'
      },
      {
        label: 'Solve φ₂',
        detail: 'Take inverse tangent.',
        math: 'φ₂ = arctan(0.6428) = 32.73°'
      },
      {
        label: 'Final Answer',
        detail: 'Compute n = 1 / cos φ₂.',
        math: 'n = 1 / cos(32.73°) = 1.19  (exact 1.189)'
      }
    ],
    finalAnswer: 'n = 1.19',
    numericAnswer: 1.19,
    answerUnit: '',
    tolerance: 0.03,
    practice: {
      id: 'prac-light-2',
      promptTemplate:
        'A light ray enters a 90° right-angle prism from air at incidence angle φ₁ = {phi1}° and exits along the perpendicular second face at grazing incidence (φ₄ = 90°). Calculate the prism refractive index n.',
      unit: '',
      tolerance: 0.03,
      generate: () => {
        const phi1 = 30 + Math.floor(Math.random() * 25);
        const phi2 = Math.atan(Math.sin(degToRad(phi1)));
        const n = roundTo(1 / Math.cos(phi2), 2);
        return {
          params: { phi1 },
          answer: n,
          ladder: [
            { label: 'Geometry', detail: 'Corner is 90°, so φ₃ = 90° − φ₂.', math: 'n cos φ₂ = 1' },
            { label: 'Divide Snell Eqs', detail: 'Eliminate n.', math: `tan φ₂ = sin ${phi1}°` },
            { label: 'Solve φ₂', detail: 'Evaluate angle.', math: `φ₂ = ${roundTo(radToDeg(phi2), 2)}°` },
            { label: 'Final Answer', detail: 'Compute n = 1 / cos φ₂.', math: `n = ${n}` }
          ]
        };
      }
    }
  },
  {
    id: 'ex-light-6',
    moduleId: 'm2',
    sourceTag: 'Light Unit · Example 6 (Slide 81)',
    title: '60° Prism Critical Angle & Entry Incidence',
    problemStatement:
      'Light enters a prism with a 60.0° apex angle and undergoes total internal reflection at the second face with critical angle θ_crit = 42.0°. Find the required entry angle of incidence θ₁ in air.',
    givens: [
      { label: 'Apex angle A', value: '60.0°' },
      { label: 'Critical angle at face 2', value: 'θ_crit = θ₃ = 42.0°' },
      { label: 'Surrounding air', value: 'n_air = 1.00' }
    ],
    formulaUsed: 'n = 1 / sin θ_crit,   θ₂ = A − θ_crit,   sin θ₁ = n sin θ₂',
    ladder: [
      {
        label: 'Refractive Index n',
        detail: 'Use critical angle at face 2.',
        math: 'n = 1.00 / sin(42.0°) = 1.494'
      },
      {
        label: 'Internal Angle θ₂',
        detail: 'Use prism triangle geometry θ₂ + θ₃ = 60.0°.',
        math: 'θ₂ = 60.0° − 42.0° = 18.0°'
      },
      {
        label: 'Snell’s Law at Entry',
        detail: 'Solve for θ₁ in air.',
        math: 'sin θ₁ = 1.494 sin(18.0°) = 0.4618'
      },
      {
        label: 'Final Answer',
        detail: 'Take inverse sine.',
        math: 'θ₁ = arcsin(0.4618) = 27.50°'
      }
    ],
    finalAnswer: '27.50°',
    numericAnswer: 27.5,
    answerUnit: '°',
    tolerance: 0.25,
    practice: {
      id: 'prac-light-6',
      promptTemplate:
        'A ray enters a 60.0° glass prism from air and reaches the second face right at its critical angle θ_crit = {thetaC}°. Find the incident angle θ₁ in air (in degrees).',
      unit: '°',
      tolerance: 0.3,
      generate: () => {
        const thetaC = 36 + Math.floor(Math.random() * 10);
        const n = 1 / Math.sin(degToRad(thetaC));
        const theta2 = 60 - thetaC;
        const theta1 = roundTo(radToDeg(Math.asin(n * Math.sin(degToRad(theta2)))), 2);
        return {
          params: { thetaC },
          answer: theta1,
          ladder: [
            { label: 'Index', detail: 'Compute n from θ_crit.', math: `n = 1 / sin ${thetaC}° = ${roundTo(n, 3)}` },
            { label: 'Geometry', detail: 'Find entry refracted angle.', math: `θ₂ = 60.0° − ${thetaC}° = ${theta2}°` },
            { label: 'Substitute', detail: 'Apply Snell’s law at face 1.', math: `sin θ₁ = ${roundTo(n, 3)} sin ${theta2}°` },
            { label: 'Final Answer', detail: 'Evaluate θ₁.', math: `θ₁ = ${theta1}°` }
          ]
        };
      }
    }
  },
  {
    id: 'ex-light-4',
    moduleId: 'm3',
    sourceTag: 'Light Unit · Example 4 (Slide 78)',
    title: 'Brewster Polarizing Angle & Refracted Angle',
    problemStatement:
      'Unpolarized light in air (n_a = 1.00) reflects off a glass plate and becomes completely linearly polarized at Brewster’s angle θ_p = 54.5°. Determine (a) the refractive index n_B of the glass and (b) the refracted angle θ_B inside the glass.',
    givens: [
      { label: 'Incident medium', value: 'Air (n_a = 1.00)' },
      { label: 'Polarizing angle θ_p', value: '54.5°' }
    ],
    formulaUsed: 'tan θ_p = n_B / n_a   and   θ_p + θ_B = 90°',
    ladder: [
      {
        label: 'Given',
        detail: 'Air-to-glass reflection at complete polarization.',
        math: 'n_a = 1.00, θ_p = 54.5°'
      },
      {
        label: 'Brewster’s Law',
        detail: 'Compute refractive index n_B.',
        math: 'n_B = 1.00 × tan(54.5°) = 1.402 ≈ 1.40'
      },
      {
        label: 'Perpendicular Rays',
        detail: 'Reflected and refracted rays form 90°.',
        math: 'θ_B = 90.0° − 54.5° = 35.5°'
      },
      {
        label: 'Final Answer',
        detail: 'Refractive index and refracted angle.',
        math: 'n_B = 1.40  (θ_B = 35.5°)'
      }
    ],
    finalAnswer: 'n_B = 1.40  (θ_B = 35.5°)',
    numericAnswer: 1.4,
    answerUnit: '',
    tolerance: 0.03,
    practice: {
      id: 'prac-light-4',
      promptTemplate:
        'Unpolarized light in air strikes an unknown plastic plate at Brewster’s polarizing angle θ_p = {thetaP}°. Calculate the refractive index n_B of the plate.',
      unit: '',
      tolerance: 0.03,
      generate: () => {
        const thetaP = 52 + Math.floor(Math.random() * 14);
        const nb = roundTo(Math.tan(degToRad(thetaP)), 2);
        return {
          params: { thetaP },
          answer: nb,
          ladder: [
            { label: 'Given', detail: 'Air to plastic Brewster angle.', math: `n_a = 1.00, θ_p = ${thetaP}°` },
            { label: 'Formula', detail: 'Brewster’s law.', math: 'n_B = n_a tan θ_p' },
            { label: 'Substitute', detail: 'Evaluate tangent.', math: `n_B = 1.00 × tan(${thetaP}°)` },
            { label: 'Final Answer', detail: 'Refractive index.', math: `n_B = ${nb}` }
          ]
        };
      }
    }
  },
  {
    id: 'ex-light-sw2',
    moduleId: 'm3',
    sourceTag: 'Light Unit · Seatwork II (Slide 79)',
    title: 'Three-Polarizer Stack & Removing the Middle Analyzer',
    problemStatement:
      'Unpolarized light of unknown intensity I₀ passes sequentially through three polarizing sheets with transmission axes oriented at 0°, 23.6°, and 62.2° from the vertical. If the emerging intensity is I_C = 75.5 W/cm², find the initial intensity I₀.',
    givens: [
      { label: 'Filter angles', value: 'θ₁ = 0°, θ₂ = 23.6°, θ₃ = 62.2°' },
      { label: 'Emerging intensity I_C', value: '75.5 W/cm²' }
    ],
    formulaUsed: 'I_A = 0.5 I₀,   I_B = I_A cos²(θ₂ − θ₁),   I_C = I_B cos²(θ₃ − θ₂)',
    ladder: [
      {
        label: 'Filter 1 (Unpolarized → Linear)',
        detail: 'First polarizer halves intensity.',
        math: 'I_A = 0.5 I₀'
      },
      {
        label: 'Filter 2 (Δθ = 23.6°)',
        detail: 'Apply Malus’s law from 0° to 23.6°.',
        math: 'I_B = (0.5 I₀) cos²(23.6°) = 0.4197 I₀'
      },
      {
        label: 'Filter 3 (Δθ = 38.6°)',
        detail: 'Apply Malus’s law from 23.6° to 62.2° (Δθ = 38.6°).',
        math: 'I_C = I_B cos²(38.6°) = 0.2564 I₀ = 75.5 W/cm²'
      },
      {
        label: 'Final Answer',
        detail: 'Solve for I₀ (note: removing middle leaves I = 0.5 I₀ cos²62.2° = 32.0 W/cm²).',
        math: 'I₀ = 75.5 / 0.2564 = 294.4 W/cm²'
      }
    ],
    finalAnswer: '294.4 W/cm²',
    numericAnswer: 294.4,
    answerUnit: 'W/cm²',
    tolerance: 1.5,
    practice: {
      id: 'prac-light-sw2',
      promptTemplate:
        'Unpolarized light of intensity I₀ = {i0} W/cm² passes through three ideal polarizers oriented at 0°, {a2}°, and {a3}°. Find the final transmitted intensity I_C in W/cm².',
      unit: 'W/cm²',
      tolerance: 0.4,
      generate: () => {
        const i0 = 200 + Math.floor(Math.random() * 150);
        const a2 = 20 + Math.floor(Math.random() * 25);
        const a3 = a2 + 25 + Math.floor(Math.random() * 25);
        const ia = 0.5 * i0;
        const ib = ia * Math.pow(Math.cos(degToRad(a2)), 2);
        const ic = roundTo(ib * Math.pow(Math.cos(degToRad(a3 - a2)), 2), 2);
        return {
          params: { i0, a2, a3 },
          answer: ic,
          ladder: [
            { label: 'Filter 1', detail: 'Half unpolarized intensity.', math: `I_A = 0.5 × ${i0} = ${roundTo(ia, 2)} W/cm²` },
            { label: 'Filter 2', detail: `Multiply by cos²(${a2}°).`, math: `I_B = ${roundTo(ib, 2)} W/cm²` },
            {
              label: 'Filter 3',
              detail: `Relative angle is ${a3}° − ${a2}° = ${a3 - a2}°.`,
              math: `I_C = ${roundTo(ib, 2)} × cos²(${a3 - a2}°)`
            },
            { label: 'Final Answer', detail: 'Transmitted intensity.', math: `I_C = ${ic} W/cm²` }
          ]
        };
      }
    }
  },
  {
    id: 'ex-opt-sw1',
    moduleId: 'm4',
    sourceTag: 'Geometric Optics · Seatwork 1 (Slide 75)',
    title: 'Concave Mirror Wall Projection (Unknown Position & Radius)',
    problemStatement:
      'A luminous object is 4.00 m from a screen wall. You place a concave mirror behind the object to project a sharp image onto the wall that is 2.25 times the size of the object. Find (a) the mirror-to-wall distance s′ and (b) the mirror’s radius of curvature R.',
    givens: [
      { label: 'Object-to-wall spacing', value: 's′ − s = 4.00 m' },
      { label: 'Magnification (real projected ⇒ inverted)', value: 'm = −2.25' }
    ],
    formulaUsed: 'm = − s′ / s   and   1 / s + 1 / s′ = 2 / R',
    ladder: [
      {
        label: 'Given',
        detail: 'Projected image on wall is real and inverted.',
        math: 'm = −s′/s = −2.25  ⇒  s′ = 2.25 s'
      },
      {
        label: 'Solve Distances',
        detail: 'Use s′ − s = 4.00 m.',
        math: '2.25 s − s = 4.00 m  ⇒  1.25 s = 4.00 m  ⇒  s = 3.20 m'
      },
      {
        label: 'Part (a) Mirror-to-Wall s′',
        detail: 'Substitute s back into s′ = 2.25 s.',
        math: 's′ = 2.25 × 3.20 m = 7.20 m'
      },
      {
        label: 'Part (b) Radius R',
        detail: 'Compute from mirror equation.',
        math: '2 / R = 1/3.20 + 1/7.20 = 0.4514 m⁻¹  ⇒  R = 4.43 m'
      }
    ],
    finalAnswer: 'R = 4.43 m  (s′ = 7.20 m, s = 3.20 m)',
    numericAnswer: 4.43,
    answerUnit: 'm',
    tolerance: 0.05,
    practice: {
      id: 'prac-opt-sw1',
      promptTemplate:
        'A luminous object is {dist} m from a wall. A concave mirror projects an inverted image onto the wall with magnification magnitude |m| = {mag}. Calculate the required radius of curvature R in meters.',
      unit: 'm',
      tolerance: 0.06,
      generate: () => {
        const dist = [3.0, 4.0, 5.0, 6.0][Math.floor(Math.random() * 4)];
        const mag = [1.5, 2.0, 2.25, 2.5, 3.0][Math.floor(Math.random() * 5)];
        const s = dist / (mag - 1);
        const sPrime = mag * s;
        const r = roundTo(2 / (1 / s + 1 / sPrime), 2);
        return {
          params: { dist, mag },
          answer: r,
          ladder: [
            { label: 'Magnification', detail: 'Real image is inverted (m < 0).', math: `s′ = ${mag} s` },
            { label: 'Geometry', detail: `s′ − s = ${dist} m`, math: `s = ${roundTo(s, 2)} m,  s′ = ${roundTo(sPrime, 2)} m` },
            { label: 'Mirror Eq', detail: '2 / R = 1 / s + 1 / s′', math: `2 / R = 1/${roundTo(s, 2)} + 1/${roundTo(sPrime, 2)}` },
            { label: 'Final Answer', detail: 'Radius of curvature.', math: `R = ${r} m` }
          ]
        };
      }
    }
  },
  {
    id: 'ex-opt-2',
    moduleId: 'm4',
    sourceTag: 'Geometric Optics · Example 2 (Slides 77–82)',
    title: 'Convex Mirror & Plane Mirror Dual-Path Reflections',
    problemStatement:
      'A convex mirror (f = −24.0 cm) faces a plane mirror 20.0 cm away. A small object stands midway at 10.0 cm from each mirror. For Light Path (a): Object → Convex Mirror → Plane Mirror, find the final image location s₂′ relative to the plane mirror.',
    givens: [
      { label: 'Convex mirror focal length', value: 'f = −24.0 cm' },
      { label: 'Separation & initial s₁', value: 'd = 20.0 cm, s₁ = 10.0 cm' }
    ],
    formulaUsed: '1 / s₁ + 1 / s₁′ = 1 / f   then   s₂ = d − s₁′,  s₂′ = −s₂',
    ladder: [
      {
        label: 'Bounce 1 (Convex Mirror)',
        detail: 'Compute first image distance s₁′.',
        math: '1/s₁′ = 1/(−24.0) − 1/10.0 = −17/120  ⇒  s₁′ = −120/17 ≈ −7.06 cm'
      },
      {
        label: 'Object Distance to Plane Mirror',
        detail: 'Image 1 sits 7.06 cm behind the convex mirror, so its distance to the plane mirror is 20 + 7.06 cm.',
        math: 's₂ = 20.0 + 7.06 = 27.06 cm'
      },
      {
        label: 'Bounce 2 (Plane Mirror)',
        detail: 'Plane mirror reflects s₂ into virtual image at s₂′ = −s₂.',
        math: 's₂′ = −27.06 cm (27.06 cm behind plane mirror)'
      },
      {
        label: 'Final Answer',
        detail: 'Virtual, upright, diminished (m = +12/17 ≈ +0.706).',
        math: 's₂′ = −27.06 cm'
      }
    ],
    finalAnswer: '−27.06 cm (behind plane mirror)',
    numericAnswer: -27.06,
    answerUnit: 'cm',
    tolerance: 0.2,
    practice: {
      id: 'prac-opt-2',
      promptTemplate:
        'A convex mirror (f = −{fMag} cm) faces a plane mirror d = {d} cm away, with an object midway at s₁ = {s1} cm from each mirror. For light reflecting first off the convex mirror and then off the plane mirror, find s₂′ (with sign) relative to the plane mirror.',
      unit: 'cm',
      tolerance: 0.25,
      generate: () => {
        const fMag = [18, 20, 24, 30][Math.floor(Math.random() * 4)];
        const d = [16, 20, 24, 30][Math.floor(Math.random() * 4)];
        const s1 = d / 2;
        const s1Prime = 1 / (-1 / fMag - 1 / s1);
        const s2 = d - s1Prime;
        const s2Prime = roundTo(-s2, 2);
        return {
          params: { fMag, d, s1 },
          answer: s2Prime,
          ladder: [
            { label: 'Convex Bounce', detail: '1/s₁′ = −1/|f| − 1/s₁', math: `s₁′ = ${roundTo(s1Prime, 2)} cm` },
            { label: 'Distance to Plane', detail: 's₂ = d − s₁′', math: `s₂ = ${d} − (${roundTo(s1Prime, 2)}) = ${roundTo(s2, 2)} cm` },
            { label: 'Plane Bounce', detail: 's₂′ = −s₂', math: `s₂′ = ${s2Prime} cm` },
            { label: 'Final Answer', detail: 'Signed image distance.', math: `s₂′ = ${s2Prime} cm` }
          ]
        };
      }
    }
  },
  {
    id: 'ex-opt-3',
    moduleId: 'm5',
    sourceTag: 'Geometric Optics · Example 3 (Slides 83–84)',
    title: 'Arrow Embedded in Hemispherical Glass Rod',
    problemStatement:
      'An arrow is embedded inside a glass rod (n = 1.50) in air (n_b = 1.00), 8.00 cm to the left of the vertex V of a hemispherical tip of radius 10.0 cm. When viewed from the right through the curved tip, find the apparent image position s′.',
    givens: [
      { label: 'Incoming medium (glass)', value: 'n_a = 1.50, s = 8.00 cm' },
      { label: 'Outgoing medium (air)', value: 'n_b = 1.00' },
      { label: 'Radius sign (C is inside glass = front side)', value: 'R = −10.0 cm' }
    ],
    formulaUsed: 'n_a / s + n_b / s′ = (n_b − n_a) / R',
    ladder: [
      {
        label: 'Sign Check',
        detail: 'Rays travel glass → air; center C lies on the incoming glass side, so R is negative.',
        math: 'R = −10.0 cm,  n_a = 1.50,  n_b = 1.00,  s = +8.00 cm'
      },
      {
        label: 'Formula Substitution',
        detail: 'Plug into spherical refracting surface equation.',
        math: '1.50/8.00 + 1.00/s′ = (1.00 − 1.50)/(−10.0) = +0.050'
      },
      {
        label: 'Solve 1/s′',
        detail: 'Isolate 1.00/s′.',
        math: '1/s′ = 0.050 − 0.1875 = −0.1375 cm⁻¹'
      },
      {
        label: 'Final Answer',
        detail: 'Virtual upright image inside rod (m = −1.50(−7.27)/8.00 = +1.36).',
        math: 's′ = −7.27 cm'
      }
    ],
    finalAnswer: '−7.27 cm (virtual, upright, m = +1.36)',
    numericAnswer: -7.27,
    answerUnit: 'cm',
    tolerance: 0.1,
    practice: {
      id: 'prac-opt-3',
      promptTemplate:
        'An object inside a glass rod (n = {nGlass}) lies s = {sObj} cm behind the vertex of a hemispherical end (|R| = {rMag} cm) facing air (n = 1.00). Find the signed image distance s′ when viewed from outside the hemispherical tip.',
      unit: 'cm',
      tolerance: 0.12,
      generate: () => {
        const nGlass = [1.5, 1.52, 1.6][Math.floor(Math.random() * 3)];
        const rMag = [10, 12, 15][Math.floor(Math.random() * 3)];
        const sObj = [5, 6, 8, 9][Math.floor(Math.random() * 4)];
        const rhs = (1.0 - nGlass) / -rMag;
        const invSPrime = rhs - nGlass / sObj;
        const sPrime = roundTo(1 / invSPrime, 2);
        return {
          params: { nGlass, rMag, sObj },
          answer: sPrime,
          ladder: [
            { label: 'Sign of R', detail: 'Center C is on incoming side (glass).', math: `R = −${rMag} cm` },
            { label: 'Refractive Eq', detail: 'n_a/s + 1.00/s′ = (1.00 − n_a)/R', math: `${nGlass}/${sObj} + 1/s′ = ${roundTo(rhs, 4)}` },
            { label: 'Invert', detail: `1/s′ = ${roundTo(invSPrime, 4)}`, math: `s′ = ${sPrime} cm` },
            { label: 'Final Answer', detail: 'Signed apparent location.', math: `s′ = ${sPrime} cm` }
          ]
        };
      }
    }
  },
  {
    id: 'ex-opt-4',
    moduleId: 'm7',
    sourceTag: 'Geometric Optics · Example 4 (Slides 85–86)',
    title: 'Two Converging Lenses with Virtual Intermediate Object',
    problemStatement:
      'Two converging lenses, each of focal length f = +10.0 cm, are placed d = 15.0 cm apart. An object stands 15.0 cm to the left of the first lens. Locate the final image relative to the second lens (s₂′).',
    givens: [
      { label: 'Lens focal lengths', value: 'f₁ = +10.0 cm, f₂ = +10.0 cm' },
      { label: 'Object distance & spacing', value: 's₁ = 15.0 cm, d = 15.0 cm' }
    ],
    formulaUsed: '1/s₁ + 1/s₁′ = 1/f₁,   s₂ = d − s₁′,   1/s₂ + 1/s₂′ = 1/f₂',
    ladder: [
      {
        label: 'Lens 1 Imaging',
        detail: 'Compute where Lens 1 focuses the object.',
        math: '1/s₁′ = 1/10.0 − 1/15.0 = 1/30.0  ⇒  s₁′ = +30.0 cm'
      },
      {
        label: 'Virtual Object Check',
        detail: 'Since s₁′ = 30.0 cm > d = 15.0 cm, Image 1 lies 15.0 cm PAST Lens 2!',
        math: 's₂ = d − s₁′ = 15.0 − 30.0 = −15.0 cm (virtual object)'
      },
      {
        label: 'Lens 2 Imaging',
        detail: 'Apply thin-lens equation with negative s₂.',
        math: '1/s₂′ = 1/10.0 − 1/(−15.0) = 1/10.0 + 1/15.0 = 5/30.0 = 1/6.0'
      },
      {
        label: 'Final Answer',
        detail: 'Real inverted image (m_total = (−2.0)(+0.40) = −0.80).',
        math: 's₂′ = +6.00 cm (to the right of Lens 2)'
      }
    ],
    finalAnswer: '+6.00 cm right of Lens 2 (real, inverted, m = −0.80)',
    numericAnswer: 6.0,
    answerUnit: 'cm',
    tolerance: 0.1,
    practice: {
      id: 'prac-opt-4',
      promptTemplate:
        'Two identical converging lenses of focal length f = {f} cm are separated by d = {d} cm. An object is placed s₁ = {s1} cm in front of Lens 1. Find the final image distance s₂′ relative to Lens 2 (in cm).',
      unit: 'cm',
      tolerance: 0.15,
      generate: () => {
        const configs = [
          { f: 10, d: 15, s1: 15 },
          { f: 12, d: 18, s1: 18 },
          { f: 10, d: 12, s1: 15 },
          { f: 8, d: 12, s1: 12 }
        ];
        const cfg = configs[Math.floor(Math.random() * configs.length)];
        const s1Prime = 1 / (1 / cfg.f - 1 / cfg.s1);
        const s2 = cfg.d - s1Prime;
        const s2Prime = roundTo(1 / (1 / cfg.f - 1 / s2), 2);
        return {
          params: cfg,
          answer: s2Prime,
          ladder: [
            { label: 'Lens 1', detail: 'Find s₁′.', math: `s₁′ = ${roundTo(s1Prime, 2)} cm` },
            { label: 'Transfer s₂', detail: 's₂ = d − s₁′ (negative = virtual object).', math: `s₂ = ${roundTo(s2, 2)} cm` },
            { label: 'Lens 2', detail: '1/s₂′ = 1/f − 1/s₂', math: `1/s₂′ = 1/${cfg.f} − 1/(${roundTo(s2, 2)})` },
            { label: 'Final Answer', detail: 'Final image distance.', math: `s₂′ = ${s2Prime} cm` }
          ]
        };
      }
    }
  },
  {
    id: 'ex-opt-5',
    moduleId: 'm7',
    sourceTag: 'Geometric Optics · Example 5 (Slide 87)',
    title: 'Diverging + Converging Lens Pair (Unit Magnification)',
    problemStatement:
      'A negative lens (f₁ = −10.0 cm) sits 20.0 cm to the left of a positive lens (f₂ = +20.0 cm). A real object 3.00 cm tall stands 20.0 cm left of the negative lens. Find the final image distance s₂′ to the right of the second lens.',
    givens: [
      { label: 'Lens 1 (diverging)', value: 'f₁ = −10.0 cm, s₁ = 20.0 cm' },
      { label: 'Lens 2 (converging)', value: 'f₂ = +20.0 cm, d = 20.0 cm' }
    ],
    formulaUsed: '1/s₁ + 1/s₁′ = 1/f₁,   s₂ = d − s₁′,   1/s₂ + 1/s₂′ = 1/f₂',
    ladder: [
      {
        label: 'Lens 1 (Diverging)',
        detail: 'Find virtual image formed by Lens 1.',
        math: '1/s₁′ = 1/(−10.0) − 1/20.0 = −3/20.0  ⇒  s₁′ = −6.67 cm (m₁ = +1/3)'
      },
      {
        label: 'Object Distance for Lens 2',
        detail: 'Image 1 lies 6.67 cm left of Lens 1, so distance to Lens 2 is 20.0 + 6.67 cm.',
        math: 's₂ = 20.0 − (−6.67) = 80/3 = 26.67 cm'
      },
      {
        label: 'Lens 2 (Converging)',
        detail: 'Solve for s₂′.',
        math: '1/s₂′ = 1/20.0 − 3/80.0 = 1/80.0  ⇒  s₂′ = +80.0 cm'
      },
      {
        label: 'Final Answer',
        detail: 'Real inverted image of exact same height: m = (1/3)(−3) = −1.00, |y′| = 3.00 cm.',
        math: 's₂′ = +80.0 cm'
      }
    ],
    finalAnswer: '+80.0 cm right of Lens 2 (real, inverted, |y′| = 3.00 cm)',
    numericAnswer: 80.0,
    answerUnit: 'cm',
    tolerance: 0.5,
    practice: {
      id: 'prac-opt-5',
      promptTemplate:
        'A diverging lens (f₁ = −{f1Mag} cm) is placed d = {d} cm left of a converging lens (f₂ = +{f2} cm). An object stands s₁ = {s1} cm left of the diverging lens. Compute the final image distance s₂′ from the converging lens.',
      unit: 'cm',
      tolerance: 0.6,
      generate: () => {
        const f1Mag = 10;
        const d = [20, 24, 30][Math.floor(Math.random() * 3)];
        const f2 = [18, 20, 22][Math.floor(Math.random() * 3)];
        const s1 = [15, 20, 30][Math.floor(Math.random() * 3)];
        const s1Prime = 1 / (-1 / f1Mag - 1 / s1);
        const s2 = d - s1Prime;
        const s2Prime = roundTo(1 / (1 / f2 - 1 / s2), 2);
        return {
          params: { f1Mag, d, f2, s1 },
          answer: s2Prime,
          ladder: [
            { label: 'Lens 1', detail: 'Diverging lens image.', math: `s₁′ = ${roundTo(s1Prime, 2)} cm` },
            { label: 'Transfer s₂', detail: 's₂ = d − s₁′', math: `s₂ = ${roundTo(s2, 2)} cm` },
            { label: 'Lens 2', detail: '1/s₂′ = 1/f₂ − 1/s₂', math: `1/s₂′ = 1/${f2} − 1/${roundTo(s2, 2)}` },
            { label: 'Final Answer', detail: 'Final image location.', math: `s₂′ = ${s2Prime} cm` }
          ]
        };
      }
    }
  },
  {
    id: 'ex-opt-hw2',
    moduleId: 'm6',
    sourceTag: 'Geometric Optics · Homework 2 (Slide 90)',
    title: 'Identifying Unknown Lens Focal Length from Same-Side Image',
    problemStatement:
      'A thin lens forms an image 8.00 cm from the lens on the SAME side as an object placed 20.0 cm away. Find the focal length f (with sign) and determine whether the lens is converging or diverging.',
    givens: [
      { label: 'Object distance s', value: '+20.0 cm' },
      { label: 'Image on same side as incoming rays', value: 's′ = −8.00 cm (virtual)' }
    ],
    formulaUsed: '1 / f = 1 / s + 1 / s′   and   m = − s′ / s',
    ladder: [
      {
        label: 'Assign Signs',
        detail: 'For thin lenses, an image on the incoming object side is virtual (s′ < 0).',
        math: 's = +20.0 cm,  s′ = −8.00 cm'
      },
      {
        label: 'Thin-Lens Equation',
        detail: 'Compute 1/f.',
        math: '1/f = 1/20.0 + 1/(−8.00) = (2 − 5)/40.0 = −3/40.0 cm⁻¹'
      },
      {
        label: 'Invert for f',
        detail: 'Negative f confirms a diverging lens.',
        math: 'f = −40.0 / 3 = −13.33 cm'
      },
      {
        label: 'Final Answer',
        detail: 'Upright diminished image (m = +0.400).',
        math: 'f = −13.33 cm (diverging lens)'
      }
    ],
    finalAnswer: '−13.33 cm (diverging lens, m = +0.400)',
    numericAnswer: -13.33,
    answerUnit: 'cm',
    tolerance: 0.15,
    practice: {
      id: 'prac-opt-hw2',
      promptTemplate:
        'A thin lens creates a virtual image {sPrimeMag} cm from the lens on the SAME side as an object located {s} cm from the lens. Calculate the signed focal length f of the lens (in cm).',
      unit: 'cm',
      tolerance: 0.15,
      generate: () => {
        const s = [18, 20, 24, 30][Math.floor(Math.random() * 4)];
        const sPrimeMag = [6, 8, 9, 10][Math.floor(Math.random() * 4)];
        const f = roundTo(1 / (1 / s - 1 / sPrimeMag), 2);
        return {
          params: { s, sPrimeMag },
          answer: f,
          ladder: [
            { label: 'Signs', detail: 'Same side as object ⇒ virtual image.', math: `s = +${s} cm,  s′ = −${sPrimeMag} cm` },
            { label: 'Formula', detail: '1/f = 1/s + 1/s′', math: `1/f = 1/${s} − 1/${sPrimeMag}` },
            { label: 'Invert', detail: 'Take reciprocal.', math: `f = ${f} cm` },
            { label: 'Final Answer', detail: 'Signed focal length.', math: `f = ${f} cm` }
          ]
        };
      }
    }
  }
];

export const PRACTICE_TABLES: PracticeTable[] = [
  {
    id: 'tbl-table33',
    moduleId: 'm1',
    title: 'Table 33.1 Materials: Wave Speed, Medium Wavelength & Critical Angle',
    description:
      'Using Table 33.1 refractive indices at λ₀ = 589 nm (c = 3.00 × 10⁸ m/s), compute the light speed v inside each medium, the contracted wavelength λ inside the medium, and its critical angle θ_crit in air.',
    equationNote: 'v = c / n   ·   λ = λ₀ / n   ·   θ_crit = arcsin(1.00 / n)',
    headers: [
      { label: 'Medium (λ₀ = 589 nm)', isCalculated: false },
      { label: 'Index n', isCalculated: false },
      { label: 'Speed v (×10⁸ m/s)', isCalculated: true, unit: '×10⁸ m/s' },
      { label: 'Wavelength λ (nm)', isCalculated: true, unit: 'nm' },
      { label: 'Critical Angle θ_crit (°)', isCalculated: true, unit: '°' }
    ],
    rows: [
      {
        id: 't1-r1',
        cells: [
          { rawValue: 'Water (20 °C)', isCalculated: false },
          { rawValue: '1.333', isCalculated: false },
          { expected: 2.25, tolerance: 0.03, unit: '×10⁸ m/s', isCalculated: true },
          { expected: 441.9, tolerance: 1.5, unit: 'nm', isCalculated: true },
          { expected: 48.61, tolerance: 0.3, unit: '°', isCalculated: true }
        ]
      },
      {
        id: 't1-r2',
        cells: [
          { rawValue: 'Crown Glass', isCalculated: false },
          { rawValue: '1.520', isCalculated: false },
          { expected: 1.97, tolerance: 0.03, unit: '×10⁸ m/s', isCalculated: true },
          { expected: 387.5, tolerance: 1.5, unit: 'nm', isCalculated: true },
          { expected: 41.14, tolerance: 0.3, unit: '°', isCalculated: true }
        ]
      },
      {
        id: 't1-r3',
        cells: [
          { rawValue: 'Dense Flint Glass', isCalculated: false },
          { rawValue: '1.660', isCalculated: false },
          { expected: 1.81, tolerance: 0.03, unit: '×10⁸ m/s', isCalculated: true },
          { expected: 354.8, tolerance: 1.5, unit: 'nm', isCalculated: true },
          { expected: 37.04, tolerance: 0.3, unit: '°', isCalculated: true }
        ]
      },
      {
        id: 't1-r4',
        cells: [
          { rawValue: 'Diamond', isCalculated: false },
          { rawValue: '2.417', isCalculated: false },
          { expected: 1.24, tolerance: 0.03, unit: '×10⁸ m/s', isCalculated: true },
          { expected: 243.7, tolerance: 1.5, unit: 'nm', isCalculated: true },
          { expected: 24.44, tolerance: 0.3, unit: '°', isCalculated: true }
        ]
      }
    ]
  },
  {
    id: 'tbl-snell-brewster',
    moduleId: 'm3',
    title: 'Interface Lab Log: Snell Refraction, Apparent Depth & Brewster Angle',
    description:
      'For each air-to-medium boundary (n_a = 1.00) with given incident angle θ₁ and submerged depth h, calculate the refracted angle θ₂, apparent depth h′ viewed from air, and Brewster polarizing angle θ_p.',
    equationNote: 'sin θ₂ = sin θ₁ / n_b   ·   h′ = h / n_b   ·   tan θ_p = n_b',
    headers: [
      { label: 'Medium b (n_b)', isCalculated: false },
      { label: 'θ₁ in air (°)', isCalculated: false },
      { label: 'Actual depth h (cm)', isCalculated: false },
      { label: 'Refracted θ₂ (°)', isCalculated: true, unit: '°' },
      { label: 'Apparent h′ (cm)', isCalculated: true, unit: 'cm' },
      { label: 'Brewster θ_p (°)', isCalculated: true, unit: '°' }
    ],
    rows: [
      {
        id: 't2-r1',
        cells: [
          { rawValue: 'Water (1.333)', isCalculated: false },
          { rawValue: '40.0°', isCalculated: false },
          { rawValue: '24.0', isCalculated: false },
          { expected: 28.83, tolerance: 0.3, unit: '°', isCalculated: true },
          { expected: 18.0, tolerance: 0.2, unit: 'cm', isCalculated: true },
          { expected: 53.12, tolerance: 0.3, unit: '°', isCalculated: true }
        ]
      },
      {
        id: 't2-r2',
        cells: [
          { rawValue: 'Ethanol (1.360)', isCalculated: false },
          { rawValue: '50.0°', isCalculated: false },
          { rawValue: '34.0', isCalculated: false },
          { expected: 34.28, tolerance: 0.3, unit: '°', isCalculated: true },
          { expected: 25.0, tolerance: 0.25, unit: 'cm', isCalculated: true },
          { expected: 53.67, tolerance: 0.3, unit: '°', isCalculated: true }
        ]
      },
      {
        id: 't2-r3',
        cells: [
          { rawValue: 'Polystyrene (1.490)', isCalculated: false },
          { rawValue: '45.0°', isCalculated: false },
          { rawValue: '29.8', isCalculated: false },
          { expected: 28.33, tolerance: 0.3, unit: '°', isCalculated: true },
          { expected: 20.0, tolerance: 0.2, unit: 'cm', isCalculated: true },
          { expected: 56.13, tolerance: 0.3, unit: '°', isCalculated: true }
        ]
      },
      {
        id: 't2-r4',
        cells: [
          { rawValue: 'Quartz (1.544)', isCalculated: false },
          { rawValue: '60.0°', isCalculated: false },
          { rawValue: '15.44', isCalculated: false },
          { expected: 34.12, tolerance: 0.3, unit: '°', isCalculated: true },
          { expected: 10.0, tolerance: 0.2, unit: 'cm', isCalculated: true },
          { expected: 57.07, tolerance: 0.3, unit: '°', isCalculated: true }
        ]
      }
    ]
  },
  {
    id: 'tbl-malus',
    moduleId: 'm3',
    title: 'Polarizer Bench: Three-Filter Intensity Attenuation (I₀ = 100 W/m²)',
    description:
      'Unpolarized incident light (I₀ = 100 W/m²) enters Filter A (0°), Filter B (angle θ₂), and Filter C (angle θ₃). Fill in the transmitted intensities after each filter using I_A = 0.5 I₀ and Malus’s law.',
    equationNote: 'I_A = 0.5 I₀   ·   I_B = I_A cos²(θ₂ − 0°)   ·   I_C = I_B cos²(θ₃ − θ₂)',
    headers: [
      { label: 'θ₂ (Filter B)', isCalculated: false },
      { label: 'θ₃ (Filter C)', isCalculated: false },
      { label: 'I_A (W/m²)', isCalculated: true, unit: 'W/m²' },
      { label: 'I_B (W/m²)', isCalculated: true, unit: 'W/m²' },
      { label: 'I_C (W/m²)', isCalculated: true, unit: 'W/m²' }
    ],
    rows: [
      {
        id: 't3-r1',
        cells: [
          { rawValue: '60°', isCalculated: false },
          { rawValue: '90°', isCalculated: false },
          { expected: 50.0, tolerance: 0.2, unit: 'W/m²', isCalculated: true },
          { expected: 12.5, tolerance: 0.2, unit: 'W/m²', isCalculated: true },
          { expected: 9.38, tolerance: 0.15, unit: 'W/m²', isCalculated: true }
        ]
      },
      {
        id: 't3-r2',
        cells: [
          { rawValue: '45°', isCalculated: false },
          { rawValue: '90°', isCalculated: false },
          { expected: 50.0, tolerance: 0.2, unit: 'W/m²', isCalculated: true },
          { expected: 25.0, tolerance: 0.2, unit: 'W/m²', isCalculated: true },
          { expected: 12.5, tolerance: 0.2, unit: 'W/m²', isCalculated: true }
        ]
      },
      {
        id: 't3-r3',
        cells: [
          { rawValue: '30°', isCalculated: false },
          { rawValue: '90°', isCalculated: false },
          { expected: 50.0, tolerance: 0.2, unit: 'W/m²', isCalculated: true },
          { expected: 37.5, tolerance: 0.2, unit: 'W/m²', isCalculated: true },
          { expected: 9.38, tolerance: 0.15, unit: 'W/m²', isCalculated: true }
        ]
      },
      {
        id: 't3-r4',
        cells: [
          { rawValue: '0°', isCalculated: false },
          { rawValue: '90°', isCalculated: false },
          { expected: 50.0, tolerance: 0.2, unit: 'W/m²', isCalculated: true },
          { expected: 50.0, tolerance: 0.2, unit: 'W/m²', isCalculated: true },
          { expected: 0.0, tolerance: 0.05, unit: 'W/m²', isCalculated: true }
        ]
      }
    ]
  },
  {
    id: 'tbl-mirrors',
    moduleId: 'm4',
    title: 'Spherical Mirror Optical Bench Worksheet',
    description:
      'Apply the mirror equation and magnification convention (+f concave, −f convex) to compute focal length f, signed image distance s′, and magnification m for each configuration.',
    equationNote: 'f = R / 2   ·   1/s + 1/s′ = 1/f   ·   m = −s′ / s',
    headers: [
      { label: 'Mirror Type', isCalculated: false },
      { label: 'Radius R (cm)', isCalculated: false },
      { label: 'Object s (cm)', isCalculated: false },
      { label: 'Focal f (cm)', isCalculated: true, unit: 'cm' },
      { label: 'Image s′ (cm)', isCalculated: true, unit: 'cm' },
      { label: 'Magnification m', isCalculated: true }
    ],
    rows: [
      {
        id: 't4-r1',
        cells: [
          { rawValue: 'Concave', isCalculated: false },
          { rawValue: '+20.0', isCalculated: false },
          { rawValue: '18.0', isCalculated: false },
          { expected: 10.0, tolerance: 0.1, unit: 'cm', isCalculated: true },
          { expected: 22.5, tolerance: 0.2, unit: 'cm', isCalculated: true },
          { expected: -1.25, tolerance: 0.05, isCalculated: true }
        ]
      },
      {
        id: 't4-r2',
        cells: [
          { rawValue: 'Concave', isCalculated: false },
          { rawValue: '+20.0', isCalculated: false },
          { rawValue: '6.0', isCalculated: false },
          { expected: 10.0, tolerance: 0.1, unit: 'cm', isCalculated: true },
          { expected: -15.0, tolerance: 0.2, unit: 'cm', isCalculated: true },
          { expected: 2.5, tolerance: 0.05, isCalculated: true }
        ]
      },
      {
        id: 't4-r3',
        cells: [
          { rawValue: 'Convex', isCalculated: false },
          { rawValue: '−20.0', isCalculated: false },
          { rawValue: '18.0', isCalculated: false },
          { expected: -10.0, tolerance: 0.1, unit: 'cm', isCalculated: true },
          { expected: -6.43, tolerance: 0.1, unit: 'cm', isCalculated: true },
          { expected: 0.36, tolerance: 0.03, isCalculated: true }
        ]
      },
      {
        id: 't4-r4',
        cells: [
          { rawValue: 'Convex', isCalculated: false },
          { rawValue: '−48.0', isCalculated: false },
          { rawValue: '30.0', isCalculated: false },
          { expected: -24.0, tolerance: 0.1, unit: 'cm', isCalculated: true },
          { expected: -13.33, tolerance: 0.15, unit: 'cm', isCalculated: true },
          { expected: 0.44, tolerance: 0.03, isCalculated: true }
        ]
      }
    ]
  },
  {
    id: 'tbl-lenses',
    moduleId: 'm6',
    title: 'Thin-Lens Bench: Converging, Diverging & Virtual Object Regimes',
    description:
      'Compute signed image distance s′, lateral magnification m, and final image height y′ for an object of height y = +2.00 cm across four thin-lens setups.',
    equationNote: '1/s + 1/s′ = 1/f   ·   m = −s′ / s   ·   y′ = m y',
    headers: [
      { label: 'Lens f (cm)', isCalculated: false },
      { label: 'Object s (cm)', isCalculated: false },
      { label: 'Height y (cm)', isCalculated: false },
      { label: 'Image s′ (cm)', isCalculated: true, unit: 'cm' },
      { label: 'Magnification m', isCalculated: true },
      { label: 'Height y′ (cm)', isCalculated: true, unit: 'cm' }
    ],
    rows: [
      {
        id: 't5-r1',
        cells: [
          { rawValue: '+10.0', isCalculated: false },
          { rawValue: '15.0', isCalculated: false },
          { rawValue: '2.00', isCalculated: false },
          { expected: 30.0, tolerance: 0.2, unit: 'cm', isCalculated: true },
          { expected: -2.0, tolerance: 0.05, isCalculated: true },
          { expected: -4.0, tolerance: 0.1, unit: 'cm', isCalculated: true }
        ]
      },
      {
        id: 't5-r2',
        cells: [
          { rawValue: '+12.0', isCalculated: false },
          { rawValue: '8.0', isCalculated: false },
          { rawValue: '2.00', isCalculated: false },
          { expected: -24.0, tolerance: 0.2, unit: 'cm', isCalculated: true },
          { expected: 3.0, tolerance: 0.05, isCalculated: true },
          { expected: 6.0, tolerance: 0.1, unit: 'cm', isCalculated: true }
        ]
      },
      {
        id: 't5-r3',
        cells: [
          { rawValue: '−10.0', isCalculated: false },
          { rawValue: '20.0', isCalculated: false },
          { rawValue: '2.00', isCalculated: false },
          { expected: -6.67, tolerance: 0.1, unit: 'cm', isCalculated: true },
          { expected: 0.33, tolerance: 0.03, isCalculated: true },
          { expected: 0.67, tolerance: 0.05, unit: 'cm', isCalculated: true }
        ]
      },
      {
        id: 't5-r4',
        cells: [
          { rawValue: '+10.0', isCalculated: false },
          { rawValue: '−15.0 (virtual)', isCalculated: false },
          { rawValue: '2.00', isCalculated: false },
          { expected: 6.0, tolerance: 0.1, unit: 'cm', isCalculated: true },
          { expected: 0.4, tolerance: 0.03, isCalculated: true },
          { expected: 0.8, tolerance: 0.05, unit: 'cm', isCalculated: true }
        ]
      }
    ]
  }
];
