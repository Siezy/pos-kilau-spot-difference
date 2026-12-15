/* Pos Kilau game logic: chapter state, click + keyboard marking,
   hints, score, timer, WebAudio chimes, and saved progress.
   Deep links (?chapter=2&found=3&hint=1) stage a real mid-game state,
   which is also how the entry screenshots were taken. */
"use strict";
(() => {
  const $ = (id) => document.getElementById(id);
  const params = new URLSearchParams(location.search);

  const state = {
    chapter: 0,
    found: new Set(),
    score: 0,
    hints: 2,
    seconds: 0,
    sound: true,
    unlocked: 1,
    hintId: null,
    finished: false,
  };

  /* ---- saved progress (best effort; file:// may refuse) ---- */
  try {
    const saved = JSON.parse(localStorage.getItem("pos-kilau") || "{}");
    if (saved.unlocked) state.unlocked = Math.min(3, saved.unlocked);
    if (saved.sound === false) state.sound = false;
  } catch (e) { /* play on without saving */ }
  function save() {
    try {
      localStorage.setItem("pos-kilau", JSON.stringify({ unlocked: state.unlocked, sound: state.sound }));
    } catch (e) { /* ignore */ }
  }

  /* ---- tiny WebAudio chimes, no audio files ---- */
  let audioCtx = null;
  function tone(freq, at, dur, type = "sine", gain = 0.12) {
    if (!state.sound) return;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      const t = audioCtx.currentTime + at;
      const osc = audioCtx.createOscillator();
      const env = audioCtx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      env.gain.setValueAtTime(0, t);
      env.gain.linearRampToValueAtTime(gain, t + 0.015);
      env.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(env).connect(audioCtx.destination);
      osc.start(t);
      osc.stop(t + dur + 0.05);
    } catch (e) { /* silent is fine */ }
  }
  const chimeFound = () => { tone(880, 0, 0.22); tone(1318, 0.09, 0.3); };
  const chimeWrong = () => tone(220, 0, 0.18, "triangle", 0.07);
  const chimeWin = () => [659, 880, 1046, 1318].forEach((f, i) => tone(f, i * 0.11, 0.34));

  /* ---- rendering ---- */
  const chapter = () => Scenes.chapters[state.chapter];

  function markerSvg(d) {
    return `<g class="marker">
      <circle cx="${d.x}" cy="${d.y}" r="${d.r * 0.82}" fill="none" stroke="#8cd5bf" stroke-width="5" stroke-dasharray="14 7" stroke-linecap="round"/>
      <circle cx="${d.x + d.r * 0.62}" cy="${d.y - d.r * 0.62}" r="15" fill="#2e9e77" stroke="#ffffff" stroke-width="3"/>
      <path d="M${d.x + d.r * 0.62 - 7} ${d.y - d.r * 0.62} l5 5 l9 -10" fill="none" stroke="#ffffff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>`;
  }

  function boardSvg(changedSide) {
    const ch = chapter();
    const active = new Set(ch.differences.map((d) => d.id));
    const on = (id) => changedSide && active.has(id);
    const markers = ch.differences.filter((d) => state.found.has(d.id)).map(markerSvg).join("");
    const hint = state.hintId
      ? (() => {
          const d = ch.differences.find((e) => e.id === state.hintId);
          return d ? `<circle class="hint-glow" cx="${d.x}" cy="${d.y}" r="${d.r * 1.55}" fill="#ffc76b" fill-opacity="0.32" stroke="#ffc76b" stroke-width="3" stroke-dasharray="4 9"/>` : "";
        })()
      : "";
    const hotspots = ch.differences
      .filter((d) => !state.found.has(d.id))
      .map((d) => `<g class="hotspot" tabindex="0" role="button" data-diff="${d.id}"
          aria-label="Possible difference area">
          <circle class="focus-ring" cx="${d.x}" cy="${d.y}" r="${d.r}" fill="rgba(255,199,107,0.18)" stroke="#ffc76b" stroke-width="3.5"/>
          <circle cx="${d.x}" cy="${d.y}" r="${d.r}" fill="transparent"/>
        </g>`)
      .join("");
    return `<svg viewBox="0 0 640 640" role="img" aria-label="${ch.name}, ${changedSide ? "changed" : "original"} picture">
      ${ch.render(on)}${hint}${markers}${hotspots}<g class="fx"></g></svg>`;
  }

  function render() {
    const ch = chapter();
    $("stage-left").innerHTML = boardSvg(false);
    $("stage-right").innerHTML = boardSvg(true);
    $("chapter-name").textContent = ch.name;
    const remaining = ch.differences.length - state.found.size;
    $("remaining").textContent = `Remaining ${remaining} of ${ch.differences.length}`;
    $("found-dots").innerHTML = ch.differences
      .map((d) => `<i class="${state.found.has(d.id) ? "on" : ""}"></i>`)
      .join("");
    $("score").textContent = state.score;
    $("hints-left").textContent = state.hints;
    $("hint-btn").disabled = state.hints <= 0 || remaining === 0;
    $("sound-btn").textContent = state.sound ? "Sound on (M)" : "Sound off (M)";
    $("sound-btn").setAttribute("aria-pressed", String(state.sound));
    $("chapters").innerHTML = Scenes.chapters
      .map((c, i) => `<button type="button" data-chapter="${i}"
        class="${i === state.chapter ? "active" : ""} ${i >= state.unlocked ? "locked" : ""}">
        ${i >= state.unlocked ? "🔒 " : ""}${c.short} · ${c.differences.length}</button>`)
      .join("");
    document.querySelectorAll("#chapters button").forEach((b) =>
      b.addEventListener("click", () => {
        const i = Number(b.dataset.chapter);
        if (i < state.unlocked) startChapter(i);
      })
    );
    document.querySelectorAll(".hotspot").forEach((el) => {
      el.addEventListener("click", (ev) => { ev.stopPropagation(); mark(el.dataset.diff); });
      el.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); mark(el.dataset.diff); }
      });
    });
  }

  /* ---- gameplay ---- */
  function mark(id) {
    if (state.finished || state.found.has(id)) return;
    state.found.add(id);
    state.score += 100;
    if (state.hintId === id) state.hintId = null;
    chimeFound();
    const ch = chapter();
    if (state.found.size === ch.differences.length) finishChapter();
    render();
  }

  function wrongClick(stageEl, ev) {
    if (state.finished) return;
    state.score = Math.max(0, state.score - 25);
    chimeWrong();
    const svg = stageEl.querySelector("svg");
    const pt = svg.createSVGPoint();
    pt.x = ev.clientX;
    pt.y = ev.clientY;
    const p = pt.matrixTransform(svg.getScreenCTM().inverse());
    const fx = svg.querySelector(".fx");
    fx.innerHTML = `<circle class="ripple" cx="${p.x}" cy="${p.y}" r="26" fill="none" stroke="#e88ca0" stroke-width="4"/>`;
    setTimeout(() => { fx.innerHTML = ""; }, 600);
    $("score").textContent = state.score;
  }

  function finishChapter() {
    state.finished = true;
    const bonus = Math.max(0, 300 - state.seconds) - (2 - state.hints) * 50;
    state.score += Math.max(0, bonus);
    state.unlocked = Math.max(state.unlocked, Math.min(3, state.chapter + 2));
    save();
    chimeWin();
    $("win-detail").textContent =
      `Chapter complete in ${formatTime(state.seconds)} · score ${state.score}` +
      (state.chapter === 2 ? " · the last parcel flies before dawn. Thank you for playing!" : "");
    $("next-btn").textContent = state.chapter === 2 ? "Play again from Chapter 1" : "Next chapter →";
    $("win-banner").hidden = false;
  }

  function startChapter(i) {
    state.chapter = i;
    state.found = new Set();
    state.hints = 2;
    state.seconds = 0;
    state.hintId = null;
    state.finished = false;
    $("win-banner").hidden = true;
    render();
  }

  function useHint() {
    const left = chapter().differences.filter((d) => !state.found.has(d.id));
    if (state.hints <= 0 || left.length === 0 || state.finished) return;
    state.hints -= 1;
    state.hintId = left[Math.floor(Math.random() * left.length)].id;
    tone(1046, 0, 0.2, "sine", 0.08);
    render();
    setTimeout(() => { state.hintId = null; render(); }, 2400);
  }

  const formatTime = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  setInterval(() => {
    if (!state.finished && !document.hidden) {
      state.seconds += 1;
      $("timer").textContent = formatTime(state.seconds);
    }
  }, 1000);

  $("stage-left").addEventListener("click", (ev) => wrongClick($("stage-left"), ev));
  $("stage-right").addEventListener("click", (ev) => wrongClick($("stage-right"), ev));
  $("hint-btn").addEventListener("click", useHint);
  $("sound-btn").addEventListener("click", () => { state.sound = !state.sound; save(); render(); });
  $("next-btn").addEventListener("click", () => startChapter(state.chapter === 2 ? 0 : state.chapter + 1));
  document.addEventListener("keydown", (ev) => {
    if (ev.key === "h" || ev.key === "H") useHint();
    if (ev.key === "m" || ev.key === "M") { state.sound = !state.sound; save(); render(); }
  });

  /* ---- deep-link staging (also the screenshot states) ---- */
  const wantChapter = Math.min(3, Math.max(1, Number(params.get("chapter") || 1))) - 1;
  state.unlocked = Math.max(state.unlocked, wantChapter + 1);
  startChapter(wantChapter);
  const wantFound = Math.min(chapter().differences.length, Math.max(0, Number(params.get("found") || 0)));
  chapter().differences.slice(0, wantFound).forEach((d) => state.found.add(d.id));
  state.score = wantFound * 100;
  state.seconds = Number(params.get("time") || 0);
  $("timer").textContent = formatTime(state.seconds);
  if (params.get("hint") === "1") {
    const left = chapter().differences.filter((d) => !state.found.has(d.id));
    if (left.length) { state.hintId = left[0].id; state.hints = 1; }
  }
  render();
})();
