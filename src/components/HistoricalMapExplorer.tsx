import React, { useState } from 'react';
import { MapPin, Route, Info, ExternalLink, Layers } from 'lucide-react';
import { HISTORICAL_MAP_EPOCHS } from '../data/mapsData';

interface HistoricalMapExplorerProps {
  initialEpochId?: string;
  embedded?: boolean;
}

export const HistoricalMapExplorer: React.FC<HistoricalMapExplorerProps> = ({
  initialEpochId,
  embedded = false
}) => {
  const [selectedId, setSelectedId] = useState(
    initialEpochId || HISTORICAL_MAP_EPOCHS[1].id
  );
  const [showModernOutline, setShowModernOutline] = useState(true);
  const [activePolityIdx, setActivePolityIdx] = useState(0);

  const epoch =
    HISTORICAL_MAP_EPOCHS.find((e) => e.id === selectedId) || HISTORICAL_MAP_EPOCHS[0];
  const focusedPolity = epoch.polities[activePolityIdx] || epoch.polities[0];

  return (
    <section className={embedded ? '' : 'relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-6'}>
      {!embedded && (
        <div className="mb-8 border-b border-white/10 pb-8">
          <span className="font-chrono text-xs uppercase tracking-[0.25em] text-sky-300">
            HISTORICAL CARTOGRAPHY & ROUTES
          </span>
          <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-5xl">
            HISTORICAL MAP EXPLORER
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-300 sm:text-base">
            Trace shifting empires, capitals, maritime monsoon corridors, and continental highways across Indian history — clearly distinguished from modern national borders.
          </p>
        </div>
      )}

      <div className="glass-panel rounded-3xl p-5 sm:p-8">
        <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <span className="font-chrono text-xs uppercase tracking-widest text-amber-300">
              TERRITORIAL & ROUTE CHRONOLOGY
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold text-white">{epoch.title}</h2>
            <p className="text-xs text-slate-300 sm:text-sm">{epoch.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={() => setShowModernOutline((v) => !v)}
            className={`inline-flex items-center gap-2 self-start rounded-xl border px-3.5 py-2 text-xs font-medium transition ${
              showModernOutline
                ? 'border-sky-400/50 bg-sky-500/15 text-sky-200'
                : 'border-white/15 bg-white/5 text-slate-300'
            }`}
          >
            <Layers className="h-4 w-4" />
            <span>Modern Reference Outline: {showModernOutline ? 'ON' : 'OFF'}</span>
          </button>
        </div>

        {/* Epoch Selector Bar */}
        <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
          {HISTORICAL_MAP_EPOCHS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setSelectedId(item.id);
                setActivePolityIdx(0);
              }}
              className={`shrink-0 rounded-xl border px-3.5 py-2 text-left transition ${
                item.id === epoch.id
                  ? 'border-amber-400 bg-amber-500/20 text-amber-100'
                  : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25'
              }`}
            >
              <div className="font-chrono text-[10px] text-amber-300">{item.dateLabel}</div>
              <div className="text-xs font-semibold">{item.polities[0].name}</div>
            </button>
          ))}
        </div>

        {/* Map Canvas + Details */}
        <div className="grid items-start gap-6 lg:grid-cols-12">
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#050811] p-4 lg:col-span-7">
            <div className="mb-2 flex items-center justify-between font-chrono text-[11px] text-slate-400">
              <span>DATE: {epoch.dateLabel}</span>
              <span className="text-sky-300">SCHEMATIC HISTORICAL CARTOGRAPHY</span>
            </div>

            <svg
              viewBox="0 0 600 500"
              className="w-full rounded-xl bg-gradient-to-b from-[#071124] to-[#040710]"
              role="img"
              aria-label={`Historical map of ${epoch.title}`}
            >
              {/* Longitude/Latitude Grid */}
              <defs>
                <pattern id="mapgrid" width="50" height="50" patternUnits="userSpaceOnUse">
                  <path
                    d="M 50 0 L 0 0 0 50"
                    fill="none"
                    stroke="rgba(255,255,255,0.04)"
                    strokeWidth="1"
                  />
                </pattern>
              </defs>
              <rect width="600" height="500" fill="url(#mapgrid)" />

              {/* Arabian Sea / Bay of Bengal Labels */}
              <text x="85" y="385" fill="rgba(56,189,248,0.28)" fontSize="13" className="font-chrono">
                ARABIAN SEA
              </text>
              <text x="395" y="375" fill="rgba(56,189,248,0.28)" fontSize="13" className="font-chrono">
                BAY OF BENGAL
              </text>

              {/* Stylized Base Landmass (Indian Subcontinent + Margins) */}
              <path
                d="M110,95 L235,85 L315,108 L365,162 L448,180 L482,165 L495,215 L455,248 L430,238 L398,245 L335,365 L312,455 L268,420 L225,310 L205,258 L155,235 L110,205 Z"
                fill="rgba(30,41,59,0.45)"
                stroke="rgba(148,163,184,0.2)"
                strokeWidth="1.2"
              />

              {/* Optional Modern Sovereign Reference Dashed Silhouette */}
              {showModernOutline && (
                <path
                  d="M252,102 L315,112 L345,172 L428,195 L455,180 L435,245 L395,240 L315,442 L262,405 L215,255 L242,175 Z"
                  fill="none"
                  stroke="rgba(56,189,248,0.4)"
                  strokeWidth="1.4"
                  strokeDasharray="5 5"
                />
              )}

              {/* Historical Empire / Polity Polygons */}
              {epoch.polities.map((poly, idx) => {
                const active = idx === activePolityIdx;
                return (
                  <g
                    key={poly.name}
                    onClick={() => setActivePolityIdx(idx)}
                    className="cursor-pointer"
                  >
                    <path
                      d={poly.pathD}
                      fill={poly.color}
                      fillOpacity={active ? 0.34 : 0.16}
                      stroke={poly.color}
                      strokeWidth={active ? 2.5 : 1.4}
                    />
                    <circle
                      cx={poly.capital.x}
                      cy={poly.capital.y}
                      r={active ? 6.5 : 4.5}
                      fill="#ffffff"
                      stroke={poly.color}
                      strokeWidth="2.5"
                    />
                    <text
                      x={poly.capital.x + 10}
                      y={poly.capital.y + 4}
                      fill="#f8fafc"
                      fontSize="11"
                      fontWeight="600"
                      className="font-display"
                    >
                      {poly.capital.name}
                    </text>
                  </g>
                );
              })}

              {/* Trade Routes */}
              {epoch.tradeRoutes.map((route) => (
                <g key={route.name}>
                  <polyline
                    points={route.points}
                    fill="none"
                    stroke={route.color}
                    strokeWidth="2.5"
                    strokeDasharray="6 4"
                  />
                </g>
              ))}
            </svg>

            <div className="mt-3 flex flex-wrap items-center gap-4 text-[11px] text-slate-400">
              {showModernOutline && (
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block h-0.5 w-4 border-t border-dashed border-sky-400" />
                  Dashed line: Modern reference coastline/outline (for comparison only)
                </span>
              )}
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-2.5 w-2.5 rounded-full bg-white ring-2 ring-amber-400" />
                Historical Capital / Center
              </span>
            </div>
          </div>

          {/* Territory & Route Panel */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
              <div className="font-chrono text-[11px] uppercase tracking-wider text-amber-300">
                SELECTABLE REALMS & EMPIRES
              </div>
              <div className="mt-3 space-y-2">
                {epoch.polities.map((poly, idx) => (
                  <button
                    key={poly.name}
                    type="button"
                    onClick={() => setActivePolityIdx(idx)}
                    className={`w-full rounded-xl border p-3 text-left transition ${
                      idx === activePolityIdx
                        ? 'border-amber-400/55 bg-amber-500/10'
                        : 'border-white/10 bg-white/[0.03] hover:border-white/25'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display text-sm font-bold text-white">{poly.name}</span>
                      <span
                        className="h-3 w-3 rounded-full"
                        style={{ backgroundColor: poly.color }}
                      />
                    </div>
                    <div className="mt-1 flex items-center gap-1 font-chrono text-[11px] text-amber-200">
                      <MapPin className="h-3 w-3" />
                      <span>Center: {poly.capital.name}</span>
                    </div>
                  </button>
                ))}
              </div>

              {focusedPolity && (
                <p className="mt-3 rounded-xl bg-white/[0.03] p-3 text-xs leading-relaxed text-slate-300">
                  {focusedPolity.description}
                </p>
              )}
            </div>

            {epoch.tradeRoutes.map((route) => (
              <div
                key={route.name}
                className="rounded-2xl border border-sky-400/25 bg-sky-950/15 p-4"
              >
                <div className="flex items-center gap-2 font-chrono text-xs text-sky-300">
                  <Route className="h-4 w-4" />
                  <span>{route.name}</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{route.notes}</p>
              </div>
            ))}

            <div className="flex items-start gap-2 rounded-2xl border border-amber-400/25 bg-amber-950/15 p-3.5 text-xs text-amber-100/90">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
              <span>{epoch.boundaryDisclaimer}</span>
            </div>

            <div className="flex flex-wrap gap-2">
              {epoch.sources.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-sky-300 hover:underline"
                >
                  <span>{s.institution}</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
