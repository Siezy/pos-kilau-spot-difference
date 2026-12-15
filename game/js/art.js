/* Pos Kilau art kit: every shape is drawn from code, no image files.
   Helpers return SVG strings in a 640x640 logical scene. One shape
   language everywhere: rounded corners, ink outlines, honey light. */
"use strict";
const Art = (() => {
  const INK = "#182538";
  const PAPER = "#f4e5c4";
  const HONEY = "#ffc76b";
  const MINT = "#8cd5bf";
  const LILAC = "#b8a1d9";
  const WOOD = "#94634e";
  const WOOD_LT = "#c79366";

  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const rect = (x, y, w, h, fill, r = 6, extra = "") =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${INK}" stroke-width="2.5" ${extra}/>`;
  const circ = (cx, cy, r, fill, extra = "") =>
    `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${INK}" stroke-width="2.5" ${extra}/>`;
  const ell = (cx, cy, rx, ry, fill, extra = "") =>
    `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${INK}" stroke-width="2.5" ${extra}/>`;
  const line = (x1, y1, x2, y2, stroke = INK, w = 3) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round"/>`;
  const path = (d, fill, extra = "") =>
    `<path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round" ${extra}/>`;
  const text = (x, y, s, size = 17, fill = INK, anchor = "middle", weight = "bold") =>
    `<text x="${x}" y="${y}" font-family="Trebuchet MS, Verdana, sans-serif" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${esc(s)}</text>`;

  /* A parcel with twine cross and a paper label. ribbon colour is a
     favourite hiding place for a difference. */
  function parcel(x, y, w, h, body, ribbon) {
    return `<g>
      ${rect(x, y, w, h, body, 7)}
      <rect x="${x + w / 2 - 5}" y="${y}" width="10" height="${h}" fill="${ribbon}" stroke="${INK}" stroke-width="2"/>
      <rect x="${x}" y="${y + h / 2 - 5}" width="${w}" height="10" fill="${ribbon}" stroke="${INK}" stroke-width="2"/>
      ${rect(x + w * 0.14, y + h * 0.14, w * 0.3, h * 0.26, PAPER, 3)}
      ${line(x + w * 0.19, y + h * 0.25, x + w * 0.39, y + h * 0.25, "#8a7a5c", 2.4)}
      ${line(x + w * 0.19, y + h * 0.33, x + w * 0.34, y + h * 0.33, "#8a7a5c", 2.4)}
    </g>`;
  }

  /* Winged envelope: the post office's fastest courier. */
  function wingedEnvelope(x, y, s = 1, flip = false) {
    const f = flip ? -1 : 1;
    return `<g transform="translate(${x} ${y}) scale(${f * s} ${s})">
      <path d="M-34 -6 C-58 -26 -66 -6 -52 8 C-42 16 -34 8 -30 2 Z" fill="${MINT}" stroke="${INK}" stroke-width="2.5"/>
      <path d="M34 -6 C58 -26 66 -6 52 8 C42 16 34 8 30 2 Z" fill="${MINT}" stroke="${INK}" stroke-width="2.5"/>
      ${rect(-36, -20, 72, 44, PAPER, 6)}
      <path d="M-36 -18 L0 10 L36 -18" fill="none" stroke="${INK}" stroke-width="2.5"/>
      ${circ(24, -8, 8, "#e88ca0")}
      ${text(24, -3.5, "★", 11, "#fff")}
    </g>`;
  }

  /* A bottle of bottled lamplight. fillLevel 0..1 of honey glow. */
  function glowBottle(x, y, fillLevel = 1, tint = HONEY) {
    const innerH = 44 * fillLevel;
    return `<g>
      <circle cx="${x}" cy="${y}" r="30" fill="${tint}" opacity="0.18"/>
      ${rect(x - 7, y - 52, 14, 14, WOOD_LT, 3)}
      <path d="M${x - 6} ${y - 38} L${x - 17} ${y - 18} L${x - 17} ${y + 26} Q${x - 17} ${y + 34} ${x - 9} ${y + 34} L${x + 9} ${y + 34} Q${x + 17} ${y + 34} ${x + 17} ${y + 26} L${x + 17} ${y - 18} L${x + 6} ${y - 38} Z"
        fill="#cfe8ef" fill-opacity="0.55" stroke="${INK}" stroke-width="2.5"/>
      <rect x="${x - 13}" y="${y + 30 - innerH}" width="26" height="${innerH}" rx="5" fill="${tint}"/>
      ${circ(x - 5, y + 8, 3.4, "#fff7e0", 'stroke="none"')}
      ${circ(x + 6, y + 18, 2.6, "#fff7e0", 'stroke="none"')}
    </g>`;
  }

  /* The moth courier: fuzzy body, big kind eyes, parcel satchel.
     accessory: "brooch" | "hat" | "scarf" | "none". */
  function mothCourier(x, y, s = 1, accessory = "brooch", body = "#e8d9b8") {
    const acc =
      accessory === "hat"
        ? `<path d="M-24 -66 Q0 -98 24 -66 L36 -58 L-36 -58 Z" fill="#7a5ea8" stroke="${INK}" stroke-width="2.5"/>
           ${circ(0, -92, 7, HONEY)}`
        : accessory === "scarf"
          ? `<path d="M-24 -34 Q0 -22 24 -34 L20 -18 Q0 -10 -20 -18 Z" fill="#e88ca0" stroke="${INK}" stroke-width="2.5"/>
             <path d="M14 -20 L26 12 L12 16 L6 -14 Z" fill="#e88ca0" stroke="${INK}" stroke-width="2.5"/>`
          : accessory === "brooch"
            ? `${circ(0, -6, 9, HONEY)}${text(0, -1, "☾", 13, INK)}`
            : "";
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-16 -34 C-78 -78 -104 -30 -84 14 C-70 44 -30 30 -14 4 Z" fill="${LILAC}" fill-opacity="0.85" stroke="${INK}" stroke-width="2.5"/>
      <path d="M16 -34 C78 -78 104 -30 84 14 C70 44 30 30 14 4 Z" fill="${LILAC}" fill-opacity="0.85" stroke="${INK}" stroke-width="2.5"/>
      <circle cx="-52" cy="-26" r="13" fill="#d9c8f2" opacity="0.8"/>
      <circle cx="52" cy="-26" r="13" fill="#d9c8f2" opacity="0.8"/>
      <circle cx="-44" cy="10" r="8" fill="#d9c8f2" opacity="0.8"/>
      <circle cx="44" cy="10" r="8" fill="#d9c8f2" opacity="0.8"/>
      <ellipse cx="0" cy="6" rx="34" ry="46" fill="${body}" stroke="${INK}" stroke-width="2.5"/>
      <path d="M-30 -18 Q0 -6 30 -18 M-33 2 Q0 14 33 2 M-30 22 Q0 34 30 22" fill="none" stroke="#c9b183" stroke-width="4" stroke-linecap="round"/>
      <path d="M-10 -72 C-22 -94 -38 -98 -46 -92 M10 -72 C22 -94 38 -98 46 -92" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
      ${circ(-47, -91, 6, HONEY)}${circ(47, -91, 6, HONEY)}
      ${circ(-13, -46, 10, "#ffffff")}${circ(13, -46, 10, "#ffffff")}
      ${circ(-12, -44, 5, INK, 'stroke="none"')}${circ(14, -44, 5, INK, 'stroke="none"')}
      ${circ(-10.5, -46, 1.8, "#fff", 'stroke="none"')}${circ(15.5, -46, 1.8, "#fff", 'stroke="none"')}
      <path d="M-7 -30 Q0 -24 7 -30" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
      ${ell(-24, -32, 7, 4.5, "#f2b8c6", 'stroke="none" opacity="0.85"')}
      ${ell(24, -32, 7, 4.5, "#f2b8c6", 'stroke="none" opacity="0.85"')}
      ${acc}
      <path d="M-32 14 Q-52 30 -46 48" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
      <path d="M32 14 Q52 30 46 48" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
      ${rect(28, 34, 40, 32, "#b07a52", 6)}
      <path d="M28 44 L68 44" stroke="${INK}" stroke-width="2.5"/>
      ${circ(48, 54, 5, HONEY)}
      ${ell(-16, 56, 13, 6, "#7a5ea8")}${ell(16, 56, 13, 6, "#7a5ea8")}
    </g>`;
  }

  /* Round wall clock; hands point at hourAngle / minuteAngle degrees. */
  function wallClock(x, y, r, hourAngle, minuteAngle) {
    const hand = (angle, len, w) => {
      const a = ((angle - 90) * Math.PI) / 180;
      return line(x, y, x + len * Math.cos(a), y + len * Math.sin(a), INK, w);
    };
    let ticks = "";
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6;
      ticks += circ(x + (r - 9) * Math.cos(a), y + (r - 9) * Math.sin(a), i % 3 === 0 ? 3.4 : 2, INK, 'stroke="none"');
    }
    return `<g>${circ(x, y, r, PAPER)}${circ(x, y, r, "none", `stroke="${WOOD}" stroke-width="7"`)}
      ${ticks}${hand(hourAngle, r * 0.5, 5.5)}${hand(minuteAngle, r * 0.76, 4)}${circ(x, y, 5, "#c65b4e")}</g>`;
  }

  /* Potted plant; leaves = how many fronds lean out. */
  function plant(x, y, leaves = 5, pot = "#c65b4e") {
    let fronds = "";
    for (let i = 0; i < leaves; i++) {
      const t = leaves === 1 ? 0 : i / (leaves - 1) - 0.5;
      const tipX = x + t * 96;
      const tipY = y - 66 + Math.abs(t) * 34;
      fronds += `<path d="M${x} ${y - 18} Q${x + t * 40} ${y - 62} ${tipX} ${tipY} Q${x + t * 30} ${y - 34} ${x} ${y - 18} Z"
        fill="${i % 2 ? "#5da88a" : "#79c7a5"}" stroke="${INK}" stroke-width="2.2"/>`;
    }
    return `<g>${fronds}
      <path d="M${x - 30} ${y - 22} L${x + 30} ${y - 22} L${x + 22} ${y + 26} L${x - 22} ${y + 26} Z" fill="${pot}" stroke="${INK}" stroke-width="2.5"/>
      ${rect(x - 34, y - 32, 68, 14, pot, 5)}
      ${line(x - 18, y + 2, x + 18, y + 2, "#9c4438", 3)}</g>`;
  }

  /* Rubber stamp with a moon or star face, resting on its pad. */
  function stamp(x, y, face = "moon", handle = "#7a5ea8") {
    const glyph = face === "moon" ? "☾" : face === "star" ? "★" : "♥";
    return `<g>
      ${rect(x - 30, y + 16, 60, 12, "#4a6fa5", 5)}
      ${rect(x - 24, y + 2, 48, 16, WOOD_LT, 4)}
      <path d="M${x - 8} ${y + 2} L${x - 8} ${y - 16} Q${x - 8} ${y - 26} ${x} ${y - 26} Q${x + 8} ${y - 26} ${x + 8} ${y - 16} L${x + 8} ${y + 2} Z"
        fill="${handle}" stroke="${INK}" stroke-width="2.5"/>
      ${text(x, y + 15, glyph, 15, "#fff")}
    </g>`;
  }

  /* Small pennant flag; dir = 1 flies right, -1 flies left. */
  function pennant(x, y, dir = 1, color = "#e88ca0") {
    return `<g>${line(x, y - 34, x, y + 30, INK, 3.4)}${circ(x, y - 38, 5, HONEY)}
      <path d="M${x} ${y - 34} L${x + dir * 44} ${y - 22} L${x} ${y - 9} Z" fill="${color}" stroke="${INK}" stroke-width="2.5"/></g>`;
  }

  /* Hanging lamp with a warm cone of light. */
  function hangingLamp(x, y, shade = "#3f7d6b") {
    return `<g>
      <polygon points="${x - 16},${y + 26} ${x + 16},${y + 26} ${x + 74},${y + 150} ${x - 74},${y + 150}" fill="${HONEY}" opacity="0.14"/>
      ${line(x, 0, x, y - 8, INK, 3)}
      <path d="M${x - 38} ${y + 28} L${x - 14} ${y - 12} L${x + 14} ${y - 12} L${x + 38} ${y + 28} Q${x} ${y + 38} ${x - 38} ${y + 28} Z"
        fill="${shade}" stroke="${INK}" stroke-width="2.5"/>
      ${circ(x, y + 30, 11, "#ffe9b8")}
    </g>`;
  }

  /* Stars + crescent for night skies; deterministic positions. */
  function starField(seed, count, w = 640, h = 300, color = "#f7ead0") {
    let s = seed >>> 0;
    const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
    let out = "";
    for (let i = 0; i < count; i++) {
      const x = Math.round(rnd() * w);
      const y = Math.round(rnd() * h);
      const r = (1.4 + rnd() * 2.2).toFixed(1);
      out += `<circle class="twinkle" cx="${x}" cy="${y}" r="${r}" fill="${color}" style="animation-delay:${(rnd() * 2.4).toFixed(2)}s"/>`;
    }
    return out;
  }

  /* Framed picture / poster on a wall. */
  function poster(x, y, w, h, bg, glyph, glyphColor = PAPER) {
    return `<g>${rect(x, y, w, h, bg, 5)}${rect(x, y, w, h, "none", 5, `stroke="${WOOD}" stroke-width="6"`)}
      ${text(x + w / 2, y + h / 2 + 14, glyph, 40, glyphColor)}</g>`;
  }

  /* Balance scale for weighing parcels; tilt in degrees. */
  function parcelScale(x, y, tilt = 0, loadColor = "#b07a52") {
    return `<g>
      ${rect(x - 44, y + 58, 88, 14, WOOD, 6)}
      ${line(x, y + 58, x, y - 34, INK, 6)}
      <g transform="rotate(${tilt} ${x} ${y - 34})">
        ${line(x - 78, y - 34, x + 78, y - 34, INK, 5)}
        ${line(x - 78, y - 34, x - 96, y + 6, INK, 2.4)}${line(x - 78, y - 34, x - 60, y + 6, INK, 2.4)}
        ${line(x + 78, y - 34, x + 60, y + 6, INK, 2.4)}${line(x + 78, y - 34, x + 96, y + 6, INK, 2.4)}
        <path d="M${x - 100} ${y + 6} Q${x - 78} ${y + 26} ${x - 56} ${y + 6} Z" fill="${WOOD_LT}" stroke="${INK}" stroke-width="2.5"/>
        <path d="M${x + 56} ${y + 6} Q${x + 78} ${y + 26} ${x + 100} ${y + 6} Z" fill="${WOOD_LT}" stroke="${INK}" stroke-width="2.5"/>
        ${parcel(x - 98, y - 34, 42, 36, loadColor, "#c65b4e")}
        ${circ(x + 78, y - 8, 15, "#8a93a6")}${text(x + 78, y - 2, "1kg", 12, "#fff")}
      </g>
      ${circ(x, y - 40, 8, HONEY)}
    </g>`;
  }

  /* Wooden drawer front with a big friendly symbol. */
  function drawer(x, y, w, h, symbol, bg = "#a9744f") {
    return `<g>${rect(x, y, w, h, bg, 8)}
      ${rect(x + 8, y + 8, w - 16, h - 16, "none", 6, 'stroke="#7d5236" stroke-width="2.4"')}
      ${text(x + w / 2, y + h / 2 + 4, symbol, 30, PAPER)}
      ${circ(x + w / 2, y + h - 15, 5.5, HONEY)}</g>`;
  }

  /* Hot-air mail balloon with a parcel basket. stripe colours vary. */
  function mailBalloon(x, y, s = 1, stripeA = "#e88ca0", stripeB = PAPER, flagDir = 1) {
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M0 -96 C58 -96 84 -52 76 -8 C70 26 34 48 14 62 L-14 62 C-34 48 -70 26 -76 -8 C-84 -52 -58 -96 0 -96 Z"
        fill="${stripeB}" stroke="${INK}" stroke-width="2.5"/>
      <path d="M0 -96 C26 -96 40 -52 36 -8 C33 26 20 48 8 62 L-8 62 C-20 48 -33 26 -36 -8 C-40 -52 -26 -96 0 -96 Z"
        fill="${stripeA}" stroke="${INK}" stroke-width="2.2"/>
      <path d="M-76 -8 Q0 14 76 -8" fill="none" stroke="${INK}" stroke-width="2.2"/>
      ${text(0, -30, "✉", 34, INK)}
      ${line(-14, 62, -24, 96, INK, 2.6)}${line(14, 62, 24, 96, INK, 2.6)}
      ${rect(-30, 96, 60, 40, WOOD, 6)}
      ${line(-30, 110, 30, 110, "#6f4630", 3)}${line(-30, 124, 30, 124, "#6f4630", 3)}
      ${parcel(-20, 74, 40, 28, "#b07a52", MINT)}
      ${pennant(30, 96, flagDir, HONEY)}
    </g>`;
  }

  /* Rooftop city silhouette with lit windows (deterministic). */
  function citySilhouette(yBase, seed, color = "#2b3a5c", lit = HONEY) {
    let s = seed >>> 0;
    const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
    let out = "";
    let x = -10;
    while (x < 650) {
      const w = 52 + Math.round(rnd() * 46);
      const h = 70 + Math.round(rnd() * 130);
      out += `<rect x="${x}" y="${yBase - h}" width="${w}" height="${h}" fill="${color}"/>`;
      if (rnd() > 0.55) out += `<polygon points="${x - 3},${yBase - h} ${x + w / 2},${yBase - h - 26} ${x + w + 3},${yBase - h}" fill="${color}"/>`;
      for (let wy = yBase - h + 14; wy < yBase - 16; wy += 24) {
        for (let wx = x + 9; wx < x + w - 12; wx += 20) {
          if (rnd() > 0.45) out += `<rect x="${wx}" y="${wy}" width="9" height="12" rx="2" fill="${lit}" opacity="${(0.55 + rnd() * 0.45).toFixed(2)}"/>`;
        }
      }
      x += w + 6;
    }
    return out;
  }

  return {
    INK, PAPER, HONEY, MINT, LILAC, WOOD, WOOD_LT,
    rect, circ, ell, line, path, text,
    parcel, wingedEnvelope, glowBottle, mothCourier, wallClock, plant,
    stamp, pennant, hangingLamp, starField, poster, parcelScale,
    drawer, mailBalloon, citySilhouette,
  };
})();
