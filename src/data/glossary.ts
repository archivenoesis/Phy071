import { GlossaryEntry } from '../types/optics';

export const GLOSSARY: GlossaryEntry[] = [
  {
    id: 'g1',
    moduleId: 'm0',
    term: 'Optics',
    definition: 'Branch of physics studying the generation, propagation, reflection, refraction, and detection of light.'
  },
  {
    id: 'g2',
    moduleId: 'm0',
    term: 'Speed of Light in Vacuum',
    symbol: 'c',
    definition: 'Universal propagation speed of all electromagnetic radiation in free space.',
    unitOrValue: '3.00 × 10⁸ m/s'
  },
  {
    id: 'g3',
    moduleId: 'm0',
    term: 'Planck’s Constant',
    symbol: 'h',
    definition: 'Fundamental proportionality constant linking photon energy E to wave frequency f.',
    unitOrValue: '6.626 × 10⁻³⁴ J·s'
  },
  {
    id: 'g4',
    moduleId: 'm0',
    term: 'Photon',
    symbol: 'E = hf',
    definition: 'Discrete quantum packet of electromagnetic energy absorbed or emitted during atomic transitions.'
  },
  {
    id: 'g5',
    moduleId: 'm0',
    term: 'Wave Front',
    definition: 'Continuous surface connecting all neighboring points of a wave that oscillate in phase at the same instant.'
  },
  {
    id: 'g6',
    moduleId: 'm0',
    term: 'Light Ray',
    definition: 'Imaginary directed line pointing along the energy propagation path, always perpendicular to the wave fronts.'
  },
  {
    id: 'g7',
    moduleId: 'm0',
    term: 'Huygens’ Principle',
    definition: 'Every point on a primary wave front serves as a source of secondary spherical wavelets moving at speed v; the new wave front is their tangent envelope.'
  },
  {
    id: 'g8',
    moduleId: 'm1',
    term: 'Specular Reflection',
    definition: 'Mirror-like reflection from a smooth surface where parallel incident rays remain parallel after reflection.'
  },
  {
    id: 'g9',
    moduleId: 'm1',
    term: 'Diffuse Reflection',
    definition: 'Scattering of light into many directions by microscopic surface irregularities, still obeying θ_r = θ_i locally.'
  },
  {
    id: 'g10',
    moduleId: 'm1',
    term: 'Surface Normal',
    definition: 'Reference line drawn perpendicular (90°) to an optical boundary at the point of incidence; all ray angles are measured from it.'
  },
  {
    id: 'g11',
    moduleId: 'm1',
    term: 'Index of Refraction',
    symbol: 'n = c / v',
    definition: 'Dimensionless ratio of vacuum light speed c to the phase speed v inside a transparent medium (n ≥ 1).'
  },
  {
    id: 'g12',
    moduleId: 'm1',
    term: 'Snell’s Law',
    symbol: 'n_a sin θ_a = n_b sin θ_b',
    definition: 'Exact relation connecting incident and refracted ray angles across a boundary between refractive indices n_a and n_b.'
  },
  {
    id: 'g13',
    moduleId: 'm1',
    term: 'Dispersion',
    definition: 'Dependence of refractive index n on wavelength λ₀, causing shorter violet wavelengths to bend more than longer red wavelengths.'
  },
  {
    id: 'g14',
    moduleId: 'm1',
    term: 'Apparent Depth',
    symbol: 'h′ = h (n_b / n_a)',
    definition: 'Perceived vertical depth of a submerged object viewed near-normally from a lower-index medium such as air.'
  },
  {
    id: 'g15',
    moduleId: 'm2',
    term: 'Total Internal Reflection (TIR)',
    definition: 'Complete 100% reflection at a boundary when light travels from higher to lower index (n_a > n_b) at θ_i > θ_crit.'
  },
  {
    id: 'g16',
    moduleId: 'm2',
    term: 'Critical Angle',
    symbol: 'θ_crit = arcsin(n_b / n_a)',
    definition: 'Minimum incidence angle inside a denser medium at which the refracted ray emerges at 90° grazing along the interface.'
  },
  {
    id: 'g17',
    moduleId: 'm2',
    term: 'Porro Prism',
    definition: '45°–45°–90° glass prism using total internal reflection at 45° (> 41.1° critical angle) to fold and invert paths in binoculars.'
  },
  {
    id: 'g18',
    moduleId: 'm2',
    term: 'Primary Rainbow',
    definition: 'Bright rainbow arc (~40°–42.5°) formed by two refractions and one internal reflection inside raindrops, with red on the outer top edge.'
  },
  {
    id: 'g19',
    moduleId: 'm2',
    term: 'Secondary Rainbow',
    definition: 'Fainter outer rainbow arc (~50°–53°) formed by two refractions and two internal reflections, reversing colors so violet lies on top.'
  },
  {
    id: 'g20',
    moduleId: 'm3',
    term: 'Linear Polarization',
    definition: 'Transverse wave state in which the electric field vector E oscillates strictly along a single fixed direction.'
  },
  {
    id: 'g21',
    moduleId: 'm3',
    term: 'Dichroism',
    definition: 'Selective absorption property of polarizing sheets (Polaroids) that pass one E-field orientation while absorbing the perpendicular one.'
  },
  {
    id: 'g22',
    moduleId: 'm3',
    term: 'Malus’s Law',
    symbol: 'I = I_max cos²φ',
    definition: 'Transmitted intensity through an ideal analyzer oriented at angle φ relative to the incoming linearly polarized electric field.'
  },
  {
    id: 'g23',
    moduleId: 'm3',
    term: 'Brewster’s (Polarizing) Angle',
    symbol: 'tan θ_p = n_b / n_a',
    definition: 'Angle of incidence at a dielectric surface where reflected and refracted rays are perpendicular (90°) and reflected glare is 100% polarized.'
  },
  {
    id: 'g24',
    moduleId: 'm3',
    term: 'Circular Polarization',
    definition: 'Superposition of two orthogonal E-field waves of equal amplitude with a quarter-cycle (90°) phase difference.'
  },
  {
    id: 'g25',
    moduleId: 'm3',
    term: 'Elliptical Polarization',
    definition: 'General polarization state formed by two orthogonal waves of unequal amplitude or phase difference other than 0°, 90°, or 180°.'
  },
  {
    id: 'g26',
    moduleId: 'm3',
    term: 'Rayleigh Scattering',
    definition: 'Direction-dependent absorption and re-radiation by gas molecules far smaller than λ, scattering short blue light much more than red.'
  },
  {
    id: 'g27',
    moduleId: 'm4',
    term: 'Real Image',
    definition: 'Optical image formed where outgoing rays physically intersect; can be projected onto a screen (s′ > 0).'
  },
  {
    id: 'g28',
    moduleId: 'm4',
    term: 'Virtual Image',
    definition: 'Optical image located where backward extensions of diverging outgoing rays appear to originate; cannot be projected on a screen (s′ < 0).'
  },
  {
    id: 'g29',
    moduleId: 'm4',
    term: 'Lateral Magnification',
    symbol: 'm = y′ / y',
    definition: 'Ratio of image height y′ to object height y; positive m indicates an upright image and negative m indicates an inverted image.'
  },
  {
    id: 'g30',
    moduleId: 'm4',
    term: 'Vertex',
    symbol: 'V',
    definition: 'Intersection point of the optical axis with a mirror or refracting surface.'
  },
  {
    id: 'g31',
    moduleId: 'm4',
    term: 'Center of Curvature',
    symbol: 'C',
    definition: 'Geometric center of the sphere from which a curved mirror or refracting surface is cut, at distance |R| from vertex V.'
  },
  {
    id: 'g32',
    moduleId: 'm4',
    term: 'Focal Length (Mirror)',
    symbol: 'f = R / 2',
    definition: 'Distance from vertex V to focal point F; positive (+) for concave mirrors and negative (−) for convex mirrors.'
  },
  {
    id: 'g33',
    moduleId: 'm4',
    term: 'Radial Ray (Mirror)',
    definition: 'Principal ray passing through or aimed toward center of curvature C; hits the mirror at 90° and reflects straight back along its path.'
  },
  {
    id: 'g34',
    moduleId: 'm5',
    term: 'Spherical Refracting Surface',
    symbol: 'n_a/s + n_b/s′ = (n_b−n_a)/R',
    definition: 'Curved interface between two refractive indices; R is positive if C lies in the outgoing back medium and negative if C lies in front.'
  },
  {
    id: 'g35',
    moduleId: 'm5',
    term: 'Refracting Magnification',
    symbol: 'm = −(n_a s′)/(n_b s)',
    definition: 'Lateral magnification across a curved refractive interface, accounting for index ratio n_a / n_b.'
  },
  {
    id: 'g36',
    moduleId: 'm6',
    term: 'Converging Lens (+)',
    definition: 'Thin lens thicker at its center than edges (f > 0) that bends parallel rays toward the second focal point F₂.'
  },
  {
    id: 'g37',
    moduleId: 'm6',
    term: 'Diverging Lens (−)',
    definition: 'Thin lens thinner at its center than edges (f < 0) that spreads parallel rays as if emerging from virtual focal point F₂.'
  },
  {
    id: 'g38',
    moduleId: 'm6',
    term: 'First & Second Focal Points',
    symbol: 'F₁, F₂',
    definition: 'F₁ is the object-side point yielding parallel outgoing rays; F₂ is the image-side point where parallel incoming rays focus or diverge from.'
  },
  {
    id: 'g39',
    moduleId: 'm6',
    term: 'Lensmaker’s Equation',
    symbol: '1/f = (n−1)(1/R₁ − 1/R₂)',
    definition: 'Relates a thin lens’s focal length in air to its glass refractive index n and front/back surface radii R₁, R₂.'
  },
  {
    id: 'g40',
    moduleId: 'm6',
    term: 'Virtual Object',
    symbol: 's < 0',
    definition: 'Converging bundle of incoming rays aimed at a point located downstream past a lens or mirror.'
  },
  {
    id: 'g41',
    moduleId: 'm7',
    term: 'Compound Optical Train',
    symbol: 's₂ = d − s₁′',
    definition: 'Multi-element system analyzed sequentially by feeding the image of element k as the object for element k + 1.'
  },
  {
    id: 'g42',
    moduleId: 'm7',
    term: 'Myopia (Shortsightedness)',
    definition: 'Eye focusing error where distant rays converge in front of the retina; corrected with a diverging (−) spectacle lens.'
  },
  {
    id: 'g43',
    moduleId: 'm7',
    term: 'Hyperopia (Farsightedness)',
    definition: 'Eye focusing error where near-object rays converge behind the retina; corrected with a converging (+) spectacle lens.'
  }
];
