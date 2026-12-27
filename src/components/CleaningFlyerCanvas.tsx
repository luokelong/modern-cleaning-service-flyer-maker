import React from 'react';
import type { HostTier, PaperConfig, ThemeId, ThemeOption } from '../types/print';

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ink-saver',
    name: 'Ink Saver',
    description: 'Low-ink black & white outline edition for everyday printing',
    isPro: false,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#111111]', 'bg-[#64748B]'],
  },
  {
    id: 'navy-gold',
    name: 'Navy & Gold',
    description: 'Deep navy waves with bright gold ribbon & crisp white body',
    isPro: true,
    swatchClasses: ['bg-[#0A316B]', 'bg-[#FAD44B]', 'bg-[#FFFFFF]'],
  },
  {
    id: 'fresh-mint',
    name: 'Fresh Mint',
    description: 'Deep eucalyptus teal waves with fresh eco-mint accents',
    isPro: true,
    swatchClasses: ['bg-[#0F5E59]', 'bg-[#7CE0B8]', 'bg-[#FFFFFF]'],
  },
  {
    id: 'warm-sand',
    name: 'Warm Sand',
    description: 'Warm espresso charcoal waves with soft sand-gold highlights',
    isPro: true,
    swatchClasses: ['bg-[#2C2623]', 'bg-[#E6B980]', 'bg-[#FFFFFF]'],
  },
];

interface FlyerPalette {
  isInkSaver: boolean;
  pageFill: string;
  primaryFill: string;
  accentFill: string;
  dotGridFill: string;
  headerBusinessText: string;
  headerEyebrowText: string;
  headerTitleText: string;
  headerTaglineText: string;
  bodyHeadingText: string;
  bodyText: string;
  bulletFill: string;
  ctaFill: string;
  ctaStroke: string | null;
  ctaText: string;
  contactText: string;
  circleLargeFill: string;
  circleLargeStroke: string | null;
  circleSmallFill: string;
  circleSmallStroke: string | null;
  circleRingOuter: string;
  illusPrimary: string;
  illusSecondary: string;
  illusAccent: string;
  illusGlass: string;
  illusGlassHighlight: string;
  illusStroke: string;
  bottomRingStroke: string;
}

