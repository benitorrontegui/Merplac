import React from 'react';

interface LogoProps {
  className?: string; // Optional class for sizing containing div
  variant?: 'full' | 'icon' | 'white'; // Full branding vs. just the icon symbol, or all-white version
}

export default function MerplacLogo({ className = 'h-16', variant = 'full' }: LogoProps) {
  // SVG gradients allow us to match the premium metallic/silver feel of the real logo,
  // while the leaf colors match the organic green rosette in the user's attachment.
  return (
    <div className={`inline-flex items-center select-none ${className}`}>
      <svg
        viewBox="0 0 340 160"
        className="w-full h-full object-contain"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Silver metallic gradient mimicking the physical lead/mercury/antimony textures */}
          <linearGradient id="silver-hand" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D8D8D8" />
            <stop offset="30%" stopColor="#AEAEAE" />
            <stop offset="70%" stopColor="#7E7E7E" />
            <stop offset="100%" stopColor="#C4C4C4" />
          </linearGradient>

          {/* Premium silver metallic gradient for text */}
          <linearGradient id="silver-text" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#F5F5F5" />
            <stop offset="15%" stopColor="#D3D3D3" />
            <stop offset="50%" stopColor="#9C9C9C" />
            <stop offset="85%" stopColor="#7B7B7B" />
            <stop offset="100%" stopColor="#969696" />
          </linearGradient>

          {/* Shadow gradient for below the emblem */}
          <radialGradient id="soft-shadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(0,0,0,0.15)" />
            <stop offset="100%" stopColor="rgba(0,0,0,0)" />
          </radialGradient>
        </defs>

        {/* EMBLEM (Hands + Rosette) */}
        <g transform="translate(170, 48)">
          {/* Subtle floor reflection shadow under hands */}
          <ellipse cx="0" cy="38" rx="28" ry="4" fill={variant === 'white' ? 'none' : 'url(#soft-shadow)'} />

          {/* 1. GREEN ROSETTE / LEAF STAR (8-lobed recycling/organic symbol) */}
          <g transform="scale(0.85) translate(0, -5)">
            {/* We code 8 petals rotated around center (0,0) with varying shades of green/olive matching the user's logo */}
            {/* Petal 1: 0 deg (top) */}
            <path
              d="M 0 0 C -7 -13, -7 -28, 0 -38 C 7 -28, 7 -13, 0 0"
              fill={variant === 'white' ? '#FFFFFF' : '#8AA42E'}
            />
            {/* Petal 2: 45 deg */}
            <path
              d="M 0 0 C -7 -13, -7 -28, 0 -38 C 7 -28, 7 -13, 0 0"
              fill={variant === 'white' ? '#FFFFFF' : '#9EBA36'}
              transform="rotate(45)"
            />
            {/* Petal 3: 90 deg */}
            <path
              d="M 0 0 C -7 -13, -7 -28, 0 -38 C 7 -28, 7 -13, 0 0"
              fill={variant === 'white' ? '#FFFFFF' : '#7D952A'}
              transform="rotate(90)"
            />
            {/* Petal 4: 135 deg */}
            <path
              d="M 0 0 C -7 -13, -7 -28, 0 -38 C 7 -28, 7 -13, 0 0"
              fill={variant === 'white' ? '#FFFFFF' : '#ABD23C'}
              transform="rotate(135)"
            />
            {/* Petal 5: 180 deg */}
            <path
              d="M 0 0 C -7 -13, -7 -28, 0 -38 C 7 -28, 7 -13, 0 0"
              fill={variant === 'white' ? '#FFFFFF' : '#8AA42E'}
              transform="rotate(180)"
            />
            {/* Petal 6: 225 deg */}
            <path
              d="M 0 0 C -7 -13, -7 -28, 0 -38 C 7 -28, 7 -13, 0 0"
              fill={variant === 'white' ? '#FFFFFF' : '#9EBA36'}
              transform="rotate(225)"
            />
            {/* Petal 7: 270 deg */}
            <path
              d="M 0 0 C -7 -13, -7 -28, 0 -38 C 7 -28, 7 -13, 0 0"
              fill={variant === 'white' ? '#FFFFFF' : '#7D952A'}
              transform="rotate(270)"
            />
            {/* Petal 8: 315 deg */}
            <path
              d="M 0 0 C -7 -13, -7 -28, 0 -38 C 7 -28, 7 -13, 0 0"
              fill={variant === 'white' ? '#FFFFFF' : '#ABD23C'}
              transform="rotate(315)"
            />

            {/* Bright center highlight leaf accent */}
            <circle cx="0" cy="0" r="3" fill="#FFFFFF" opacity="0.8" />
          </g>

          {/* 2. PROTECTING METALLIC SILVER HANDS */}
          {/* Left Hand */}
          <path
            d="M -5 2 C -18 2, -35 15, -34 32 C -34 40, -18 43, -15 43 C -18 40, -26 31, -26 21 C -26 12, -18 3, -5 2 Z"
            fill={variant === 'white' ? '#FFFFFF' : 'url(#silver-hand)'}
          />
          {/* Right Hand (Perfect mirrored layout) */}
          <path
            d="M 5 2 C 18 2, 35 15, 34 32 C 34 40, 18 43, 15 43 C 18 40, 26 31, 26 21 C 26 12, 18 3, 5 2 Z"
            fill={variant === 'white' ? '#FFFFFF' : 'url(#silver-hand)'}
          />
        </g>

        {/* BRAND TEXTS - RENDERED ONLY ON 'FULL' VARIANT */}
        {variant !== 'icon' && (
          <g>
            {/* "MERPLAC" text in bold metallic design with stroke */}
            <text
              x="170"
              y="120"
              textAnchor="middle"
              fontFamily="'Space Grotesk', 'Inter', -apple-system, sans-serif"
              fontWeight="800"
              fontSize="40"
              letterSpacing="2.5"
              fill={variant === 'white' ? '#FFFFFF' : 'url(#silver-text)'}
              stroke={variant === 'white' ? '#FFFFFF' : '#8A8A8A'}
              strokeWidth="0.8"
            >
              MERPLAC
            </text>

            {/* "PLANTA RECICLADORA DE BATERIAS" Subtitle exactly matching user colors */}
            <text
              x="170"
              y="142"
              textAnchor="middle"
              fontFamily="'Space Grotesk', -apple-system, sans-serif"
              fontWeight="700"
              fontSize="10"
              letterSpacing="2.2"
              fill={variant === 'white' ? '#FFFFFF' : '#8AA42E'}
            >
              PLANTA RECICLADORA DE BATERIAS
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}
