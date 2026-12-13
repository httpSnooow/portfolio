export const ASCII_SCENES = [
  'horizon-shimmer',
  'botanical-matrix',
  'orbital-topology',
  'terminal-rain',
] as const;

export type AsciiSceneKey = (typeof ASCII_SCENES)[number];

export interface AsciiCell {
  char: string;
  color: string;
  opacity: number;
}

export const ASCII_PALETTE = {
  bg: '#110f18',
  pine: '#31748f',
  foam: '#9ccfd8',
  iris: '#c4a7e7',
  rose: '#eb6f92',
  gold: '#f6c177',
  subtle: '#6e6a86',
  text: '#e0def4',
} as const;

const HORIZON_RAMP = ' .:-=+*#%@';
const MATRIX_GLYPHS = ' .,:;~^/\\vxr10ac';
const CONTOUR_RAMP = ' .,:;+*oO@';

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function hash2d(x: number, y: number): number {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
}

function sampleHorizonShimmer(
  col: number,
  row: number,
  cols: number,
  rows: number,
  time: number
): AsciiCell {
  const nx = col / Math.max(cols - 1, 1);
  const ny = row / Math.max(rows - 1, 1);
  const horizonY = 0.56 + 0.04 * Math.sin(nx * Math.PI * 2 + time * 0.45);

  if (ny < horizonY) {
    // Atmospheric layered sky / distant skyline density
    const band =
      Math.sin(nx * 9.5 + time * 0.35) * 0.35 +
      Math.cos(ny * 14.0 - time * 0.25) * 0.35 +
      Math.sin((nx + ny) * 11.0 + time * 0.5) * 0.3;
    const density = clamp((0.68 - ny * 0.55) + band * 0.26, 0, 1);
    const idx = Math.floor(density * (HORIZON_RAMP.length - 1));
    const char = HORIZON_RAMP[idx];

    // Warm city-light sparks right above the horizon
    const nearHorizon = Math.abs(ny - (horizonY - 0.08)) < 0.09;
    const spark = hash2d(col, Math.floor(row + Math.sin(time * 0.6) * 0.3));
    if (nearHorizon && spark > 0.86) {
      return {
        char: spark > 0.93 ? '&' : '%',
        color: spark > 0.91 ? ASCII_PALETTE.gold : ASCII_PALETTE.rose,
        opacity: 0.95,
      };
    }

    const color =
      density > 0.65
        ? ASCII_PALETTE.foam
        : density > 0.42
          ? ASCII_PALETTE.pine
          : ASCII_PALETTE.subtle;

    return {
      char,
      color,
      opacity: clamp(0.35 + density * 0.65, 0.25, 0.95),
    };
  }

  // Dark obsidian water with shimmering vertical reflections
  const depth = (ny - horizonY) / Math.max(1 - horizonY, 0.01);
  const ripple = Math.sin(nx * 24 + time * 1.4 + depth * 6) * 0.5 + 0.5;
  const lightPillar =
    Math.exp(-Math.pow((nx - 0.28) * 9, 2)) +
    Math.exp(-Math.pow((nx - 0.72) * 8, 2)) * 0.9 +
    Math.exp(-Math.pow((nx - 0.52) * 14, 2)) * 0.6;

  const reflection = lightPillar * (1 - depth * 0.82) * (0.45 + ripple * 0.55);

  if (reflection > 0.32) {
    const idx = clamp(
      Math.floor(reflection * (HORIZON_RAMP.length - 1)),
      1,
      HORIZON_RAMP.length - 1
    );
    return {
      char: HORIZON_RAMP[idx],
      color: reflection > 0.62 ? ASCII_PALETTE.gold : ASCII_PALETTE.foam,
      opacity: clamp(0.45 + reflection * 0.55, 0.35, 0.98),
    };
  }

  const subtleWave = Math.sin(nx * 18 - time * 0.9 + ny * 22);
  if (subtleWave > 0.78 && depth < 0.75) {
    return {
      char: '-',
      color: ASCII_PALETTE.pine,
      opacity: 0.38 * (1 - depth * 0.6),
    };
  }

  return { char: ' ', color: ASCII_PALETTE.subtle, opacity: 0 };
}

function sampleBotanicalMatrix(
  col: number,
  row: number,
  cols: number,
  rows: number,
  time: number
): AsciiCell {
  const cx = (col / Math.max(cols - 1, 1) - 0.5) * 2.2;
  const cy = (row / Math.max(rows - 1, 1) - 0.5) * 1.7;
  const r = Math.hypot(cx, cy);
  const angle = Math.atan2(cy, cx);

  const petals = Math.sin(angle * 5 + r * 6.5 - time * 0.85);
  const rings = Math.cos(r * 10.5 - time * 0.65);
  const lattice = Math.sin(cx * 7 + time * 0.4) * Math.cos(cy * 7 - time * 0.35);

  const signal = (petals * 0.45 + rings * 0.35 + lattice * 0.2) * 0.5 + 0.5;
  const edgeMask = clamp(1.15 - r * 0.42, 0.2, 1);
  const intensity = clamp(signal * edgeMask, 0, 1);

  if (intensity < 0.34) {
    return { char: ' ', color: ASCII_PALETTE.subtle, opacity: 0 };
  }

  const glyphPhase = Math.floor(
    (intensity * 10 + hash2d(col, row) * 4 + time * 0.9) % MATRIX_GLYPHS.length
  );
  const char = MATRIX_GLYPHS[clamp(glyphPhase, 1, MATRIX_GLYPHS.length - 1)];

  const color =
    intensity > 0.76
      ? ASCII_PALETTE.foam
      : intensity > 0.58
        ? ASCII_PALETTE.iris
        : ASCII_PALETTE.pine;

  return {
    char,
    color,
    opacity: clamp((intensity - 0.25) * 1.25, 0.3, 0.95),
  };
}

