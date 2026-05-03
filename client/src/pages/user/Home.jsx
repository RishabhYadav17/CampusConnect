import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { getEvents } from "../../services/eventService.js";
import {
  formatDate,
  formatCurrency,
  truncate,
  getError,
} from "../../utils/helpers.js";
import Loader from "../../components/common/Loader.jsx";

/* ══════════════════════════════════════
   ANIMATED COUNTER
══════════════════════════════════════ */
function Counter({ target, suffix = "" }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        let start = 0;
        const end = parseInt(target);
        const step = Math.ceil(end / (1800 / 16));
        const timer = setInterval(() => {
          start = Math.min(start + step, end);
          setCount(start);
          if (start >= end) clearInterval(timer);
        }, 16);
      },
      { threshold: 0.5 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);
  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

/* ══════════════════════════════════════
   HERO SVG — WORLD-CLASS STADIUM NIGHT
══════════════════════════════════════ */
function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 560 500"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        width: "100%",
        maxWidth: "560px",
        height: "auto",
        filter: "drop-shadow(0 30px 60px rgba(22,163,74,0.15))",
      }}
    >
      <defs>
        {/* Sky gradient */}
        <linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0a0f1e" />
          <stop offset="60%" stopColor="#0f1f3d" />
          <stop offset="100%" stopColor="#16a34a" stopOpacity="0.3" />
        </linearGradient>
        {/* Field gradient */}
        <linearGradient id="fieldG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#15803d" />
          <stop offset="50%" stopColor="#16a34a" />
          <stop offset="100%" stopColor="#14532d" />
        </linearGradient>
        {/* Field stripes */}
        <linearGradient id="stripeG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#166534" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#166534" stopOpacity="0" />
        </linearGradient>
        {/* Stadium stands left */}
        <linearGradient id="standLG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1e3a5f" />
          <stop offset="100%" stopColor="#0f2040" />
        </linearGradient>
        {/* Stadium stands right */}
        <linearGradient id="standRG" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e3a5f" />
          <stop offset="100%" stopColor="#0f2040" />
        </linearGradient>
        {/* Floodlight beam */}
        <linearGradient id="beamLG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fef9c3" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#fef9c3" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="beamRG" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fef9c3" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#fef9c3" stopOpacity="0" />
        </linearGradient>
        {/* Trophy gradient */}
        <linearGradient id="trophyG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="50%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#d97706" />
        </linearGradient>
        {/* Trophy shine */}
        <linearGradient id="trophyShineG" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#fef9c3" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#fef9c3" stopOpacity="0" />
        </linearGradient>
        {/* Player body */}
        <linearGradient id="playerG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#e2e8f0" />
        </linearGradient>
        {/* Player jersey accent */}
        <linearGradient id="jerseyG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#16a34a" />
          <stop offset="100%" stopColor="#15803d" />
        </linearGradient>
        {/* Ball shadow */}
        <radialGradient id="ballShadowG" cx="50%" cy="50%">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
        {/* Glow green */}
        <radialGradient id="glowG" cx="50%" cy="50%">
          <stop offset="0%" stopColor="#4ade80" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#4ade80" stopOpacity="0" />
        </radialGradient>
        {/* Star gradient */}
        <radialGradient id="starG" cx="50%" cy="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        {/* Crowd glow */}
        <radialGradient id="crowdGlowG" cx="50%" cy="0%">
          <stop offset="0%" stopColor="#4ade80" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#4ade80" stopOpacity="0" />
        </radialGradient>
        {/* Clip path for scene */}
        <clipPath id="sceneClip">
          <rect x="10" y="10" width="540" height="480" rx="28" />
        </clipPath>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="softGlow">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* ── Card background ── */}
      <rect
        x="10"
        y="10"
        width="540"
        height="480"
        rx="28"
        fill="url(#skyG)"
        stroke="rgba(74,222,128,0.15)"
        strokeWidth="1.5"
      />

      {/* ── Stars ── */}
      {[
        [50, 40],
        [120, 25],
        [200, 35],
        [290, 20],
        [370, 30],
        [440, 22],
        [500, 40],
        [80, 60],
        [160, 15],
        [320, 45],
        [480, 55],
      ].map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={i % 3 === 0 ? 1.5 : 1}
          fill="#ffffff"
          opacity={0.4 + Math.random() * 0.4}
        >
          <animate
            attributeName="opacity"
            values="0.3;1;0.3"
            dur={`${2 + i * 0.3}s`}
            repeatCount="indefinite"
          />
        </circle>
      ))}

      {/* ── Background glow ── */}
      <ellipse cx="280" cy="300" rx="200" ry="120" fill="url(#crowdGlowG)" />

      {/* ── LEFT STADIUM STANDS ── */}
      <path
        d="M10 400 L10 180 Q10 160 30 155 L140 130 Q155 128 158 145 L165 400 Z"
        fill="url(#standLG)"
        stroke="rgba(74,222,128,0.1)"
        strokeWidth="0.5"
      />
      {/* Stand rows */}
      {[145, 165, 185, 205, 225, 245, 265, 285, 305, 325, 345, 365, 385].map(
        (y, i) => (
          <line
            key={i}
            x1={10 + i * 0.5}
            y1={y}
            x2={158 + i * 0.3}
            y2={y}
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="1"
          />
        ),
      )}
      {/* Crowd dots left */}
      {Array.from({ length: 48 }).map((_, i) => {
        const row = Math.floor(i / 8);
        const col = i % 8;
        const x = 18 + col * 18 + row * 2;
        const y = 148 + row * 18;
        if (x > 155) return null;
        const colors = [
          "#ef4444",
          "#3b82f6",
          "#ffffff",
          "#fbbf24",
          "#a78bfa",
          "#fb923c",
        ];
        return (
          <circle
            key={i}
            cx={x}
            cy={y}
            r="3.5"
            fill={colors[i % colors.length]}
            opacity="0.75"
          />
        );
      })}

      {/* ── RIGHT STADIUM STANDS ── */}
      <path
        d="M550 400 L550 180 Q550 160 530 155 L420 130 Q405 128 402 145 L395 400 Z"
        fill="url(#standRG)"
        stroke="rgba(74,222,128,0.1)"
        strokeWidth="0.5"
      />
      {[145, 165, 185, 205, 225, 245, 265, 285, 305, 325, 345, 365, 385].map(
        (y, i) => (
          <line
            key={i}
            x1={395}
            y1={y}
            x2={550}
            y2={y}
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="1"
          />
        ),
      )}
      {Array.from({ length: 48 }).map((_, i) => {
        const row = Math.floor(i / 8);
        const col = i % 8;
        const x = 540 - col * 18 - row * 2;
        const y = 148 + row * 18;
        if (x < 398) return null;
        const colors = [
          "#22c55e",
          "#f472b6",
          "#ffffff",
          "#60a5fa",
          "#fde047",
          "#fb923c",
        ];
        return (
          <circle
            key={i}
            cx={x}
            cy={y}
            r="3.5"
            fill={colors[i % colors.length]}
            opacity="0.75"
          />
        );
      })}

      {/* ── FLOODLIGHT POLES LEFT ── */}
      <rect x="25" y="60" width="8" height="100" rx="3" fill="#334155" />
      <rect x="20" y="58" width="18" height="8" rx="3" fill="#475569" />
      {/* Beams */}
      <polygon
        points="29,66 180,350 120,380 20,80"
        fill="url(#beamLG)"
        opacity="0.25"
      />
      <polygon
        points="29,66 300,380 200,390 20,80"
        fill="url(#beamLG)"
        opacity="0.12"
      />
      {/* Bulbs */}
      {[21, 29, 37].map((x, i) => (
        <circle
          key={i}
          cx={x}
          cy="62"
          r="3.5"
          fill="#fef9c3"
          filter="url(#glow)"
          opacity="0.9"
        />
      ))}

      {/* ── FLOODLIGHT POLES RIGHT ── */}
      <rect x="527" y="60" width="8" height="100" rx="3" fill="#334155" />
      <rect x="522" y="58" width="18" height="8" rx="3" fill="#475569" />
      <polygon
        points="531,66 380,350 440,380 540,80"
        fill="url(#beamRG)"
        opacity="0.25"
      />
      <polygon
        points="531,66 260,380 360,390 540,80"
        fill="url(#beamRG)"
        opacity="0.12"
      />
      {[523, 531, 539].map((x, i) => (
        <circle
          key={i}
          cx={x}
          cy="62"
          r="3.5"
          fill="#fef9c3"
          filter="url(#glow)"
          opacity="0.9"
        />
      ))}

      {/* ── FOOTBALL FIELD ── */}
      {/* Field base */}
      <ellipse cx="280" cy="430" rx="230" ry="70" fill="url(#fieldG)" />
      {/* Field stripes */}
      {[0, 1, 2, 3, 4].map((i) => (
        <ellipse
          key={i}
          cx="280"
          cy="430"
          rx={230 - i * 40}
          ry={70 - i * 12}
          fill="none"
          stroke="url(#stripeG)"
          strokeWidth={i % 2 === 0 ? 12 : 0}
          opacity="0.3"
        />
      ))}
      {/* Center circle */}
      <ellipse
        cx="280"
        cy="430"
        rx="55"
        ry="18"
        fill="none"
        stroke="rgba(255,255,255,0.25)"
        strokeWidth="1.5"
      />
      <line
        x1="280"
        y1="365"
        x2="280"
        y2="490"
        stroke="rgba(255,255,255,0.2)"
        strokeWidth="1.5"
      />
      {/* Penalty areas */}
      <ellipse
        cx="280"
        cy="370"
        rx="100"
        ry="28"
        fill="none"
        stroke="rgba(255,255,255,0.15)"
        strokeWidth="1.2"
      />
      <ellipse
        cx="280"
        cy="488"
        rx="100"
        ry="28"
        fill="none"
        stroke="rgba(255,255,255,0.15)"
        strokeWidth="1.2"
      />
      {/* Corner flags */}
      {[
        [65, 375],
        [495, 375],
      ].map(([x, y], i) => (
        <g key={i}>
          <line
            x1={x}
            y1={y}
            x2={x}
            y2={y - 18}
            stroke="#ef4444"
            strokeWidth="2"
          />
          <polygon
            points={`${x},${y - 18} ${x + 10},${y - 14} ${x},${y - 10}`}
            fill="#ef4444"
          />
        </g>
      ))}

      {/* ── GOAL ── */}
      <g opacity="0.9">
        <rect
          x="230"
          y="358"
          width="100"
          height="28"
          rx="3"
          fill="none"
          stroke="rgba(255,255,255,0.6)"
          strokeWidth="2"
        />
        {[238, 246, 254, 262, 270, 278, 286, 294, 302, 310, 318].map((x, i) => (
          <line
            key={i}
            x1={x}
            y1="358"
            x2={x}
            y2="386"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="1"
          />
        ))}
        {[363, 369, 375, 381].map((y, i) => (
          <line
            key={i}
            x1="230"
            y1={y}
            x2="330"
            y2={y}
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="1"
          />
        ))}
      </g>

      {/* ── FOOTBALL ── */}
      <g filter="url(#softGlow)">
        <ellipse
          cx="275"
          cy="408"
          rx="18"
          ry="5"
          fill="#000000"
          opacity="0.2"
        />
        <circle
          cx="275"
          cy="395"
          r="14"
          fill="#ffffff"
          stroke="#1e293b"
          strokeWidth="1"
        />
        {/* Pentagon patches */}
        <polygon
          points="275,383 283,389 280,398 270,398 267,389"
          fill="#1e293b"
          opacity="0.85"
        />
        <polygon
          points="261,388 267,389 270,398 262,403 257,396"
          fill="#1e293b"
          opacity="0.6"
        />
        <polygon
          points="289,388 283,389 280,398 288,403 293,396"
          fill="#1e293b"
          opacity="0.6"
        />
      </g>

      {/* ── MAIN PLAYER (Striker, mid-kick pose) ── */}
      <g>
        {/* Shadow */}
        <ellipse
          cx="295"
          cy="445"
          rx="28"
          ry="8"
          fill="#000000"
          opacity="0.25"
        />
        {/* Back leg */}
        <path
          d="M295 400 Q290 420 280 435"
          stroke="#f59e0b"
          strokeWidth="10"
          strokeLinecap="round"
          fill="none"
        />
        {/* Front kicking leg */}
        <path
          d="M295 400 Q310 390 318 375"
          stroke="#f59e0b"
          strokeWidth="10"
          strokeLinecap="round"
          fill="none"
        />
        {/* Cleats */}
        <ellipse cx="281" cy="435" rx="7" ry="4" fill="#1e293b" />
        <ellipse
          cx="319"
          cy="373"
          rx="7"
          ry="4"
          fill="#1e293b"
          transform="rotate(-30 319 373)"
        />
        {/* Body / jersey - green */}
        <path
          d="M280 365 Q295 358 310 365 L318 395 Q295 405 272 395 Z"
          fill="url(#jerseyG)"
        />
        {/* Jersey number */}
        <text
          x="291"
          y="386"
          fontSize="10"
          fontWeight="800"
          fill="#ffffff"
          textAnchor="middle"
          fontFamily="sans-serif"
        >
          10
        </text>
        {/* Arms */}
        <path
          d="M280 370 Q265 360 258 350"
          stroke="#f59e0b"
          strokeWidth="9"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M310 370 Q325 358 333 348"
          stroke="#f59e0b"
          strokeWidth="9"
          strokeLinecap="round"
          fill="none"
        />
        {/* Hands */}
        <circle cx="257" cy="349" r="6" fill="#f59e0b" />
        <circle cx="334" cy="347" r="6" fill="#f59e0b" />
        {/* Neck */}
        <rect x="289" y="352" width="12" height="12" rx="4" fill="#f59e0b" />
        {/* Head */}
        <circle cx="295" cy="340" r="19" fill="#f59e0b" />
        {/* Hair */}
        <path
          d="M276 334 Q278 318 295 316 Q312 318 314 334 Q310 322 295 320 Q280 322 276 334 Z"
          fill="#1e293b"
        />
        {/* Face */}
        <circle cx="289" cy="340" r="2.5" fill="#1e293b" />
        <circle cx="301" cy="340" r="2.5" fill="#1e293b" />
        <path
          d="M289 348 Q295 353 301 348"
          stroke="#1e293b"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
        />
        {/* Ear */}
        <ellipse cx="276" cy="340" rx="3.5" ry="5" fill="#e88c30" />
        <ellipse cx="314" cy="340" rx="3.5" ry="5" fill="#e88c30" />
        {/* Shorts */}
        <path
          d="M272 395 Q278 412 274 422 M318 395 Q312 412 316 422"
          stroke="#1e293b"
          strokeWidth="11"
          strokeLinecap="round"
          fill="none"
        />
        {/* Socks */}
        <path
          d="M274 422 Q272 432 273 438"
          stroke="#ffffff"
          strokeWidth="9"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M316 422 Q318 432 317 438"
          stroke="#ffffff"
          strokeWidth="9"
          strokeLinecap="round"
          fill="none"
        />
      </g>

      {/* ── SECOND PLAYER (defender, background) ── */}
      <g opacity="0.7">
        <ellipse
          cx="350"
          cy="445"
          rx="18"
          ry="5"
          fill="#000000"
          opacity="0.2"
        />
        <circle cx="350" cy="338" r="14" fill="#93c5fd" />
        <path
          d="M338 338 Q345 322 350 320 Q355 322 362 338 Q358 328 350 326 Q342 328 338 338 Z"
          fill="#1e293b"
        />
        <rect x="344" y="350" width="10" height="10" rx="3" fill="#93c5fd" />
        <path
          d="M338 355 Q330 348 326 342"
          stroke="#93c5fd"
          strokeWidth="8"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M362 355 Q370 348 374 342"
          stroke="#93c5fd"
          strokeWidth="8"
          strokeLinecap="round"
          fill="none"
        />
        <path d="M336 352 Q340 375 348 395 L360 352 Z" fill="#3b82f6" />
        <path
          d="M340 395 Q337 410 336 420 M360 395 Q363 410 364 420"
          stroke="#1e293b"
          strokeWidth="8"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M336 420 Q335 430 336 435"
          stroke="#ffffff"
          strokeWidth="7"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M364 420 Q365 430 364 435"
          stroke="#ffffff"
          strokeWidth="7"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="288" cy="338" r="2" fill="#1e293b" />
        <circle cx="298" cy="338" r="2" fill="#1e293b" />
      </g>

      {/* ── TROPHY CENTER TOP ── */}
      <g filter="url(#glow)" opacity="0.95">
        {/* Trophy glow */}
        <ellipse
          cx="280"
          cy="148"
          rx="32"
          ry="28"
          fill="#fbbf24"
          opacity="0.12"
        />
        {/* Cup body */}
        <path
          d="M263 110 Q260 130 258 145 Q258 155 280 158 Q302 155 302 145 Q300 130 297 110 Z"
          fill="url(#trophyG)"
        />
        {/* Cup shine */}
        <path
          d="M266 112 Q264 128 262 142"
          stroke="url(#trophyShineG)"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
          opacity="0.7"
        />
        {/* Handles */}
        <path
          d="M258 118 Q245 120 244 128 Q244 136 258 135"
          stroke="url(#trophyG)"
          strokeWidth="5"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M302 118 Q315 120 316 128 Q316 136 302 135"
          stroke="url(#trophyG)"
          strokeWidth="5"
          fill="none"
          strokeLinecap="round"
        />
        {/* Base */}
        <rect x="270" y="158" width="20" height="7" rx="2" fill="#d97706" />
        <rect x="264" y="165" width="32" height="7" rx="3" fill="#b45309" />
        <rect x="260" y="172" width="40" height="5" rx="2" fill="#92400e" />
        {/* Star on trophy */}
        <text
          x="280"
          y="140"
          fontSize="14"
          textAnchor="middle"
          fill="#fffbeb"
          opacity="0.9"
        >
          ★
        </text>
      </g>

      {/* ── CONFETTI BURST ── */}
      {[
        [100, 120, "#ef4444", 8],
        [480, 110, "#3b82f6", 6],
        [60, 200, "#fbbf24", 5],
        [500, 180, "#a78bfa", 7],
        [150, 80, "#fb923c", 6],
        [420, 75, "#34d399", 8],
        [200, 55, "#f472b6", 5],
        [360, 65, "#60a5fa", 6],
        [80, 140, "#fde047", 4],
        [470, 140, "#4ade80", 5],
        [130, 170, "#f9a8d4", 6],
        [450, 160, "#93c5fd", 4],
      ].map(([x, y, c, s], i) => (
        <g key={i}>
          {i % 3 === 0 ? (
            <rect
              x={x - s / 2}
              y={y - s / 2}
              width={s}
              height={s}
              rx="2"
              fill={c}
              opacity="0.8"
              transform={`rotate(${i * 30} ${x} ${y})`}
            >
              <animateTransform
                attributeName="transform"
                type="rotate"
                values={`${i * 30} ${x} ${y};${i * 30 + 360} ${x} ${y}`}
                dur={`${3 + i * 0.4}s`}
                repeatCount="indefinite"
              />
            </rect>
          ) : (
            <circle cx={x} cy={y} r={s / 2} fill={c} opacity="0.8">
              <animate
                attributeName="cy"
                values={`${y};${y - 8};${y}`}
                dur={`${2 + i * 0.3}s`}
                repeatCount="indefinite"
              />
            </circle>
          )}
        </g>
      ))}

      {/* ── SCORE BOARD ── */}
      <g>
        <rect
          x="196"
          y="66"
          width="168"
          height="40"
          rx="10"
          fill="#0f172a"
          stroke="rgba(74,222,128,0.4)"
          strokeWidth="1.5"
        />
        <rect x="198" y="68" width="164" height="36" rx="9" fill="#0f172a" />
        <text
          x="215"
          y="91"
          fontSize="14"
          fontWeight="800"
          fill="#ffffff"
          fontFamily="'JetBrains Mono', monospace"
        >
          IND
        </text>
        <text x="215" y="100" fontSize="0" fill="transparent">
          separator
        </text>
        <rect
          x="248"
          y="72"
          width="1"
          height="28"
          fill="rgba(255,255,255,0.15)"
        />
        <text
          x="259"
          y="93"
          fontSize="22"
          fontWeight="900"
          fill="#4ade80"
          fontFamily="'JetBrains Mono', monospace"
          letterSpacing="2"
        >
          3:1
        </text>
        <rect
          x="311"
          y="72"
          width="1"
          height="28"
          fill="rgba(255,255,255,0.15)"
        />
        <text
          x="322"
          y="91"
          fontSize="14"
          fontWeight="800"
          fill="#ffffff"
          fontFamily="'JetBrains Mono', monospace"
        >
          BRA
        </text>
        {/* Live dot */}
        <circle cx="204" cy="74" r="4" fill="#ef4444">
          <animate
            attributeName="opacity"
            values="1;0.3;1"
            dur="1s"
            repeatCount="indefinite"
          />
        </circle>
        <text
          x="210"
          y="77"
          fontSize="7"
          fill="#ef4444"
          fontWeight="700"
          fontFamily="sans-serif"
        >
          LIVE
        </text>
      </g>

      {/* ── FLOATING BADGES ── */}
      {/* Badge 1 - Top right */}
      <g>
        <rect
          x="390"
          y="68"
          width="115"
          height="36"
          rx="10"
          fill="#0f172a"
          stroke="rgba(74,222,128,0.3)"
          strokeWidth="1"
        />
        <text
          x="398"
          y="82"
          fontSize="7"
          fill="#94a3b8"
          fontFamily="sans-serif"
          fontWeight="600"
        >
          🏆 CHAMPIONSHIP
        </text>
        <text
          x="398"
          y="96"
          fontSize="9"
          fill="#4ade80"
          fontFamily="sans-serif"
          fontWeight="800"
        >
          SEMI FINALS
        </text>
      </g>
      {/* Badge 2 - Bottom left */}
      <g>
        <rect
          x="30"
          y="420"
          width="115"
          height="36"
          rx="10"
          fill="#0f172a"
          stroke="rgba(251,191,36,0.3)"
          strokeWidth="1"
        />
        <text
          x="38"
          y="434"
          fontSize="7"
          fill="#94a3b8"
          fontFamily="sans-serif"
          fontWeight="600"
        >
          📍 Mumbai Stadium
        </text>
        <text
          x="38"
          y="448"
          fontSize="9"
          fill="#fbbf24"
          fontFamily="sans-serif"
          fontWeight="800"
        >
          15 APR 2025
        </text>
      </g>

      {/* ── CROWD WAVE LIGHT ── */}
      <ellipse cx="100" cy="300" rx="60" ry="20" fill="#fbbf24" opacity="0.04">
        <animate
          attributeName="opacity"
          values="0.04;0.08;0.04"
          dur="2s"
          repeatCount="indefinite"
        />
      </ellipse>
      <ellipse cx="460" cy="300" rx="60" ry="20" fill="#3b82f6" opacity="0.04">
        <animate
          attributeName="opacity"
          values="0.04;0.08;0.04"
          dur="2.5s"
          repeatCount="indefinite"
        />
      </ellipse>

      {/* ── BORDER GLOW ── */}
      <rect
        x="10"
        y="10"
        width="540"
        height="480"
        rx="28"
        fill="none"
        stroke="url(#beamLG)"
        strokeWidth="1.5"
        opacity="0.4"
      />
    </svg>
  );
}

