import React, { useState } from 'react';
import { Compass, RotateCw, Ruler, Triangle } from 'lucide-react';
import { SPECIAL_ANGLES_TABLE } from '../data/curriculum';

type LabTab = 'triangle' | 'clinometer' | 'unit-circle';

interface VirtualLabsProps {
  initialTab?: LabTab;
}

export const VirtualLabs: React.FC<VirtualLabsProps> = ({ initialTab = 'triangle' }) => {
  const [activeTab, setActiveTab] = useState<LabTab>(initialTab);

  // Lab 1: Right triangle & similarity
  const [angleDeg, setAngleDeg] = useState<number>(37);
  const [scale, setScale] = useState<number>(1.0);
  const [rotation, setRotation] = useState<0 | 90 | 180 | 270>(0);
  const [refCorner, setRefCorner] = useState<'A' | 'B'>('A');

  // Lab 2: Clinometer
  const [distanceM, setDistanceM] = useState<number>(12);
  const [elevAngle, setElevAngle] = useState<number>(42);
  const [eyeHeightM, setEyeHeightM] = useState<number>(1.6);

  // Lab 3: Unit circle & special angles
  const [circleAngle, setCircleAngle] = useState<number>(30);

  // Calculations Lab 1
  const rad = (angleDeg * Math.PI) / 180;
  const baseAdjacent = 10 * scale;
  const sideBC = +(baseAdjacent * Math.tan(rad)).toFixed(2); // vertical leg
  const sideAC = +baseAdjacent.toFixed(2); // horizontal leg
  const sideAB = +Math.hypot(sideAC, sideBC).toFixed(2); // hypotenuse

  const activeTheta = refCorner === 'A' ? angleDeg : 90 - angleDeg;
  const activeFront = refCorner === 'A' ? sideBC : sideAC;
  const activeAdjacent = refCorner === 'A' ? sideAC : sideBC;
  const sinVal = +(activeFront / sideAB).toFixed(3);
  const cosVal = +(activeAdjacent / sideAB).toFixed(3);
  const tanVal = +(activeFront / activeAdjacent).toFixed(3);

  // Calculations Lab 2
  const elevRad = (elevAngle * Math.PI) / 180;
  const upperHeight = +(distanceM * Math.tan(elevRad)).toFixed(2);
  const totalHeight = +(upperHeight + eyeHeightM).toFixed(2);

  // Calculations Lab 3
  const circleRad = (circleAngle * Math.PI) / 180;
  const cx = Math.cos(circleRad);
  const cy = Math.sin(circleRad);
  const specialMatch = SPECIAL_ANGLES_TABLE.find((row) => row.angle === circleAngle);

  // Geometry for SVG Lab 1 (fixed bounding box with rotation around center)
  const triW = 190;
  const triH = Math.min(175, Math.max(45, triW * Math.tan(rad)));
  const xA = 95;
  const yC = 235;
  const xC = xA + triW;
  const yB = yC - triH;

  return (
    <section aria-labelledby="lab-heading" className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h2 id="lab-heading" className="text-2xl font-bold text-slate-900 dark:text-slate-100">
            Laboratorium Virtual Trigonometri
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Ubah sudut, skala kesebangunan, rotasi, dan jarak pengamat untuk menguji hubungan sisi dan rasio secara langsung.
          </p>
        </div>

        <div className="inline-flex flex-wrap gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
          <button
            type="button"
            onClick={() => setActiveTab('triangle')}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'triangle'
                ? 'bg-white dark:bg-slate-900 text-sky-700 dark:text-sky-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Triangle className="w-3.5 h-3.5" aria-hidden="true" />
            Segitiga & Kesebangunan
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('clinometer')}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'clinometer'
                ? 'bg-white dark:bg-slate-900 text-sky-700 dark:text-sky-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Ruler className="w-3.5 h-3.5" aria-hidden="true" />
            Klinometer Lapangan
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('unit-circle')}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'unit-circle'
                ? 'bg-white dark:bg-slate-900 text-sky-700 dark:text-sky-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Compass className="w-3.5 h-3.5" aria-hidden="true" />
            Sudut Istimewa
          </button>
        </div>
      </div>

      {activeTab === 'triangle' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Interactive Stage */}
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400 mb-3">
              <span>Segitiga Siku-Siku ABC (Siku-Siku di C) · Skala {scale.toFixed(1)}×</span>
              <span className="font-mono tabular-nums font-semibold text-sky-700 dark:text-sky-400">
                Sudut Referensi ∠{refCorner} = {activeTheta}°
              </span>
            </div>

            <div className="relative w-full aspect-[4/3] max-h-[380px] rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-center overflow-hidden">
              <svg viewBox="0 0 380 300" className="w-full h-full max-w-[440px]" role="img" aria-label="Diagram interaktif segitiga siku-siku">
                <defs>
                  <pattern id="gridLab1" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" className="text-slate-200 dark:text-slate-800" strokeWidth="0.7" />
                  </pattern>
                </defs>
                <rect width="380" height="300" fill="url(#gridLab1)" />

                <g transform={`rotate(${rotation}, 190, 150)`}>
                  {/* Triangle fill */}
                  <polygon
                    points={`${xA},${yC} ${xC},${yC} ${xC},${yB}`}
                    className="fill-sky-500/10 dark:fill-sky-400/10"
                  />

                  {/* Right angle marker at C */}
                  <polyline
                    points={`${xC - 16},${yC} ${xC - 16},${yC - 16} ${xC},${yC - 16}`}
                    fill="none"
                    stroke="currentColor"
                    className="text-slate-500 dark:text-slate-400"
                    strokeWidth="2"
                  />

                  {/* Leg AC (Horizontal in 0 deg) */}
                  <line
                    x1={xA}
                    y1={yC}
                    x2={xC}
                    y2={yC}
                    stroke={refCorner === 'A' ? '#059669' : '#D97706'}
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />

                  {/* Leg BC (Vertical in 0 deg) */}
                  <line
                    x1={xC}
                    y1={yC}
                    x2={xC}
                    y2={yB}
                    stroke={refCorner === 'A' ? '#D97706' : '#059669'}
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />

                  {/* Hypotenuse AB */}
                  <line
                    x1={xA}
                    y1={yC}
                    x2={xC}
                    y2={yB}
                    stroke="#0284C7"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />

                  {/* Reference Angle Arc */}
                  {refCorner === 'A' ? (
                    <circle cx={xA} cy={yC} r="7" fill="#0284C7" />
                  ) : (
                    <circle cx={xC} cy={yB} r="7" fill="#0284C7" />
                  )}

                  {/* Vertex Labels */}
                  <text x={xA - 18} y={yC + 16} className="fill-slate-800 dark:fill-slate-100 text-xs font-bold font-mono">
                    A
                  </text>
                  <text x={xC + 10} y={yC + 16} className="fill-slate-800 dark:fill-slate-100 text-xs font-bold font-mono">
                    C (90°)
                  </text>
                  <text x={xC + 10} y={yB - 8} className="fill-slate-800 dark:fill-slate-100 text-xs font-bold font-mono">
                    B
                  </text>

                  {/* Dual-coded side labels */}
                  <text
                    x={(xA + xC) / 2}
                    y={yC + 22}
                    textAnchor="middle"
                    className={`text-[11px] font-semibold ${
                      refCorner === 'A' ? 'fill-emerald-700 dark:fill-emerald-400' : 'fill-amber-700 dark:fill-amber-400'
                    }`}
                  >
                    {refCorner === 'A' ? `Samping (${sideAC})` : `Depan (${sideAC})`}
                  </text>

                  <text
                    x={xC + 12}
                    y={(yC + yB) / 2}
                    className={`text-[11px] font-semibold ${
                      refCorner === 'A' ? 'fill-amber-700 dark:fill-amber-400' : 'fill-emerald-700 dark:fill-emerald-400'
                    }`}
                  >
                    {refCorner === 'A' ? `Depan (${sideBC})` : `Samping (${sideBC})`}
                  </text>

                  <text
                    x={(xA + xC) / 2 - 14}
                    y={(yC + yB) / 2 - 12}
                    textAnchor="end"
                    className="fill-sky-700 dark:fill-sky-400 text-[11px] font-semibold"
                  >
                    Miring ({sideAB})
                  </text>
                </g>
              </svg>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3 text-center">
              <div className="rounded-lg border border-amber-200 dark:border-amber-900/60 bg-amber-50/70 dark:bg-amber-950/30 p-2.5">
                <div className="text-[11px] font-semibold text-amber-800 dark:text-amber-300">▲ Sisi Depan</div>
                <div className="font-mono tabular-nums text-base font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                  {activeFront} cm
                </div>
              </div>
              <div className="rounded-lg border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/70 dark:bg-emerald-950/30 p-2.5">
                <div className="text-[11px] font-semibold text-emerald-800 dark:text-emerald-300">● Sisi Samping</div>
                <div className="font-mono tabular-nums text-base font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                  {activeAdjacent} cm
                </div>
              </div>
              <div className="rounded-lg border border-sky-200 dark:border-sky-900/60 bg-sky-50/70 dark:bg-sky-950/30 p-2.5">
                <div className="text-[11px] font-semibold text-sky-800 dark:text-sky-300">■ Sisi Miring</div>
                <div className="font-mono tabular-nums text-base font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                  {sideAB} cm
                </div>
              </div>
            </div>
          </div>

          {/* Controls & Live Ratios */}
          <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  <label htmlFor="lab1-angle">Sudut A (Lancip): {angleDeg}°</label>
                  <span className="font-mono tabular-nums text-slate-500">∠B = {90 - angleDeg}°</span>
                </div>
                <input
                  id="lab1-angle"
                  type="range"
                  min={15}
                  max={75}
                  value={angleDeg}
                  onChange={(e) => setAngleDeg(Number(e.target.value))}
                  className="w-full accent-sky-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  <label htmlFor="lab1-scale">Skala Kesebangunan: {scale.toFixed(1)}×</label>
                  <span className="text-slate-500">Uji invariansi rasio</span>
                </div>
                <input
                  id="lab1-scale"
                  type="range"
                  min={0.5}
                  max={2.5}
                  step={0.1}
                  value={scale}
                  onChange={(e) => setScale(Number(e.target.value))}
                  className="w-full accent-sky-600 cursor-pointer"
                />
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <div>
                  <span className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    Sudut Referensi (θ)
                  </span>
                  <div className="flex rounded-lg bg-slate-100 dark:bg-slate-800 p-1">
                    <button
                      type="button"
                      onClick={() => setRefCorner('A')}
                      className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                        refCorner === 'A'
                          ? 'bg-white dark:bg-slate-900 text-sky-700 dark:text-sky-400 shadow-sm'
                          : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      ∠A ({angleDeg}°)
                    </button>
                    <button
                      type="button"
                      onClick={() => setRefCorner('B')}
                      className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                        refCorner === 'B'
                          ? 'bg-white dark:bg-slate-900 text-sky-700 dark:text-sky-400 shadow-sm'
                          : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      ∠B ({90 - angleDeg}°)
                    </button>
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    Putar Segitiga
                  </span>
                  <button
                    type="button"
                    onClick={() => setRotation((r) => ((r + 90) % 360) as 0 | 90 | 180 | 270)}
                    className="w-full inline-flex items-center justify-center gap-2 py-2 px-3 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
                    Rotasi ({rotation}°)
                  </button>
                </div>
              </div>
            </div>

            <div className="border-t border-slate-200 dark:border-slate-800 pt-4 space-y-2.5">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Hasil Perbandingan Trigonometri (θ = {activeTheta}°)
              </div>
              <div className="space-y-2 font-mono tabular-nums text-sm">
                <div className="flex items-center justify-between rounded-lg bg-slate-50 dark:bg-slate-800/70 px-3 py-2">
                  <span>sin {activeTheta}° = {activeFront} / {sideAB}</span>
                  <strong className="text-sky-700 dark:text-sky-400">{sinVal.toFixed(3)}</strong>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-slate-50 dark:bg-slate-800/70 px-3 py-2">
                  <span>cos {activeTheta}° = {activeAdjacent} / {sideAB}</span>
                  <strong className="text-emerald-700 dark:text-emerald-400">{cosVal.toFixed(3)}</strong>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-slate-50 dark:bg-slate-800/70 px-3 py-2">
                  <span>tan {activeTheta}° = {activeFront} / {activeAdjacent}</span>
                  <strong className="text-amber-700 dark:text-amber-400">{tanVal.toFixed(3)}</strong>
                </div>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Amati: Ketika menggeser <strong>Skala Kesebangunan</strong> atau memutar segitiga, panjang sisi berubah tetapi nilai sin, cos, dan tan tetap konstan!
              </p>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'clinometer' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400 mb-3">
              <span>Simulasi Lapangan SMA Negeri 1 Pagerbarang</span>
              <span className="font-mono tabular-nums font-semibold text-sky-700 dark:text-sky-400">
                Estimasi Tinggi Tiang = {totalHeight} m
              </span>
            </div>

            <div className="relative w-full aspect-[4/3] max-h-[380px] rounded-xl bg-sky-50/60 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 overflow-hidden">
              <svg viewBox="0 0 440 310" className="w-full h-full" role="img" aria-label="Simulasi klinometer mengukur tiang bendera">
                {/* Ground */}
                <rect x="0" y="265" width="440" height="45" className="fill-emerald-100 dark:fill-emerald-950/60" />
                <line x1="0" y1="265" x2="440" y2="265" stroke="#059669" strokeWidth="2" />

                {/* Observer */}
                <circle cx="75" cy="222" r="8" className="fill-slate-700 dark:fill-slate-200" />
                <line x1="75" y1="230" x2="75" y2="265" stroke="currentColor" className="text-slate-700 dark:text-slate-200" strokeWidth="4" />
                {/* Eye level horizontal line */}
                <line x1="75" y1="222" x2="360" y2="222" stroke="#059669" strokeWidth="1.8" strokeDasharray="5 4" />

                {/* Flagpole scaled cleanly */}
                {(() => {
                  const poleX = 110 + (distanceM / 35) * 240;
                  const topY = Math.max(24, 222 - Math.min(185, upperHeight * 6.5));
                  return (
                    <>
                      <line x1="75" y1="222" x2={poleX} y2="222" stroke="#059669" strokeWidth="2" strokeDasharray="5 4" />
                      {/* Flagpole */}
                      <line x1={poleX} y1={topY} x2={poleX} y2="265" stroke="#334155" className="dark:stroke-slate-300" strokeWidth="5" strokeLinecap="round" />
                      {/* Merah Putih flag */}
                      <rect x={poleX + 2} y={topY} width="32" height="10" fill="#DC2626" />
                      <rect x={poleX + 2} y={topY + 10} width="32" height="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="0.5" />

                      {/* Sightline */}
                      <line x1="75" y1="222" x2={poleX} y2={topY} stroke="#0284C7" strokeWidth="2.5" strokeDasharray="6 3" />

                      {/* Vertical delta highlight */}
                      <line x1={poleX} y1={topY} x2={poleX} y2="222" stroke="#D97706" strokeWidth="4" />

                      {/* Labels */}
                      <text x={(75 + poleX) / 2} y="240" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-400 text-[11px] font-mono font-semibold">
                        Samping d = {distanceM} m
                      </text>
                      <text x={poleX - 8} y={(topY + 222) / 2} textAnchor="end" className="fill-amber-700 dark:fill-amber-400 text-[11px] font-mono font-semibold">
                        h₁ = {upperHeight} m
                      </text>
                      <text x="115" y="213" className="fill-sky-700 dark:fill-sky-400 text-[11px] font-mono font-bold">
                        θ = {elevAngle}°
                      </text>
                      <text x="58" y="250" textAnchor="end" className="fill-slate-600 dark:fill-slate-400 text-[10px] font-mono">
                        mata {eyeHeightM} m
                      </text>
                    </>
                  );
                })()}
              </svg>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  <label htmlFor="clino-dist">Jarak Pengamat (d): {distanceM} m</label>
                </div>
                <input
                  id="clino-dist"
                  type="range"
                  min={5}
                  max={35}
                  step={1}
                  value={distanceM}
                  onChange={(e) => setDistanceM(Number(e.target.value))}
                  className="w-full accent-sky-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  <label htmlFor="clino-angle">Sudut Elevasi (θ): {elevAngle}°</label>
                </div>
                <input
                  id="clino-angle"
                  type="range"
                  min={15}
                  max={75}
                  step={1}
                  value={elevAngle}
                  onChange={(e) => setElevAngle(Number(e.target.value))}
                  className="w-full accent-sky-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  <label htmlFor="clino-eye">Tinggi Mata Pengamat: {eyeHeightM.toFixed(2)} m</label>
                </div>
                <input
                  id="clino-eye"
                  type="range"
                  min={1.2}
                  max={1.9}
                  step={0.05}
                  value={eyeHeightM}
                  onChange={(e) => setEyeHeightM(Number(e.target.value))}
                  className="w-full accent-sky-600 cursor-pointer"
                />
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 p-4 space-y-2 text-sm">
              <div className="font-semibold text-slate-900 dark:text-slate-100">Langkah Perhitungan Tangen:</div>
              <div className="font-mono tabular-nums text-xs space-y-1.5 text-slate-700 dark:text-slate-300">
                <div>1. tan {elevAngle}° = {Math.tan(elevRad).toFixed(3)}</div>
                <div>2. h₁ = d × tan {elevAngle}° = {distanceM} × {Math.tan(elevRad).toFixed(3)} = <strong>{upperHeight} m</strong></div>
                <div>3. Tinggi Total = {upperHeight} + {eyeHeightM.toFixed(2)} = <strong className="text-sky-700 dark:text-sky-400">{totalHeight} m</strong></div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'unit-circle' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400 mb-3">
              <span>Lingkaran Satuan Kuadran I (r = 1)</span>
              <span className="font-mono tabular-nums font-semibold text-sky-700 dark:text-sky-400">
                (cos {circleAngle}°, sin {circleAngle}°) = ({cx.toFixed(3)}, {cy.toFixed(3)})
              </span>
            </div>

            <div className="relative w-full aspect-square max-h-[340px] mx-auto rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-center p-2">
              <svg viewBox="0 0 280 280" className="w-full h-full max-w-[320px]" role="img" aria-label="Lingkaran satuan sudut istimewa">
                {/* Axes */}
                <line x1="35" y1="240" x2="265" y2="240" stroke="currentColor" className="text-slate-400" strokeWidth="1.5" />
                <line x1="40" y1="20" x2="40" y2="245" stroke="currentColor" className="text-slate-400" strokeWidth="1.5" />
                {/* Quarter circle r=180 */}
                <path d="M 220 240 A 180 180 0 0 0 40 60" fill="none" stroke="currentColor" className="text-slate-300 dark:text-slate-700" strokeWidth="2" />

                {(() => {
                  const px = 40 + cx * 180;
                  const py = 240 - cy * 180;
                  return (
                    <>
                      {/* cos segment */}
                      <line x1="40" y1="240" x2={px} y2="240" stroke="#059669" strokeWidth="4" />
                      {/* sin segment */}
                      <line x1={px} y1="240" x2={px} y2={py} stroke="#D97706" strokeWidth="4" />
                      {/* radius 1 */}
                      <line x1="40" y1="240" x2={px} y2={py} stroke="#0284C7" strokeWidth="3.5" />
                      <circle cx={px} cy={py} r="6" fill="#0284C7" />
                      <text x={px + 8} y={py - 8} className="fill-slate-800 dark:fill-slate-100 text-[11px] font-mono font-bold">
                        θ = {circleAngle}°
                      </text>
                      <text x={(40 + px) / 2} y="258" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-400 text-[11px] font-mono font-semibold">
                        cos θ = {cx.toFixed(2)}
                      </text>
                      <text x={px + 8} y={(240 + py) / 2} className="fill-amber-700 dark:fill-amber-400 text-[11px] font-mono font-semibold">
                        sin θ = {cy.toFixed(2)}
                      </text>
                    </>
                  );
                })()}
              </svg>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div>
                <span className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Pilih Cepat Sudut Istimewa:
                </span>
                <div className="flex flex-wrap gap-2">
                  {[0, 30, 45, 60, 90].map((ang) => (
                    <button
                      key={ang}
                      type="button"
                      onClick={() => setCircleAngle(ang)}
                      className={`px-3.5 py-2 rounded-lg text-xs font-mono font-bold transition-colors cursor-pointer ${
                        circleAngle === ang
                          ? 'bg-sky-600 text-white'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700'
                      }`}
                    >
                      {ang}°
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  <label htmlFor="circle-slider">Geser Sudut Bebas: {circleAngle}°</label>
                </div>
                <input
                  id="circle-slider"
                  type="range"
                  min={0}
                  max={90}
                  value={circleAngle}
                  onChange={(e) => setCircleAngle(Number(e.target.value))}
                  className="w-full accent-sky-600 cursor-pointer"
                />
              </div>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-xs font-mono tabular-nums">
                <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                  <tr>
                    <th className="px-3 py-2">Sudut</th>
                    <th className="px-3 py-2">sin θ</th>
                    <th className="px-3 py-2">cos θ</th>
                    <th className="px-3 py-2">tan θ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {SPECIAL_ANGLES_TABLE.map((row) => (
                    <tr
                      key={row.angle}
                      onClick={() => setCircleAngle(row.angle)}
                      className={`cursor-pointer transition-colors ${
                        circleAngle === row.angle
                          ? 'bg-sky-50 dark:bg-sky-950/40 font-bold text-sky-800 dark:text-sky-300'
                          : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                      }`}
                    >
                      <td className="px-3 py-2">{row.angle}°</td>
                      <td className="px-3 py-2">{row.sin}</td>
                      <td className="px-3 py-2">{row.cos}</td>
                      <td className="px-3 py-2">{row.tan}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {specialMatch ? (
              <div className="rounded-lg bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800 p-3 text-xs text-sky-900 dark:text-sky-200">
                <strong>Nilai Eksak {specialMatch.angle}°:</strong> sin = {specialMatch.sin}, cos = {specialMatch.cos}, tan = {specialMatch.tan}.
              </div>
            ) : (
              <div className="rounded-lg bg-slate-50 dark:bg-slate-800 p-3 text-xs font-mono tabular-nums text-slate-700 dark:text-slate-300">
                Nilai hampiran {circleAngle}°: sin ≈ {cy.toFixed(4)} · cos ≈ {cx.toFixed(4)} · tan ≈{' '}
                {Math.abs(cx) < 0.0001 ? 'Tak terdefinisi' : (cy / cx).toFixed(4)}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