const FLYER_PALETTES: Record<ThemeId, FlyerPalette> = {
  'ink-saver': {
    isInkSaver: true,
    pageFill: '#FFFFFF',
    primaryFill: '#111111',
    accentFill: '#555555',
    dotGridFill: '#111111',
    headerBusinessText: '#444444',
    headerEyebrowText: '#333333',
    headerTitleText: '#111111',
    headerTaglineText: '#3A3A3A',
    bodyHeadingText: '#111111',
    bodyText: '#222222',
    bulletFill: '#111111',
    ctaFill: '#FFFFFF',
    ctaStroke: '#111111',
    ctaText: '#111111',
    contactText: '#222222',
    circleLargeFill: '#FFFFFF',
    circleLargeStroke: '#111111',
    circleSmallFill: '#FFFFFF',
    circleSmallStroke: '#111111',
    circleRingOuter: '#FFFFFF',
    illusPrimary: '#111111',
    illusSecondary: '#E5E7EB',
    illusAccent: '#FFFFFF',
    illusGlass: '#F3F4F6',
    illusGlassHighlight: '#FFFFFF',
    illusStroke: '#111111',
    bottomRingStroke: '#111111',
  },
  'navy-gold': {
    isInkSaver: false,
    pageFill: '#FFFFFF',
    primaryFill: '#0A316B',
    accentFill: '#FAD44B',
    dotGridFill: '#FFFFFF',
    headerBusinessText: '#D8E4F8',
    headerEyebrowText: '#FAD44B',
    headerTitleText: '#FFFFFF',
    headerTaglineText: '#E2EBF8',
    bodyHeadingText: '#0A316B',
    bodyText: '#1F2937',
    bulletFill: '#0A316B',
    ctaFill: '#0A316B',
    ctaStroke: null,
    ctaText: '#FFFFFF',
    contactText: '#1F2937',
    circleLargeFill: '#EAF1FB',
    circleLargeStroke: null,
    circleSmallFill: '#F4F8FE',
    circleSmallStroke: '#D6E4F7',
    circleRingOuter: '#FFFFFF',
    illusPrimary: '#0A316B',
    illusSecondary: '#2C63B8',
    illusAccent: '#FAD44B',
    illusGlass: '#CBE0FB',
    illusGlassHighlight: '#FFFFFF',
    illusStroke: '#0A316B',
    bottomRingStroke: '#FAD44B',
  },
  'fresh-mint': {
    isInkSaver: false,
    pageFill: '#FFFFFF',
    primaryFill: '#0F5E59',
    accentFill: '#7CE0B8',
    dotGridFill: '#FFFFFF',
    headerBusinessText: '#D3EFEA',
    headerEyebrowText: '#7CE0B8',
    headerTitleText: '#FFFFFF',
    headerTaglineText: '#DCF2EE',
    bodyHeadingText: '#0F5E59',
    bodyText: '#1F2937',
    bulletFill: '#0F5E59',
    ctaFill: '#0F5E59',
    ctaStroke: null,
    ctaText: '#FFFFFF',
    contactText: '#1F2937',
    circleLargeFill: '#E8F7F2',
    circleLargeStroke: null,
    circleSmallFill: '#F2FBF8',
    circleSmallStroke: '#C8EDE0',
    circleRingOuter: '#FFFFFF',
    illusPrimary: '#0F5E59',
    illusSecondary: '#228B82',
    illusAccent: '#7CE0B8',
    illusGlass: '#C7EFE3',
    illusGlassHighlight: '#FFFFFF',
    illusStroke: '#0F5E59',
    bottomRingStroke: '#7CE0B8',
  },
  'warm-sand': {
    isInkSaver: false,
    pageFill: '#FFFFFF',
    primaryFill: '#2C2623',
    accentFill: '#E6B980',
    dotGridFill: '#FFFFFF',
    headerBusinessText: '#E2D8D0',
    headerEyebrowText: '#E6B980',
    headerTitleText: '#FFFFFF',
    headerTaglineText: '#E9E1DA',
    bodyHeadingText: '#2C2623',
    bodyText: '#2E2A27',
    bulletFill: '#2C2623',
    ctaFill: '#2C2623',
    ctaStroke: null,
    ctaText: '#FFFFFF',
    contactText: '#2E2A27',
    circleLargeFill: '#F7F1EA',
    circleLargeStroke: null,
    circleSmallFill: '#FBF7F2',
    circleSmallStroke: '#E8DAC8',
    circleRingOuter: '#FFFFFF',
    illusPrimary: '#2C2623',
    illusSecondary: '#7A6353',
    illusAccent: '#E6B980',
    illusGlass: '#EFE2D1',
    illusGlassHighlight: '#FFFFFF',
    illusStroke: '#2C2623',
    bottomRingStroke: '#E6B980',
  },
};

const FONT_SANS = '"Helvetica", Arial, sans-serif';

function clampText(text: string, maxChars: number): string {
  const cleaned = text.trim();
  if (cleaned.length <= maxChars) {
    return cleaned;
  }
  return `${cleaned.slice(0, Math.max(1, maxChars - 1)).trimEnd()}…`;
}

function wrapTextLines(text: string, maxCharsPerLine: number, maxLines: number): string[] {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (!normalized) {
    return [];
  }
  const words = normalized.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word.slice(0, maxCharsPerLine);
      continue;
    }
    const candidate = `${current} ${word}`;
    if (candidate.length <= maxCharsPerLine) {
      current = candidate;
    } else {
      lines.push(current);
      if (lines.length === maxLines) {
        return lines;
      }
      current = word.slice(0, maxCharsPerLine);
    }
  }

  if (current && lines.length < maxLines) {
    lines.push(current);
  }
  return lines;
}

function splitHeadingIntoTwoLines(heading: string): [string, string | null] {
  const cleaned = heading.trim().toUpperCase();
  if (!cleaned) {
    return ['OUR', 'SERVICES'];
  }
  const words = cleaned.split(/\s+/);
  if (words.length === 1) {
    return [clampText(words[0], 18), null];
  }
  if (words.length === 2) {
    return [clampText(words[0], 16), clampText(words[1], 18)];
  }
  const first = words[0];
  const rest = words.slice(1).join(' ');
  return [clampText(first, 16), clampText(rest, 20)];
}

function computeHeadlineFontSize(line1: string, line2: string): number {
  const longest = Math.max(line1.trim().length, line2.trim().length);
  if (longest <= 8) return 52;
  if (longest <= 10) return 46;
  if (longest <= 12) return 40;
  if (longest <= 15) return 34;
  return 29;
}

function sparklePath(cx: number, cy: number, r: number): string {
  const inner = r * 0.24;
  return [
    `M ${cx} ${cy - r}`,
    `Q ${cx} ${cy - inner} ${cx + r} ${cy}`,
    `Q ${cx} ${cy + inner} ${cx} ${cy + r}`,
    `Q ${cx} ${cy + inner} ${cx - r} ${cy}`,
    `Q ${cx} ${cy - inner} ${cx} ${cy - r}`,
    'Z',
  ].join(' ');
}

