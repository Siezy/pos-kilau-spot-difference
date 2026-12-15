/* Pos Kilau chapters. Each chapter renders the same room twice: the
   left picture with no changes, the right with every difference in
   `differences` applied. A difference is one curated, readable change
   (colour, count, symbol, accessory, direction) — never a stray pixel.
   render(on) receives on(id) => true when that change is applied. */
"use strict";
const Scenes = (() => {
  const A = Art;

  /* ---------- Chapter 1 · The Receiving Desk (6 differences) ---------- */
  function chapter1(on) {
    return `
    <defs>
      <linearGradient id="wall1" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#2c425f"/><stop offset="1" stop-color="#22334d"/>
      </linearGradient>
      <linearGradient id="sky1" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#16263f"/><stop offset="1" stop-color="#2c4a73"/>
      </linearGradient>
    </defs>
    <rect width="640" height="640" fill="url(#wall1)"/>
    ${A.starField(7, 26, 640, 200)}
    <rect y="520" width="640" height="120" fill="#5d4030"/>
    ${[545, 575, 605].map((y) => A.line(0, y, 640, y, "#4c3325", 3)).join("")}
    <ellipse cx="320" cy="592" rx="250" ry="34" fill="#7a4a63" stroke="${A.INK}" stroke-width="2.5"/>
    <ellipse cx="320" cy="592" rx="196" ry="24" fill="#96607e"/>

    <!-- moon window -->
    <g>
      ${A.rect(48, 44, 196, 232, "url(#sky1)", 90)}
      <g transform="translate(58 54)">${A.starField(33, 18, 170, 180)}</g>
      <path d="M178 84a40 40 0 1 0 26 62A48 48 0 0 1 178 84Z" fill="${A.HONEY}" stroke="${A.INK}" stroke-width="2.5"/>
      ${A.line(146, 44, 146, 276, A.WOOD, 7)}${A.line(48, 160, 244, 160, A.WOOD, 7)}
      ${A.rect(48, 44, 196, 232, "none", 90, `stroke="${A.WOOD}" stroke-width="9"`)}
      <path d="M48 60 Q86 120 66 210 L48 236 Z" fill="#8f5f7d" stroke="${A.INK}" stroke-width="2.5"/>
      <path d="M244 60 Q206 120 226 210 L244 236 Z" fill="#8f5f7d" stroke="${A.INK}" stroke-width="2.5"/>
      ${A.rect(36, 272, 220, 16, A.WOOD_LT, 6)}
    </g>

    ${A.poster(272, 58, 74, 96, "#3f7d6b", "✉")}
    ${A.wallClock(408, 106, 46, on("clock") ? 195 : 352, on("clock") ? 180 : 330)}
    ${A.hangingLamp(548, 66, on("lamp") ? "#8f5f7d" : "#3f7d6b")}

    <!-- parcel shelf -->
    <g>
      ${A.rect(452, 196, 168, 14, A.WOOD, 5)}
      ${A.parcel(458, 128, 66, 68, "#b07a52", on("ribbon") ? "#e88ca0" : A.MINT)}
      ${A.parcel(532, 142, 54, 54, "#c79366", "#7a5ea8")}
      ${A.parcel(586, 156, 40, 40, "#a9744f", A.HONEY)}
      ${A.rect(452, 318, 168, 14, A.WOOD, 5)}
      ${A.glowBottle(486, 282, 1)}${A.glowBottle(536, 282, 0.65, A.MINT)}
      ${A.parcel(566, 262, 52, 56, "#b07a52", "#c65b4e")}
    </g>

    ${A.wingedEnvelope(300, 216, 0.9)}
    ${A.wingedEnvelope(356, 262, 0.7, true)}

    <!-- counter -->
    <g>
      ${A.rect(36, 452, 568, 150, "#7d5236", 10)}
      ${A.rect(24, 430, 592, 30, A.WOOD_LT, 9)}
      ${[120, 250, 380, 510].map((x) => A.rect(x - 48, 486, 96, 88, "none", 8, 'stroke="#5d3b24" stroke-width="3"')).join("")}
      ${A.text(320, 538, "POS  KILAU", 26, "#e8cf9f")}
    </g>

    ${A.mothCourier(168, 338, 1.18, on("moth-hat") ? "hat" : "brooch")}
    ${A.parcelScale(472, 352, on("scale-tilt") ? -9 : 4)}
    ${A.plant(588, 396, on("plant") ? 3 : 6)}

    <!-- on the counter -->
    ${A.glowBottle(292, 396, 1)}
    ${on("bottle") ? "" : A.glowBottle(340, 396, 0.8, A.LILAC)}
    ${A.stamp(398, 404, on("stamp") ? "star" : "moon")}
    <g>${A.rect(70, 404, 84, 26, A.PAPER, 5)}${A.rect(78, 392, 84, 26, "#e8d9b8", 5)}
       ${A.text(120, 411, "✉ ✉ ✉", 15, "#8a7a5c")}</g>
    ${A.parcel(214, 384, 58, 46, "#c79366", "#3f7d6b")}

    <!-- floor parcels -->
    ${A.parcel(52, 540, 74, 62, "#b07a52", A.LILAC)}
    ${A.parcel(506, 546, 86, 64, "#a9744f", A.MINT)}
    ${A.parcel(530, 500, 58, 48, "#c79366", "#e88ca0")}
    `;
  }

  /* ---------- Chapter 2 · The Sorting Room (8 differences) ---------- */
  function chapter2(on) {
    const symbols = ["☾", "★", "✉", "♥", "☀", "❀", "⚑", "♪", "☁", "✿", "◆", "☂"];
    let drawers = "";
    for (let i = 0; i < 12; i++) {
      const col = i % 4;
      const row = Math.floor(i / 4);
      let sym = symbols[i];
      if (i === 5 && on("drawer-symbol")) sym = "♥";
      if (i === 9 && on("drawer-flower")) sym = "★";
      drawers += A.drawer(84 + col * 122, 74 + row * 104, 110, 92, sym, row === 1 ? "#b07a52" : "#a9744f");
    }
    return `
    <defs>
      <linearGradient id="wall2" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#31435f"/><stop offset="1" stop-color="#263650"/>
      </linearGradient>
    </defs>
    <rect width="640" height="640" fill="url(#wall2)"/>
    <rect y="528" width="640" height="112" fill="#5d4030"/>
    ${[556, 586, 616].map((y) => A.line(0, y, 640, y, "#4c3325", 3)).join("")}
    <ellipse cx="320" cy="598" rx="262" ry="32" fill="#3f6b63" stroke="${A.INK}" stroke-width="2.5"/>
    <ellipse cx="320" cy="598" rx="204" ry="22" fill="#54857b"/>

    ${A.text(150, 44, "· SORTING ·", 24, A.HONEY)}
    ${A.rect(68, 58, 504, 344, "#6f4630", 14)}
    ${drawers}
    ${A.hangingLamp(320, 52, "#3f7d6b")}

    <!-- sorting funnel -->
    <g>
      <path d="M512 428 L612 428 L578 492 L546 492 Z" fill="${on("funnel") ? "#7a5ea8" : "#3f7d6b"}" stroke="${A.INK}" stroke-width="2.5"/>
      ${A.rect(542, 492, 40, 52, A.WOOD, 6)}
      ${A.wingedEnvelope(562, 398, 0.85)}
      ${A.parcel(516, 548, 92, 66, "#b07a52", A.HONEY)}
    </g>

    <!-- trolley of parcels -->
    <g>
      ${A.rect(44, 470, 176, 18, "#8a93a6", 7)}
      ${A.line(58, 470, 44, 424, A.INK, 5)}${A.line(206, 470, 220, 424, A.INK, 5)}
      ${A.line(44, 424, 220, 424, A.INK, 5)}
      ${A.circ(78, 512, 17, "#39445c")}${A.circ(186, 512, 17, "#39445c")}
      ${A.circ(78, 512, 6, A.HONEY)}${A.circ(186, 512, 6, A.HONEY)}
      ${A.parcel(56, 398, 72, 66, "#b07a52", on("trolley-ribbon") ? A.MINT : "#e88ca0")}
      ${A.parcel(134, 410, 62, 54, "#c79366", "#7a5ea8")}
      ${A.parcel(88, 344, 58, 52, "#a9744f", A.HONEY)}
    </g>

    <!-- two sorter moths -->
    ${A.mothCourier(316, 478, 0.92, on("moth-scarf") ? "scarf" : "brooch")}
    ${A.mothCourier(448, 492, 0.78, "none", "#d9e2ee")}

    <!-- mail sacks -->
    <g>
      <path d="M238 614 Q228 548 262 532 Q296 548 288 614 Z" fill="#c9b183" stroke="${A.INK}" stroke-width="2.5"/>
      ${A.rect(248, 524, 32, 14, "#a98f5f", 6)}
      ${A.text(263, 584, "✉", 26, "#7d6540")}
      <path d="M452 618 Q444 562 474 548 Q504 562 498 618 Z" fill="${on("sack") ? "#b8a1d9" : "#c9b183"}" stroke="${A.INK}" stroke-width="2.5"/>
      ${A.rect(460, 540, 30, 13, "#a98f5f", 6)}
    </g>

    ${A.glowBottle(262, 452, on("bottle-fill") ? 0.25 : 1)}
    ${on("envelope") ? "" : A.wingedEnvelope(120, 292, 0.8)}
    ${A.wingedEnvelope(540, 250, 0.75, true)}
    ${A.plant(596, 356, 5, "#3f7d6b")}
    ${A.poster(24, 120, 40, 120, "#8f5f7d", "☾")}
    ${A.poster(580, 120, 40, 120, "#3f7d6b", "★")}
    `;
  }

  /* ---------- Chapter 3 · The Departure Balcony (10 differences) ---------- */
  function chapter3(on) {
    const bulbs = [];
    const bulbColors = [A.HONEY, "#e88ca0", A.MINT, A.LILAC, A.HONEY, "#e88ca0", A.MINT];
    for (let i = 0; i < 7; i++) {
      const x = 70 + i * 84;
      const y = 66 + Math.sin((i / 6) * Math.PI) * 30;
      let color = bulbColors[i];
      if (i === 3 && on("bulb")) color = "#5da8d8";
      bulbs.push(`${A.line(x, y - 14, x, y, A.INK, 2.4)}<circle cx="${x}" cy="${y + 8}" r="10" fill="${color}" stroke="${A.INK}" stroke-width="2.2"/><circle cx="${x}" cy="${y + 8}" r="19" fill="${color}" opacity="0.18"/>`);
    }
    return `
    <defs>
      <linearGradient id="dawn" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#3a3f6e"/><stop offset="0.45" stop-color="#a85f7d"/>
        <stop offset="0.78" stop-color="#f2a56b"/><stop offset="1" stop-color="#ffc76b"/>
      </linearGradient>
    </defs>
    <rect width="640" height="640" fill="url(#dawn)"/>
    ${A.starField(55, 20, 640, 150)}
    <circle cx="320" cy="${on("sun") ? 356 : 402}" r="52" fill="#ffe3a3" stroke="${A.INK}" stroke-width="2.5"/>
    <circle cx="320" cy="${on("sun") ? 356 : 402}" r="74" fill="#ffc76b" opacity="0.25"/>
    ${A.citySilhouette(470, 99)}
    <rect y="470" width="640" height="170" fill="#4a3a52"/>
    ${[505, 545, 585].map((y) => A.line(0, y, 640, y, "#3a2d42", 3)).join("")}

    <!-- string lights -->
    <path d="M30 52 Q320 118 610 52" fill="none" stroke="${A.INK}" stroke-width="2.6"/>
    ${bulbs.join("")}

    <!-- arched doorway -->
    <g>
      ${A.rect(36, 196, 150, 300, "#5d4a6e", 70)}
      ${A.rect(54, 214, 114, 282, on("door-light") ? "#ffd98f" : "#2c3550", 56)}
      ${A.line(111, 214, 111, 496, A.INK, 3)}
      ${A.circ(96, 362, 6, A.HONEY)}${A.circ(126, 362, 6, A.HONEY)}
      ${A.text(111, 178, "POS KILAU", 19, A.PAPER)}
      ${A.pennant(196, 250, on("flag") ? -1 : 1, "#e88ca0")}
    </g>

    ${A.mailBalloon(478, 212, 1.05, on("balloon") ? "#5da8d8" : "#e88ca0", A.PAPER, on("balloon-flag") ? -1 : 1)}
    ${A.line(478, 330, 428, 452, A.INK, 2.6)}
    ${A.circ(428, 456, 7, A.HONEY)}

    ${A.mothCourier(268, 428, 1.05, on("moth-scarf3") ? "hat" : "scarf")}
    ${A.wingedEnvelope(392, 300, 0.8)}
    ${on("envelope3") ? "" : A.wingedEnvelope(150, 130, 0.75, true)}

    <!-- crates and parcels -->
    ${A.rect(356, 500, 150, 104, "#8a5f43", 8)}
    ${A.line(356, 500, 506, 604, "#6f4630", 4)}${A.line(506, 500, 356, 604, "#6f4630", 4)}
    ${A.parcel(372, 442, 76, 60, "#b07a52", on("crate-ribbon") ? "#c65b4e" : A.MINT)}
    ${A.parcel(452, 458, 60, 46, "#c79366", "#7a5ea8")}
    ${A.plant(574, 540, on("plant3") ? 7 : 4, "#7a5ea8")}
    ${A.glowBottle(96, 548, 1)}
    ${A.stamp(168, 566, on("stamp3") ? "heart" : "moon", "#3f7d6b")}

    <!-- balcony rail -->
    <g>
      ${A.rect(0, 612, 640, 12, "#33263e", 4)}
      ${[40, 120, 200, 280, 360, 440, 520, 600].map((x) => A.rect(x, 584, 10, 34, "#33263e", 4)).join("")}
    </g>
    `;
  }

  const chapters = [
    {
      id: 1,
      name: "Chapter 1 · The Receiving Desk",
      short: "1 · Desk",
      render: chapter1,
      differences: [
        { id: "ribbon", x: 491, y: 162, r: 46, label: "the shelf parcel's ribbon changed colour" },
        { id: "clock", x: 408, y: 106, r: 52, label: "the wall clock shows a different time" },
        { id: "lamp", x: 548, y: 92, r: 48, label: "the hanging lamp shade changed colour" },
        { id: "moth-hat", x: 168, y: 262, r: 54, label: "the courier swapped her brooch for a hat" },
        { id: "bottle", x: 340, y: 396, r: 42, label: "a bottle of lamplight went missing" },
        { id: "stamp", x: 398, y: 404, r: 42, label: "the stamp's face changed from moon to star" },
        { id: "plant", x: 588, y: 372, r: 50, label: "the plant lost some leaves" },
      ],
    },
    {
      id: 2,
      name: "Chapter 2 · The Sorting Room",
      short: "2 · Sorting",
      render: chapter2,
      differences: [
        { id: "drawer-symbol", x: 261, y: 224, r: 52, label: "a drawer symbol changed" },
        { id: "drawer-flower", x: 261, y: 328, r: 52, label: "another drawer symbol changed" },
        { id: "funnel", x: 562, y: 452, r: 52, label: "the sorting funnel changed colour" },
        { id: "trolley-ribbon", x: 92, y: 431, r: 48, label: "the trolley parcel's ribbon changed colour" },
        { id: "moth-scarf", x: 316, y: 448, r: 52, label: "the sorter moth is wearing a scarf" },
        { id: "sack", x: 475, y: 580, r: 46, label: "a mail sack changed colour" },
        { id: "bottle-fill", x: 262, y: 452, r: 42, label: "the lamplight bottle is nearly empty" },
        { id: "envelope", x: 120, y: 292, r: 48, label: "a winged envelope flew away" },
      ],
    },
    {
      id: 3,
      name: "Chapter 3 · The Departure Balcony",
      short: "3 · Balcony",
      render: chapter3,
      differences: [
        { id: "bulb", x: 322, y: 104, r: 42, label: "one string-light bulb changed colour" },
        { id: "sun", x: 320, y: 380, r: 58, label: "the sun rose higher" },
        { id: "door-light", x: 111, y: 340, r: 56, label: "light spilled from the doorway" },
        { id: "flag", x: 218, y: 232, r: 44, label: "the pennant flies the other way" },
        { id: "balloon", x: 478, y: 160, r: 58, label: "the mail balloon changed its stripes" },
        { id: "balloon-flag", x: 512, y: 318, r: 42, label: "the balloon's little flag flipped" },
        { id: "moth-scarf3", x: 268, y: 356, r: 54, label: "the courier swapped her scarf for a hat" },
        { id: "envelope3", x: 150, y: 130, r: 46, label: "a winged envelope flew away" },
        { id: "crate-ribbon", x: 410, y: 472, r: 48, label: "the crate parcel's ribbon changed colour" },
        { id: "plant3", x: 574, y: 512, r: 50, label: "the balcony plant grew new leaves" },
      ],
    },
  ];

  /* Difficulty climbs 7 -> 8 -> 10 differences across the chapters. */
  return { chapters };
})();
