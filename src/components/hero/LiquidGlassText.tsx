'use client';

import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';

/**
 * Liquid Glass / Molded Acrylic Droplet Typography
 * - Background & 3D obsidian bust stay 100% sharp, dark, and unobstructed.
 * - Text fill is completely transparent inside a single unrotated coordinate box (0px drift).
 * - Uses SVG heightmap bevel + feSpecularLighting + subtle feTurbulence/feDisplacementMap
 *   for genuine glossy curved top-left specular rims & bottom-right refraction shadows.
 * - Faint clear-glass sheen (brightness(1.15) contrast(1.1)) clipped strictly to the glyphs
 *   via a pixel-exact canvas alpha mask — pointer-events-none throughout.
 */
export function LiquidGlassText({
  lines = ['ARPIT', 'DALAL'],
}: {
  lines?: readonly string[];
}) {
  const innerRef = useRef<HTMLDivElement>(null);
  const [maskUrl, setMaskUrl] = useState<string | null>(null);
  const [dims, setDims] = useState({ w: 860, h: 270 });

  useLayoutEffect(() => {
    const el = innerRef.current;
    if (!el) return;
    const sync = () => {
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      if (w > 0 && h > 0) setDims({ w, h });
    };
    sync();
    const ro = new ResizeObserver(sync);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Build exact glyph alpha mask strictly for the clear brightness/contrast glass sheen
  useEffect(() => {
    let cancelled = false;
    const build = () => {
      const w = Math.max(1, Math.round(dims.w));
      const h = Math.max(1, Math.round(dims.h));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      const canvas = document.createElement('canvas');
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.scale(dpr, dpr);
      const vbW = 1000;
      const vbH = 310;
      const sx = w / vbW;
      const sy = h / vbH;
      const fontSize = 152 * sx;

      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      ctx.font = `800 ${fontSize}px "Syne", system-ui, sans-serif`;

      ctx.fillText(lines[0], (vbW / 2) * sx, 132 * sy);
      ctx.fillText(lines[1], (vbW / 2) * sx, 268 * sy);

      if (!cancelled) setMaskUrl(canvas.toDataURL('image/png'));
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) build();
      });
    } else {
      build();
    }
    return () => {
      cancelled = true;
    };
  }, [dims, lines]);

  const vbW = 1000;
  const vbH = 310;
  const textStyle: React.CSSProperties = {
    fontFamily: 'var(--font-display)',
    fontWeight: 800,
    fontSize: '152px',
    letterSpacing: '-0.03em',
  };

  return (
    <div className="pointer-events-none mx-auto -rotate-[2deg] select-none">
      {/* Unrotated box guarantees exact pixel alignment between sheen mask & SVG specular filter */}
      <div ref={innerRef} className="relative aspect-[1000/310] w-[min(88vw,860px)]">
        {/* Layer 1: Clear optical brightness/contrast glass sheen clipped strictly inside letters */}
        {maskUrl && (
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              backdropFilter: 'brightness(1.22) contrast(1.14) saturate(1.15)',
              WebkitBackdropFilter: 'brightness(1.22) contrast(1.14) saturate(1.15)',
              background:
                'linear-gradient(145deg, rgba(255,255,255,0.22) 0%, rgba(244,245,247,0.09) 48%, rgba(255,255,255,0.16) 100%)',
              maskImage: `url(${maskUrl})`,
              WebkitMaskImage: `url(${maskUrl})`,
              maskSize: '100% 100%',
              WebkitMaskSize: '100% 100%',
              maskRepeat: 'no-repeat',
              WebkitMaskRepeat: 'no-repeat',
            }}
          />
        )}

        {/* Layer 2: Molded transparent liquid-glass bevel, specular top-left highlights & bottom-right refraction */}
        <svg
          viewBox={`0 0 ${vbW} ${vbH}`}
          preserveAspectRatio="xMidYMid meet"
          className="relative h-full w-full overflow-visible"
          aria-hidden="true"
        >
          <defs>
            {/* Primary SVG liquid-glass specular bevel + subtle curved edge refraction */}
            <filter
              id="liquid-glass"
              x="-12%"
              y="-18%"
              width="124%"
              height="136%"
              colorInterpolationFilters="sRGB"
            >
              {/* Soft curved dome heightmap derived strictly from letter alpha */}
              <feGaussianBlur in="SourceAlpha" stdDeviation="3.8" result="dome" />

              {/* Subtle organic fluid ripple for glass droplet feel (kept tight for crisp legibility) */}
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.014 0.022"
                numOctaves="2"
                seed="7"
                result="ripple"
              />
              <feDisplacementMap
                in="dome"
                in2="ripple"
                scale="3.2"
                xChannelSelector="R"
                yChannelSelector="G"
                result="curvedDome"
              />

              {/* Glossy top-left specular white rim reflection */}
              <feSpecularLighting
                in="curvedDome"
                surfaceScale="7"
                specularConstant="1.65"
                specularExponent="30"
                lightingColor="#FFFFFF"
                result="specRaw"
              >
                <fePointLight x="-260" y="-340" z="280" />
              </feSpecularLighting>
              <feComposite in="specRaw" in2="SourceAlpha" operator="in" result="specTopLeft" />

              {/* Secondary subtle bottom-right cool bounce highlight for thick acrylic edge */}
              <feSpecularLighting
                in="curvedDome"
                surfaceScale="5.5"
                specularConstant="0.55"
                specularExponent="22"
                lightingColor="#B8DCFF"
                result="specBounceRaw"
              >
                <fePointLight x="1280" y="620" z="190" />
              </feSpecularLighting>
              <feComposite in="specBounceRaw" in2="SourceAlpha" operator="in" result="specBounce" />

              {/* Dark bottom-right inner refraction shadow */}
              <feOffset in="SourceAlpha" dx="2.5" dy="3" result="shadowOff" />
              <feGaussianBlur in="shadowOff" stdDeviation="2.6" result="shadowBlur" />
              <feComposite in="SourceAlpha" in2="shadowBlur" operator="out" result="innerEdge" />
              <feFlood floodColor="rgba(0,0,0,0.65)" result="darkColor" />
              <feComposite in="darkColor" in2="innerEdge" operator="in" result="innerShadow" />

              {/* Subtle semi-opaque milky acrylic body so letters read clearly while staying translucent */}
              <feFlood floodColor="rgba(244,245,247,0.18)" result="glassBodyTint" />
              <feComposite in="glassBodyTint" in2="SourceAlpha" operator="in" result="glassBody" />

              {/* Merge molded acrylic body + inner refraction + specular reflections */}
              <feMerge>
                <feMergeNode in="glassBody" />
                <feMergeNode in="innerShadow" />
                <feMergeNode in="specBounce" />
                <feMergeNode in="specTopLeft" />
              </feMerge>
            </filter>

            {/* Razor-thin top-left crisp glossy rim gradient (bright white -> subtle shadow) */}
            <linearGradient id="glass-rim-highlight" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.88)" />
              <stop offset="28%" stopColor="rgba(255,255,255,0.38)" />
              <stop offset="55%" stopColor="rgba(255,255,255,0.12)" />
              <stop offset="82%" stopColor="rgba(0,0,0,0.35)" />
              <stop offset="100%" stopColor="rgba(0,0,0,0.65)" />
            </linearGradient>
          </defs>

          {/* Filtered translucent liquid-glass body (sharp bust shines right through!) */}
          <g filter="url(#liquid-glass)">
            <text x={vbW / 2} y={132} textAnchor="middle" fill="#ffffff" style={textStyle}>
              {lines[0]}
            </text>
            <text x={vbW / 2} y={268} textAnchor="middle" fill="#ffffff" style={textStyle}>
              {lines[1]}
            </text>
          </g>

          {/* Fine curved specular rim catchlight (1.3px — crisp molded edge!) */}
          <g>
            <text
              x={vbW / 2}
              y={132}
              textAnchor="middle"
              fill="none"
              stroke="url(#glass-rim-highlight)"
              strokeWidth="1.3"
              style={textStyle}
            >
              {lines[0]}
            </text>
            <text
              x={vbW / 2}
              y={268}
              textAnchor="middle"
              fill="none"
              stroke="url(#glass-rim-highlight)"
              strokeWidth="1.3"
              style={textStyle}
            >
              {lines[1]}
            </text>
          </g>
        </svg>
      </div>
    </div>
  );
}