/* ══════════════════════════════════════
   SPORTS DATA WITH UNSPLASH IMAGES
══════════════════════════════════════ */
const SPORTS_DATA = [
  {
    _id: "sport-cricket",
    name: "Cricket",
    competition: "Inter College Cricket Championship",
    date: "Apr 15, 2025",
    location: "Wankhede Stadium, Mumbai",
    emoji: "🏏",
    image:
      "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=400&h=220&fit=crop&auto=format",
    gradient: "linear-gradient(160deg, #064e3b 0%, #065f46 50%, #16a34a 100%)",
    tag: "#4ade80",
    tagBg: "rgba(74,222,128,0.15)",
  },
  {
    _id: "sport-football",
    name: "Football",
    competition: "National College Football League",
    date: "Apr 22, 2025",
    location: "Salt Lake Stadium, Kolkata",
    emoji: "⚽",
    image:
      "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=400&h=220&fit=crop&auto=format",
    gradient: "linear-gradient(160deg, #1e3a8a 0%, #1d4ed8 50%, #3b82f6 100%)",
    tag: "#93c5fd",
    tagBg: "rgba(147,197,253,0.15)",
  },
  {
    _id: "sport-basketball",
    name: "Basketball",
    competition: "Inter College Basketball Cup",
    date: "May 3, 2025",
    location: "SRMC Court, Chennai",
    emoji: "🏀",
    image:
      "https://images.unsplash.com/photo-1546519638405-a3b14f4cfdf4?w=400&h=220&fit=crop&auto=format",
    gradient: "linear-gradient(160deg, #7c2d12 0%, #c2410c 50%, #f97316 100%)",
    tag: "#fdba74",
    tagBg: "rgba(253,186,116,0.15)",
  },
  {
    _id: "sport-badminton",
    name: "Badminton",
    competition: "All India College Badminton Open",
    date: "May 10, 2025",
    location: "Siri Fort Stadium, Delhi",
    emoji: "🏸",
    image:
      "https://images.unsplash.com/photo-1613918431703-aa50889e3be8?w=400&h=220&fit=crop&auto=format",
    gradient: "linear-gradient(160deg, #4c1d95 0%, #6d28d9 50%, #8b5cf6 100%)",
    tag: "#c4b5fd",
    tagBg: "rgba(196,181,253,0.15)",
  },
  {
    _id: "sport-swimming",
    name: "Swimming",
    competition: "University Aquatics Championship",
    date: "May 18, 2025",
    location: "Nehru Pool, Pune",
    emoji: "🏊",
    image:
      "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=400&h=220&fit=crop&auto=format",
    gradient: "linear-gradient(160deg, #0c4a6e 0%, #0369a1 50%, #0ea5e9 100%)",
    tag: "#7dd3fc",
    tagBg: "rgba(125,211,252,0.15)",
  },
  {
    _id: "sport-athletics",
    name: "Athletics",
    competition: "Inter University Track & Field Meet",
    date: "Jun 1, 2025",
    location: "Jawaharlal Nehru Stadium, Delhi",
    emoji: "🏃",
    image:
      "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=400&h=220&fit=crop&auto=format",
    gradient: "linear-gradient(160deg, #7f1d1d 0%, #b91c1c 50%, #ef4444 100%)",
    tag: "#fca5a5",
    tagBg: "rgba(252,165,165,0.15)",
  },
  {
    _id: "sport-tennis",
    name: "Tennis",
    competition: "College Tennis Grand Prix",
    date: "Jun 8, 2025",
    location: "R.K. Khanna Complex, Delhi",
    emoji: "🎾",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=220&fit=crop&auto=format",
    gradient: "linear-gradient(160deg, #713f12 0%, #a16207 50%, #ca8a04 100%)",
    tag: "#fde047",
    tagBg: "rgba(253,224,71,0.15)",
  },
  {
    _id: "sport-kabaddi",
    name: "Kabaddi",
    competition: "National College Kabaddi League",
    date: "Jun 15, 2025",
    location: "Thyagaraj Stadium, Delhi",
    emoji: "🤼",
    image:
      "https://images.unsplash.com/photo-1529900748604-07564a03e7a6?w=400&h=220&fit=crop&auto=format",
    gradient: "linear-gradient(160deg, #14532d 0%, #15803d 50%, #22c55e 100%)",
    tag: "#86efac",
    tagBg: "rgba(134,239,172,0.15)",
  },
];

