// Motifs géométriques inspirés des tissus en patchwork (création originale).
// Chaque motif occupe une case de 100 × 100 et renvoie un tracé SVG (attribut d).

export type MotifType = 'circ' | 'loz' | 'zig' | 'chk' | 'grid' | 'tri';
export const MOTIFS: MotifType[] = ['circ', 'zig', 'loz', 'grid', 'tri', 'chk'];

const circle = (ox: number, oy: number, x: number, y: number, r: number) =>
  `M${ox + x - r} ${oy + y} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0 `;

export function patch(type: MotifType, ox = 0, oy = 0): string {
  const c = (x: number, y: number, r: number) => circle(ox, oy, x, y, r);
  let d = '';
  switch (type) {
    case 'circ':
      d += c(50, 50, 38) + c(50, 50, 26) + c(50, 50, 14) + c(50, 50, 3);
      for (const [x, y] of [[14, 14], [86, 14], [14, 86], [86, 86]]) d += c(x, y, 3);
      break;
    case 'loz':
      for (const [y, r] of [[8, 42], [28, 22]]) {
        d += `M${ox + 50} ${oy + y} L${ox + 50 + r} ${oy + 50} L${ox + 50} ${oy + 100 - y} L${ox + 50 - r} ${oy + 50} Z `;
      }
      d += c(50, 50, 4) + c(50, 18, 2.5) + c(50, 82, 2.5) + c(18, 50, 2.5) + c(82, 50, 2.5);
      break;
    case 'zig':
      for (const y of [22, 42, 62, 82]) {
        d += `M${ox + 8} ${oy + y}`;
        for (let i = 1; i <= 7; i++) d += ` L${ox + 8 + i * 12} ${oy + y + (i % 2 ? -8 : 0)}`;
        d += ' ';
      }
      break;
    case 'chk':
      for (let i = 0; i < 4; i++)
        for (let j = 0; j < 4; j++) {
          const x = 6 + i * 22, y = 6 + j * 22;
          d += (i + j) % 2 === 0 ? `M${ox + x} ${oy + y} h18 v18 h-18 Z ` : c(x + 9, y + 9, 3);
        }
      break;
    case 'grid':
      for (const v of [26, 50, 74]) d += `M${ox + 8} ${oy + v} H${ox + 92} M${ox + v} ${oy + 8} V${oy + 92} `;
      for (const x of [26, 50, 74]) for (const y of [26, 50, 74]) d += c(x, y, 4);
      break;
    case 'tri':
      for (let i = 0; i < 5; i++) {
        const x = ox + 6 + i * 18;
        d += `M${x} ${oy + 10} L${x + 18} ${oy + 10} L${x + 9} ${oy + 34} Z M${x} ${oy + 90} L${x + 18} ${oy + 90} L${x + 9} ${oy + 66} Z `;
      }
      d += `M${ox + 8} ${oy + 50} H${ox + 92} ` + c(30, 50, 4) + c(50, 50, 4) + c(70, 50, 4);
      break;
  }
  return d;
}

export const frame = (ox: number, oy: number) => `M${ox + 2} ${oy + 2} h96 v96 h-96 Z `;

/** Bande horizontale de `count` cases, motifs répartis sur deux tracés (pour décaler l'animation). */
export function band(count = 15, shift = 0) {
  let a = '', b = '', frames = '';
  for (let i = 0; i < count; i++) {
    frames += frame(i * 100, 0);
    const t = MOTIFS[(i + shift) % MOTIFS.length];
    if (i % 2 === 0) a += patch(t, i * 100, 0);
    else b += patch(t, i * 100, 0);
  }
  return { a, b, frames };
}

/** Bloc rectangulaire cols × rows de motifs avec cadres. */
export function block(cols: number, rows: number, shift = 0) {
  const parts: string[] = [];
  let frames = '';
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < cols; i++) {
      const k = j * cols + i;
      frames += frame(i * 100, j * 100);
      parts.push(patch(MOTIFS[(k * 5 + shift) % MOTIFS.length], i * 100, j * 100));
    }
  return { parts, frames };
}
