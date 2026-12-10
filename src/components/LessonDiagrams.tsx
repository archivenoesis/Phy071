import { useState } from 'react';
import { LessonModule } from '../types/optics';

interface LessonDiagramsProps {
  diagramType: LessonModule['diagramType'];
}

function wavelengthToColor(nm: number): string {
  if (nm < 440) return '#8B5CF6';
  if (nm < 490) return '#3B82F6';
  if (nm < 520) return '#06B6D4';
  if (nm < 565) return '#10B981';
  if (nm < 590) return '#EAB308';
  if (nm < 625) return '#F97316';
  return '#EF4444';
}

export function LessonDiagrams({ diagramType }: LessonDiagramsProps) {
  // Interactive states for simulations
  const [wavelengthNm, setWavelengthNm] = useState(589);
  const [thetaA, setThetaA] = useState(40);
  const [naIndex, setNaIndex] = useState(1.0);
  const [nbIndex, setNbIndex] = useState(1.52);
  const [tirAngle, setTirAngle] = useState(45);
  const [pol2Angle, setPol2Angle] = useState(60);
  const [pol3Angle, setPol3Angle] = useState(90);
  const [mirrorType, setMirrorType] = useState<'concave' | 'convex'>('concave');
  const [mirrorS, setMirrorS] = useState(28);
  const [lensType, setLensType] = useState<'converging' | 'diverging'>('converging');
  const [lensS, setLensS] = useState(26);

  if (diagramType === 'spectrum-photon') {
    const freq = (3.0e8 / (wavelengthNm * 1e-9)) / 1e14;
    const energyEv = (1239.84 / wavelengthNm).toFixed(2);
    const waveColor = wavelengthToColor(wavelengthNm);
    return (
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/70">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Interactive Visible Spectrum &amp; Huygens Wave Fronts
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Drag wavelength to inspect photon energy E = hc/λ₀ and frequency f = c/λ₀.
            </p>
          </div>
          <div className="flex items-center gap-3 font-mono text-xs tabular-nums">
            <span className="font-semibold text-slate-900 dark:text-slate-100">{wavelengthNm} nm</span>
            <span className="text-slate-500 dark:text-slate-400">·</span>
            <span className="text-sky-700 dark:text-sky-300">{freq.toFixed(2)} × 10¹⁴ Hz</span>
            <span className="text-slate-500 dark:text-slate-400">·</span>
            <span className="font-semibold text-amber-700 dark:text-amber-300">{energyEv} eV</span>
          </div>
        </div>

        <svg viewBox="0 0 600 170" className="w-full rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
          {/* Visible spectrum bar */}
          <defs>
            <linearGradient id="visSpec" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#7C3AED" />
              <stop offset="22%" stopColor="#2563EB" />
              <stop offset="45%" stopColor="#10B981" />
              <stop offset="65%" stopColor="#EAB308" />
              <stop offset="82%" stopColor="#F97316" />
              <stop offset="100%" stopColor="#DC2626" />
            </linearGradient>
          </defs>
          <rect x="30" y="18" width="240" height="16" rx="4" fill="url(#visSpec)" />
          <circle cx={30 + ((wavelengthNm - 400) / 300) * 240} cy="26" r="7" fill="none" stroke="#0F172A" strokeWidth="2.5" className="dark:stroke-white" />
          <text x="30" y="50" className="fill-slate-600 dark:fill-slate-400" fontSize="11" fontFamily="IBM Plex Mono">400 nm (Violet)</text>
          <text x="195" y="50" className="fill-slate-600 dark:fill-slate-400" fontSize="11" fontFamily="IBM Plex Mono">700 nm (Red)</text>

          {/* Sine photon wave */}
          <path
            d={`M 30 110 ${Array.from({ length: 48 }, (_, i) => {
              const x = 30 + i * 5;
              const cycles = (750 - wavelengthNm) / 55;
              const y = 110 + Math.sin((i / 48) * Math.PI * 2 * cycles) * 24;
              return `L ${x} ${y.toFixed(1)}`;
            }).join(' ')}`}
            fill="none"
            stroke={waveColor}
            strokeWidth="3"
          />
          <text x="30" y="155" className="fill-slate-700 dark:fill-slate-300" fontSize="11" fontFamily="DM Sans">
            Shorter λ ⇒ Higher f &amp; Higher E = hf
          </text>

          {/* Divider */}
          <line x1="305" y1="15" x2="305" y2="155" className="stroke-slate-200 dark:stroke-slate-800" strokeWidth="1.5" />

          {/* Huygens Wave Fronts + Perpendicular Rays */}
          <text x="325" y="26" className="fill-slate-800 dark:fill-slate-200" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans">
            Huygens Wave Fronts &amp; Rays (90°)
          </text>
          {[0, 1, 2, 3].map((idx) => (
            <path
              key={idx}
              d={`M ${345 + idx * 45} 45 Q ${362 + idx * 45} 98 ${345 + idx * 45} 145`}
              fill="none"
              stroke="#0284C7"
              strokeWidth="2.2"
            />
          ))}
          {/* Secondary wavelet arcs */}
          {[65, 95, 125].map((cy, i) => (
            <circle key={i} cx="435" cy={cy} r="22" fill="none" stroke="#94A3B8" strokeDasharray="3 3" strokeWidth="1.2" />
          ))}
          {/* Rays perpendicular to wave fronts */}
          {[70, 96, 122].map((y, i) => (
            <g key={i}>
              <line x1="325" y1={y} x2="555" y2={y} stroke="#F59E0B" strokeWidth="2" />
              <polygon points={`555,${y} 546,${y - 4} 546,${y + 4}`} fill="#F59E0B" />
            </g>
          ))}
          <text x="325" y="158" className="fill-slate-600 dark:fill-slate-400" fontSize="11" fontFamily="DM Sans">
            Blue curves: wave fronts · Amber arrows: light rays
          </text>
        </svg>

        <div className="mt-3 flex items-center gap-3">
          <label htmlFor="wl-slider" className="text-xs font-medium text-slate-700 dark:text-slate-300 whitespace-nowrap">
            Wavelength λ₀:
          </label>
          <input
            id="wl-slider"
            type="range"
            min={400}
            max={700}
            step={1}
            value={wavelengthNm}
            onChange={(e) => setWavelengthNm(Number(e.target.value))}
            className="w-full accent-sky-600 cursor-pointer"
          />
        </div>
      </div>
    );
  }

  if (diagramType === 'snell-refraction') {
    const radA = (thetaA * Math.PI) / 180;
    const sinB = (naIndex * Math.sin(radA)) / nbIndex;
    const isTir = sinB >= 1;
    const thetaB = isTir ? 90 : (Math.asin(sinB) * 180) / Math.PI;
    const radB = (thetaB * Math.PI) / 180;
    const cx = 300;
    const cy = 115;
    const len = 95;
    const ix = cx - len * Math.sin(radA);
    const iy = cy - len * Math.cos(radA);
    const rx = cx + len * Math.sin(radA);
    const ry = cy - len * Math.cos(radA);
    const tx = cx + len * Math.sin(radB);
    const ty = cy + len * Math.cos(radB);

    return (
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/70">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Interactive Snell’s Law &amp; Law of Reflection Simulator
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Adjust incident angle θ_a and refractive indices to observe bending toward or away from the normal.
            </p>
          </div>
          <div className="font-mono text-xs tabular-nums text-slate-800 dark:text-slate-200">
            θᵢ = {thetaA}° · θᵣ = {thetaA}° · {isTir ? 'TIR (no refracted ray)' : `θ_b = ${thetaB.toFixed(1)}°`}
          </div>
        </div>

        <svg viewBox="0 0 600 230" className="w-full rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
          {/* Top medium a & bottom medium b */}
          <rect x="0" y="0" width="600" height={cy} className="fill-sky-50/40 dark:fill-slate-950" />
          <rect x="0" y={cy} width="600" height={230 - cy} className="fill-sky-100/70 dark:fill-sky-950/30" />
          <line x1="20" y1={cy} x2="580" y2={cy} className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.5" />
          {/* Normal */}
          <line x1={cx} y1="15" x2={cx} y2="215" className="stroke-slate-400 dark:stroke-slate-500" strokeDasharray="5 4" strokeWidth="1.5" />
          <text x={cx + 6} y="26" className="fill-slate-500 dark:fill-slate-400" fontSize="11" fontFamily="DM Sans">Normal</text>

          {/* Incident ray */}
          <line x1={ix} y1={iy} x2={cx} y2={cy} stroke="#EF4444" strokeWidth="2.8" />
          {/* Reflected ray */}
          <line x1={cx} y1={cy} x2={rx} y2={ry} stroke="#F59E0B" strokeWidth="2.2" strokeDasharray="5 3" />
          {/* Refracted ray */}
          {!isTir && <line x1={cx} y1={cy} x2={tx} y2={ty} stroke="#10B981" strokeWidth="2.8" />}

          <text x="24" y="34" className="fill-slate-800 dark:fill-slate-200" fontSize="12" fontFamily="IBM Plex Mono">
            Medium a: nₐ = {naIndex.toFixed(2)}
          </text>
          <text x="24" y="210" className="fill-slate-800 dark:fill-slate-200" fontSize="12" fontFamily="IBM Plex Mono">
            Medium b: n_b = {nbIndex.toFixed(2)}
          </text>
          <text x="415" y="34" fill="#EF4444" fontSize="11" fontFamily="DM Sans" fontWeight="600">Red: Incident</text>
          <text x="415" y="50" fill="#F59E0B" fontSize="11" fontFamily="DM Sans" fontWeight="600">Amber: Reflected</text>
          <text x="415" y="210" fill="#10B981" fontSize="11" fontFamily="DM Sans" fontWeight="600">
            {isTir ? 'Total Internal Reflection' : 'Green: Refracted'}
          </text>
        </svg>

        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <label className="text-xs text-slate-700 dark:text-slate-300">
            <span className="mb-1 block font-medium">θₐ = {thetaA}°</span>
            <input type="range" min={5} max={85} value={thetaA} onChange={(e) => setThetaA(Number(e.target.value))} className="w-full accent-sky-600" />
          </label>
          <label className="text-xs text-slate-700 dark:text-slate-300">
            <span className="mb-1 block font-medium">nₐ = {naIndex.toFixed(2)}</span>
            <input type="range" min={1.0} max={2.4} step={0.05} value={naIndex} onChange={(e) => setNaIndex(Number(e.target.value))} className="w-full accent-sky-600" />
          </label>
          <label className="text-xs text-slate-700 dark:text-slate-300">
            <span className="mb-1 block font-medium">n_b = {nbIndex.toFixed(2)}</span>
            <input type="range" min={1.0} max={2.4} step={0.05} value={nbIndex} onChange={(e) => setNbIndex(Number(e.target.value))} className="w-full accent-sky-600" />
          </label>
        </div>
      </div>
    );
  }

  if (diagramType === 'tir-prism') {
    const nGlass = 1.52;
    const crit = (Math.asin(1.0 / nGlass) * 180) / Math.PI; // 41.14 deg
    const isTir = tirAngle >= crit;
    const cx = 300;
    const cy = 115;
    const radIn = (tirAngle * Math.PI) / 180;
    const ix = cx - 90 * Math.sin(radIn);
    const iy = cy + 90 * Math.cos(radIn);
    const rx = cx + 90 * Math.sin(radIn);
    const ry = cy + 90 * Math.cos(radIn);
    const sinOut = Math.min(1, nGlass * Math.sin(radIn));
    const radOut = Math.asin(sinOut);
    const tx = cx + 90 * Math.sin(radOut);
    const ty = cy - 90 * Math.cos(radOut);

    return (
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/70">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Critical Angle &amp; Total Internal Reflection (Crown Glass n = 1.52 → Air)
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Sweep internal incidence θᵢ past θ_crit = 41.1° to trigger 100% total internal reflection.
            </p>
          </div>
          <span className="font-mono text-xs font-semibold tabular-nums text-sky-700 dark:text-sky-300">
            θᵢ = {tirAngle}° vs θ_crit = {crit.toFixed(1)}°
          </span>
        </div>

        <svg viewBox="0 0 600 220" className="w-full rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
          <rect x="0" y="0" width="600" height={cy} className="fill-slate-50 dark:fill-slate-950" />
          <rect x="0" y={cy} width="600" height={220 - cy} className="fill-sky-100/80 dark:fill-sky-950/35" />
          <line x1="20" y1={cy} x2="580" y2={cy} className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.5" />
          <line x1={cx} y1="15" x2={cx} y2="205" className="stroke-slate-400 dark:stroke-slate-500" strokeDasharray="5 4" strokeWidth="1.5" />

          {/* Incoming ray from bottom dense medium */}
          <line x1={ix} y1={iy} x2={cx} y2={cy} stroke="#EF4444" strokeWidth="2.8" />
          {/* Reflected ray inside glass */}
          <line
            x1={cx}
            y1={cy}
            x2={rx}
            y2={ry}
            stroke={isTir ? '#10B981' : '#F59E0B'}
            strokeWidth={isTir ? '3' : '1.8'}
            strokeDasharray={isTir ? undefined : '4 3'}
          />
          {/* Refracted ray into air if below critical */}
          {!isTir && <line x1={cx} y1={cy} x2={tx} y2={ty} stroke="#0284C7" strokeWidth="2.6" />}

          <text x="24" y="34" className="fill-slate-700 dark:fill-slate-300" fontSize="12" fontFamily="IBM Plex Mono">
            Air (n_b = 1.00)
          </text>
          <text x="24" y="198" className="fill-slate-800 dark:fill-slate-200" fontSize="12" fontFamily="IBM Plex Mono">
            Crown Glass (n_a = 1.52)
          </text>
          <text x="360" y="34" fill={isTir ? '#10B981' : '#0284C7'} fontSize="12" fontWeight="600" fontFamily="DM Sans">
            {isTir ? '100% Total Internal Reflection (θᵢ > 41.1°)' : `Refracted to Air at ${((radOut * 180) / Math.PI).toFixed(1)}°`}
          </text>
        </svg>

        <div className="mt-3 flex items-center gap-3">
          <label htmlFor="tir-slider" className="text-xs font-medium text-slate-700 dark:text-slate-300 whitespace-nowrap">
            Internal θᵢ:
          </label>
          <input
            id="tir-slider"
            type="range"
            min={15}
            max={75}
            value={tirAngle}
            onChange={(e) => setTirAngle(Number(e.target.value))}
            className="w-full accent-sky-600"
          />
        </div>
      </div>
    );
  }

  if (diagramType === 'malus-brewster') {
    const iA = 50;
    const iB = iA * Math.pow(Math.cos((pol2Angle * Math.PI) / 180), 2);
    const iC = iB * Math.pow(Math.cos(((pol3Angle - pol2Angle) * Math.PI) / 180), 2);

    return (
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/70">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Three-Polarizer Malus’s Law Bench (Unpolarized I₀ = 100 W/m²)
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              See why inserting Filter 2 between crossed 0° and 90° filters restores light transmission.
            </p>
          </div>
          <span className="font-mono text-xs font-semibold tabular-nums text-emerald-700 dark:text-emerald-300">
            I_A = 50.0 → I_B = {iB.toFixed(1)} → I_C = {iC.toFixed(1)} W/m²
          </span>
        </div>

        <svg viewBox="0 0 600 175" className="w-full rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
          {/* Beam axis */}
          <line x1="25" y1="88" x2="140" y2="88" stroke="#F59E0B" strokeWidth="4" />
          <line x1="140" y1="88" x2="290" y2="88" stroke="#0284C7" strokeWidth="3.2" />
          <line x1="290" y1="88" x2="440" y2="88" stroke="#0284C7" strokeWidth={Math.max(1, (iB / 50) * 3.5)} opacity={Math.max(0.2, iB / 50)} />
          <line x1="440" y1="88" x2="575" y2="88" stroke="#10B981" strokeWidth={Math.max(1, (iC / 50) * 3.5)} opacity={Math.max(0.2, iC / 50)} />

          {/* Filter A (0 deg) */}
          <g transform="translate(140,88)">
            <ellipse cx="0" cy="0" rx="14" ry="48" className="fill-sky-500/15 stroke-sky-600" strokeWidth="2" />
            <line x1="0" y1="-34" x2="0" y2="34" stroke="#0284C7" strokeWidth="2.2" />
            <text x="-20" y="-56" className="fill-slate-700 dark:fill-slate-300" fontSize="11" fontFamily="IBM Plex Mono">P1: 0°</text>
          </g>

          {/* Filter B (pol2Angle) */}
          <g transform="translate(290,88)">
            <ellipse cx="0" cy="0" rx="14" ry="48" className="fill-indigo-500/15 stroke-indigo-600" strokeWidth="2" />
            <line
              x1={-32 * Math.sin((pol2Angle * Math.PI) / 180)}
              y1={-32 * Math.cos((pol2Angle * Math.PI) / 180)}
              x2={32 * Math.sin((pol2Angle * Math.PI) / 180)}
              y2={32 * Math.cos((pol2Angle * Math.PI) / 180)}
              stroke="#6366F1"
              strokeWidth="2.2"
            />
            <text x="-24" y="-56" className="fill-slate-700 dark:fill-slate-300" fontSize="11" fontFamily="IBM Plex Mono">P2: {pol2Angle}°</text>
          </g>

          {/* Filter C (pol3Angle) */}
          <g transform="translate(440,88)">
            <ellipse cx="0" cy="0" rx="14" ry="48" className="fill-emerald-500/15 stroke-emerald-600" strokeWidth="2" />
            <line
              x1={-32 * Math.sin((pol3Angle * Math.PI) / 180)}
              y1={-32 * Math.cos((pol3Angle * Math.PI) / 180)}
              x2={32 * Math.sin((pol3Angle * Math.PI) / 180)}
              y2={32 * Math.cos((pol3Angle * Math.PI) / 180)}
              stroke="#10B981"
              strokeWidth="2.2"
            />
            <text x="-24" y="-56" className="fill-slate-700 dark:fill-slate-300" fontSize="11" fontFamily="IBM Plex Mono">P3: {pol3Angle}°</text>
          </g>

          <text x="28" y="74" className="fill-amber-600 dark:fill-amber-400" fontSize="11" fontFamily="IBM Plex Mono">I₀ = 100</text>
          <text x="175" y="74" className="fill-sky-700 dark:fill-sky-300" fontSize="11" fontFamily="IBM Plex Mono">I_A = 50.0</text>
          <text x="325" y="74" className="fill-indigo-700 dark:fill-indigo-300" fontSize="11" fontFamily="IBM Plex Mono">I_B = {iB.toFixed(1)}</text>
          <text x="475" y="74" className="fill-emerald-700 dark:fill-emerald-300" fontSize="11" fontFamily="IBM Plex Mono">I_C = {iC.toFixed(1)}</text>
          <text x="28" y="160" className="fill-slate-600 dark:fill-slate-400" fontSize="11" fontFamily="DM Sans">
            Brewster’s condition: reflected &amp; refracted rays meet at 90° (tan θ_p = n_b / n_a)
          </text>
        </svg>

        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label className="text-xs text-slate-700 dark:text-slate-300">
            <span className="mb-1 block font-medium">Middle Filter P2 Angle: {pol2Angle}°</span>
            <input type="range" min={0} max={90} value={pol2Angle} onChange={(e) => setPol2Angle(Number(e.target.value))} className="w-full accent-indigo-600" />
          </label>
          <label className="text-xs text-slate-700 dark:text-slate-300">
            <span className="mb-1 block font-medium">Third Filter P3 Angle: {pol3Angle}°</span>
            <input type="range" min={0} max={90} value={pol3Angle} onChange={(e) => setPol3Angle(Number(e.target.value))} className="w-full accent-emerald-600" />
          </label>
        </div>
      </div>
    );
  }

  if (diagramType === 'spherical-mirror') {
    const fVal = mirrorType === 'concave' ? 12 : -12;
    const sVal = mirrorS;
    const denom = 1 / fVal - 1 / sVal;
    const sPrime = Math.abs(denom) < 0.001 ? 999 : 1 / denom;
    const mag = -sPrime / sVal;
    // Map cm to svg coords: Vertex V at x = 350, scale 5 px per cm
    const vx = 350;
    const axisY = 120;
    const px = 5;
    const objX = vx - sVal * px;
    const objH = 36;
    const fX = vx - fVal * px;
    const cX = vx - 2 * fVal * px;
    const imgX = Math.max(25, Math.min(575, vx - sPrime * px));
    const imgH = Math.max(-68, Math.min(68, objH * mag));

    return (
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/70">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Interactive Spherical Mirror Ray Tracer (|f| = 12 cm, |R| = 24 cm)
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Switch mirror curvature and drag object distance s to watch Parallel and Central rays intersect.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMirrorType('concave')}
              className={`min-h-[36px] rounded-lg px-3 py-1 text-xs font-semibold transition ${
                mirrorType === 'concave'
                  ? 'bg-sky-600 text-white'
                  : 'border border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              Concave (+f)
            </button>
            <button
              type="button"
              onClick={() => setMirrorType('convex')}
              className={`min-h-[36px] rounded-lg px-3 py-1 text-xs font-semibold transition ${
                mirrorType === 'convex'
                  ? 'bg-sky-600 text-white'
                  : 'border border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              Convex (−f)
            </button>
          </div>
        </div>

        <svg viewBox="0 0 600 240" className="w-full rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
          <line x1="20" y1={axisY} x2="580" y2={axisY} className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.5" />
          {/* Mirror arc */}
          <path
            d={mirrorType === 'concave' ? `M ${vx - 16} 35 Q ${vx + 16} ${axisY} ${vx - 16} 205` : `M ${vx + 16} 35 Q ${vx - 16} ${axisY} ${vx + 16} 205`}
            fill="none"
            stroke="#0284C7"
            strokeWidth="4"
          />
          {/* Focal & Center points */}
          <circle cx={fX} cy={axisY} r="4" fill="#F59E0B" />
          <text x={fX - 4} y={axisY + 16} className="fill-amber-600 dark:fill-amber-400" fontSize="11" fontFamily="IBM Plex Mono">F</text>
          <circle cx={cX} cy={axisY} r="4" fill="#EF4444" />
          <text x={cX - 4} y={axisY + 16} className="fill-red-600 dark:fill-red-400" fontSize="11" fontFamily="IBM Plex Mono">C</text>
          <circle cx={vx} cy={axisY} r="4" fill="#10B981" />
          <text x={vx + 6} y={axisY + 15} className="fill-emerald-600 dark:fill-emerald-400" fontSize="11" fontFamily="IBM Plex Mono">V</text>

          {/* Object arrow */}
          <line x1={objX} y1={axisY} x2={objX} y2={axisY - objH} stroke="#6366F1" strokeWidth="3.5" />
          <polygon points={`${objX},${axisY - objH - 6} ${objX - 5},${axisY - objH + 3} ${objX + 5},${axisY - objH + 3}`} fill="#6366F1" />

          {/* Principal rays: Parallel + Central */}
          {Math.abs(sPrime) < 200 && (
            <>
              {/* Parallel ray to mirror */}
              <line x1={objX} y1={axisY - objH} x2={vx} y2={axisY - objH} stroke="#10B981" strokeWidth="2" />
              {sPrime > 0 ? (
                <line x1={vx} y1={axisY - objH} x2={imgX} y2={axisY - imgH} stroke="#10B981" strokeWidth="2" />
              ) : (
                <>
                  <line x1={vx} y1={axisY - objH} x2={imgX} y2={axisY - imgH} stroke="#10B981" strokeWidth="1.8" strokeDasharray="4 3" />
                  <line x1={vx} y1={axisY - objH} x2={vx - 180} y2={axisY - objH - ((objH - imgH) / Math.max(8, vx - imgX)) * 180} stroke="#10B981" strokeWidth="2" />
                </>
              )}

              {/* Central ray to vertex */}
              <line x1={objX} y1={axisY - objH} x2={vx} y2={axisY} stroke="#F59E0B" strokeWidth="2" />
              {sPrime > 0 ? (
                <line x1={vx} y1={axisY} x2={imgX} y2={axisY - imgH} stroke="#F59E0B" strokeWidth="2" />
              ) : (
                <>
                  <line x1={vx} y1={axisY} x2={imgX} y2={axisY - imgH} stroke="#F59E0B" strokeWidth="1.8" strokeDasharray="4 3" />
                  <line x1={vx} y1={axisY} x2={vx - 180} y2={axisY + (objH / Math.max(8, sVal * px)) * 180} stroke="#F59E0B" strokeWidth="2" />
                </>
              )}

              {/* Image arrow */}
              <line
                x1={imgX}
                y1={axisY}
                x2={imgX}
                y2={axisY - imgH}
                stroke={sPrime > 0 ? '#0284C7' : '#EC4899'}
                strokeWidth="3.2"
                strokeDasharray={sPrime < 0 ? '4 2' : undefined}
              />
            </>
          )}

          <text x="20" y="24" className="fill-slate-800 dark:fill-slate-200" fontSize="11" fontFamily="IBM Plex Mono">
            s = {sVal.toFixed(1)} cm · f = {fVal > 0 ? `+${fVal}` : fVal} cm · s′ = {Math.abs(sPrime) > 300 ? '∞' : `${sPrime.toFixed(1)} cm`} · m = {Math.abs(sPrime) > 300 ? '∞' : mag.toFixed(2)}
          </text>
          <text x="20" y="226" className="fill-slate-600 dark:fill-slate-400" fontSize="11" fontFamily="DM Sans">
            {Math.abs(sPrime) > 300
              ? 'Object at F: reflected rays leave parallel (image at infinity)'
              : sPrime > 0
                ? 'Image: Real (in front), Inverted (m < 0)'
                : 'Image: Virtual (behind mirror), Upright (m > 0)'}
          </text>
        </svg>

        <div className="mt-3 flex items-center gap-3">
          <label htmlFor="mirror-s" className="text-xs font-medium text-slate-700 dark:text-slate-300 whitespace-nowrap">
            Object Distance s:
          </label>
          <input
            id="mirror-s"
            type="range"
            min={5}
            max={40}
            step={1}
            value={mirrorS}
            onChange={(e) => setMirrorS(Number(e.target.value))}
            className="w-full accent-sky-600"
          />
        </div>
      </div>
    );
  }

  if (diagramType === 'spherical-refraction') {
    return (
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/70">
        <h4 className="mb-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
          Spherical Refracting Surfaces: Sign of Radius R &amp; Real vs. Virtual Side
        </h4>
        <svg viewBox="0 0 600 185" className="w-full rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
          {/* Left panel: Convex toward incoming (R > 0) */}
          <path d="M 160 25 A 65 65 0 0 0 160 155 L 280 155 L 280 25 Z" className="fill-sky-500/15 stroke-sky-600" strokeWidth="2" />
          <line x1="20" y1="90" x2="285" y2="90" className="stroke-slate-400" strokeWidth="1.2" />
          <circle cx="55" cy="90" r="4" fill="#6366F1" />
          <text x="48" y="108" className="fill-indigo-600 dark:fill-indigo-400" fontSize="11" fontFamily="IBM Plex Mono">O</text>
          <circle cx="170" cy="90" r="4" fill="#EF4444" />
          <text x="164" y="108" className="fill-red-600 dark:fill-red-400" fontSize="11" fontFamily="IBM Plex Mono">C</text>
          <circle cx="245" cy="90" r="4" fill="#10B981" />
          <text x="238" y="108" className="fill-emerald-600 dark:fill-emerald-400" fontSize="11" fontFamily="IBM Plex Mono">I (+s′)</text>
          <polyline points="55,90 120,52 245,90" fill="none" stroke="#0284C7" strokeWidth="2.2" />
          <text x="24" y="22" className="fill-slate-800 dark:fill-slate-200" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans">
            C in Back (Outgoing) ⇒ R &gt; 0
          </text>
          <text x="24" y="172" className="fill-slate-600 dark:fill-slate-400" fontSize="10.5" fontFamily="DM Sans">
            Real image s′ &gt; 0 forms in back medium
          </text>

          <line x1="300" y1="15" x2="300" y2="170" className="stroke-slate-200 dark:stroke-slate-800" strokeWidth="1.5" />

          {/* Right panel: Concave toward incoming / Glass rod exit (R < 0) */}
          <path d="M 320 25 L 445 25 A 65 65 0 0 1 445 155 L 320 155 Z" className="fill-amber-500/15 stroke-amber-600" strokeWidth="2" />
          <line x1="315" y1="90" x2="580" y2="90" className="stroke-slate-400" strokeWidth="1.2" />
          <circle cx="425" cy="90" r="4" fill="#6366F1" />
          <text x="419" y="108" className="fill-indigo-600 dark:fill-indigo-400" fontSize="11" fontFamily="IBM Plex Mono">O</text>
          <circle cx="400" cy="90" r="4" fill="#EF4444" />
          <text x="394" y="108" className="fill-red-600 dark:fill-red-400" fontSize="11" fontFamily="IBM Plex Mono">C</text>
          <polyline points="425,90 495,55 565,30" fill="none" stroke="#F59E0B" strokeWidth="2.2" />
          <line x1="495" y1="55" x2="415" y2="85" stroke="#EC4899" strokeWidth="1.8" strokeDasharray="4 3" />
          <text x="322" y="22" className="fill-slate-800 dark:fill-slate-200" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans">
            C in Front (Incoming) ⇒ R &lt; 0
          </text>
          <text x="322" y="172" className="fill-slate-600 dark:fill-slate-400" fontSize="10.5" fontFamily="DM Sans">
            Virtual image s′ &lt; 0 on incoming side
          </text>
        </svg>
      </div>
    );
  }

  if (diagramType === 'thin-lens') {
    const fVal = lensType === 'converging' ? 12 : -12;
    const sVal = lensS;
    const denom = 1 / fVal - 1 / sVal;
    const sPrime = Math.abs(denom) < 0.001 ? 999 : 1 / denom;
    const mag = -sPrime / sVal;
    const lx = 300;
    const axisY = 120;
    const px = 5;
    const objX = lx - sVal * px;
    const objH = 34;
    const imgX = Math.max(25, Math.min(575, lx + sPrime * px));
    const imgH = Math.max(-68, Math.min(68, objH * mag));

    return (
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/70">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Interactive Thin-Lens Ray Tracer (|f| = 12 cm)
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Explore converging real/virtual regimes vs. diverging always-virtual imaging.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLensType('converging')}
              className={`min-h-[36px] rounded-lg px-3 py-1 text-xs font-semibold transition ${
                lensType === 'converging'
                  ? 'bg-sky-600 text-white'
                  : 'border border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              Converging (+f)
            </button>
            <button
              type="button"
              onClick={() => setLensType('diverging')}
              className={`min-h-[36px] rounded-lg px-3 py-1 text-xs font-semibold transition ${
                lensType === 'diverging'
                  ? 'bg-sky-600 text-white'
                  : 'border border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              Diverging (−f)
            </button>
          </div>
        </div>

        <svg viewBox="0 0 600 240" className="w-full rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
          <line x1="20" y1={axisY} x2="580" y2={axisY} className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.5" />
          {/* Lens body */}
          {lensType === 'converging' ? (
            <path d={`M ${lx} 35 Q ${lx + 18} ${axisY} ${lx} 205 Q ${lx - 18} ${axisY} ${lx} 35 Z`} className="fill-sky-500/20 stroke-sky-600" strokeWidth="2.2" />
          ) : (
            <path d={`M ${lx - 12} 35 L ${lx + 12} 35 Q ${lx + 2} ${axisY} ${lx + 12} 205 L ${lx - 12} 205 Q ${lx - 2} ${axisY} ${lx - 12} 35 Z`} className="fill-sky-500/20 stroke-sky-600" strokeWidth="2.2" />
          )}

          {/* Focal dots F1 and F2 */}
          <circle cx={lx - 12 * px} cy={axisY} r="4" fill="#F59E0B" />
          <text x={lx - 12 * px - 6} y={axisY + 16} className="fill-amber-600 dark:fill-amber-400" fontSize="11" fontFamily="IBM Plex Mono">
            {lensType === 'converging' ? 'F₁' : 'F₂'}
          </text>
          <circle cx={lx + 12 * px} cy={axisY} r="4" fill="#F59E0B" />
          <text x={lx + 12 * px - 6} y={axisY + 16} className="fill-amber-600 dark:fill-amber-400" fontSize="11" fontFamily="IBM Plex Mono">
            {lensType === 'converging' ? 'F₂' : 'F₁'}
          </text>

          {/* Object */}
          <line x1={objX} y1={axisY} x2={objX} y2={axisY - objH} stroke="#6366F1" strokeWidth="3.5" />
          <polygon points={`${objX},${axisY - objH - 6} ${objX - 5},${axisY - objH + 3} ${objX + 5},${axisY - objH + 3}`} fill="#6366F1" />

          {/* Rays */}
          {Math.abs(sPrime) < 250 && (
            <>
              {/* Parallel ray */}
              <line x1={objX} y1={axisY - objH} x2={lx} y2={axisY - objH} stroke="#10B981" strokeWidth="2" />
              {sPrime > 0 ? (
                <line x1={lx} y1={axisY - objH} x2={imgX} y2={axisY - imgH} stroke="#10B981" strokeWidth="2" />
              ) : (
                <>
                  <line x1={lx} y1={axisY - objH} x2={imgX} y2={axisY - imgH} stroke="#10B981" strokeWidth="1.8" strokeDasharray="4 3" />
                  <line x1={lx} y1={axisY - objH} x2={lx + 170} y2={axisY - objH + ((objH - imgH) / Math.max(8, lx - imgX)) * 170} stroke="#10B981" strokeWidth="2" />
                </>
              )}
              {/* Central ray */}
              <line x1={objX} y1={axisY - objH} x2={lx + 180} y2={axisY + (objH / Math.max(8, sVal * px)) * 180} stroke="#F59E0B" strokeWidth="2" />
              {sPrime < 0 && <line x1={lx} y1={axisY} x2={imgX} y2={axisY - imgH} stroke="#F59E0B" strokeWidth="1.8" strokeDasharray="4 3" />}

              {/* Image */}
              <line
                x1={imgX}
                y1={axisY}
                x2={imgX}
                y2={axisY - imgH}
                stroke={sPrime > 0 ? '#0284C7' : '#EC4899'}
                strokeWidth="3.2"
                strokeDasharray={sPrime < 0 ? '4 2' : undefined}
              />
            </>
          )}

          <text x="20" y="24" className="fill-slate-800 dark:fill-slate-200" fontSize="11" fontFamily="IBM Plex Mono">
            s = {sVal.toFixed(1)} cm · f = {fVal > 0 ? `+${fVal}` : fVal} cm · s′ = {Math.abs(sPrime) > 300 ? '∞' : `${sPrime.toFixed(1)} cm`} · m = {Math.abs(sPrime) > 300 ? '∞' : mag.toFixed(2)}
          </text>
          <text x="20" y="226" className="fill-slate-600 dark:fill-slate-400" fontSize="11" fontFamily="DM Sans">
            {Math.abs(sPrime) > 300
              ? 'Object at F₁: emerging rays run parallel (image at infinity)'
              : sPrime > 0
                ? 'Image: Real (outgoing side), Inverted (m < 0)'
                : 'Image: Virtual (incoming side), Upright (m > 0)'}
          </text>
        </svg>

        <div className="mt-3 flex items-center gap-3">
          <label htmlFor="lens-s" className="text-xs font-medium text-slate-700 dark:text-slate-300 whitespace-nowrap">
            Object Distance s:
          </label>
          <input
            id="lens-s"
            type="range"
            min={5}
            max={40}
            step={1}
            value={lensS}
            onChange={(e) => setLensS(Number(e.target.value))}
            className="w-full accent-sky-600"
          />
        </div>
      </div>
    );
  }

  // two-lens-eye
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/70">
      <h4 className="mb-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
        Corrective Vision Optics: Myopia vs. Hyperopia
      </h4>
      <svg viewBox="0 0 600 185" className="w-full rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        {/* Left: Myopia */}
        <circle cx="170" cy="95" r="46" className="fill-amber-400/20 stroke-amber-500" strokeWidth="2" />
        <ellipse cx="132" cy="95" rx="5" ry="20" className="fill-sky-400/40 stroke-sky-600" strokeWidth="1.5" />
        {/* Diverging eyeglass lens */}
        <path d="M 92 65 L 100 65 Q 96 95 100 125 L 92 125 Q 96 95 92 65 Z" className="fill-indigo-500/25 stroke-indigo-600" strokeWidth="1.5" />
        <polyline points="30,78 95,78 132,74 216,95" fill="none" stroke="#6366F1" strokeWidth="2" />
        <polyline points="30,112 95,112 132,116 216,95" fill="none" stroke="#6366F1" strokeWidth="2" />
        <text x="20" y="24" className="fill-slate-800 dark:fill-slate-200" fontSize="11.5" fontWeight="600" fontFamily="Plus Jakarta Sans">
          Myopia (Shortsighted) → Diverging (−) Lens
        </text>
        <text x="20" y="168" className="fill-slate-600 dark:fill-slate-400" fontSize="10.5" fontFamily="DM Sans">
          Uncorrected rays focus too early; (−) lens moves focus to retina
        </text>

        <line x1="300" y1="15" x2="300" y2="175" className="stroke-slate-200 dark:stroke-slate-800" strokeWidth="1.5" />

        {/* Right: Hyperopia */}
        <circle cx="470" cy="95" r="46" className="fill-amber-400/20 stroke-amber-500" strokeWidth="2" />
        <ellipse cx="432" cy="95" rx="5" ry="20" className="fill-sky-400/40 stroke-sky-600" strokeWidth="1.5" />
        {/* Converging eyeglass lens */}
        <path d="M 396 65 Q 406 95 396 125 Q 386 95 396 65 Z" className="fill-emerald-500/25 stroke-emerald-600" strokeWidth="1.5" />
        <polyline points="325,95 396,76 432,79 516,95" fill="none" stroke="#10B981" strokeWidth="2" />
        <polyline points="325,95 396,114 432,111 516,95" fill="none" stroke="#10B981" strokeWidth="2" />
        <text x="320" y="24" className="fill-slate-800 dark:fill-slate-200" fontSize="11.5" fontWeight="600" fontFamily="Plus Jakarta Sans">
          Hyperopia (Farsighted) → Converging (+) Lens
        </text>
        <text x="320" y="168" className="fill-slate-600 dark:fill-slate-400" fontSize="10.5" fontFamily="DM Sans">
          Uncorrected rays focus behind retina; (+) lens pulls focus forward
        </text>
      </svg>
    </div>
  );
}