/* ── Sports Card ── */
function SportCard({ sport, index }) {
  const [hovered, setHovered] = useState(false);
  const [imgError, setImgError] = useState(false);

  return (
    <Link
      to={`/events/${sport._id}`}
      style={{ textDecoration: "none", display: "block" }}
    >
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          borderRadius: "22px",
          overflow: "hidden",
          cursor: "pointer",
          backgroundColor: "#ffffff",
          transition: "all 0.38s cubic-bezier(0.34,1.2,0.64,1)",
          transform: hovered
            ? "translateY(-10px) scale(1.02)"
            : "translateY(0) scale(1)",
          boxShadow: hovered
            ? "0 28px 64px rgba(0,0,0,0.16), 0 8px 24px rgba(0,0,0,0.08)"
            : "0 2px 16px rgba(0,0,0,0.06)",
          border: "1px solid",
          borderColor: hovered ? "rgba(74,222,128,0.25)" : "#f1f5f9",
        }}
      >
        {/* Photo */}
        <div
          style={{ height: "175px", overflow: "hidden", position: "relative" }}
        >
          {!imgError ? (
            <img
              src={sport.image}
              alt={sport.name}
              onError={() => setImgError(true)}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                transform: hovered ? "scale(1.08)" : "scale(1)",
                transition: "transform 0.5s ease",
              }}
            />
          ) : (
            <div
              style={{
                width: "100%",
                height: "100%",
                background: sport.gradient,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "4rem",
              }}
            >
              {sport.emoji}
            </div>
          )}
          {/* Gradient overlay */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(to top, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.1) 50%, transparent 100%)",
            }}
          />
          {/* Sport name overlay on image */}
          <div
            style={{
              position: "absolute",
              bottom: "12px",
              left: "14px",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <span
              style={{
                width: "32px",
                height: "32px",
                borderRadius: "10px",
                backgroundColor: "rgba(255,255,255,0.2)",
                backdropFilter: "blur(8px)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "1rem",
              }}
            >
              {sport.emoji}
            </span>
            <span
              style={{
                fontSize: "1rem",
                fontWeight: 800,
                color: "#ffffff",
                fontFamily: "'Sora', sans-serif",
                textShadow: "0 2px 8px rgba(0,0,0,0.4)",
              }}
            >
              {sport.name}
            </span>
          </div>
          {/* Register tag */}
          <div
            style={{
              position: "absolute",
              top: "12px",
              right: "12px",
              backgroundColor: "rgba(0,0,0,0.55)",
              backdropFilter: "blur(8px)",
              borderRadius: "20px",
              padding: "4px 12px",
              fontSize: "0.68rem",
              fontWeight: 700,
              color: sport.tag,
              border: `1px solid ${sport.tag}`,
              fontFamily: "'JetBrains Mono', monospace",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            Register
          </div>
        </div>

        {/* Details */}
        <div style={{ padding: "16px 18px 18px" }}>
          <h3
            style={{
              fontSize: "0.88rem",
              fontWeight: 700,
              color: "#0f172a",
              marginBottom: "10px",
              fontFamily: "'Sora', sans-serif",
              lineHeight: 1.35,
            }}
          >
            {sport.competition}
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "7px" }}>
              <span
                style={{
                  width: "20px",
                  height: "20px",
                  borderRadius: "6px",
                  backgroundColor: sport.tagBg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "0.7rem",
                  flexShrink: 0,
                }}
              >
                📅
              </span>
              <span
                style={{
                  fontSize: "0.78rem",
                  color: "#64748b",
                  fontWeight: 500,
                }}
              >
                {sport.date}
              </span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "7px" }}>
              <span
                style={{
                  width: "20px",
                  height: "20px",
                  borderRadius: "6px",
                  backgroundColor: sport.tagBg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "0.7rem",
                  flexShrink: 0,
                }}
              >
                📍
              </span>
              <span
                style={{
                  fontSize: "0.78rem",
                  color: "#64748b",
                  fontWeight: 500,
                  lineHeight: 1.3,
                }}
              >
                {sport.location}
              </span>
            </div>
          </div>
          {/* Bottom row */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginTop: "14px",
              paddingTop: "12px",
              borderTop: "1px solid #f1f5f9",
            }}
          >
            <span
              style={{
                fontSize: "0.68rem",
                fontWeight: 700,
                padding: "4px 10px",
                borderRadius: "20px",
                backgroundColor: sport.tagBg,
                color: sport.tag === "#fde047" ? "#a16207" : sport.tag,
                fontFamily: "'JetBrains Mono', monospace",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
              }}
            >
              Open Registration
            </span>
            <div
              style={{
                width: "30px",
                height: "30px",
                borderRadius: "50%",
                background: sport.gradient,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transform: hovered ? "translateX(4px)" : "translateX(0)",
                transition: "transform 0.25s",
              }}
            >
              <span style={{ color: "#ffffff", fontSize: "0.85rem" }}>→</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

