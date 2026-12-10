import { useId } from 'react';
import { ModuleId } from '../types/optics';
import { TopicVisualScene, TopicVisualSpec } from '../data/topicVisuals';

interface TopicAnimatorVisualsProps {
  spec: TopicVisualSpec;
  scene: TopicVisualScene;
  sceneIndex: number;
  sceneProgress: number; // 0..1 within active scene
  clockSec: number; // continuous animation clock in seconds
}

function spectrumColor(nm: number): string {
  if (nm < 440) return '#8B5CF6';
  if (nm < 490) return '#3B82F6';
  if (nm < 525) return '#06B6D4';
  if (nm < 565) return '#10B981';
  if (nm < 595) return '#EAB308';
  if (nm < 630) return '#F97316';
  return '#EF4444';
}

function AmbientOpticsBackdrop({
  uid,
  accentHex,
  secondaryHex,
  clockSec,
  intensity = 1
}: {
  uid: string;
  accentHex: string;
  secondaryHex: string;
  clockSec: number;
  intensity?: number;
}) {
  const wavePath1 = Array.from({ length: 41 }, (_, i) => {
    const x = i * 16;
    const y = 135 + Math.sin(i * 0.25 + clockSec * 1.35) * 26 * intensity + Math.cos(i * 0.12 - clockSec * 0.7) * 10;
    return `${i === 0 ? 'M' : 'L'} ${x} ${y.toFixed(1)}`;
  }).join(' ');

  const wavePath2 = Array.from({ length: 41 }, (_, i) => {
    const x = i * 16;
    const y = 215 + Math.cos(i * 0.21 - clockSec * 1.05) * 24 * intensity;
    return `${i === 0 ? 'M' : 'L'} ${x} ${y.toFixed(1)}`;
  }).join(' ');

  const motes = [
    { bx: 90, by: 70, r: 4.5, vx: 14, vy: 8, phase: 0.2 },
    { bx: 185, by: 255, r: 6.5, vx: -11, vy: 10, phase: 1.4 },
    { bx: 310, by: 95, r: 3.5, vx: 18, vy: -9, phase: 2.5 },
    { bx: 430, by: 235, r: 5.5, vx: -13, vy: -7, phase: 3.8 },
    { bx: 535, by: 115, r: 4, vx: 12, vy: 11, phase: 4.9 },
    { bx: 590, by: 265, r: 6, vx: -15, vy: 6, phase: 5.7 },
    { bx: 245, by: 170, r: 3, vx: 16, vy: -11, phase: 0.9 }
  ];

  const beamSweepDeg = Math.sin(clockSec * 0.45) * 9;

  return (
    <g aria-hidden="true">
      <defs>
        <radialGradient id={`${uid}-glowA`} cx="22%" cy="28%" r="60%">
          <stop offset="0%" stopColor={accentHex} stopOpacity="0.28" />
          <stop offset="100%" stopColor="#0B1120" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-glowB`} cx="82%" cy="76%" r="55%">
          <stop offset="0%" stopColor={secondaryHex} stopOpacity="0.22" />
          <stop offset="100%" stopColor="#0B1120" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-beam`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={accentHex} stopOpacity="0.22" />
          <stop offset="50%" stopColor={secondaryHex} stopOpacity="0.08" />
          <stop offset="100%" stopColor={accentHex} stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect width="640" height="320" fill="#0B1120" />
      <rect width="640" height="320" fill={`url(#${uid}-glowA)`} />
      <rect width="640" height="320" fill={`url(#${uid}-glowB)`} />

      {/* Optical bench grid */}
      <g opacity="0.12" stroke="#94A3B8" strokeWidth="0.7">
        {[40, 80, 120, 160, 200, 240, 280].map((y) => (
          <line key={`hy-${y}`} x1="0" y1={y} x2="640" y2={y} />
        ))}
        {[80, 160, 240, 320, 400, 480, 560].map((x) => (
          <line key={`vx-${x}`} x1={x} y1="0" x2={x} y2="320" />
        ))}
      </g>

      {/* Slowly sweeping volumetric light cone */}
      <g transform={`rotate(${beamSweepDeg.toFixed(2)} 60 160)`} opacity={0.55 * intensity}>
        <polygon points="0,120 660,10 660,310 0,200" fill={`url(#${uid}-beam)`} />
      </g>

      {/* Undulating caustic interference ribbons */}
      <path d={wavePath1} fill="none" stroke={accentHex} strokeOpacity={0.22 * intensity} strokeWidth="2" />
      <path d={wavePath2} fill="none" stroke={secondaryHex} strokeOpacity={0.18 * intensity} strokeWidth="1.7" />

      {/* Drifting bokeh photon motes */}
      {motes.map((m, idx) => {
        const cx = ((m.bx + clockSec * m.vx) % 640 + 640) % 640;
        const cy = m.by + Math.sin(clockSec * 1.1 + m.phase) * m.vy;
        const op = 0.25 + 0.25 * Math.sin(clockSec * 1.8 + m.phase);
        return (
          <circle
            key={idx}
            cx={cx.toFixed(1)}
            cy={cy.toFixed(1)}
            r={m.r}
            fill={idx % 2 === 0 ? accentHex : secondaryHex}
            opacity={op * intensity}
          />
        );
      })}
    </g>
  );
}

function ExamSpotlightOverlay({
  scene,
  accentHex,
  secondaryHex,
  clockSec
}: {
  scene: TopicVisualScene;
  accentHex: string;
  secondaryHex: string;
  clockSec: number;
}) {
  const pulse = 0.72 + 0.28 * Math.sin(clockSec * 2.6);
  const ringR = 54 + Math.sin(clockSec * 1.7) * 6;

  return (
    <g>
      {/* Animated caustic rings around center spotlight */}
      <circle cx="320" cy="155" r={ringR} fill="none" stroke={accentHex} strokeOpacity="0.22" strokeWidth="1.5" strokeDasharray="6 6" />
      <circle cx="320" cy="155" r={ringR + 26} fill="none" stroke={secondaryHex} strokeOpacity="0.16" strokeWidth="1.2" />

      {/* Central glassmorphic spotlight plaque */}
      <rect x="70" y="54" width="500" height="205" rx="18" fill="#0F172A" fillOpacity="0.78" stroke={accentHex} strokeOpacity={0.45 * pulse} strokeWidth="1.6" />
      <text x="98" y="88" fill={secondaryHex} fontSize="12" fontWeight="700" fontFamily="IBM Plex Mono">
        EXAM TRAP SPOTLIGHT
      </text>
      <text x="98" y="120" fill="#F8FAFC" fontSize="18" fontWeight="700" fontFamily="Plus Jakarta Sans">
        {scene.title.replace(/^Exam Spotlight:\s*/i, '')}
      </text>
      <foreignObject x="96" y="132" width="448" height="62">
        <p className="text-[13px] leading-relaxed text-slate-200">{scene.caption}</p>
      </foreignObject>
      {scene.equation && (
        <g>
          <rect x="98" y="198" width="444" height="40" rx="10" fill="#1E293B" stroke={secondaryHex} strokeOpacity="0.45" strokeWidth="1" />
          <text x="320" y="223" textAnchor="middle" fill="#FDE047" fontSize="14" fontWeight="700" fontFamily="IBM Plex Mono">
            {scene.equation}
          </text>
        </g>
      )}
    </g>
  );
}