export interface CleaningFlyerData {
  businessName: string;
  eyebrow: string;
  headlineLine1: string;
  headlineLine2: string;
  tagline: string;
  servicesHeading: string;
  services: string[];
  ctaLabel: string;
  phone: string;
  social: string;
  email: string;
  address: string;
}

export interface CleaningFlyerCanvasProps {
  data: CleaningFlyerData;
  paper: PaperConfig;
  themeId: ThemeId;
  hostTier?: HostTier;
  sheetWidthClass?: string;
  onRegisterSvg: (pageIndex: number, el: SVGSVGElement | null) => void;
}

export function CleaningFlyerCanvas({
  data,
  paper,
  themeId,
  hostTier = 'free',
  sheetWidthClass = 'sheet-fit-letter',
  onRegisterSvg,
}: CleaningFlyerCanvasProps) {
  const palette = FLYER_PALETTES[themeId];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const showFreeWatermark = hostTier !== 'pro' && !activeTheme.isPro;

  const { widthPt: W, heightPt: H } = paper;
  const safeLeft = 52;
  const centerX = W / 2;

  // Header copy
  const businessName = clampText(data.businessName, 40);
  const eyebrow = clampText(data.eyebrow, 28).toUpperCase();
  const headlineLine1 = clampText(data.headlineLine1 || 'CLEANING', 18).toUpperCase();
  const headlineLine2 = clampText(data.headlineLine2, 18).toUpperCase();
  const headlineFontSize = computeHeadlineFontSize(headlineLine1, headlineLine2);
  const taglineLines = wrapTextLines(data.tagline, 38, 3);

  // Body copy
  const [servicesHeading1, servicesHeading2] = splitHeadingIntoTwoLines(data.servicesHeading);
  const visibleServices = data.services
    .map((item) => clampText(item, 44))
    .filter((item) => item.length > 0)
    .slice(0, 8);
  const ctaLabel = clampText(data.ctaLabel || 'BOOK NOW', 22).toUpperCase();
  const contactLines = [data.phone, data.social, data.email, data.address]
    .map((line) => clampText(line, 44))
    .filter((line) => line.length > 0);

  // Wave geometry scaled proportionally for US Letter (612x792) & A4 (595.28x841.89)
  const waveLeftY = H * 0.464;
  const waveTroughY = H * 0.502;
  const wavePeakY = H * 0.392;
  const waveRightY = H * 0.434;
  const ribbonRightBottomY = H * 0.538;

  const headerPrimaryPath = [
    `M 0 0`,
    `L ${W} 0`,
    `L ${W} ${waveRightY.toFixed(2)}`,
    `C ${(W * 0.86).toFixed(2)} ${(wavePeakY - 12).toFixed(2)}, ${(W * 0.65).toFixed(2)} ${(wavePeakY - 6).toFixed(2)}, ${(W * 0.47).toFixed(2)} ${(H * 0.458).toFixed(2)}`,
    `C ${(W * 0.31).toFixed(2)} ${(waveTroughY + 10).toFixed(2)}, ${(W * 0.14).toFixed(2)} ${(waveTroughY + 6).toFixed(2)}, 0 ${waveLeftY.toFixed(2)}`,
    `Z`,
  ].join(' ');

  const accentRibbonPath = [
    `M ${(W * 0.14).toFixed(2)} ${(waveTroughY + 1).toFixed(2)}`,
    `C ${(W * 0.36).toFixed(2)} ${(waveTroughY - 2).toFixed(2)}, ${(W * 0.54).toFixed(2)} ${(H * 0.392).toFixed(2)}, ${(W * 0.78).toFixed(2)} ${(wavePeakY - 4).toFixed(2)}`,
    `C ${(W * 0.89).toFixed(2)} ${(wavePeakY - 2).toFixed(2)}, ${(W * 0.96).toFixed(2)} ${(waveRightY - 4).toFixed(2)}, ${W} ${waveRightY.toFixed(2)}`,
    `L ${W} ${ribbonRightBottomY.toFixed(2)}`,
    `C ${(W * 0.87).toFixed(2)} ${(H * 0.476).toFixed(2)}, ${(W * 0.71).toFixed(2)} ${(H * 0.456).toFixed(2)}, ${(W * 0.52).toFixed(2)} ${(H * 0.476).toFixed(2)}`,
    `C ${(W * 0.37).toFixed(2)} ${(H * 0.492).toFixed(2)}, ${(W * 0.25).toFixed(2)} ${(waveTroughY + 5).toFixed(2)}, ${(W * 0.14).toFixed(2)} ${(waveTroughY + 1).toFixed(2)}`,
    `Z`,
  ].join(' ');

  // Ink-saver minimalist wave separator curves (no heavy ink fill)
  const inkSaverPrimaryWave = [
    `M 0 ${waveLeftY.toFixed(2)}`,
    `C ${(W * 0.14).toFixed(2)} ${(waveTroughY + 6).toFixed(2)}, ${(W * 0.31).toFixed(2)} ${(waveTroughY + 10).toFixed(2)}, ${(W * 0.47).toFixed(2)} ${(H * 0.458).toFixed(2)}`,
    `C ${(W * 0.65).toFixed(2)} ${(wavePeakY - 6).toFixed(2)}, ${(W * 0.86).toFixed(2)} ${(wavePeakY - 12).toFixed(2)}, ${W} ${waveRightY.toFixed(2)}`,
  ].join(' ');

  const inkSaverAccentWave = [
    `M ${(W * 0.22).toFixed(2)} ${(waveTroughY + 4).toFixed(2)}`,
    `C ${(W * 0.44).toFixed(2)} ${(H * 0.496).toFixed(2)}, ${(W * 0.72).toFixed(2)} ${(H * 0.448).toFixed(2)}, ${W} ${(ribbonRightBottomY - 10).toFixed(2)}`,
  ].join(' ');

  // Bottom wave geometry
  const bottomWavePath = [
    `M 0 ${(H - 18).toFixed(2)}`,
    `C ${(W * 0.2).toFixed(2)} ${(H - 2).toFixed(2)}, ${(W * 0.36).toFixed(2)} ${(H - 28).toFixed(2)}, ${(W * 0.52).toFixed(2)} ${(H - 68).toFixed(2)}`,
    `C ${(W * 0.68).toFixed(2)} ${(H - 108).toFixed(2)}, ${(W * 0.86).toFixed(2)} ${(H - 106).toFixed(2)}, ${W} ${(H - 76).toFixed(2)}`,
    `L ${W} ${H}`,
    `L 0 ${H}`,
    `Z`,
  ].join(' ');

  const inkSaverBottomCurve = [
    `M ${(W * 0.48).toFixed(2)} ${(H - 54).toFixed(2)}`,
    `C ${(W * 0.68).toFixed(2)} ${(H - 96).toFixed(2)}, ${(W * 0.86).toFixed(2)} ${(H - 94).toFixed(2)}, ${W} ${(H - 68).toFixed(2)}`,
  ].join(' ');

  // Top-right 4x4 dot grid coordinates (safely inside 36pt margin)
  const dotGridStartX = W - 114;
  const dotGridStartY = 58;
  const dotColGap = 22;
  const dotRowGap = 24;
  const dotPositions: { x: number; y: number }[] = [];
  for (let row = 0; row < 4; row += 1) {
    for (let col = 0; col < 4; col += 1) {
      dotPositions.push({
        x: dotGridStartX + col * dotColGap,
        y: dotGridStartY + row * dotRowGap,
      });
    }
  }

  // Header vertical typography positions
  const businessY = 66;
  const eyebrowY = 122;
  const headline1Y = 174;
  const headline2Y = headline1Y + Math.round(headlineFontSize * 1.02);
  const taglineStartY = (headlineLine2 ? headline2Y : headline1Y) + 34;

  // Lower left Services & Contact vertical layout
  const servicesTopY = H * 0.558;
  const headingLineHeight = 20;
  const serviceCount = visibleServices.length;
  const serviceFontSize = serviceCount >= 7 ? 10.6 : 11.4;
  const serviceRowGap = serviceCount >= 8 ? 17 : serviceCount === 7 ? 18.5 : 21;
  const servicesListStartY =
    servicesTopY + (servicesHeading2 ? headingLineHeight : 0) + 23;
  const servicesEndY =
    serviceCount > 0
      ? servicesListStartY + (serviceCount - 1) * serviceRowGap
      : servicesListStartY;

  const ctaTopY = Math.min(servicesEndY + 22, H - 154);
  const ctaWidth = Math.max(134, Math.min(200, ctaLabel.length * 10 + 38));
  const ctaHeight = 29;
  const contactStartY = ctaTopY + ctaHeight + 21;
  const contactRowGap = 17.5;

  // Right-side overlapping pure-vector circular illustrations
  const largeCircleR = W >= 605 ? 122 : 116;
  const largeCircleCx = W - largeCircleR - 30;
  const largeCircleCy = H * 0.674;

  const smallCircleR = W >= 605 ? 68 : 65;
  const smallCircleCx = largeCircleCx - 96;
  const smallCircleCy = largeCircleCy + 112;

  // Bottom-right 4 outline rings
  const ringRadius = 11.5;
  const ringY = H - 35;
  const ringCenters = [W - 150, W - 116, W - 82, W - 48];

  const aspectClass =
    paper.id === 'a4' ? 'aspect-[595.28/841.89]' : 'aspect-[612/792]';

  const ariaTitle = `${headlineLine1}${headlineLine2 ? ` ${headlineLine2}` : ''} Flyer`;

  return (
    <div
      className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
    >
      <svg
        ref={(el) => onRegisterSvg(0, el)}
        xmlns="http://www.w3.org/2000/svg"
        width={W}
        height={H}
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-auto block"
        role="img"
        aria-label={ariaTitle}
      >
        {/* Flat white page background */}
        <rect x={0} y={0} width={W} height={H} fill={palette.pageFill} />

        {/* Header Wave & Accent Ribbon */}
        {palette.isInkSaver ? (
          <g>
            <path
              d={inkSaverPrimaryWave}
              fill="none"
              stroke={palette.primaryFill}
              strokeWidth={2.2}
              strokeLinecap="round"
            />
            <path
              d={inkSaverAccentWave}
              fill="none"
              stroke={palette.accentFill}
              strokeWidth={1.2}
              strokeLinecap="round"
            />
          </g>
        ) : (
          <g>
            <path d={accentRibbonPath} fill={palette.accentFill} />
            <path d={headerPrimaryPath} fill={palette.primaryFill} />
          </g>
        )}

        {/* Top-Right 4x4 Dot Grid Motif */}
        <g>
          {dotPositions.map((dot, idx) => (
            <circle
              key={idx}
              cx={dot.x}
              cy={dot.y}
              r={3.2}
              fill={palette.dotGridFill}
            />
          ))}
        </g>

        {/* Header Typography */}
        {businessName ? (
          <text
            x={safeLeft}
            y={businessY}
            fill={palette.headerBusinessText}
            fontFamily={FONT_SANS}
            fontSize={12.5}
            fontWeight={400}
            letterSpacing={0.4}
            dominantBaseline="alphabetic"
          >
            {businessName}
          </text>
        ) : null}

        {eyebrow ? (
          <text
            x={safeLeft}
            y={eyebrowY}
            fill={palette.headerEyebrowText}
            fontFamily={FONT_SANS}
            fontSize={13.5}
            fontWeight={400}
            letterSpacing={5.2}
            dominantBaseline="alphabetic"
          >
            {eyebrow}
          </text>
        ) : null}

        <text
          x={safeLeft - 2}
          y={headline1Y}
          fill={palette.headerTitleText}
          fontFamily={FONT_SANS}
          fontSize={headlineFontSize}
          fontWeight={700}
          letterSpacing={0.6}
          dominantBaseline="alphabetic"
        >
          {headlineLine1}
        </text>

        {headlineLine2 ? (
          <text
            x={safeLeft - 2}
            y={headline2Y}
            fill={palette.headerTitleText}
            fontFamily={FONT_SANS}
            fontSize={headlineFontSize}
            fontWeight={700}
            letterSpacing={0.6}
            dominantBaseline="alphabetic"
          >
            {headlineLine2}
          </text>
        ) : null}

        {taglineLines.map((line, index) => (
          <text
            key={index}
            x={safeLeft}
            y={taglineStartY + index * 20}
            fill={palette.headerTaglineText}
            fontFamily={FONT_SANS}
            fontSize={13.5}
            fontWeight={400}
            dominantBaseline="alphabetic"
          >
            {line}
          </text>
        ))}

        {/* Lower Right — Large Circular Pure-Vector Cleaning Illustration (Window & Spray Bottle) */}
        <g>
          <circle
            cx={largeCircleCx}
            cy={largeCircleCy}
            r={largeCircleR}
            fill={palette.circleLargeFill}
            stroke={palette.circleLargeStroke ?? 'none'}
            strokeWidth={palette.circleLargeStroke ? 1.8 : 0}
          />

          {/* Sparkling 4-pane window frame */}
          <g transform={`translate(${largeCircleCx - 66}, ${largeCircleCy - 56})`}>
            {/* Outer window frame */}
            <rect
              x={0}
              y={0}
              width={86}
              height={96}
              rx={5}
              fill={palette.pageFill}
              stroke={palette.illusStroke}
              strokeWidth={2.2}
            />
            {/* Top-left pane */}
            <rect
              x={7}
              y={7}
              width={33}
              height={38}
              rx={2}
              fill={palette.illusGlass}
            />
            {/* Top-right pane */}
            <rect
              x={46}
              y={7}
              width={33}
              height={38}
              rx={2}
              fill={palette.illusGlass}
            />
            {/* Bottom-left pane */}
            <rect
              x={7}
              y={51}
              width={33}
              height={38}
              rx={2}
              fill={palette.illusGlass}
            />
            {/* Bottom-right pane */}
            <rect
              x={46}
              y={51}
              width={33}
              height={38}
              rx={2}
              fill={palette.illusGlass}
            />

            {/* Crisp diagonal shine highlights inside glass panes */}
            <polygon
              points="12,35 28,12 34,12 18,35"
              fill={palette.illusGlassHighlight}
            />
            <polygon
              points="23,35 35,18 38,18 26,35"
              fill={palette.illusGlassHighlight}
            />
            <polygon
              points="52,79 68,56 74,56 58,79"
              fill={palette.illusGlassHighlight}
            />

            {/* Window sill ledge */}
            <rect
              x={-5}
              y={94}
              width={96}
              height={8}
              rx={3}
              fill={palette.illusPrimary}
            />
          </g>

          {/* Flat Vector Cleaning Spray Bottle */}
          <g transform={`translate(${largeCircleCx + 24}, ${largeCircleCy - 24})`}>
            {/* Spray mist droplets toward window */}
            <circle cx={-12} cy={4} r={2} fill={palette.illusPrimary} />
            <circle cx={-20} cy={-2} r={1.8} fill={palette.illusSecondary} />
            <circle cx={-19} cy={10} r={1.6} fill={palette.illusSecondary} />

            {/* Nozzle head */}
            <path
              d="M -4 2 L 22 0 C 28 0 32 4 32 10 L 32 15 L 14 15 L 14 10 L -4 9 Z"
              fill={palette.illusPrimary}
            />
            {/* Spray trigger */}
            <path
              d="M 8 10 L 3 22 L 7 23 L 13 11 Z"
              fill={palette.illusPrimary}
            />
            {/* Bottle neck collar */}
            <rect
              x={14}
              y={14}
              width={18}
              height={7}
              rx={2}
              fill={palette.illusAccent}
              stroke={palette.illusStroke}
              strokeWidth={palette.isInkSaver ? 1.4 : 0}
            />
            {/* Ergonomic bottle body */}
            <path
              d="M 15 21 L 31 21 L 38 40 C 41 47 41 54 41 72 C 41 78 37 82 31 82 L 10 82 C 4 82 1 78 1 72 C 1 56 3 47 10 38 Z"
              fill={palette.pageFill}
              stroke={palette.illusStroke}
              strokeWidth={2.2}
            />
            {/* Liquid fill inside lower bottle */}
            <path
              d="M 3 56 L 39 56 L 39 72 C 39 77 36 80 31 80 L 10 80 C 6 80 3 77 3 72 Z"
              fill={palette.illusAccent}
            />
            {/* Label band on bottle */}
            <rect
              x={8}
              y={45}
              width={26}
              height={16}
              rx={2.5}
              fill={palette.illusPrimary}
            />
            {/* Minimal clean cross-sparkle on label */}
            <path
              d={sparklePath(21, 53, 5.2)}
              fill={palette.pageFill}
            />
          </g>

          {/* Soap Bubbles & Sparkle Stars inside large disk */}
          <circle
            cx={largeCircleCx - 76}
            cy={largeCircleCy - 72}
            r={9}
            fill={palette.pageFill}
            stroke={palette.illusStroke}
            strokeWidth={1.6}
          />
          <circle
            cx={largeCircleCx - 56}
            cy={largeCircleCy - 84}
            r={5.5}
            fill={palette.illusAccent}
            stroke={palette.isInkSaver ? palette.illusStroke : 'none'}
            strokeWidth={palette.isInkSaver ? 1.4 : 0}
          />
          <circle
            cx={largeCircleCx + 56}
            cy={largeCircleCy - 66}
            r={7}
            fill={palette.pageFill}
            stroke={palette.illusStroke}
            strokeWidth={1.5}
          />

          <path
            d={sparklePath(largeCircleCx + 32, largeCircleCy - 76, 11)}
            fill={palette.illusPrimary}
          />
          <path
            d={sparklePath(largeCircleCx + 76, largeCircleCy - 36, 7.5)}
            fill={palette.illusAccent}
            stroke={palette.isInkSaver ? palette.illusStroke : 'none'}
            strokeWidth={palette.isInkSaver ? 1.1 : 0}
          />
          <path
            d={sparklePath(largeCircleCx - 78, largeCircleCy + 34, 8)}
            fill={palette.illusPrimary}
          />
        </g>

        {/* Bottom Curved Wave (rendered before the overlapping lower circle so the circle layers on top) */}
        {palette.isInkSaver ? (
          <path
            d={inkSaverBottomCurve}
            fill="none"
            stroke={palette.primaryFill}
            strokeWidth={1.8}
            strokeLinecap="round"
          />
        ) : (
          <path d={bottomWavePath} fill={palette.primaryFill} />
        )}

        {/* Bottom-Right 4 Outlined Accent Rings */}
        <g>
          {ringCenters.map((cx, idx) => (
            <circle
              key={idx}
              cx={cx}
              cy={ringY}
              r={ringRadius}
              fill="none"
              stroke={palette.bottomRingStroke}
              strokeWidth={palette.isInkSaver ? 2 : 3.6}
            />
          ))}
        </g>

        {/* Lower Middle-Right — Overlapping Circular Vector Illustration (Cleaning Bucket, Suds & Squeegee) */}
        <g>
          {/* Crisp white knockout ring matching the reference overlap */}
          <circle
            cx={smallCircleCx}
            cy={smallCircleCy}
            r={smallCircleR + 5}
            fill={palette.circleRingOuter}
          />
          <circle
            cx={smallCircleCx}
            cy={smallCircleCy}
            r={smallCircleR}
            fill={palette.circleSmallFill}
            stroke={palette.circleSmallStroke ?? 'none'}
            strokeWidth={palette.isInkSaver ? 1.8 : 1.2}
          />

          {/* Angled squeegee / mop handle sticking cleanly out of bucket */}
          <line
            x1={smallCircleCx - 24}
            y1={smallCircleCy - 34}
            x2={smallCircleCx + 6}
            y2={smallCircleCy + 10}
            stroke={palette.illusStroke}
            strokeWidth={3.6}
            strokeLinecap="round"
          />
          {/* Squeegee T-bar head */}
          <g transform={`translate(${smallCircleCx - 24}, ${smallCircleCy - 34}) rotate(-34)`}>
            <rect
              x={-16}
              y={-5}
              width={32}
              height={7}
              rx={2.5}
              fill={palette.illusPrimary}
            />
            <rect
              x={-18}
              y={-8.5}
              width={36}
              height={4}
              rx={1.5}
              fill={palette.illusAccent}
              stroke={palette.isInkSaver ? palette.illusStroke : 'none'}
              strokeWidth={palette.isInkSaver ? 1 : 0}
            />
          </g>

          {/* Soft foam suds cluster peeking over bucket rim */}
          <circle
            cx={smallCircleCx - 16}
            cy={smallCircleCy - 4}
            r={9}
            fill={palette.pageFill}
            stroke={palette.illusStroke}
            strokeWidth={1.6}
          />
          <circle
            cx={smallCircleCx - 3}
            cy={smallCircleCy - 9}
            r={11}
            fill={palette.pageFill}
            stroke={palette.illusStroke}
            strokeWidth={1.6}
          />
          <circle
            cx={smallCircleCx + 12}
            cy={smallCircleCy - 5}
            r={9.5}
            fill={palette.pageFill}
            stroke={palette.illusStroke}
            strokeWidth={1.6}
          />
          <circle
            cx={smallCircleCx + 21}
            cy={smallCircleCy - 1}
            r={6.5}
            fill={palette.pageFill}
            stroke={palette.illusStroke}
            strokeWidth={1.5}
          />

          {/* Tapered Cleaning Bucket */}
          <polygon
            points={`${smallCircleCx - 28},${smallCircleCy - 1} ${smallCircleCx + 28},${smallCircleCy - 1} ${smallCircleCx + 21},${smallCircleCy + 38} ${smallCircleCx - 21},${smallCircleCy + 38}`}
            fill={palette.isInkSaver ? '#FFFFFF' : palette.illusPrimary}
            stroke={palette.illusStroke}
            strokeWidth={2}
            strokeLinejoin="round"
          />
          {/* Accent stripe across bucket */}
          <polygon
            points={`${smallCircleCx - 25.5},${smallCircleCy + 13} ${smallCircleCx + 25.5},${smallCircleCy + 13} ${smallCircleCx + 23.5},${smallCircleCy + 24} ${smallCircleCx - 23.5},${smallCircleCy + 24}`}
            fill={palette.illusAccent}
            stroke={palette.isInkSaver ? palette.illusStroke : 'none'}
            strokeWidth={palette.isInkSaver ? 1.2 : 0}
          />
          {/* Bucket top rim */}
          <rect
            x={smallCircleCx - 31}
            y={smallCircleCy - 5}
            width={62}
            height={7}
            rx={3}
            fill={palette.pageFill}
            stroke={palette.illusStroke}
            strokeWidth={2}
          />
          {/* Curved bucket wire handle */}
          <path
            d={`M ${smallCircleCx - 23} ${smallCircleCy + 5} Q ${smallCircleCx} ${smallCircleCy + 24} ${smallCircleCx + 23} ${smallCircleCy + 5}`}
            fill="none"
            stroke={palette.isInkSaver ? palette.illusStroke : palette.pageFill}
            strokeWidth={1.8}
            strokeLinecap="round"
          />

          {/* Sparkles & floating bubble inside small disk */}
          <path
            d={sparklePath(smallCircleCx + 24, smallCircleCy - 30, 8)}
            fill={palette.illusPrimary}
          />
          <circle
            cx={smallCircleCx + 36}
            cy={smallCircleCy - 18}
            r={4}
            fill={palette.illusAccent}
            stroke={palette.isInkSaver ? palette.illusStroke : 'none'}
            strokeWidth={palette.isInkSaver ? 1.2 : 0}
          />
        </g>

        {/* Lower Left Column — Services Section */}
        <g>
          <text
            x={safeLeft}
            y={servicesTopY}
            fill={palette.bodyHeadingText}
            fontFamily={FONT_SANS}
            fontSize={20}
            fontWeight={700}
            letterSpacing={0.5}
            dominantBaseline="alphabetic"
          >
            {servicesHeading1}
          </text>

          {servicesHeading2 ? (
            <text
              x={safeLeft}
              y={servicesTopY + headingLineHeight}
              fill={palette.bodyHeadingText}
              fontFamily={FONT_SANS}
              fontSize={20}
              fontWeight={700}
              letterSpacing={0.5}
              dominantBaseline="alphabetic"
            >
              {servicesHeading2}
            </text>
          ) : null}

          {visibleServices.map((service, idx) => {
            const rowY = servicesListStartY + idx * serviceRowGap;
            return (
              <g key={idx}>
                <circle
                  cx={safeLeft + 6}
                  cy={rowY - 3.8}
                  r={2.3}
                  fill={palette.bulletFill}
                />
                <text
                  x={safeLeft + 17}
                  y={rowY}
                  fill={palette.bodyText}
                  fontFamily={FONT_SANS}
                  fontSize={serviceFontSize}
                  fontWeight={400}
                  dominantBaseline="alphabetic"
                >
                  {service}
                </text>
              </g>
            );
          })}
        </g>

        {/* Lower Left Column — Booking CTA Badge & Contact Details */}
        <g>
          <rect
            x={safeLeft}
            y={ctaTopY}
            width={ctaWidth}
            height={ctaHeight}
            rx={2}
            fill={palette.ctaFill}
            stroke={palette.ctaStroke ?? 'none'}
            strokeWidth={palette.ctaStroke ? 1.8 : 0}
          />
          <text
            x={safeLeft + ctaWidth / 2}
            y={ctaTopY + ctaHeight / 2 + 4.8}
            fill={palette.ctaText}
            fontFamily={FONT_SANS}
            fontSize={13.5}
            fontWeight={700}
            letterSpacing={0.9}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {ctaLabel}
          </text>

          {contactLines.map((line, idx) => (
            <text
              key={idx}
              x={safeLeft}
              y={contactStartY + idx * contactRowGap}
              fill={palette.contactText}
              fontFamily={FONT_SANS}
              fontSize={11.2}
              fontWeight={400}
              dominantBaseline="alphabetic"
            >
              {line}
            </text>
          ))}
        </g>

        {/* Conditional Centered Free-Tier Watermark (Free Ink Saver theme only; NEVER on Pro themes) */}
        {showFreeWatermark ? (
          <text
            x={centerX}
            y={H - 16}
            fill="#8C8C8C"
            fontFamily={FONT_SANS}
            fontSize={8}
            fontWeight={400}
            letterSpacing={0.4}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            PrintReadyTool.com
          </text>
        ) : null}
      </svg>
    </div>
  );
}