/* ══════════════════════════════════════
   CULTURAL DATA
══════════════════════════════════════ */
const CULTURAL_DATA = [
  {
    _id: "cultural-singing",
    emoji: "🎤",
    name: "Singing & Music",
    competition: "Sur Sangram — National Vocal Championship",
    date: "Apr 20, 2025",
    location: "Siri Fort Auditorium, Delhi",
    desc: "Solo, duet and group vocals — classical, Bollywood and indie. Perform before a 2000-strong audience.",
    gradient: "linear-gradient(135deg, #be185d 0%, #ec4899 100%)",
    image:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=200&fit=crop&auto=format",
    tag: "#f9a8d4",
    tagBg: "rgba(249,168,212,0.12)",
    tagText: "#be185d",
  },
  {
    _id: "cultural-dancing",
    emoji: "💃",
    name: "Dance Battle",
    competition: "Naach Utsav — Inter College Dance Fest",
    date: "May 5, 2025",
    location: "NSCI Dome, Mumbai",
    desc: "Classical, hip-hop, Bollywood and fusion — solo and group categories. Show them what you've got.",
    gradient: "linear-gradient(135deg, #5b21b6 0%, #8b5cf6 100%)",
    image:
      "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=400&h=200&fit=crop&auto=format",
    tag: "#c4b5fd",
    tagBg: "rgba(196,181,253,0.12)",
    tagText: "#6d28d9",
  },
  {
    _id: "cultural-fashion",
    emoji: "👗",
    name: "Fashion Show",
    competition: "Campus Runway — College Fashion Week",
    date: "May 14, 2025",
    location: "JW Marriott, Bangalore",
    desc: "Walk the ramp in your own designs. Theme-based categories with celebrity judges on the panel.",
    gradient: "linear-gradient(135deg, #b45309 0%, #f59e0b 100%)",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=200&fit=crop&auto=format",
    tag: "#fde047",
    tagBg: "rgba(253,224,71,0.12)",
    tagText: "#a16207",
  },
  {
    _id: "cultural-theatre",
    emoji: "🎭",
    name: "Theatre & Drama",
    competition: "Naatak Mela — College Drama Competition",
    date: "May 22, 2025",
    location: "Prithvi Theatre, Mumbai",
    desc: "One-act plays, street theatre and monologues. Hindi and English categories with ₹50K prize pool.",
    gradient: "linear-gradient(135deg, #1e293b 0%, #334155 100%)",
    image:
      "https://images.unsplash.com/photo-1503095396549-807759245b35?w=400&h=200&fit=crop&auto=format",
    tag: "#94a3b8",
    tagBg: "rgba(148,163,184,0.12)",
    tagText: "#475569",
  },
  {
    _id: "cultural-comedy",
    emoji: "😂",
    name: "Comedy & Stand-up",
    competition: "Hasa De — Open Mic Championship",
    date: "Jun 5, 2025",
    location: "The Comedy Store, Bangalore",
    desc: "Open mic, roast battles, improv nights. 5 minutes to make the crowd lose it. Are you funny enough?",
    gradient: "linear-gradient(135deg, #c2410c 0%, #f97316 100%)",
    image:
      "https://images.unsplash.com/photo-1527224538127-2104bb71c51b?w=400&h=200&fit=crop&auto=format",
    tag: "#fdba74",
    tagBg: "rgba(253,186,116,0.12)",
    tagText: "#c2410c",
  },
];