function renderTopicScene(
  moduleId: ModuleId,
  sceneIndex: number,
  scene: TopicVisualScene,
  sceneProgress: number,
  clockSec: number,
  spec: TopicVisualSpec
) {
  if (scene.kind === 'exam-spotlight') {
    return (
      <ExamSpotlightOverlay
        scene={scene}
        accentHex={spec.accentHex}
        secondaryHex={spec.secondaryHex}
        clockSec={clockSec}
      />
    );
  }

  // ==================== TOPIC 1: NATURE OF LIGHT ====================
  if (moduleId === 'm0') {
    if (sceneIndex === 0) {
      // Animated 3D-perspective E perpendicular B wave + photon packets
      const ePath = Array.from({ length: 48 }, (_, i) => {
        const x = 60 + i * 11;
        const y = 160 - Math.sin(i * 0.35 - clockSec * 4) * 58;
        return `${i === 0 ? 'M' : 'L'} ${x} ${y.toFixed(1)}`;
      }).join(' ');
      const bPath = Array.from({ length: 48 }, (_, i) => {
        const x = 60 + i * 11;
        const amp = Math.sin(i * 0.35 - clockSec * 4) * 32;
        const bx = x + amp * 0.65;
        const by = 160 + amp * 0.45;
        return `${i === 0 ? 'M' : 'L'} ${bx.toFixed(1)} ${by.toFixed(1)}`;
      }).join(' ');
      return (
        <g>
          <line x1="50" y1="160" x2="595" y2="160" stroke="#475569" strokeWidth="1.5" strokeDasharray="4 4" />
          <polygon points="595,160 585,155 585,165" fill="#94A3B8" />
          <text x="556" y="148" fill="#CBD5E1" fontSize="11" fontFamily="IBM Plex Mono">c →</text>
          {Array.from({ length: 16 }, (_, k) => {
            const i = k * 3;
            const x = 60 + i * 11;
            const y = 160 - Math.sin(i * 0.35 - clockSec * 4) * 58;
            return <line key={k} x1={x} y1="160" x2={x} y2={y.toFixed(1)} stroke="#FACC15" strokeOpacity="0.45" strokeWidth="1.5" />;
          })}
          <path d={ePath} fill="none" stroke="#FACC15" strokeWidth="3" />
          <path d={bPath} fill="none" stroke="#38BDF8" strokeWidth="2.5" strokeDasharray="5 3" />
          <text x="64" y="54" fill="#FDE047" fontSize="12" fontWeight="700" fontFamily="IBM Plex Mono">
            E-field (vertical oscillation)
          </text>
          <text x="64" y="74" fill="#38BDF8" fontSize="12" fontWeight="700" fontFamily="IBM Plex Mono">
            B-field (perpendicular horizontal)
          </text>
          <text x="64" y="280" fill="#E2E8F0" fontSize="12" fontFamily="DM Sans">
            Photons travel in straight rays at c = f λ₀ = 3.00 × 10⁸ m/s
          </text>
        </g>
      );
    }
    if (sceneIndex === 1) {
      // Live Graph: Photon Energy E (eV) vs Wavelength (400..700 nm)
      const activeNm = 400 + ((Math.sin(sceneProgress * Math.PI * 2 - Math.PI / 2) + 1) / 2) * 300;
      const activeEv = 1239.84 / activeNm;
      const dotX = 90 + ((activeNm - 400) / 300) * 460;
      const dotY = 250 - ((activeEv - 1.5) / 2.0) * 185;
      const curve = Array.from({ length: 61 }, (_, i) => {
        const nm = 400 + i * 5;
        const ev = 1239.84 / nm;
        const x = 90 + ((nm - 400) / 300) * 460;
        const y = 250 - ((ev - 1.5) / 2.0) * 185;
        return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
      }).join(' ');
      const col = spectrumColor(activeNm);
      return (
        <g>
          <line x1="90" y1="55" x2="90" y2="250" stroke="#64748B" strokeWidth="1.5" />
          <line x1="90" y1="250" x2="555" y2="250" stroke="#64748B" strokeWidth="1.5" />
          <text x="48" y="65" fill="#94A3B8" fontSize="11" fontFamily="IBM Plex Mono">3.5 eV</text>
          <text x="48" y="250" fill="#94A3B8" fontSize="11" fontFamily="IBM Plex Mono">1.5 eV</text>
          <text x="90" y="270" fill="#A78BFA" fontSize="11" fontFamily="IBM Plex Mono">400 nm (Violet)</text>
          <text x="465" y="270" fill="#F87171" fontSize="11" fontFamily="IBM Plex Mono">700 nm (Red)</text>
          <path d={curve} fill="none" stroke="#E2E8F0" strokeWidth="2.8" />
          <line x1={dotX} y1={dotY} x2={dotX} y2="250" stroke={col} strokeDasharray="4 3" strokeWidth="1.5" />
          <line x1="90" y1={dotY} x2={dotX} y2={dotY} stroke={col} strokeDasharray="4 3" strokeWidth="1.5" />
          <circle cx={dotX} cy={dotY} r="7" fill={col} stroke="#FFFFFF" strokeWidth="2" />
          <rect x="345" y="60" width="215" height="58" rx="10" fill="#0F172A" fillOpacity="0.86" stroke={col} strokeWidth="1.4" />
          <text x="360" y="83" fill={col} fontSize="12" fontWeight="700" fontFamily="IBM Plex Mono">
            λ₀ = {activeNm.toFixed(0)} nm
          </text>
          <text x="360" y="104" fill="#F8FAFC" fontSize="12" fontFamily="IBM Plex Mono">
            E = {activeEv.toFixed(2)} eV
          </text>
        </g>
      );
    }
    // Scene 2: Huygens wavelets advancing
    const step = (clockSec * 0.45) % 1;
    const xFront = 160 + step * 260;
    const waveletR = 26 + ((clockSec * 38) % 52);
    return (
      <g>
        {[120, 175, 230, 285].map((x) => (
          <line key={x} x1={x} y1="60" x2={x} y2="260" stroke="#38BDF8" strokeOpacity="0.3" strokeWidth="2" />
        ))}
        <line x1={xFront} y1="55" x2={xFront} y2="265" stroke="#38BDF8" strokeWidth="3.5" />
        {[85, 135, 185, 235].map((cy, idx) => (
          <circle key={idx} cx={xFront} cy={cy} r={waveletR} fill="none" stroke="#FDE047" strokeOpacity="0.6" strokeDasharray="4 3" strokeWidth="1.5" />
        ))}
        {[85, 135, 185, 235].map((y, idx) => (
          <g key={idx}>
            <line x1="80" y1={y} x2="545" y2={y} stroke="#F59E0B" strokeWidth="2" />
            <polygon points={`545,${y} 535,${y - 4} 535,${y + 4}`} fill="#F59E0B" />
          </g>
        ))}
        <text x="90" y="42" fill="#38BDF8" fontSize="12" fontWeight="700" fontFamily="IBM Plex Mono">
          Advancing Wave Front + Secondary Wavelets (r = v Δt)
        </text>
        <text x="90" y="292" fill="#FBBF24" fontSize="12" fontFamily="DM Sans">
          Light rays (amber) stay strictly perpendicular (90°) to wave fronts
        </text>
      </g>
    );
  }

  // ==================== TOPIC 2: REFLECTION & REFRACTION ====================
  if (moduleId === 'm1') {
    if (sceneIndex === 0) {
      // Specular vs Diffuse animation
      const pulse = (clockSec * 0.7) % 1;
      const px = 65 + pulse * 115;
      const py = 75 + pulse * 125;
      const rx = 180 + pulse * 115;
      const ry = 200 - pulse * 125;
      return (
        <g>
          <line x1="40" y1="200" x2="290" y2="200" stroke="#38BDF8" strokeWidth="4" />
          <line x1="350" y1="200" x2="600" y2="200" stroke="#94A3B8" strokeWidth="2" strokeDasharray="5 3" />
          <path d="M350 200 Q370 190 390 200 T430 200 T470 200 T510 200 T550 200 T595 200" fill="none" stroke="#94A3B8" strokeWidth="3" />
          {[0, 45, 90].map((dx) => (
            <g key={dx}>
              <line x1={65 + dx} y1="75" x2={155 + dx} y2="200" stroke="#FDE047" strokeWidth="2" />
              <line x1={155 + dx} y1="200" x2={245 + dx} y2="75" stroke="#38BDF8" strokeWidth="2" />
            </g>
          ))}
          <circle cx={px} cy={py} r="4.5" fill="#FDE047" />
          <circle cx={rx} cy={ry} r="4.5" fill="#38BDF8" />
          <text x="85" y="236" fill="#E2E8F0" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans">Specular (Smooth Mirror)</text>
          {[
            [400, 100],
            [465, 82],
            [520, 118],
            [575, 145]
          ].map(([tx, ty], i) => (
            <g key={i}>
              <line x1={380 + i * 45} y1="75" x2={415 + i * 45} y2="198" stroke="#FDE047" strokeWidth="1.8" />
              <line x1={415 + i * 45} y1="198" x2={tx} y2={ty} stroke="#34D399" strokeWidth="1.8" />
            </g>
          ))}
          <text x="392" y="236" fill="#E2E8F0" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans">Diffuse (Rough Surface)</text>
        </g>
      );
    }
    if (sceneIndex === 1) {
      // Live Ray + Snell Angle Curve
      const thetaA = 5 + ((Math.sin(sceneProgress * Math.PI * 2 - Math.PI / 2) + 1) / 2) * 70;
      const radA = (thetaA * Math.PI) / 180;
      const radB = Math.asin(Math.sin(radA) / 1.52);
      const thetaB = (radB * 180) / Math.PI;
      const cx = 175;
      const cy = 160;
      const ix = cx - Math.sin(radA) * 105;
      const iy = cy - Math.cos(radA) * 105;
      const tx = cx + Math.sin(radB) * 105;
      const ty = cy + Math.cos(radB) * 105;

      const snellCurve = Array.from({ length: 16 }, (_, i) => {
        const a = i * 5;
        const b = (Math.asin(Math.sin((a * Math.PI) / 180) / 1.52) * 180) / Math.PI;
        const gx = 370 + (a / 75) * 210;
        const gy = 250 - (b / 75) * 185;
        return `${i === 0 ? 'M' : 'L'} ${gx.toFixed(1)} ${gy.toFixed(1)}`;
      }).join(' ');
      const dotX = 370 + (thetaA / 75) * 210;
      const dotY = 250 - (thetaB / 75) * 185;

      return (
        <g>
          <rect x="30" y="160" width="290" height="115" fill="#0EA5E9" fillOpacity="0.18" />
          <line x1="30" y1="160" x2="320" y2="160" stroke="#38BDF8" strokeWidth="2" />
          <line x1={cx} y1="45" x2={cx} y2="275" stroke="#94A3B8" strokeDasharray="4 4" strokeWidth="1.2" />
          <line x1={ix} y1={iy} x2={cx} y2={cy} stroke="#FACC15" strokeWidth="3" />
          <line x1={cx} y1={cy} x2={tx} y2={ty} stroke="#34D399" strokeWidth="3" />
          <text x="42" y="58" fill="#FDE047" fontSize="11" fontFamily="IBM Plex Mono">Air (n=1.00) θ_a={thetaA.toFixed(1)}°</text>
          <text x="42" y="262" fill="#34D399" fontSize="11" fontFamily="IBM Plex Mono">Glass (1.52) θ_b={thetaB.toFixed(1)}°</text>

          {/* Snell plot */}
          <line x1="370" y1="60" x2="370" y2="250" stroke="#64748B" strokeWidth="1.5" />
          <line x1="370" y1="250" x2="590" y2="250" stroke="#64748B" strokeWidth="1.5" />
          <line x1="370" y1="250" x2="580" y2="65" stroke="#475569" strokeDasharray="3 3" strokeWidth="1.2" />
          <path d={snellCurve} fill="none" stroke="#34D399" strokeWidth="2.8" />
          <circle cx={dotX} cy={dotY} r="6" fill="#FACC15" stroke="#FFFFFF" strokeWidth="1.8" />
          <text x="415" y="48" fill="#CBD5E1" fontSize="11" fontFamily="IBM Plex Mono">θ_b vs θ_a (Glass n=1.52)</text>
          <text x="435" y="272" fill="#94A3B8" fontSize="11" fontFamily="IBM Plex Mono">θ_a (0° → 75°)</text>
        </g>
      );
    }
    // Scene 2: Prism dispersion + Apparent depth
    const shimmer = 0.7 + 0.3 * Math.sin(clockSec * 2.5);
    return (
      <g>
        <polygon points="150,70 65,240 235,240" fill="#38BDF8" fillOpacity="0.18" stroke="#7DD3FC" strokeWidth="2.2" />
        <line x1="30" y1="165" x2="108" y2="155" stroke="#FFFFFF" strokeWidth="4" />
        {[
          { y2: 146, col: '#EF4444' },
          { y2: 162, col: '#F59E0B' },
          { y2: 178, col: '#10B981' },
          { y2: 194, col: '#3B82F6' },
          { y2: 210, col: '#8B5CF6' }
        ].map((r, i) => (
          <g key={i}>
            <line x1="108" y1="155" x2="195" y2={155 + i * 7} stroke={r.col} strokeWidth="2" opacity={shimmer} />
            <line x1="195" y1={155 + i * 7} x2="310" y2={r.y2} stroke={r.col} strokeWidth="2.6" opacity={shimmer} />
          </g>
        ))}
        <text x="85" y="268" fill="#E2E8F0" fontSize="11" fontFamily="IBM Plex Mono">Violet bends MOST (n_v &gt; n_r)</text>

        {/* Apparent depth on right */}
        <rect x="360" y="135" width="235" height="125" fill="#0EA5E9" fillOpacity="0.2" stroke="#38BDF8" strokeWidth="1.5" />
        <circle cx="478" cy="236" r="10" fill="#F59E0B" />
        <circle cx="478" cy="206" r="10" fill="#FDE047" fillOpacity="0.35" stroke="#FDE047" strokeDasharray="3 2" strokeWidth="1.8" />
        <line x1="478" y1="236" x2="515" y2="135" stroke="#F59E0B" strokeWidth="2" />
        <line x1="515" y1="135" x2="545" y2="75" stroke="#FDE047" strokeWidth="2.2" />
        <line x1="478" y1="206" x2="515" y2="135" stroke="#FDE047" strokeDasharray="4 3" strokeWidth="1.5" />
        <text x="380" y="96" fill="#CBD5E1" fontSize="11" fontFamily="IBM Plex Mono">Apparent h′ = h (n_b / n_a)</text>
        <text x="372" y="210" fill="#FDE047" fontSize="10" fontFamily="IBM Plex Mono">Virtual coin (shallower)</text>
      </g>
    );
  }

  // ==================== TOPIC 3: TOTAL INTERNAL REFLECTION ====================
  if (moduleId === 'm2') {
    if (sceneIndex === 0) {
      // Optical fiber pulse
      const pulse = (clockSec * 0.45) % 1;
      const bouncePts = [
        [60, 160],
        [150, 110],
        [270, 210],
        [390, 110],
        [510, 210],
        [590, 155]
      ];
      const segIdx = Math.min(4, Math.floor(pulse * 5));
      const localT = pulse * 5 - segIdx;
      const px = bouncePts[segIdx][0] + (bouncePts[segIdx + 1][0] - bouncePts[segIdx][0]) * localT;
      const py = bouncePts[segIdx][1] + (bouncePts[segIdx + 1][1] - bouncePts[segIdx][1]) * localT;
      return (
        <g>
          <rect x="60" y="92" width="525" height="136" rx="14" fill="#0F172A" stroke="#334155" strokeWidth="2" />
          <rect x="60" y="108" width="525" height="104" fill="#0284C7" fillOpacity="0.22" stroke="#38BDF8" strokeWidth="2" />
          <polyline
            points={bouncePts.map((p) => p.join(',')).join(' ')}
            fill="none"
            stroke="#F59E0B"
            strokeWidth="2.8"
          />
          <circle cx={px} cy={py} r="7" fill="#FDE047" />
          <text x="72" y="80" fill="#94A3B8" fontSize="11" fontFamily="IBM Plex Mono">Lower-index cladding (n_b)</text>
          <text x="72" y="254" fill="#38BDF8" fontSize="12" fontWeight="700" fontFamily="IBM Plex Mono">
            High-index glass core (n_a &gt; n_b): 100% reflection every bounce
          </text>
        </g>
      );
    }
    if (sceneIndex === 1) {
      // Live Threshold Sweep past critical angle 41.1 deg
      const thetaI = 20 + ((Math.sin(sceneProgress * Math.PI * 2 - Math.PI / 2) + 1) / 2) * 42;
      const crit = 41.14;
      const isTir = thetaI > crit;
      const radI = (thetaI * Math.PI) / 180;
      const cx = 240;
      const cy = 155;
      const ix = cx - Math.sin(radI) * 115;
      const iy = cy + Math.cos(radI) * 115;
      const rx = cx + Math.sin(radI) * 115;
      const ry = cy + Math.cos(radI) * 115;
      const sinR = Math.min(1, 1.52 * Math.sin(radI));
      const radR = Math.asin(sinR);
      const tx = cx + Math.sin(radR) * 115;
      const ty = cy - Math.cos(radR) * 115;

      return (
        <g>
          <rect x="30" y="155" width="420" height="130" fill="#0EA5E9" fillOpacity="0.22" />
          <line x1="30" y1="155" x2="450" y2="155" stroke="#38BDF8" strokeWidth="2.5" />
          <line x1={cx} y1="40" x2={cx} y2="285" stroke="#94A3B8" strokeDasharray="4 4" strokeWidth="1.2" />
          <line x1={ix} y1={iy} x2={cx} y2={cy} stroke="#FACC15" strokeWidth="3.2" />
          {!isTir ? (
            <>
              <line x1={cx} y1={cy} x2={tx} y2={ty} stroke="#34D399" strokeWidth="3" />
              <line x1={cx} y1={cy} x2={rx} y2={ry} stroke="#F59E0B" strokeOpacity="0.3" strokeWidth="1.8" />
            </>
          ) : (
            <line x1={cx} y1={cy} x2={rx} y2={ry} stroke="#F97316" strokeWidth="3.8" />
          )}
          <rect x="468" y="65" width="146" height="145" rx="12" fill="#0F172A" fillOpacity="0.9" stroke={isTir ? '#F97316' : '#34D399'} strokeWidth="1.8" />
          <text x="482" y="95" fill="#CBD5E1" fontSize="11" fontFamily="IBM Plex Mono">θ_i = {thetaI.toFixed(1)}°</text>
          <text x="482" y="118" fill="#38BDF8" fontSize="11" fontFamily="IBM Plex Mono">θ_crit = 41.1°</text>
          <text x="482" y="152" fill={isTir ? '#FB923C' : '#34D399'} fontSize="13" fontWeight="700" fontFamily="Plus Jakarta Sans">
            {isTir ? '100% TIR!' : 'Refracting'}
          </text>
          <text x="482" y="176" fill="#94A3B8" fontSize="10" fontFamily="DM Sans">
            {isTir ? 'No transmitted beam' : 'Escapes into air'}
          </text>
        </g>
      );
    }
    // Scene 2: Primary vs Secondary Rainbows
    const shimmer = 0.65 + 0.35 * Math.sin(clockSec * 2.5);
    return (
      <g>
        <circle cx="170" cy="155" r="78" fill="#0EA5E9" fillOpacity="0.18" stroke="#7DD3FC" strokeWidth="2.2" />
        <line x1="35" y1="115" x2="102" y2="115" stroke="#FFFFFF" strokeWidth="3.5" />
        <polyline points="102,115 245,148 118,212" fill="none" stroke="#EF4444" strokeWidth="2.4" opacity={shimmer} />
        <line x1="118" y1="212" x2="45" y2="246" stroke="#EF4444" strokeWidth="2.6" />
        <line x1="118" y1="212" x2="52" y2="225" stroke="#8B5CF6" strokeWidth="2.4" />
        <text x="72" y="276" fill="#FDE047" fontSize="11" fontFamily="IBM Plex Mono">Primary (~42°): 1 bounce · Red outside</text>

        <circle cx="465" cy="155" r="78" fill="#0EA5E9" fillOpacity="0.18" stroke="#7DD3FC" strokeWidth="2.2" />
        <line x1="330" y1="205" x2="402" y2="205" stroke="#FFFFFF" strokeWidth="3.5" />
        <polyline points="402,205 538,185 520,102 396,120" fill="none" stroke="#A78BFA" strokeWidth="2.2" opacity={shimmer} />
        <line x1="396" y1="120" x2="342" y2="85" stroke="#8B5CF6" strokeWidth="2.6" />
        <line x1="396" y1="120" x2="348" y2="105" stroke="#EF4444" strokeWidth="2.4" />
        <text x="366" y="276" fill="#A78BFA" fontSize="11" fontFamily="IBM Plex Mono">Secondary (~53°): 2 bounces · Violet outside</text>
      </g>
    );
  }

  // ==================== TOPIC 4: POLARIZATION & SCATTERING ====================
  if (moduleId === 'm3') {
    if (sceneIndex === 0) {
      // Unpolarized -> Vertical Polarizer (I0/2)
      const wave = Array.from({ length: 30 }, (_, i) => {
        const x = 250 + i * 11;
        const y = 160 - Math.sin(i * 0.45 - clockSec * 4.5) * 44;
        return `${i === 0 ? 'M' : 'L'} ${x} ${y.toFixed(1)}`;
      }).join(' ');
      return (
        <g>
          {/* Unpolarized star */}
          {[0, 45, 90, 135].map((deg) => (
            <g key={deg} transform={`rotate(${deg + clockSec * 12} 115 160)`}>
              <line x1="72" y1="160" x2="158" y2="160" stroke="#FDE047" strokeWidth="2.4" />
            </g>
          ))}
          <text x="65" y="242" fill="#FDE047" fontSize="11" fontFamily="IBM Plex Mono">Unpolarized I₀</text>
          {/* Polarizer sheet */}
          <rect x="215" y="75" width="22" height="170" rx="6" fill="#38BDF8" fillOpacity="0.25" stroke="#38BDF8" strokeWidth="2" />
          <line x1="226" y1="88" x2="226" y2="232" stroke="#BAE6FD" strokeWidth="2" strokeDasharray="6 4" />
          <path d={wave} fill="none" stroke="#A78BFA" strokeWidth="3" />
          <text x="315" y="242" fill="#A78BFA" fontSize="12" fontWeight="700" fontFamily="IBM Plex Mono">
            Linearly Polarized: I₁ = I₀ / 2
          </text>
        </g>
      );
    }
    if (sceneIndex === 1) {
      // Live Malus cos^2(phi) plot
      const phi = (sceneProgress * 180) % 180;
      const rad = (phi * Math.PI) / 180;
      const ratio = Math.cos(rad) ** 2;
      const curve = Array.from({ length: 61 }, (_, i) => {
        const a = i * 3;
        const yVal = Math.cos((a * Math.PI) / 180) ** 2;
        const x = 230 + (a / 180) * 355;
        const y = 248 - yVal * 175;
        return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
      }).join(' ');
      const dotX = 230 + (phi / 180) * 355;
      const dotY = 248 - ratio * 175;

      return (
        <g>
          {/* Rotating analyzer dial */}
          <circle cx="115" cy="155" r="58" fill="#1E293B" stroke="#38BDF8" strokeWidth="2" />
          <line x1="115" y1="108" x2="115" y2="202" stroke="#475569" strokeWidth="1.5" strokeDasharray="3 3" />
          <g transform={`rotate(${phi.toFixed(1)} 115 155)`}>
            <line x1="115" y1="104" x2="115" y2="206" stroke="#A78BFA" strokeWidth="4" />
          </g>
          <text x="64" y="242" fill="#CBD5E1" fontSize="11" fontFamily="IBM Plex Mono">φ = {phi.toFixed(0)}° · I/Imax = {(ratio * 100).toFixed(0)}%</text>

          <line x1="230" y1="65" x2="230" y2="248" stroke="#64748B" strokeWidth="1.5" />
          <line x1="230" y1="248" x2="590" y2="248" stroke="#64748B" strokeWidth="1.5" />
          <path d={curve} fill="none" stroke="#A78BFA" strokeWidth="3" />
          <circle cx={dotX} cy={dotY} r="6.5" fill="#FDE047" stroke="#FFFFFF" strokeWidth="2" />
          <text x="235" y="268" fill="#94A3B8" fontSize="11" fontFamily="IBM Plex Mono">0°</text>
          <text x="396" y="268" fill="#F87171" fontSize="11" fontFamily="IBM Plex Mono">90° (0%)</text>
          <text x="562" y="268" fill="#94A3B8" fontSize="11" fontFamily="IBM Plex Mono">180°</text>
        </g>
      );
    }
    // Scene 2: 3-polarizer stack + Brewster 90 deg
    return (
      <g>
        <text x="42" y="54" fill="#FDE047" fontSize="12" fontWeight="700" fontFamily="IBM Plex Mono">3-Polarizer Paradox (0° → 45° → 90°)</text>
        {[
          { x: 95, deg: '0°', val: '50%' },
          { x: 185, deg: '45°', val: '25%' },
          { x: 275, deg: '90°', val: '12.5%' }
        ].map((p, i) => (
          <g key={i}>
            <rect x={p.x} y="82" width="18" height="120" rx="4" fill="#A78BFA" fillOpacity="0.28" stroke="#A78BFA" strokeWidth="1.8" />
            <text x={p.x - 4} y="222" fill="#CBD5E1" fontSize="11" fontFamily="IBM Plex Mono">{p.deg}</text>
            <text x={p.x - 6} y="242" fill="#34D399" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono">{p.val}</text>
          </g>
        ))}
        <line x1="35" y1="142" x2="325" y2="142" stroke="#FACC15" strokeWidth="2.5" strokeOpacity={0.6 + 0.3 * Math.sin(clockSec * 3)} />

        {/* Brewster right half */}
        <rect x="360" y="168" width="245" height="90" fill="#0EA5E9" fillOpacity="0.22" stroke="#38BDF8" strokeWidth="1.5" />
        <line x1="482" y1="75" x2="482" y2="258" stroke="#94A3B8" strokeDasharray="3 3" strokeWidth="1.2" />
        <line x1="395" y1="95" x2="482" y2="168" stroke="#FFFFFF" strokeWidth="2.5" />
        <line x1="482" y1="168" x2="572" y2="95" stroke="#FACC15" strokeWidth="2.8" />
        <line x1="482" y1="168" x2="532" y2="240" stroke="#34D399" strokeWidth="2.5" />
        <text x="515" y="160" fill="#FDE047" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono">90°</text>
        <text x="380" y="54" fill="#38BDF8" fontSize="12" fontWeight="700" fontFamily="IBM Plex Mono">Brewster: θ_p + θ_b = 90°</text>
      </g>
    );
  }

  // ==================== TOPIC 5: SPHERICAL MIRRORS ====================
  if (moduleId === 'm4') {
    if (sceneIndex === 0) {
      const f = 140;
      const vx = 475;
      const pulse = (clockSec * 0.55) % 1;
      return (
        <g>
          <line x1="40" y1="160" x2="590" y2="160" stroke="#64748B" strokeDasharray="4 4" strokeWidth="1.4" />
          <path d={`M ${vx - 18} 60 Q ${vx + 18} 160 ${vx - 18} 260`} fill="none" stroke="#38BDF8" strokeWidth="4" />
          <circle cx={vx - f} cy="160" r="4.5" fill="#FDE047" />
          <text x={vx - f - 4} y="182" fill="#FDE047" fontSize="12" fontFamily="IBM Plex Mono">F</text>
          <circle cx={vx - 2 * f} cy="160" r="4.5" fill="#34D399" />
          <text x={vx - 2 * f - 4} y="182" fill="#34D399" fontSize="12" fontFamily="IBM Plex Mono">C</text>
          {[95, 125, 195, 225].map((y, i) => (
            <g key={i}>
              <line x1="70" y1={y} x2={vx} y2={y} stroke="#F59E0B" strokeOpacity="0.6" strokeWidth="2" />
              <line x1={vx} y1={y} x2={vx - f} y2="160" stroke="#FDE047" strokeWidth="2" />
              <circle cx={70 + pulse * (vx - 70)} cy={y} r="3.5" fill="#FDE047" />
            </g>
          ))}
          <text x="65" y="45" fill="#E2E8F0" fontSize="12" fontFamily="IBM Plex Mono">Concave Mirror: Parallel incoming rays converge at F (+ front)</text>
        </g>
      );
    }
    if (sceneIndex === 1) {
      // Live Object Sweep across 2f and f
      const f = 110;
      const vx = 445;
      const objS = 275 - ((Math.sin(sceneProgress * Math.PI * 2 - Math.PI / 2) + 1) / 2) * 215; // 275 -> 60 -> 275
      const ox = vx - objS;
      const imgS = Math.abs(objS - f) < 3 ? 9999 : (f * objS) / (objS - f);
      const m = -imgS / objS;
      const ix = vx - imgS;
      const iy = 165 - Math.max(-90, Math.min(90, 48 * m));
      return (
        <g>
          <line x1="30" y1="165" x2="600" y2="165" stroke="#64748B" strokeDasharray="4 4" strokeWidth="1.2" />
          <path d={`M ${vx - 14} 55 Q ${vx + 16} 165 ${vx - 14} 275`} fill="none" stroke="#38BDF8" strokeWidth="4" />
          <circle cx={vx - f} cy="165" r="4" fill="#FDE047" />
          <text x={vx - f - 4} y="185" fill="#FDE047" fontSize="11" fontFamily="IBM Plex Mono">F</text>
          <circle cx={vx - 2 * f} cy="165" r="4" fill="#34D399" />
          <text x={vx - 2 * f - 4} y="185" fill="#34D399" fontSize="11" fontFamily="IBM Plex Mono">C</text>

          {/* Object arrow */}
          <line x1={ox} y1="165" x2={ox} y2="117" stroke="#38BDF8" strokeWidth="3.5" />
          <polygon points={`${ox},117 ${ox - 5},126 ${ox + 5},126`} fill="#38BDF8" />
          {/* Parallel & Central ray */}
          <line x1={ox} y1="117" x2={vx} y2="117" stroke="#FACC15" strokeWidth="2" />
          <line x1={vx} y1="117" x2={Math.max(40, Math.min(585, ix))} y2={iy} stroke="#FACC15" strokeWidth="2" strokeDasharray={imgS < 0 ? '4 3' : undefined} />
          <line x1={ox} y1="117" x2={vx} y2="165" stroke="#A78BFA" strokeWidth="1.8" />
          {ix >= 35 && ix <= 595 && (
            <line x1={ix} y1="165" x2={ix} y2={iy} stroke={imgS > 0 ? '#10B981' : '#FB7185'} strokeWidth="3.5" strokeDasharray={imgS < 0 ? '4 3' : undefined} />
          )}
          <text x="45" y="42" fill="#E2E8F0" fontSize="12" fontFamily="IBM Plex Mono">
            s = {objS.toFixed(0)} · f = {f} · {imgS > 0 ? `Real (s′=${imgS.toFixed(0)})` : 'Virtual behind mirror (s′ < 0)'}
          </text>
        </g>
      );
    }
    // Scene 2: Convex mirror always virtual diminished
    const vx = 400;
    const fAbs = 95;
    return (
      <g>
        <line x1="40" y1="165" x2="590" y2="165" stroke="#64748B" strokeDasharray="4 4" strokeWidth="1.2" />
        <path d={`M ${vx + 14} 65 Q ${vx - 14} 165 ${vx + 14} 265`} fill="none" stroke="#38BDF8" strokeWidth="4" />
        <line x1="160" y1="165" x2="160" y2="95" stroke="#38BDF8" strokeWidth="3.5" />
        <line x1="160" y1="95" x2={vx} y2="95" stroke="#FACC15" strokeWidth="2.2" />
        <line x1={vx} y1="95" x2="255" y2="35" stroke="#FACC15" strokeWidth="2.2" />
        <line x1={vx} y1="95" x2={vx + fAbs} y2="165" stroke="#FACC15" strokeDasharray="4 3" strokeWidth="1.6" />
        <line x1="160" y1="95" x2={vx + fAbs} y2="165" stroke="#34D399" strokeOpacity="0.6" strokeWidth="1.6" />
        <line x1="464" y1="165" x2="464" y2="144" stroke="#FB7185" strokeWidth="3.5" strokeDasharray="3 2" />
        <circle cx={vx + fAbs} cy="165" r="4" fill="#FDE047" />
        <text x={vx + fAbs - 4} y="185" fill="#FDE047" fontSize="11" fontFamily="IBM Plex Mono">F (-)</text>
        <text x="65" y="42" fill="#FB7185" fontSize="12" fontWeight="700" fontFamily="IBM Plex Mono">
          Convex Mirror (f &lt; 0): ALWAYS Virtual, Upright, Diminished
        </text>
      </g>
    );
  }

  // ==================== TOPIC 6: REFRACTING SURFACES ====================
  if (moduleId === 'm5') {
    if (sceneIndex === 0) {
      return (
        <g>
          <text x="48" y="52" fill="#38BDF8" fontSize="13" fontWeight="700" fontFamily="Plus Jakarta Sans">Mirror (Reflection)</text>
          <path d="M 250 75 Q 272 160 250 245" fill="none" stroke="#38BDF8" strokeWidth="3.5" />
          <line x1="80" y1="160" x2="285" y2="160" stroke="#64748B" strokeDasharray="3 3" />
          <text x="105" y="136" fill="#34D399" fontSize="12" fontFamily="IBM Plex Mono">s′ &gt; 0 FRONT (+)</text>

          <line x1="315" y1="45" x2="315" y2="275" stroke="#334155" strokeWidth="1.5" />

          <text x="355" y="52" fill="#34D399" fontSize="13" fontWeight="700" fontFamily="Plus Jakarta Sans">Refracting Interface</text>
          <path d="M 415 75 Q 392 160 415 245 L 595 245 L 595 75 Z" fill="#10B981" fillOpacity="0.18" stroke="#34D399" strokeWidth="2.5" />
          <line x1="345" y1="160" x2="595" y2="160" stroke="#64748B" strokeDasharray="3 3" />
          <text x="445" y="136" fill="#34D399" fontSize="12" fontFamily="IBM Plex Mono">s′, R &gt; 0 BACK (+)</text>
          <text x="355" y="274" fill="#E2E8F0" fontSize="12" fontFamily="DM Sans">Real outgoing space flips behind the glass boundary!</text>
        </g>
      );
    }
    if (sceneIndex === 1) {
      // Live curved glass interface convergence sweep
      const s = 135 + Math.sin(sceneProgress * Math.PI * 2) * 55;
      const vx = 285;
      const ox = vx - s;
      const na = 1.0;
      const nb = 1.52;
      const R = 75;
      const rhs = (nb - na) / R;
      const sPrime = nb / (rhs - na / s);
      const ix = vx + Math.min(280, Math.max(40, sPrime));
      return (
        <g>
          <path d={`M ${vx + 12} 55 Q ${vx - 26} 165 ${vx + 12} 275 L 605 275 L 605 55 Z`} fill="#10B981" fillOpacity="0.18" stroke="#34D399" strokeWidth="2.4" />
          <line x1="30" y1="165" x2="605" y2="165" stroke="#64748B" strokeDasharray="4 4" />
          <circle cx={ox} cy="165" r="6" fill="#FDE047" />
          <circle cx={vx + R} cy="165" r="4.5" fill="#38BDF8" />
          <text x={vx + R - 5} y="185" fill="#38BDF8" fontSize="11" fontFamily="IBM Plex Mono">C (R&gt;0)</text>
          {[-42, -20, 20, 42].map((dy, i) => (
            <g key={i}>
              <line x1={ox} y1="165" x2={vx} y2={165 + dy} stroke="#FACC15" strokeWidth="2" />
              <line x1={vx} y1={165 + dy} x2={ix} y2="165" stroke="#34D399" strokeWidth="2.2" />
            </g>
          ))}
          <circle cx={ix} cy="165" r="6" fill="#34D399" stroke="#FFFFFF" strokeWidth="1.5" />
          <text x="45" y="42" fill="#E2E8F0" fontSize="12" fontFamily="IBM Plex Mono">
            Air (1.00) → Glass (1.52) · s={s.toFixed(0)} · s′={sPrime.toFixed(0)} (real inside glass)
          </text>
        </g>
      );
    }
    // Scene 2: Embedded Glass Rod R < 0 exiting left hemispherical end
    return (
      <g>
        <path d="M 225 85 Q 165 160 225 235 L 545 235 L 545 85 Z" fill="#0EA5E9" fillOpacity="0.18" stroke="#38BDF8" strokeWidth="2.5" />
        <line x1="40" y1="160" x2="580" y2="160" stroke="#64748B" strokeDasharray="4 4" />
        <line x1="290" y1="160" x2="290" y2="112" stroke="#FACC15" strokeWidth="3.5" />
        <circle cx="315" cy="160" r="4.5" fill="#F97316" />
        <text x="305" y="182" fill="#F97316" fontSize="11" fontFamily="IBM Plex Mono">C (inside → R &lt; 0!)</text>
        <line x1="290" y1="112" x2="180" y2="118" stroke="#FACC15" strokeWidth="2" />
        <line x1="180" y1="118" x2="55" y2="104" stroke="#34D399" strokeWidth="2.2" />
        <line x1="180" y1="118" x2="262" y2="127" stroke="#FB7185" strokeDasharray="4 3" strokeWidth="1.6" />
        <text x="68" y="54" fill="#FDE047" fontSize="12" fontWeight="700" fontFamily="IBM Plex Mono">
          Viewing OUT through hemispherical tip: C sits on incoming side ⇒ R &lt; 0
        </text>
      </g>
    );
  }

  // ==================== TOPIC 7: THIN LENSES ====================
  if (moduleId === 'm6') {
    if (sceneIndex === 0) {
      const pulse = (clockSec * 0.6) % 1;
      return (
        <g>
          {/* Converging */}
          <path d="M 165 65 Q 192 155 165 245 Q 138 155 165 65 Z" fill="#38BDF8" fillOpacity="0.25" stroke="#38BDF8" strokeWidth="2.2" />
          <line x1="35" y1="155" x2="295" y2="155" stroke="#64748B" strokeDasharray="3 3" />
          {[100, 130, 180, 210].map((y, i) => (
            <g key={i}>
              <line x1="45" y1={y} x2="165" y2={y} stroke="#FACC15" strokeWidth="2" />
              <line x1="165" y1={y} x2="275" y2={155 + (155 - y) * 0.28} stroke="#FACC15" strokeWidth="2" />
              <circle cx={45 + pulse * 120} cy={y} r="3.5" fill="#FFFFFF" />
            </g>
          ))}
          <circle cx="250" cy="155" r="4.5" fill="#FDE047" />
          <text x="105" y="272" fill="#38BDF8" fontSize="12" fontWeight="700" fontFamily="IBM Plex Mono">Converging (f &gt; 0)</text>

          {/* Diverging */}
          <path d="M 445 65 Q 465 155 445 245 L 485 245 Q 465 155 485 65 Z" fill="#A78BFA" fillOpacity="0.25" stroke="#A78BFA" strokeWidth="2.2" />
          <line x1="335" y1="155" x2="595" y2="155" stroke="#64748B" strokeDasharray="3 3" />
          {[100, 130, 180, 210].map((y, i) => (
            <g key={i}>
              <line x1="345" y1={y} x2="465" y2={y} stroke="#34D399" strokeWidth="2" />
              <line x1="465" y1={y} x2="585" y2={y + (y - 155) * 1.4} stroke="#34D399" strokeWidth="2" />
              <line x1="380" y1="155" x2="465" y2={y} stroke="#34D399" strokeDasharray="3 3" strokeOpacity="0.6" strokeWidth="1.3" />
            </g>
          ))}
          <circle cx="380" cy="155" r="4.5" fill="#FDE047" />
          <text x="415" y="272" fill="#A78BFA" fontSize="12" fontWeight="700" fontFamily="IBM Plex Mono">Diverging (f &lt; 0)</text>
        </g>
      );
    }
    if (sceneIndex === 1) {
      // Live Converging Lens Sweep across 2f & F1
      const f = 95;
      const lx = 310;
      const s = 240 - ((Math.sin(sceneProgress * Math.PI * 2 - Math.PI / 2) + 1) / 2) * 195; // 240 -> 45
      const ox = lx - s;
      const sPrime = Math.abs(s - f) < 3 ? 9999 : (f * s) / (s - f);
      const m = -sPrime / s;
      const ix = lx + sPrime;
      const iy = 165 - Math.max(-85, Math.min(85, 45 * m));
      return (
        <g>
          <line x1="25" y1="165" x2="615" y2="165" stroke="#64748B" strokeDasharray="4 4" />
          <path d={`M ${lx} 55 Q ${lx + 22} 165 ${lx} 275 Q ${lx - 22} 165 ${lx} 55 Z`} fill="#38BDF8" fillOpacity="0.22" stroke="#38BDF8" strokeWidth="2.4" />
          <circle cx={lx - f} cy="165" r="4" fill="#FDE047" />
          <text x={lx - f - 6} y="185" fill="#FDE047" fontSize="11" fontFamily="IBM Plex Mono">F₁</text>
          <circle cx={lx + f} cy="165" r="4" fill="#FDE047" />
          <text x={lx + f - 6} y="185" fill="#FDE047" fontSize="11" fontFamily="IBM Plex Mono">F₂</text>
          <line x1={ox} y1="165" x2={ox} y2="120" stroke="#38BDF8" strokeWidth="3.5" />
          <line x1={ox} y1="120" x2={lx} y2="120" stroke="#FACC15" strokeWidth="2" />
          <line x1={lx} y1="120" x2={Math.max(40, Math.min(600, ix))} y2={iy} stroke="#FACC15" strokeWidth="2" strokeDasharray={sPrime < 0 ? '4 3' : undefined} />
          <line x1={ox} y1="120" x2={Math.max(40, Math.min(600, ix))} y2={iy} stroke="#A78BFA" strokeWidth="1.8" />
          {ix >= 35 && ix <= 605 && (
            <line x1={ix} y1="165" x2={ix} y2={iy} stroke={sPrime > 0 ? '#10B981' : '#FB7185'} strokeWidth="3.5" strokeDasharray={sPrime < 0 ? '4 3' : undefined} />
          )}
          <text x="45" y="42" fill="#E2E8F0" fontSize="12" fontFamily="IBM Plex Mono">
            s = {s.toFixed(0)} · f = {f} · {sPrime > 0 ? `Real Outgoing (s′=${sPrime.toFixed(0)})` : 'Virtual Magnifier (s′ < 0)'}
          </text>
        </g>
      );
    }
    // Scene 2: Lensmaker curvature signs R1 > 0, R2 < 0
    return (
      <g>
        <path d="M 305 60 Q 350 160 305 260 Q 260 160 305 60 Z" fill="#38BDF8" fillOpacity="0.25" stroke="#38BDF8" strokeWidth="2.5" />
        <line x1="40" y1="160" x2="590" y2="160" stroke="#64748B" strokeDasharray="4 4" />
        <circle cx="430" cy="160" r="6" fill="#34D399" />
        <path d="M 320 90 A 135 135 0 0 1 320 230" fill="none" stroke="#34D399" strokeDasharray="4 4" strokeWidth="1.5" />
        <text x="392" y="188" fill="#34D399" fontSize="12" fontWeight="700" fontFamily="IBM Plex Mono">C₁ outgoing ⇒ R₁ &gt; 0</text>
        <circle cx="180" cy="160" r="6" fill="#FB7185" />
        <path d="M 290 90 A 135 135 0 0 0 290 230" fill="none" stroke="#FB7185" strokeDasharray="4 4" strokeWidth="1.5" />
        <text x="86" y="188" fill="#FB7185" fontSize="12" fontWeight="700" fontFamily="IBM Plex Mono">C₂ incoming ⇒ R₂ &lt; 0</text>
        <text x="155" y="42" fill="#FDE047" fontSize="12" fontWeight="700" fontFamily="IBM Plex Mono">
          Bi-Convex Lens: 1/f = (n − 1)(1/R₁ − 1/R₂) &gt; 0
        </text>
      </g>
    );
  }

  // ==================== TOPIC 8: MULTI-LENS & VISION ====================
  if (sceneIndex === 0) {
    const packetX = 75 + ((clockSec * 145) % 490);
    return (
      <g>
        <line x1="40" y1="160" x2="595" y2="160" stroke="#64748B" strokeDasharray="4 4" />
        <path d="M 190 65 Q 208 160 190 255 Q 172 160 190 65 Z" fill="#38BDF8" fillOpacity="0.24" stroke="#38BDF8" strokeWidth="2.2" />
        <path d="M 415 65 Q 433 160 415 255 Q 397 160 415 65 Z" fill="#A78BFA" fillOpacity="0.24" stroke="#A78BFA" strokeWidth="2.2" />
        <line x1="80" y1="160" x2="80" y2="112" stroke="#FDE047" strokeWidth="3.2" />
        <line x1="80" y1="112" x2="190" y2="112" stroke="#FACC15" strokeWidth="2" />
        <line x1="190" y1="112" x2="310" y2="205" stroke="#FACC15" strokeWidth="2" />
        <line x1="310" y1="205" x2="415" y2="232" stroke="#34D399" strokeWidth="2" />
        <line x1="415" y1="232" x2="545" y2="128" stroke="#34D399" strokeWidth="2" />
        <line x1="310" y1="160" x2="310" y2="205" stroke="#FB923C" strokeWidth="3" />
        <text x="292" y="148" fill="#FB923C" fontSize="11" fontFamily="IBM Plex Mono">Image 1</text>
        <line x1="545" y1="160" x2="545" y2="128" stroke="#34D399" strokeWidth="3.5" />
        <text x="515" y="118" fill="#34D399" fontSize="11" fontFamily="IBM Plex Mono">Final Image 2</text>
        <circle cx={packetX} cy="160" r="5" fill="#FDE047" />
        <text x="260" y="282" fill="#CBD5E1" fontSize="12" fontFamily="IBM Plex Mono">Transfer Step: s₂ = d − s₁′</text>
      </g>
    );
  }
  if (sceneIndex === 1) {
    // Live slide showing virtual object condition (s1' > d => s2 < 0)
    const d = 190 - ((Math.sin(sceneProgress * Math.PI * 2 - Math.PI / 2) + 1) / 2) * 115; // 190 -> 75
    const s1p = 150;
    const isVirtualObj = s1p > d;
    const l1 = 165;
    const l2 = l1 + d;
    return (
      <g>
        <line x1="40" y1="160" x2="590" y2="160" stroke="#64748B" strokeDasharray="4 4" />
        <path d={`M ${l1} 65 Q ${l1 + 16} 160 ${l1} 255 Q ${l1 - 16} 160 ${l1} 65 Z`} fill="#38BDF8" fillOpacity="0.22" stroke="#38BDF8" strokeWidth="2.2" />
        <path d={`M ${l2} 65 Q ${l2 + 16} 160 ${l2} 255 Q ${l2 - 16} 160 ${l2} 65 Z`} fill="#A78BFA" fillOpacity="0.22" stroke="#A78BFA" strokeWidth="2.2" />
        <line x1="75" y1="120" x2={l1} y2="120" stroke="#FACC15" strokeWidth="2" />
        <line x1={l1} y1="120" x2={l1 + s1p} y2="198" stroke="#FACC15" strokeWidth="2" strokeDasharray={isVirtualObj ? '4 3' : undefined} />
        <circle cx={l1 + s1p} cy="198" r="5" fill={isVirtualObj ? '#FB7185' : '#34D399'} />
        <text x="50" y="42" fill={isVirtualObj ? '#FB7185' : '#34D399'} fontSize="12" fontWeight="700" fontFamily="IBM Plex Mono">
          d = {d.toFixed(0)} · s₁′ = {s1p} ⇒ s₂ = {(d - s1p).toFixed(0)} {isVirtualObj ? '(VIRTUAL OBJECT < 0!)' : '(Real Object > 0)'}
        </text>
      </g>
    );
  }
  // Scene 2: Eye correction Myopia vs Hyperopia
  const withGlasses = Math.sin(clockSec * 1.4) > 0;
  return (
    <g>
      <circle cx="170" cy="155" r="72" fill="#0F172A" stroke="#38BDF8" strokeWidth="2.2" />
      <path d="M 85 110 Q 95 155 85 200 L 95 200 Q 88 155 95 110 Z" fill="#A78BFA" fillOpacity={withGlasses ? 0.8 : 0.25} stroke="#A78BFA" />
      <line x1="25" y1="128" x2="105" y2="128" stroke="#FACC15" strokeWidth="2" />
      <line x1="25" y1="182" x2="105" y2="182" stroke="#FACC15" strokeWidth="2" />
      <line x1="105" y1="128" x2={withGlasses ? 242 : 196} y2="155" stroke="#34D399" strokeWidth="2.2" />
      <line x1="105" y1="182" x2={withGlasses ? 242 : 196} y2="155" stroke="#34D399" strokeWidth="2.2" />
      <text x="58" y="264" fill="#CBD5E1" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono">
        Myopia: Diverging (−) pushes focus to retina
      </text>

      <circle cx="465" cy="155" r="72" fill="#0F172A" stroke="#38BDF8" strokeWidth="2.2" />
      <path d="M 382 110 Q 394 155 382 200 Q 370 155 382 110 Z" fill="#34D399" fillOpacity={withGlasses ? 0.8 : 0.25} stroke="#34D399" />
      <line x1="330" y1="128" x2="400" y2="128" stroke="#FACC15" strokeWidth="2" />
      <line x1="330" y1="182" x2="400" y2="182" stroke="#FACC15" strokeWidth="2" />
      <line x1="400" y1="128" x2={withGlasses ? 537 : 574} y2="155" stroke="#38BDF8" strokeWidth="2.2" />
      <line x1="400" y1="182" x2={withGlasses ? 537 : 574} y2="155" stroke="#38BDF8" strokeWidth="2.2" />
      <text x="352" y="264" fill="#CBD5E1" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono">
        Hyperopia: Converging (+) pulls focus forward
      </text>
    </g>
  );
}