function sampleOrbitalTopology(
  col: number,
  row: number,
  cols: number,
  rows: number,
  time: number
): AsciiCell {
  const x = (col / Math.max(cols - 1, 1) - 0.5) * 2.4;
  const y = (row / Math.max(rows - 1, 1) - 0.5) * 1.6;

  const d1 = Math.hypot(x - 0.45 * Math.cos(time * 0.35), y - 0.25 * Math.sin(time * 0.4));
  const d2 = Math.hypot(x + 0.5 * Math.cos(time * 0.28), y + 0.22 * Math.sin(time * 0.32));

  const field = Math.sin(d1 * 9.5 - time * 0.7) + Math.cos(d2 * 8.5 + time * 0.5);
  const contour = 1 - Math.abs(field) * 0.62;

  if (contour < 0.36) {
    return { char: ' ', color: ASCII_PALETTE.subtle, opacity: 0 };
  }

  const idx = clamp(
    Math.floor(contour * (CONTOUR_RAMP.length - 1)),
    1,
    CONTOUR_RAMP.length - 1
  );
  const color =
    contour > 0.84
      ? ASCII_PALETTE.rose
      : contour > 0.64
        ? ASCII_PALETTE.iris
        : ASCII_PALETTE.subtle;

  return {
    char: CONTOUR_RAMP[idx],
    color,
    opacity: clamp(contour * 0.92, 0.3, 0.96),
  };
}

function sampleTerminalRain(
  col: number,
  row: number,
  rows: number,
  time: number
): AsciiCell {
  const colSeed = hash2d(col, 13.37);
  const speed = 1.6 + colSeed * 2.4;
  const streamLen = 4 + Math.floor(colSeed * 5);
  const head = ((colSeed * rows * 2 + time * speed) % (rows + streamLen)) - 1;
  const distFromHead = head - row;

  if (distFromHead >= 0 && distFromHead < streamLen) {
    const fade = 1 - distFromHead / streamLen;
    if (distFromHead < 0.9) {
      return {
        char: colSeed > 0.5 ? '*' : '+',
        color: colSeed > 0.62 ? ASCII_PALETTE.gold : ASCII_PALETTE.foam,
        opacity: 0.96,
      };
    }
    const chars = ['|', ':', ';', '.', "'"];
    const char = chars[Math.min(chars.length - 1, Math.floor(distFromHead))];
    return {
      char,
      color: colSeed > 0.45 ? ASCII_PALETTE.iris : ASCII_PALETTE.pine,
      opacity: clamp(fade * 0.85, 0.25, 0.88),
    };
  }

  // Subtle calm starfield behind the rain
  const star = hash2d(col + 7, row + 19);
  if (star > 0.945) {
    const twinkle = 0.45 + 0.55 * Math.sin(time * 1.8 + star * 20);
    return {
      char: '.',
      color: ASCII_PALETTE.text,
      opacity: clamp(twinkle * 0.55, 0.2, 0.6),
    };
  }

  return { char: ' ', color: ASCII_PALETTE.subtle, opacity: 0 };
}

export function computeAsciiFrame(
  scene: AsciiSceneKey,
  cols: number,
  rows: number,
  time: number
): AsciiCell[][] {
  const safeCols = Math.max(1, Math.floor(cols));
  const safeRows = Math.max(1, Math.floor(rows));
  const grid: AsciiCell[][] = [];

  for (let row = 0; row < safeRows; row += 1) {
    const line: AsciiCell[] = [];
    for (let col = 0; col < safeCols; col += 1) {
      switch (scene) {
        case 'horizon-shimmer':
          line.push(sampleHorizonShimmer(col, row, safeCols, safeRows, time));
          break;
        case 'botanical-matrix':
          line.push(sampleBotanicalMatrix(col, row, safeCols, safeRows, time));
          break;
        case 'orbital-topology':
          line.push(sampleOrbitalTopology(col, row, safeCols, safeRows, time));
          break;
        case 'terminal-rain':
          line.push(sampleTerminalRain(col, row, safeRows, time));
          break;
      }
    }
    grid.push(line);
  }

  return grid;
}

export function frameToPlainText(grid: readonly (readonly AsciiCell[])[]): string {
  return grid.map((row) => row.map((cell) => cell.char).join('')).join('\n');
}