function CulturalCard({ card, index }) {
  const [hovered, setHovered] = useState(false);
  const [imgError, setImgError] = useState(false);

  return (
    <Link
      to={`/events/${card._id}`}
      style={{ textDecoration: "none", display: "block" }}
    >
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          borderRadius: "24px",
          overflow: "hidden",
          cursor: "pointer",
          backgroundColor: "#ffffff",
          transition: "all 0.38s cubic-bezier(0.34,1.2,0.64,1)",
          transform: hovered ? "translateY(-10px)" : "translateY(0)",
          boxShadow: hovered
            ? "0 28px 64px rgba(0,0,0,0.14)"
            : "0 2px 16px rgba(0,0,0,0.06)",
          border: "1px solid",
          borderColor: hovered ? "rgba(74,222,128,0.2)" : "#f1f5f9",
        }}
      >
        {/* Image header */}
        <div
          style={{ height: "160px", overflow: "hidden", position: "relative" }}
        >
          {!imgError ? (
            <img
              src={card.image}
              alt={card.name}
              onError={() => setImgError(true)}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                transform: hovered ? "scale(1.08)" : "scale(1)",
                transition: "transform 0.5s ease",
              }}
            />
          ) : (
            <div
              style={{
                width: "100%",
                height: "100%",
                background: card.gradient,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "3.5rem",
              }}
            >
              {card.emoji}
            </div>
          )}
          {/* Overlay */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.15) 55%, transparent 100%)",
            }}
          />
          {/* Category bottom left */}
          <div
            style={{
              position: "absolute",
              bottom: "12px",
              left: "14px",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <span style={{ fontSize: "1.4rem" }}>{card.emoji}</span>
            <span
              style={{
                fontSize: "0.95rem",
                fontWeight: 800,
                color: "#ffffff",
                fontFamily: "'Sora', sans-serif",
                textShadow: "0 2px 8px rgba(0,0,0,0.5)",
              }}
            >
              {card.name}
            </span>
          </div>
          {/* Gradient ribbon top right */}
          <div
            style={{
              position: "absolute",
              top: "12px",
              right: "12px",
              background: card.gradient,
              borderRadius: "20px",
              padding: "4px 12px",
              fontSize: "0.65rem",
              fontWeight: 700,
              color: "#ffffff",
              letterSpacing: "0.06em",
              fontFamily: "'JetBrains Mono', monospace",
              textTransform: "uppercase",
            }}
          >
            Cultural
          </div>
        </div>

        {/* Content */}
        <div style={{ padding: "18px 20px 20px" }}>
          <h3
            style={{
              fontSize: "0.9rem",
              fontWeight: 800,
              color: "#0f172a",
              marginBottom: "8px",
              fontFamily: "'Sora', sans-serif",
              lineHeight: 1.3,
            }}
          >
            {card.competition}
          </h3>
          <p
            style={{
              fontSize: "0.78rem",
              color: "#94a3b8",
              lineHeight: 1.65,
              marginBottom: "14px",
            }}
          >
            {card.desc}
          </p>

          {/* Date and location */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "6px",
              marginBottom: "14px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "7px" }}>
              <span
                style={{
                  width: "20px",
                  height: "20px",
                  borderRadius: "6px",
                  backgroundColor: card.tagBg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "0.7rem",
                  flexShrink: 0,
                }}
              >
                📅
              </span>
              <span
                style={{
                  fontSize: "0.78rem",
                  color: "#64748b",
                  fontWeight: 500,
                }}
              >
                {card.date}
              </span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "7px" }}>
              <span
                style={{
                  width: "20px",
                  height: "20px",
                  borderRadius: "6px",
                  backgroundColor: card.tagBg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "0.7rem",
                  flexShrink: 0,
                }}
              >
                📍
              </span>
              <span
                style={{
                  fontSize: "0.78rem",
                  color: "#64748b",
                  fontWeight: 500,
                }}
              >
                {card.location}
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              paddingTop: "12px",
              borderTop: "1px solid #f1f5f9",
            }}
          >
            <span
              style={{
                fontSize: "0.68rem",
                fontWeight: 700,
                padding: "4px 12px",
                borderRadius: "20px",
                backgroundColor: card.tagBg,
                color: card.tagText,
                fontFamily: "'JetBrains Mono', monospace",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
              }}
            >
              Register Now
            </span>
            <div
              style={{
                width: "30px",
                height: "30px",
                borderRadius: "50%",
                background: card.gradient,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transform: hovered ? "translateX(4px)" : "translateX(0)",
                transition: "transform 0.25s",
              }}
            >
              <span style={{ color: "#ffffff", fontSize: "0.85rem" }}>→</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

/* ══════════════════════════════════════
   EVENT CARD (from backend)
══════════════════════════════════════ */
const CARD_GRADIENTS = [
  "linear-gradient(135deg,#16a34a,#4ade80)",
  "linear-gradient(135deg,#7c3aed,#a78bfa)",
  "linear-gradient(135deg,#ec4899,#f9a8d4)",
  "linear-gradient(135deg,#0891b2,#67e8f9)",
  "linear-gradient(135deg,#ea580c,#fdba74)",
  "linear-gradient(135deg,#ca8a04,#fde047)",
];