export function TopicAnimatorVisuals({
  spec,
  scene,
  sceneIndex,
  sceneProgress,
  clockSec
}: TopicAnimatorVisualsProps) {
  const uid = useId().replace(/:/g, '');
  const isAmbientScene = scene.kind === 'concept-ambient' || scene.kind === 'exam-spotlight';

  return (
    <div className="relative overflow-hidden rounded-xl border border-slate-700/80 bg-[#0B1120] shadow-inner">
      <svg
        viewBox="0 0 640 320"
        role="img"
        aria-label={scene.title}
        className="block w-full select-none"
      >
        <AmbientOpticsBackdrop
          uid={uid}
          accentHex={spec.accentHex}
          secondaryHex={spec.secondaryHex}
          clockSec={clockSec}
          intensity={isAmbientScene ? 1.25 : 0.7}
        />
        {renderTopicScene(spec.moduleId, sceneIndex, scene, sceneProgress, clockSec, spec)}
      </svg>

      {/* Bottom caption bar */}
      <div className="flex flex-col gap-1 border-t border-slate-800 bg-slate-950/90 px-4 py-2.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <p className="text-xs font-bold text-slate-100">{scene.title}</p>
          <p className="text-[11px] leading-snug text-slate-300">{scene.caption}</p>
        </div>
        {scene.equation && scene.kind !== 'exam-spotlight' && (
          <code className="shrink-0 rounded-md bg-slate-900 px-2.5 py-1 font-mono text-[11px] font-semibold text-amber-300 border border-slate-800">
            {scene.equation}
          </code>
        )}
      </div>
    </div>
  );
}
