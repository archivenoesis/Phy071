import { ModuleId } from '../types/optics';

export type VisualSceneKind = 'concept-ambient' | 'live-graph' | 'ray-sim' | 'exam-spotlight';

export interface TopicVisualScene {
  id: string;
  title: string;
  kind: VisualSceneKind;
  caption: string;
  equation?: string;
  startFrac: number;
  endFrac: number;
}

export interface TopicVisualSpec {
  moduleId: ModuleId;
  audioSlug: string;
  accentHex: string;
  secondaryHex: string;
  scenes: [TopicVisualScene, TopicVisualScene, TopicVisualScene, TopicVisualScene];
}

export const TOPIC_VISUALS: Record<ModuleId, TopicVisualSpec> = {
  m0: {
    moduleId: 'm0',
    audioSlug: '01-nature-of-light',
    accentHex: '#38BDF8',
    secondaryHex: '#FACC15',
    scenes: [
      {
        id: 'm0-s1',
        title: 'Transverse E ⊥ B Electromagnetic Wave',
        kind: 'concept-ambient',
        caption: 'Oscillating electric (E) and magnetic (B) fields propagate at c = 3.00 × 10⁸ m/s while carrying discrete hf photons.',
        equation: 'c = f λ₀   ·   E = h f = h c / λ₀',
        startFrac: 0,
        endFrac: 0.25
      },
      {
        id: 'm0-s2',
        title: 'Live Graph: Photon Energy vs. Wavelength',
        kind: 'live-graph',
        caption: 'Sweeping λ₀ from 400 nm violet to 700 nm red drops frequency f and photon energy E inversely.',
        equation: 'E(eV) ≈ 1240 / λ₀(nm)',
        startFrac: 0.25,
        endFrac: 0.55
      },
      {
        id: 'm0-s3',
        title: 'Huygens’ Secondary Wavelets & Perpendicular Rays',
        kind: 'ray-sim',
        caption: 'Every point on a wave front emits circular wavelets of radius r = v Δt; light rays always sit 90° to the envelope.',
        equation: 'r = v Δt   ·   v = c / n',
        startFrac: 0.55,
        endFrac: 0.82
      },
      {
        id: 'm0-s4',
        title: 'Exam Spotlight: Frequency Never Changes in Media',
        kind: 'exam-spotlight',
        caption: 'Entering glass slows speed v and shrinks λ = λ₀/n, while photon energy E and frequency f stay strictly invariant.',
        equation: 'f_medium = f_vacuum   ·   λ = λ₀ / n',
        startFrac: 0.82,
        endFrac: 1
      }
    ]
  },
  m1: {
    moduleId: 'm1',
    audioSlug: '02-reflection-refraction',
    accentHex: '#0EA5E9',
    secondaryHex: '#34D399',
    scenes: [
      {
        id: 'm1-s1',
        title: 'Specular Mirror Bounce vs. Diffuse Scatter',
        kind: 'concept-ambient',
        caption: 'Every ray obeys θ_r = θ_i from its local normal—smooth glass reflects parallel beams while paper scatters them.',
        equation: 'θ_r = θ_i   (measured from surface normal)',
        startFrac: 0,
        endFrac: 0.25
      },
      {
        id: 'm1-s2',
        title: 'Live Graph: Snell’s Law Angle Sweep',
        kind: 'live-graph',
        caption: 'As incident θ_a sweeps from 0° to 75° across air → crown glass (n = 1.52), the curve bends below the diagonal.',
        equation: 'n_a sin θ_a = n_b sin θ_b',
        startFrac: 0.25,
        endFrac: 0.55
      },
      {
        id: 'm1-s3',
        title: 'Chromatic Dispersion & Apparent Depth',
        kind: 'ray-sim',
        caption: 'Violet (n_v > n_r) bends steepest inside glass prisms; upward refraction shifts submerged objects to h′ = h(n_b/n_a).',
        equation: 'h′ / h = n_b / n_a   ·   n_violet > n_red',
        startFrac: 0.55,
        endFrac: 0.82
      },
      {
        id: 'm1-s4',
        title: 'Exam Spotlight: Surface Angle vs. Normal Angle',
        kind: 'exam-spotlight',
        caption: 'Never plug the surface glancing angle φ directly into Snell’s law—always subtract from 90° first (θ = 90° − φ).',
        equation: 'θ_normal = 90° − φ_surface',
        startFrac: 0.82,
        endFrac: 1
      }
    ]
  },
  m2: {
    moduleId: 'm2',
    audioSlug: '03-tir-and-rainbows',
    accentHex: '#06B6D4',
    secondaryHex: '#F59E0B',
    scenes: [
      {
        id: 'm2-s1',
        title: 'Waveguide Cladding & Fiber Optic Pulses',
        kind: 'concept-ambient',
        caption: 'High-index cores surrounded by lower-index cladding trap laser signals via lossless 100% internal reflections.',
        equation: 'Condition 1: n_a > n_b   ·   Condition 2: θ_i > θ_crit',
        startFrac: 0,
        endFrac: 0.25
      },
      {
        id: 'm2-s2',
        title: 'Live Threshold: Grazing Ray Snaps into TIR',
        kind: 'live-graph',
        caption: 'Sweep θ_i past 41.1° inside crown glass: transmitted light skims 90° along the boundary, then reflects 100% internally.',
        equation: 'sin θ_crit = n_b / n_a',
        startFrac: 0.25,
        endFrac: 0.55
      },
      {
        id: 'm2-s3',
        title: 'Primary (42°) vs. Secondary (53°) Rainbows',
        kind: 'ray-sim',
        caption: 'One internal droplet bounce places red at the 42° outer rim; two bounces invert colors with violet outside at 53°.',
        equation: 'Primary: 1 bounce (~42°)   ·   Secondary: 2 bounces (~53°)',
        startFrac: 0.55,
        endFrac: 0.82
      },
      {
        id: 'm2-s4',
        title: 'Exam Spotlight: Submerging a Prism Changes θ_crit',
        kind: 'exam-spotlight',
        caption: 'Raising surrounding index n_b (air → water) increases θ_crit from 41.1° to 61.3°, breaking 45° Porro-prism reflection.',
        equation: 'θ_crit(water) = arcsin(1.333 / 1.52) = 61.3°',
        startFrac: 0.82,
        endFrac: 1
      }
    ]
  },
  m3: {
    moduleId: 'm3',
    audioSlug: '04-polarization-scattering',
    accentHex: '#A78BFA',
    secondaryHex: '#38BDF8',
    scenes: [
      {
        id: 'm3-s1',
        title: 'Linear Polarization & Unpolarized Filtering',
        kind: 'concept-ambient',
        caption: 'Random E-field directions drop to half intensity (I₀/2) after passing an ideal polarizing sheet aligned along its axis.',
        equation: 'I₁ = I₀ / 2   (unpolarized → linear)',
        startFrac: 0,
        endFrac: 0.25
      },
      {
        id: 'm3-s2',
        title: 'Live Graph: Malus’s Law cos²φ Intensity Curve',
        kind: 'live-graph',
        caption: 'Rotating the analyzer angle φ traces the squared cosine curve, vanishing cleanly at crossed 90° and peaking at 0°/180°.',
        equation: 'I = I_max cos² φ',
        startFrac: 0.25,
        endFrac: 0.55
      },
      {
        id: 'm3-s3',
        title: '3-Polarizer Paradox & Brewster’s 90° Glare Cut',
        kind: 'ray-sim',
        caption: 'Inserting a 45° sheet between crossed polarizers restores I₀/8; at Brewster angle θ_p, reflected and refracted rays meet at 90°.',
        equation: 'tan θ_p = n_b / n_a   ·   θ_p + θ_b = 90°',
        startFrac: 0.55,
        endFrac: 0.82
      },
      {
        id: 'm3-s4',
        title: 'Exam Spotlight: Squared Cosine & Rayleigh Skies',
        kind: 'exam-spotlight',
        caption: 'Remember Malus’s law squares cos φ (not cos φ alone), and short blue wavelengths Rayleigh-scatter ~1/λ⁴ strongest in air.',
        equation: 'I_3-filter(45°) = (I₀/2) cos²45° cos²45° = I₀ / 8',
        startFrac: 0.82,
        endFrac: 1
      }
    ]
  },
  m4: {
    moduleId: 'm4',
    audioSlug: '05-mirrors-ray-tracing',
    accentHex: '#F59E0B',
    secondaryHex: '#38BDF8',
    scenes: [
      {
        id: 'm4-s1',
        title: 'Spherical Reflector Geometry & Sign Rules',
        kind: 'concept-ambient',
        caption: 'Real outgoing rays reflect back into the front side (+): f = R/2 is positive for concave mirrors and negative for convex.',
        equation: '1 / s + 1 / s′ = 2 / R = 1 / f',
        startFrac: 0,
        endFrac: 0.25
      },
      {
        id: 'm4-s2',
        title: 'Live Ray Sweep: Object Moving Across 2f & f',
        kind: 'live-graph',
        caption: 'Watch the 4 principal rays swing as object distance s shrinks past C = 2f and F: real inverted grows, then flips virtual behind.',
        equation: 'm = y′ / y = − s′ / s',
        startFrac: 0.25,
        endFrac: 0.55
      },
      {
        id: 'm4-s3',
        title: 'Convex Security Mirror & Virtual Diminished Images',
        kind: 'ray-sim',
        caption: 'Any real object in front of a convex mirror (f < 0) reflects diverging rays whose virtual extensions meet upright and smaller.',
        equation: 'Convex (s > 0): −|f| < s′ < 0,  0 < m < +1',
        startFrac: 0.55,
        endFrac: 0.82
      },
      {
        id: 'm4-s4',
        title: 'Exam Spotlight: Upright Magnifiers vs. Wall Projectors',
        kind: 'exam-spotlight',
        caption: 'Projecting onto a screen requires a REAL image (s′ > 0, inverted m < 0); upright mirror enlargement happens only inside s < f.',
        equation: 'Wall projection ⇒ s′ > 0, m < 0',
        startFrac: 0.82,
        endFrac: 1
      }
    ]
  },
  m5: {
    moduleId: 'm5',
    audioSlug: '06-refracting-surfaces',
    accentHex: '#10B981',
    secondaryHex: '#38BDF8',
    scenes: [
      {
        id: 'm5-s1',
        title: 'The Sign Flip: Outgoing Side Moves Behind Surface',
        kind: 'concept-ambient',
        caption: 'Because refracted light transmits through into medium n_b, real image distance s′ and positive center C lie on the back side.',
        equation: 'n_a / s + n_b / s′ = (n_b − n_a) / R',
        startFrac: 0,
        endFrac: 0.25
      },
      {
        id: 'm5-s2',
        title: 'Live Simulation: Curved Interface & Index Ratio',
        kind: 'live-graph',
        caption: 'Rays entering curved glass (n_b = 1.50) focus inside while center C sits downstream (R > 0); flattening R → ∞ gives apparent depth.',
        equation: 'm = y′ / y = − (n_a s′) / (n_b s)',
        startFrac: 0.25,
        endFrac: 0.55
      },
      {
        id: 'm5-s3',
        title: 'Embedded Glass Rod: Curved End vs. Flat End',
        kind: 'ray-sim',
        caption: 'Light exiting a rounded tip from inside glass sees center C on the incoming glass side, making curvature radius R negative!',
        equation: 'Inside → Out hemispherical tip: R < 0',
        startFrac: 0.55,
        endFrac: 0.82
      },
      {
        id: 'm5-s4',
        title: 'Exam Spotlight: Never Drop (n_a / n_b) in Magnification',
        kind: 'exam-spotlight',
        caption: 'Forgetting n_a/n_b inside m = −(n_a s′)/(n_b s) causes a 1.5× height error on curved glass-rod and aquarium problems.',
        equation: 'R → ∞  ⇒  s′ = −(n_b / n_a) s,  m = +1',
        startFrac: 0.82,
        endFrac: 1
      }
    ]
  },
  m6: {
    moduleId: 'm6',
    audioSlug: '07-thin-lenses',
    accentHex: '#3B82F6',
    secondaryHex: '#FBBF24',
    scenes: [
      {
        id: 'm6-s1',
        title: 'Converging vs. Diverging Thin-Lens Profiles',
        kind: 'concept-ambient',
        caption: 'Thick-center lenses focus collimated rays to F₂ (f > 0); thin-center lenses spread rays as if originating from virtual F₂ (f < 0).',
        equation: '1 / s + 1 / s′ = 1 / f   ·   |f₁| = |f₂| in air',
        startFrac: 0,
        endFrac: 0.25
      },
      {
        id: 'm6-s2',
        title: 'Live Ray Sweep: Converging Cases 1–5 Across F₁',
        kind: 'live-graph',
        caption: 'Slide s inward past 2f and F₁: inverted real images move out to infinity, then snap back onto the incoming side as upright magnifiers.',
        equation: 'm = − s′ / s',
        startFrac: 0.25,
        endFrac: 0.55
      },
      {
        id: 'm6-s3',
        title: 'Lensmaker’s Curvature Signs (R₁ vs. R₂)',
        kind: 'ray-sim',
        caption: 'Front face center C₁ lies downstream (R₁ > 0) while back convex center C₂ lies upstream (R₂ < 0), reinforcing lens power.',
        equation: '1 / f = (n − 1) (1 / R₁ − 1 / R₂)',
        startFrac: 0.55,
        endFrac: 0.82
      },
      {
        id: 'm6-s4',
        title: 'Exam Spotlight: Same-Side Virtual Images & Bi-Convex Signs',
        kind: 'exam-spotlight',
        caption: 'If a single thin lens forms an image on the same side as the object, s′ MUST be negative; never enter R₂ = +R for bi-convex lenses.',
        equation: 'Same side ⇒ s′ < 0   ·   Bi-convex: R₁ > 0, R₂ < 0',
        startFrac: 0.82,
        endFrac: 1
      }
    ]
  },
  m7: {
    moduleId: 'm7',
    audioSlug: '08-multi-lens-and-vision',
    accentHex: '#6366F1',
    secondaryHex: '#22D3EE',
    scenes: [
      {
        id: 'm7-s1',
        title: 'Sequential Optical Train & Transfer Equation',
        kind: 'concept-ambient',
        caption: 'Always step in the exact order light strikes each element, converting Lens 1’s output s₁′ into Lens 2’s input s₂ = d − s₁′.',
        equation: 's₂ = d − s₁′   ·   m_total = m₁ · m₂',
        startFrac: 0,
        endFrac: 0.25
      },
      {
        id: 'm7-s2',
        title: 'Live Simulation: Real vs. Virtual Intermediate Object',
        kind: 'live-graph',
        caption: 'Sliding Lens 2 inside Lens 1’s focus (d < s₁′) intercepts converging rays early, making s₂ < 0 a virtual object.',
        equation: 's₁′ > d   ⇒   s₂ = d − s₁′ < 0 (virtual object)',
        startFrac: 0.25,
        endFrac: 0.55
      },
      {
        id: 'm7-s3',
        title: 'Animated Eye Correction: Myopia vs. Hyperopia',
        kind: 'ray-sim',
        caption: 'Diverging (−) spectacles push myopic focus back onto the retina; converging (+) spectacles pull hyperopic focus forward.',
        equation: 'Myopia: Diverging (−)   ·   Hyperopia: Converging (+)',
        startFrac: 0.55,
        endFrac: 0.82
      },
      {
        id: 'm7-s4',
        title: 'Exam Spotlight: Lens Order & Mirror-Feed Trains',
        kind: 'exam-spotlight',
        caption: 'Swapping two lenses changes final image size and position; for mirror-then-lens trains, find the mirror image first along the ray path.',
        equation: 'Order matters: d = |x₂ − x₁| along light path',
        startFrac: 0.82,
        endFrac: 1
      }
    ]
  }
};