function EventCard({ event, index }) {
  const [hovered, setHovered] = useState(false);
  const [imgError, setImgError] = useState(false);

  return (
    <Link to={`/events/${event._id}`} style={{ textDecoration: "none" }}>
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          borderRadius: "24px",
          overflow: "hidden",
          backgroundColor: "#ffffff",
          transition: "all 0.38s cubic-bezier(0.34,1.2,0.64,1)",
          transform: hovered ? "translateY(-8px)" : "translateY(0)",
          boxShadow: hovered
            ? "0 24px 56px rgba(0,0,0,0.13)"
            : "0 2px 16px rgba(0,0,0,0.06)",
          border: "1px solid",
          borderColor: hovered ? "rgba(74,222,128,0.2)" : "#f1f5f9",
        }}
      >
        <div
          style={{ height: "170px", overflow: "hidden", position: "relative" }}
        >
          {(event.banner || event.image) && !imgError ? (
            <img
              src={event.banner || event.image}
              alt={event.title}
              onError={() => setImgError(true)}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                transform: hovered ? "scale(1.07)" : "scale(1)",
                transition: "transform 0.5s ease",
              }}
            />
          ) : (
            <div
              style={{
                width: "100%",
                height: "100%",
                background: CARD_GRADIENTS[index % CARD_GRADIENTS.length],
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "3.5rem",
              }}
            >
              🎪
            </div>
          )}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 55%)",
            }}
          />
          <div
            style={{
              position: "absolute",
              top: "12px",
              right: "12px",
              backgroundColor: event.registrationFee > 0 ? "rgba(0,0,0,0.6)" : "#16a34a",
              backdropFilter: "blur(8px)",
              color: "#ffffff",
              borderRadius: "20px",
              padding: "4px 12px",
              fontSize: "0.72rem",
              fontWeight: 700,
            }}
          >
            {event.registrationFee > 0 ? formatCurrency(event.registrationFee) : "FREE"}
          </div>
          {event.category && (
            <div
              style={{
                position: "absolute",
                top: "12px",
                left: "12px",
                backgroundColor: "rgba(255,255,255,0.9)",
                backdropFilter: "blur(8px)",
                borderRadius: "20px",
                padding: "4px 12px",
                fontSize: "0.62rem",
                fontWeight: 700,
                color: "#374151",
                textTransform: "uppercase",
                fontFamily: "'JetBrains Mono', monospace",
                letterSpacing: "0.06em",
              }}
            >
              {event.category}
            </div>
          )}
          {event.status === "completed" && (
            <div
              style={{
                position: "absolute",
                bottom: "12px",
                left: "12px",
                backgroundColor: "#fbbf24",
                borderRadius: "20px",
                padding: "4px 12px",
                fontSize: "0.62rem",
                fontWeight: 800,
                color: "#92400e",
                textTransform: "uppercase",
                fontFamily: "'JetBrains Mono', monospace",
                letterSpacing: "0.06em",
                boxShadow: "0 4px 12px rgba(251,191,36,0.3)",
              }}
            >
              🏆 Completed
            </div>
          )}
        </div>
        <div style={{ padding: "18px 20px 20px" }}>
          <h3
            style={{
              fontSize: "0.95rem",
              fontWeight: 700,
              color: "#0f172a",
              marginBottom: "8px",
              fontFamily: "'Sora', sans-serif",
              lineHeight: 1.3,
            }}
          >
            {event.title}
          </h3>
          <p
            style={{
              fontSize: "0.78rem",
              color: "#94a3b8",
              marginBottom: "14px",
              lineHeight: 1.6,
            }}
          >
            {truncate(event.description, 70)}
          </p>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "5px",
              marginBottom: "14px",
            }}
          >
            <span style={{ fontSize: "0.75rem", color: "#64748b" }}>
              📅 {formatDate(event.startDate)}
            </span>
            <span style={{ fontSize: "0.75rem", color: "#d97706", fontWeight: 600 }}>
              ⏰ Deadline: {formatDate(event.registrationDeadline)}
            </span>
            <span style={{ fontSize: "0.75rem", color: "#64748b" }}>
              📍 {event.venue?.city || event.venue?.name || "TBA"}
            </span>
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              paddingTop: "12px",
              borderTop: "1px solid #f1f5f9",
            }}
          >
            <span
              style={{
                fontSize: "0.68rem",
                fontWeight: 700,
                padding: "4px 12px",
                borderRadius: "20px",
                backgroundColor: event.status === "completed" ? "#fef3c7" : "#f0fdf4",
                color: event.status === "completed" ? "#92400e" : "#16a34a",
                fontFamily: "'JetBrains Mono', monospace",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
              }}
            >
              {event.status === "completed" ? "View Results" : "View Event"}
            </span>
            <div
              style={{
                width: "30px",
                height: "30px",
                borderRadius: "50%",
                backgroundColor: "#f0fdf4",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transform: hovered ? "translateX(4px)" : "translateX(0)",
                transition: "transform 0.25s",
              }}
            >
              <span style={{ color: "#16a34a", fontSize: "0.85rem" }}>→</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

/* ══════════════════════════════════════
   SECTION HEADER
══════════════════════════════════════ */
function SectionHeader({ badge, title, highlight, subtitle }) {
  return (
    <div style={{ marginBottom: "44px" }}>
      <span
        style={{
          display: "inline-block",
          fontSize: "0.68rem",
          fontWeight: 700,
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          color: "#16a34a",
          fontFamily: "'JetBrains Mono', monospace",
          backgroundColor: "#f0fdf4",
          border: "1px solid #bbf7d0",
          borderRadius: "20px",
          padding: "5px 14px",
          marginBottom: "14px",
        }}
      >
        {badge}
      </span>
      <h2
        style={{
          fontSize: "clamp(1.9rem, 3.5vw, 2.6rem)",
          fontWeight: 800,
          color: "#0f172a",
          fontFamily: "'Sora', sans-serif",
          letterSpacing: "-0.03em",
          lineHeight: 1.15,
          marginBottom: subtitle ? "12px" : 0,
        }}
      >
        {title}{" "}
        {highlight && (
          <span
            style={{
              background: "linear-gradient(135deg, #16a34a, #4ade80)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            {highlight}
          </span>
        )}
      </h2>
      {subtitle && (
        <p
          style={{
            fontSize: "1rem",
            color: "#64748b",
            lineHeight: 1.75,
            maxWidth: "540px",
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

/* ══════════════════════════════════════
   MAIN PAGE
══════════════════════════════════════ */
export default function Home() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const heroRef = useRef(null);

  useEffect(() => {
    document.title = "CampusConnect — Premium Sports Events Platform";
    const els = heroRef.current?.querySelectorAll("[data-fade]");
    if (els) {
      els.forEach((el, i) => {
        el.style.opacity = "0";
        el.style.transform = "translateY(28px)";
        setTimeout(
          () => {
            el.style.transition = "opacity 0.85s ease, transform 0.85s ease";
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
          },
          80 + i * 130,
        );
      });
    }
    // Real API call to backend
    getEvents({ page: 1, limit: 50 })
      .then((res) => {
        const data = res.data;
        setEvents(data?.events || data || []);
      })
      .catch((err) => setError(getError(err)))
      .finally(() => setLoading(false));
  }, []);

  const filtered = (events || []).filter((e) => {
    // 1. Only show published or completed events
    if (e.status !== "published" && e.status !== "completed") return false;

    // 2. Search filter
    const s = search.toLowerCase();
    const titleMatch = e.title?.toLowerCase().includes(s);
    const cityMatch  = e.venue?.city?.toLowerCase().includes(s);
    const categoryMatch = e.category?.toLowerCase().includes(s);

    return !search || titleMatch || cityMatch || categoryMatch;
  });

  return (
    <div
      style={{
        backgroundColor: "#f8fafc",
        minHeight: "100vh",
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      {/* ══ GLOBAL STYLES ══ */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&family=DM+Sans:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap');
        @keyframes floatAnim {
          0%,100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-12px) rotate(0.5deg); }
          66% { transform: translateY(-6px) rotate(-0.5deg); }
        }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        .hero-grid { display: grid; grid-template-columns: 1fr 1fr; align-items: center; gap: 48px; }
        .sports-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 22px; }
        .cultural-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 22px; }
        .events-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 24px; }
        .footer-grid { display: grid; grid-template-columns: 1.5fr 1fr 1fr; gap: 40px; }
        @media (max-width: 900px) {
          .hero-grid { grid-template-columns: 1fr !important; }
          .footer-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 600px) {
          .footer-grid { grid-template-columns: 1fr !important; }
          .sports-grid { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>

      {/* ══ HERO ══ */}
      <section
        id="home"
        ref={heroRef}
        style={{
          backgroundColor: "#ffffff",
          paddingTop: "5rem",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* BG shape */}
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            width: "52%",
            height: "100%",
            background:
              "linear-gradient(160deg, #f0fdf4 0%, #dcfce7 50%, #bbf7d0 100%)",
            clipPath: "polygon(12% 0%, 100% 0%, 100% 100%, 0% 100%)",
            pointerEvents: "none",
          }}
        />

        <div
          className="hero-grid"
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "64px 32px 80px",
          }}
        >
          {/* Left */}
          <div>
            <div
              data-fade
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                backgroundColor: "#f0fdf4",
                border: "1px solid #bbf7d0",
                borderRadius: "50px",
                padding: "6px 18px",
                marginBottom: "28px",
              }}
            >
              <span
                style={{
                  width: "7px",
                  height: "7px",
                  borderRadius: "50%",
                  backgroundColor: "#16a34a",
                  display: "inline-block",
                  boxShadow: "0 0 6px #16a34a",
                }}
              />
              <span
                style={{
                  fontSize: "0.78rem",
                  fontWeight: 600,
                  color: "#16a34a",
                  letterSpacing: "0.04em",
                }}
              >
                India's #1 College Event Platform
              </span>
            </div>

            <h1
              data-fade
              style={{
                fontSize: "clamp(2.4rem, 4.8vw, 4.2rem)",
                fontWeight: 800,
                color: "#0f172a",
                lineHeight: 1.08,
                letterSpacing: "-0.035em",
                fontFamily: "'Sora', sans-serif",
                marginBottom: "22px",
              }}
            >
              Your Campus,{" "}
              <span
                style={{
                  background:
                    "linear-gradient(135deg, #16a34a 0%, #4ade80 50%, #16a34a 100%)",
                  backgroundSize: "200% auto",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  color: "transparent",
                  animation: "shimmer 3s linear infinite",
                }}
              >
                Alive
              </span>
              <br />
              with Events.
            </h1>

            <p
              data-fade
              style={{
                fontSize: "1.05rem",
                color: "#64748b",
                lineHeight: 1.8,
                marginBottom: "36px",
                maxWidth: "440px",
              }}
            >
              Inter-college cricket, Bollywood dance-offs, comedy nights —
              discover, register, and win at events that define your college
              years.
            </p>

            <div
              data-fade
              style={{
                display: "flex",
                gap: "14px",
                flexWrap: "wrap",
                marginBottom: "20px",
                marginTop: "10px",
              }}
            >
              <button
                onClick={() =>
                  document
                    .getElementById("events")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                style={{
                  padding: "14px 30px",
                  borderRadius: "12px",
                  fontSize: "0.95rem",
                  fontWeight: 700,
                  backgroundColor: "#16a34a",
                  color: "#ffffff",
                  border: "none",
                  cursor: "pointer",
                  transition: "all 0.25s",
                  boxShadow: "0 4px 20px rgba(22,163,74,0.4)",
                  fontFamily: "'DM Sans', sans-serif",
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.backgroundColor = "#15803d";
                  e.currentTarget.style.transform = "translateY(-3px)";
                  e.currentTarget.style.boxShadow =
                    "0 10px 32px rgba(22,163,74,0.5)";
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.backgroundColor = "#16a34a";
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow =
                    "0 4px 20px rgba(22,163,74,0.4)";
                }}
              >
                Explore Events →
              </button>
            </div>

            {/* Stats */}
            <div
              data-fade
              style={{
                display: "flex",
                gap: "36px",
                marginTop: "48px",
                paddingTop: "32px",
                borderTop: "1px solid #f1f5f9",
                flexWrap: "wrap",
              }}
            >
              {[
                { value: 500, suffix: "+", label: "Events Hosted" },
                { value: 12, suffix: "K+", label: "Students" },
                { value: 200, suffix: "+", label: "Colleges" },
                { value: 98, suffix: "%", label: "Satisfaction" },
              ].map((s) => (
                <div key={s.label}>
                  <div
                    style={{
                      fontSize: "2rem",
                      fontWeight: 800,
                      color: "#16a34a",
                      fontFamily: "'Sora', sans-serif",
                      lineHeight: 1,
                    }}
                  >
                    <Counter target={s.value} suffix={s.suffix} />
                  </div>
                  <div
                    style={{
                      fontSize: "0.75rem",
                      color: "#94a3b8",
                      marginTop: "4px",
                      fontWeight: 500,
                    }}
                  >
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Illustration */}
          <div
            data-fade
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              position: "relative",
              zIndex: 2,
            }}
          >
            <div style={{ animation: "floatAnim 5s ease-in-out infinite" }}>
              <HeroIllustration />
            </div>
          </div>
        </div>
      </section>

      {/* ══ SPORTS SECTION ══ */}
      <section
        id="sports"
        style={{ backgroundColor: "#f8fafc", padding: "90px 0" }}
      >
        <div
          style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 32px" }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              marginBottom: "44px",
              flexWrap: "wrap",
              gap: "20px",
            }}
          >
            <SectionHeader
              badge="🏆 Sports"
              title="Compete at the"
              highlight="Top Level"
              subtitle="Inter-college tournaments, national leagues, and championship events — all waiting for you."
            />
            <button
              onClick={() =>
                document
                  .getElementById("events")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              style={{
                padding: "10px 22px",
                borderRadius: "10px",
                marginBottom: "44px",
                backgroundColor: "#ffffff",
                color: "#16a34a",
                border: "1.5px solid #86efac",
                fontWeight: 600,
                fontSize: "0.875rem",
                cursor: "pointer",
                transition: "all 0.2s",
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                fontFamily: "'DM Sans', sans-serif",
                whiteSpace: "nowrap",
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.backgroundColor = "#f0fdf4";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.backgroundColor = "#ffffff";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              View All Sports →
            </button>
          </div>
          <div className="sports-grid">
            {SPORTS_DATA.map((sport, i) => (
              <SportCard key={sport.name} sport={sport} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ══ CULTURAL SECTION ══ */}
      <section style={{ backgroundColor: "#ffffff", padding: "90px 0" }}>
        <div
          style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 32px" }}
        >
          <SectionHeader
            badge="🎭 Cultural"
            title="Where Talent Meets"
            highlight="the Stage"
            subtitle="Sing, dance, walk the ramp, act — showcase every dimension of who you are to thousands."
          />
          <div className="cultural-grid">
            {CULTURAL_DATA.map((card, i) => (
              <CulturalCard key={card.name} card={card} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ══ ALL EVENTS ══ */}
      <section
        id="events"
        style={{ backgroundColor: "#f8fafc", padding: "90px 0" }}
      >
        <div
          style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 32px" }}
        >
          <SectionHeader
            badge="📅 Live Events"
            title="What's Happening"
            highlight="This Season"
            subtitle="Live events from colleges across India. Search, discover, and register instantly."
          />
          {/* Search */}
          <div
            style={{
              maxWidth: "520px",
              marginBottom: "44px",
              position: "relative",
            }}
          >
            <span
              style={{
                position: "absolute",
                left: "16px",
                top: "50%",
                transform: "translateY(-50%)",
                color: "#94a3b8",
                fontSize: "1rem",
              }}
            >
              🔍
            </span>
            <input
              type="text"
              placeholder="Search events, colleges, cities…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                width: "100%",
                padding: "14px 16px 14px 46px",
                borderRadius: "14px",
                border: "2px solid #e2e8f0",
                backgroundColor: "#ffffff",
                color: "#0f172a",
                fontSize: "0.875rem",
                outline: "none",
                boxShadow: "0 2px 10px rgba(0,0,0,0.04)",
                transition: "all 0.2s",
                boxSizing: "border-box",
                fontFamily: "'DM Sans', sans-serif",
              }}
              onFocus={(e) => {
                e.target.style.borderColor = "#16a34a";
                e.target.style.boxShadow = "0 0 0 4px rgba(22,163,74,0.1)";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "#e2e8f0";
                e.target.style.boxShadow = "0 2px 10px rgba(0,0,0,0.04)";
              }}
            />
          </div>

          {/* Category Pills */}
          <div
            style={{
              display: "flex",
              gap: "10px",
              flexWrap: "wrap",
              marginBottom: "32px",
            }}
          >
            {[
              "All",
              "Sports",
              "Technical",
              "Cultural",
              "Workshop",
              "Seminar",
              "Other",
            ].map((cat) => (
              <button
                key={cat}
                onClick={() => setSearch(cat === "All" ? "" : cat)}
                style={{
                  padding: "8px 20px",
                  borderRadius: "20px",
                  fontSize: "0.82rem",
                  fontWeight: 700,
                  transition: "all 0.2s",
                  cursor: "pointer",
                  border: "1px solid",
                  backgroundColor:
                    search === cat || (cat === "All" && search === "")
                      ? "#16a34a"
                      : "#ffffff",
                  borderColor:
                    search === cat || (cat === "All" && search === "")
                      ? "#16a34a"
                      : "#e2e8f0",
                  color:
                    search === cat || (cat === "All" && search === "")
                      ? "#ffffff"
                      : "#64748b",
                  fontFamily: "'JetBrains Mono', monospace",
                  boxShadow:
                    search === cat || (cat === "All" && search === "")
                      ? "0 4px 12px rgba(22,163,74,0.25)"
                      : "none",
                }}
                onMouseOver={(e) => {
                  if (search !== cat && !(cat === "All" && search === "")) {
                    e.currentTarget.style.borderColor = "#16a34a";
                    e.currentTarget.style.color = "#16a34a";
                  }
                }}
                onMouseOut={(e) => {
                  if (search !== cat && !(cat === "All" && search === "")) {
                    e.currentTarget.style.borderColor = "#e2e8f0";
                    e.currentTarget.style.color = "#64748b";
                  }
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {loading && <Loader />}
          {error && (
            <div
              style={{
                borderRadius: "12px",
                padding: "16px",
                backgroundColor: "#fef2f2",
                color: "#dc2626",
                border: "1px solid #fecaca",
                maxWidth: "480px",
              }}
            >
              {error}
            </div>
          )}
          {!loading && !error && filtered.length === 0 && (
            <div
              style={{
                textAlign: "center",
                padding: "80px 0",
                color: "#94a3b8",
              }}
            >
              <p style={{ fontSize: "3rem", marginBottom: "16px" }}>🎪</p>
              <p style={{ fontWeight: 500 }}>
                {search
                  ? `No events found for "${search}"`
                  : "Events are coming soon — stay tuned!"}
              </p>
            </div>
          )}
          {!loading && !error && filtered.length > 0 && (
            <div className="events-grid">
              {filtered.map((event, i) => (
                <EventCard key={event._id} event={event} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ══ CTA BANNER ══ */}
      <section style={{ padding: "80px 32px", backgroundColor: "#ffffff" }}>
        <div
          style={{
            maxWidth: "1000px",
            margin: "0 auto",
            background:
              "linear-gradient(135deg, #0a0f1e 0%, #0f172a 40%, #0d2218 100%)",
            borderRadius: "32px",
            padding: "72px 64px",
            textAlign: "center",
            position: "relative",
            overflow: "hidden",
            border: "1px solid rgba(74,222,128,0.1)",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: "-80px",
              right: "-80px",
              width: "320px",
              height: "320px",
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(22,163,74,0.12) 0%, transparent 70%)",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: "-60px",
              left: "-60px",
              width: "240px",
              height: "240px",
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(74,222,128,0.08) 0%, transparent 70%)",
            }}
          />
          <span
            style={{
              display: "inline-block",
              fontSize: "0.68rem",
              fontWeight: 700,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "#4ade80",
              fontFamily: "'JetBrains Mono', monospace",
              backgroundColor: "rgba(74,222,128,0.08)",
              border: "1px solid rgba(74,222,128,0.2)",
              borderRadius: "20px",
              padding: "5px 14px",
              marginBottom: "20px",
            }}
          >
            For Organizers
          </span>
          <h2
            style={{
              fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)",
              fontWeight: 800,
              color: "#ffffff",
              marginBottom: "16px",
              fontFamily: "'Sora', sans-serif",
              letterSpacing: "-0.025em",
            }}
          >
            Ready to host your next big event?
          </h2>
          <p
            style={{
              color: "#64748b",
              fontSize: "1rem",
              lineHeight: 1.8,
              maxWidth: "520px",
              margin: "0 auto 40px",
            }}
          >
            Powerful tools built for organizers — create events, manage
            registrations, collect payments, and declare results. All from one
            dashboard.
          </p>
          <div
            style={{
              display: "flex",
              gap: "16px",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <Link
              to="/register"
              style={{
                padding: "14px 32px",
                borderRadius: "12px",
                fontSize: "0.95rem",
                fontWeight: 700,
                background: "linear-gradient(135deg, #16a34a, #4ade80)",
                color: "#ffffff",
                textDecoration: "none",
                boxShadow: "0 4px 24px rgba(22,163,74,0.45)",
                transition: "all 0.25s",
                fontFamily: "'DM Sans', sans-serif",
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = "translateY(-3px)";
                e.currentTarget.style.boxShadow =
                  "0 10px 36px rgba(22,163,74,0.55)";
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow =
                  "0 4px 24px rgba(22,163,74,0.45)";
              }}
            >
              Start for Free →
            </Link>
            <Link
              to="/login"
              style={{
                padding: "14px 32px",
                borderRadius: "12px",
                fontSize: "0.95rem",
                fontWeight: 700,
                backgroundColor: "transparent",
                color: "#ffffff",
                border: "2px solid rgba(255,255,255,0.15)",
                textDecoration: "none",
                transition: "all 0.25s",
                fontFamily: "'DM Sans', sans-serif",
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.backgroundColor =
                  "rgba(255,255,255,0.07)";
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.35)";
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.backgroundColor = "transparent";
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)";
              }}
            >
              Log In
            </Link>
          </div>
        </div>
      </section>

      {/* ══ FOOTER ══ */}
      <footer style={{ backgroundColor: "#0a0f1e", padding: "56px 32px 32px" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div className="footer-grid" style={{ marginBottom: "48px" }}>
            <div>
              <div style={{ marginBottom: "14px" }}>
                <span
                  style={{
                    fontFamily: "'Sora', sans-serif",
                    fontSize: "1.5rem",
                    fontWeight: 800,
                    color: "#4ade80",
                  }}
                >
                  Campus
                </span>
                <span
                  style={{
                    fontFamily: "'Sora', sans-serif",
                    fontSize: "1.5rem",
                    fontWeight: 800,
                    color: "#ffffff",
                  }}
                >
                  Connect
                </span>
              </div>
              <p
                style={{
                  color: "#cbd5f5",
                  fontSize: "0.875rem",
                  lineHeight: 1.75,
                  maxWidth: "260px",
                }}
              >
                Connecting students with the best college events across India.
              </p>
            </div>
            <div>
              <p
                style={{
                  color: "#ffffff",
                  fontWeight: 700,
                  marginBottom: "20px",
                  fontSize: "0.875rem",
                }}
              >
                Platform
              </p>
              {["Browse Events", "Create Event", "Login", "Register"].map(
                (l) => (
                  <p
                    key={l}
                    style={{
                      color: "#cbd5f5",
                      fontSize: "0.825rem",
                      marginBottom: "12px",
                      cursor: "pointer",
                      transition: "color 0.2s",
                    }}
                    onMouseOver={(e) => (e.target.style.color = "#4ade80")}
                    onMouseOut={(e) => (e.target.style.color = "#cbd5f5")}
                  >
                    {l}
                  </p>
                ),
              )}
            </div>
            <div>
              <p
                style={{
                  color: "#ffffff",
                  fontWeight: 700,
                  marginBottom: "20px",
                  fontSize: "0.875rem",
                }}
              >
                Contact
              </p>
              <p
                style={{
                  color: "#cbd5f5",
                  fontSize: "0.825rem",
                  marginBottom: "10px",
                }}
              >
                📧 support@campusconnect.in
              </p>
              <p
                style={{
                  color: "#cbd5f5",
                  fontSize: "0.825rem",
                  marginBottom: "10px",
                }}
              >
                📞 +91 98765 43210
              </p>
              <p style={{ color: "#cbd5f5", fontSize: "0.825rem" }}>
                📍 New Delhi, India
              </p>
            </div>
          </div>
          <div
            style={{
              borderTop: "1px solid #0f172a",
              paddingTop: "24px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "12px",
            }}
          >
            <p style={{ color: "#cbd5f5", fontSize: "0.8rem" }}>
              © {new Date().getFullYear()} CampusConnect. All rights reserved.
            </p>
            <p style={{ color: "#cbd5f5", fontSize: "0.8rem" }}>
              Made with ♥ for students across India
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
