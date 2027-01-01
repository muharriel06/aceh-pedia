"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { ChevronLeft, ChevronRight, Eye, MousePointerClick, X } from "lucide-react";
import AcehPediaPreloader from "@/components/tour/AcehPediaPreloader";
import { HISTORY_POSTERS, type HistoryPoster } from "@/lib/data/history";
import { getCategoryById, getTourWords, type Word } from "@/lib/data/vocabulary";

const TOUR_SCROLL_PX = 4200;
const TAU = Math.PI * 2;
const R = 18;
const RIN = 12.2;
const H = 6.2;
const N = 36;
const NI = 24;
const STEP = TAU / N;
const PW = 1.36;
const PH = PW * (763 / 567);
const PY = 1.95;

const HOLE: [number, number][] = (
  [
    [131, 219],
    [150, 219],
    [172, 216],
    [192, 205],
    [230, 188],
    [290, 170],
    [350, 165],
    [410, 170],
    [470, 188],
    [508, 205],
    [528, 216],
    [550, 219],
    [569, 219],
    [569, 660],
    [131, 660],
  ] as const
).map(([x, y]) => [(x - 78) / 545, (y - 120) / 570]);

const BACK_CLIP_POLYGON = `polygon(${HOLE.map(
  ([x, y]) => `${x * 100}% ${y * 100}%`,
).join(", ")})`;

type PosterItem =
  | { kind: "history"; data: HistoryPoster }
  | { kind: "word"; data: Word };

type CameraPose = {
  th: number;
  r: number;
  yaw: number;
  y: number;
  pitch: number;
};

type FrameEntry = {
  slot: number;
  side: "out" | "in";
  a: number;
  poster: PosterItem;
  group: THREE.Group;
  mesh: THREE.Mesh;
};

const WALK_POSE = { r: 15.6, yaw: -0.3, y: 1.92, pitch: -0.12 };
const FOCUS_OUT = { r: R - 4.26, yaw: Math.PI / 2, y: PY - 0.52, pitch: 0 };
const FOCUS_IN = { r: RIN + 4.26, yaw: -Math.PI / 2, y: PY - 0.52, pitch: 0 };
const WALK_MOBILE = { r: 15.4, yaw: -0.42, y: 1.9, pitch: -0.1 };
const FOCUS_OUT_M = { r: R - 5.2, yaw: Math.PI / 2, y: PY - 1.05, pitch: 0 };
const FOCUS_IN_M = { r: RIN + 5.2, yaw: -Math.PI / 2, y: PY - 1.05, pitch: 0 };

function clamp(v: number): number {
  return Math.min(1, Math.max(0, v));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function glidePose(a: CameraPose, b: CameraPose, t: number): CameraPose {
  const m = 1 - Math.pow(1 - t, 4);
  const q = 1 - Math.pow(1 - t, 2);
  const c = 1 - Math.pow(1 - t, 3);
  return {
    th: lerp(a.th, b.th, m),
    r: lerp(a.r, b.r, c),
    yaw: lerp(a.yaw, b.yaw, q),
    y: lerp(a.y, b.y, c),
    pitch: lerp(a.pitch, b.pitch, c),
  };
}

function gradTex(stops: [number, string][]): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 4;
  c.height = 256;
  const x = c.getContext("2d")!;
  const g = x.createLinearGradient(0, 0, 0, 256);
  stops.forEach(([o, col]) => g.addColorStop(o, col));
  x.fillStyle = g;
  x.fillRect(0, 0, 4, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function floorTex(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = c.height = 1024;
  const x = c.getContext("2d")!;
  const g = x.createRadialGradient(512, 512, (512 * RIN) / R, 512, 512, 512);
  g.addColorStop(0, "#16141A");
  g.addColorStop(0.55, "#1F1D24");
  g.addColorStop(1, "#18161C");
  x.fillStyle = g;
  x.fillRect(0, 0, 1024, 1024);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function radialTex(inner: string, outer: string, a: number): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const x = c.getContext("2d")!;
  const g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, inner);
  g.addColorStop(a, inner);
  g.addColorStop(1, outer);
  x.fillStyle = g;
  x.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function topGlowTex(rgb: string, a: number): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 512;
  const x = c.getContext("2d")!;
  x.save();
  x.translate(128, 186);
  x.scale(1, 1.3);
  const g = x.createRadialGradient(0, 0, 0, 0, 0, 128);
  g.addColorStop(0, `rgba(${rgb},${a})`);
  g.addColorStop(0.32, `rgba(${rgb},${a * 0.62})`);
  g.addColorStop(0.66, `rgba(${rgb},${a * 0.2})`);
  g.addColorStop(1, `rgba(${rgb},0)`);
  x.fillStyle = g;
  x.fillRect(-128, -186, 256, 512);
  x.restore();
  x.globalCompositeOperation = "destination-in";
  const v = x.createLinearGradient(0, 0, 0, 512);
  v.addColorStop(0, "rgba(0,0,0,1)");
  v.addColorStop(0.4, "rgba(0,0,0,1)");
  v.addColorStop(0.7, "rgba(0,0,0,.16)");
  v.addColorStop(0.9, "rgba(0,0,0,0)");
  x.fillStyle = v;
  x.fillRect(0, 0, 256, 512);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function bentPlane(w: number, h: number, rr: number, sign: number): THREE.PlaneGeometry {
  const geo = new THREE.PlaneGeometry(w, h, 32, 1);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i += 1) {
    const px = p.getX(i);
    p.setZ(i, sign * (rr - Math.sqrt(Math.max(0, rr * rr - px * px))));
  }
  p.needsUpdate = true;
  return geo;
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
): number {
  const words = text.split(" ");
  let line = "";
  let cy = y;
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, cy);
      line = w;
      cy += lineHeight;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, x, cy);
  return cy;
}

function makeHistoryPosterTex(p: HistoryPoster): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 567;
  c.height = 763;
  const ctx = c.getContext("2d")!;

  const g = ctx.createLinearGradient(0, 0, 0, 763);
  g.addColorStop(0, p.accentFrom);
  g.addColorStop(1, p.accentTo);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 567, 763);

  // Decorative Aceh arch & border
  ctx.strokeStyle = "rgba(243, 181, 98, 0.72)";
  ctx.lineWidth = 6;
  ctx.strokeRect(24, 24, 519, 715);

  ctx.strokeStyle = "rgba(243, 181, 98, 0.35)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(283.5, 210, 118, Math.PI, 0);
  ctx.lineTo(401.5, 340);
  ctx.lineTo(165.5, 340);
  ctx.closePath();
  ctx.stroke();

  // Badge category
  ctx.fillStyle = "rgba(255, 255, 255, 0.14)";
  ctx.fillRect(143, 56, 281, 38);
  ctx.fillStyle = "#E9B44C";
  ctx.textAlign = "center";
  ctx.font = "600 20px sans-serif";
  ctx.fillText(p.category.toUpperCase(), 283.5, 82);

  // Emblem number
  ctx.fillStyle = "#E9B44C";
  ctx.font = "700 72px Georgia, serif";
  ctx.fillText(String(p.order).padStart(2, "0"), 283.5, 245);
  ctx.fillStyle = "rgba(242, 236, 226, 0.85)";
  ctx.font = "500 22px monospace";
  ctx.fillText(p.era, 283.5, 292);

  // Title & subtitle
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "700 42px sans-serif";
  const lastY = wrapText(ctx, p.title, 283.5, 420, 460, 50);

  ctx.fillStyle = "#D6E1E8";
  ctx.font = "400 24px sans-serif";
  wrapText(ctx, p.subtitle, 283.5, lastY + 46, 440, 32);

  // Acehnese word footer
  ctx.fillStyle = "rgba(17, 22, 26, 0.55)";
  ctx.fillRect(48, 610, 471, 96);
  ctx.fillStyle = "#E9B44C";
  ctx.font = "700 26px sans-serif";
  ctx.fillText(p.acehWord, 283.5, 650);
  ctx.fillStyle = "#E2EBF0";
  ctx.font = "400 20px sans-serif";
  ctx.fillText(p.indonesian_textWord, 283.5, 684);

  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function makeWordPosterTex(w: Word, idx: number): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 567;
  c.height = 763;
  const ctx = c.getContext("2d")!;

  const g = ctx.createLinearGradient(0, 0, 0, 763);
  g.addColorStop(0, "#335469");
  g.addColorStop(1, "#182833");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 567, 763);

  ctx.strokeStyle = "rgba(184, 137, 62, 0.65)";
  ctx.lineWidth = 6;
  ctx.strokeRect(24, 24, 519, 715);

  ctx.fillStyle = "#E9B44C";
  ctx.textAlign = "center";
  ctx.font = "600 22px monospace";
  ctx.fillText(`KOSAKATA #${String(idx + 1).padStart(2, "0")}`, 283.5, 110);

  ctx.fillStyle = "#FFFFFF";
  ctx.font = "700 76px sans-serif";
  ctx.fillText(w.acehnese_text_text, 283.5, 360);

  ctx.fillStyle = "#D6E1E8";
  ctx.font = "500 42px sans-serif";
  ctx.fillText(w.indonesian_text_text, 283.5, 450);

  ctx.fillStyle = "rgba(255,255,255,0.65)";
  ctx.font = "400 22px sans-serif";
  ctx.fillText(
    getCategoryById(w.category_id)?.name ?? "Kosakata Aceh",
    283.5,
    660,
  );

  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function makeLabelTex(poster: PosterItem): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 640;
  c.height = 260;
  const x = c.getContext("2d")!;
  x.fillStyle = "#F2ECE2";
  if (poster.kind === "history") {
    x.font = "600 44px sans-serif";
    x.fillText(poster.data.title.slice(0, 24), 24, 80);
    x.font = "400 34px sans-serif";
    x.fillStyle = "#D6E1E8";
    x.fillText(poster.data.subtitle.slice(0, 32), 24, 144);
    x.font = "400 26px monospace";
    x.globalAlpha = 0.72;
    x.fillText(`${poster.data.era} · ${poster.data.category.toUpperCase()}`, 24, 210);
  } else {
    x.font = "600 52px sans-serif";
    x.fillText(poster.data.acehnese_text_text, 24, 84);
    x.font = "400 38px sans-serif";
    x.fillStyle = "#D6E1E8";
    x.fillText(poster.data.indonesian_text_text, 24, 148);
    x.font = "400 26px monospace";
    x.globalAlpha = 0.72;
    x.fillText("KOSAKATA BAHASA ACEH", 24, 210);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

export default function PintuAcehStage() {
  const tourWords = useMemo(() => getTourWords(), []);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const viewRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const gateRef = useRef<HTMLDivElement | null>(null);
  const doorRef = useRef<HTMLButtonElement | null>(null);
  const leavesRef = useRef<HTMLDivElement | null>(null);
  const leftLeafRef = useRef<HTMLImageElement | null>(null);
  const rightLeafRef = useRef<HTMLImageElement | null>(null);
  const backRef = useRef<HTMLSpanElement | null>(null);
  const tipRef = useRef<HTMLParagraphElement | null>(null);
  const countRef = useRef<HTMLSpanElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);

  const [webglSupported, setWebglSupported] = useState(true);
  const [inTour, setInTour] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [activePoster, setActivePoster] = useState<PosterItem | null>(null);
  const [modalPoster, setModalPoster] = useState<PosterItem | null>(null);
  const [hoverTitle, setHoverTitle] = useState<string | null>(null);

  const metricsRef = useRef({ A: 900, B: 700, zoom: 1 });
  const actionsRef = useRef<{
    stepPrint: (dir: number) => void;
    stepBack: () => void;
    openFocused: () => void;
  } | null>(null);

  const scrollToTarget = useCallback((top: number) => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top,
      behavior: reduce ? "auto" : "smooth",
    });
  }, []);

  const handleDoorClick = useCallback(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const { A, B } = metricsRef.current;
    const currentY = Math.max(0, -stage.getBoundingClientRect().top);
    const targetOffset = currentY < A * 0.85 ? A : A + B;
    scrollToTarget(stage.offsetTop + targetOffset);
  }, [scrollToTarget]);

  const handleSkipTour = useCallback(() => {
    const landing = document.getElementById("landing");
    if (landing) {
      scrollToTarget(landing.offsetTop);
    }
  }, [scrollToTarget]);

  useEffect(() => {
    const stage = stageRef.current;
    const view = viewRef.current;
    const canvas = canvasRef.current;
    const gate = gateRef.current;
    const door = doorRef.current;
    if (!stage || !view || !canvas || !gate || !door) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer | null = null;
    let scene: THREE.Scene | null = null;
    let cam: THREE.PerspectiveCamera | null = null;
    const frames: FrameEntry[] = [];

    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.NoToneMapping;

      scene = new THREE.Scene();
      const WALL = new THREE.Color("#26232C");
      scene.background = WALL.clone();
      scene.fog = new THREE.Fog(WALL, 10, 46);

      cam = new THREE.PerspectiveCamera(50, 1, 0.05, 100);
      scene.add(new THREE.HemisphereLight(0xfffdf6, 0xe9cfa6, 1.55));
      scene.add(new THREE.AmbientLight(0xfff6e6, 0.55));

      const outerWall = new THREE.Mesh(
        new THREE.CylinderGeometry(R, R, H, 160, 1, true),
        new THREE.MeshBasicMaterial({
          side: THREE.BackSide,
          map: gradTex([
            [0, "#1C1A21"],
            [0.2, "#2A2730"],
            [0.6, "#2A2730"],
            [0.86, "#25222B"],
            [1, "#18161C"],
          ]),
        }),
      );
      outerWall.position.y = H / 2;
      scene.add(outerWall);

      const innerWall = new THREE.Mesh(
        new THREE.CylinderGeometry(RIN, RIN, H, 120, 1, true),
        new THREE.MeshBasicMaterial({
          map: gradTex([
            [0, "#1E1C23"],
            [0.3, "#2E2B35"],
            [0.8, "#2A2730"],
            [1, "#1A181F"],
          ]),
        }),
      );
      innerWall.position.y = H / 2;
      scene.add(innerWall);

      const floor = new THREE.Mesh(
        new THREE.CircleGeometry(R, 160),
        new THREE.MeshBasicMaterial({ map: floorTex() }),
      );
      floor.rotation.x = -Math.PI / 2;
      scene.add(floor);

      const ceil = new THREE.Mesh(
        new THREE.CircleGeometry(R, 160),
        new THREE.MeshBasicMaterial({ color: "#211E26", side: THREE.BackSide }),
      );
      ceil.rotation.x = -Math.PI / 2;
      ceil.position.y = H;
      scene.add(ceil);

      const topGlow = topGlowTex("255,196,120", 0.95);
      const shadowTex = radialTex("rgba(0,0,0,0.5)", "rgba(0,0,0,0)", 0.25);

      const frameMat = new THREE.MeshBasicMaterial({ color: "#B8893E" });
      const frameGeo = new THREE.BoxGeometry(PW + 0.07, PH + 0.07, 0.06);
      const printGeo = new THREE.PlaneGeometry(PW, PH);
      const GLOW_W = PW * 1.75;
      const GLOW_H = PH * 1.6;
      const GLOW_Y = PY + PH * 0.276;
      const haloGeoOut = bentPlane(GLOW_W, GLOW_H, R - 0.02, 1);
      const haloGeoIn = bentPlane(GLOW_W, GLOW_H, RIN + 0.02, -1);
      const shadowGeo = new THREE.PlaneGeometry(PW * 1.25, PH * 1.18);
      const labelGeo = new THREE.PlaneGeometry(0.92, (0.92 * 260) / 640);

      const historyTexs = HISTORY_POSTERS.map(makeHistoryPosterTex);
      const wordTexs = tourWords.map(makeWordPosterTex);

      const placements: { side: "out" | "in"; a: number; poster: PosterItem; tex: THREE.Texture }[] = [];

      // Outer wall: 12 Pahlawan & Sejarah Aceh di awal, diikuti kosakata Aceh & sejarah
      for (let s = 0; s < N; s += 1) {
        const angle = -0.27 - s * STEP;
        if (s < 12) {
          const p = HISTORY_POSTERS[s];
          placements.push({ side: "out", a: angle, poster: { kind: "history", data: p }, tex: historyTexs[s] });
        } else if (s < 24) {
          const wi = s - 12;
          const w = tourWords[wi];
          placements.push({ side: "out", a: angle, poster: { kind: "word", data: w }, tex: wordTexs[wi] });
        } else {
          const hi = (s - 24) % HISTORY_POSTERS.length;
          const p = HISTORY_POSTERS[hi];
          placements.push({ side: "out", a: angle, poster: { kind: "history", data: p }, tex: historyTexs[hi] });
        }
      }

      // Inner pillar wall: 24 poster (Pahlawan/Sejarah & Kosakata)
      for (let k = 0; k < NI; k += 1) {
        const angle = (k + 0.5) * (TAU / NI);
        if (k % 2 === 0) {
          const hi = (k / 2) % HISTORY_POSTERS.length;
          placements.push({ side: "in", a: angle, poster: { kind: "history", data: HISTORY_POSTERS[hi] }, tex: historyTexs[hi] });
        } else {
          const wi = ((k - 1) / 2) % tourWords.length;
          placements.push({ side: "in", a: angle, poster: { kind: "word", data: tourWords[wi] }, tex: wordTexs[wi] });
        }
      }

      placements.forEach(({ side, a, poster, tex }, slot) => {
        const g = new THREE.Group();
        const rr = side === "out" ? R - 0.02 : RIN + 0.02;
        g.position.set(rr * Math.cos(a), 0, rr * Math.sin(a));
        if (side === "out") {
          g.lookAt(0, 0, 0);
        } else {
          g.lookAt(2 * g.position.x, 0, 2 * g.position.z);
        }

        const halo = new THREE.Mesh(
          side === "out" ? haloGeoOut : haloGeoIn,
          new THREE.MeshBasicMaterial({
            map: topGlow,
            transparent: true,
            depthWrite: false,
            fog: true,
          }),
        );
        halo.position.set(0, GLOW_Y, 0.005);
        g.add(halo);

        const sh = new THREE.Mesh(
          shadowGeo,
          new THREE.MeshBasicMaterial({
            map: shadowTex,
            transparent: true,
            depthWrite: false,
          }),
        );
        sh.position.set(0.05, PY - 0.06, 0.01);
        g.add(sh);

        const fr = new THREE.Mesh(frameGeo, frameMat.clone());
        fr.position.set(0, PY, 0.045);
        g.add(fr);

        const pr = new THREE.Mesh(
          printGeo,
          new THREE.MeshBasicMaterial({ map: tex }),
        );
        pr.position.set(0, PY, 0.077);
        pr.userData.slot = slot;
        g.add(pr);

        const lb = new THREE.Mesh(
          labelGeo,
          new THREE.MeshBasicMaterial({
            map: makeLabelTex(poster),
            transparent: true,
          }),
        );
        lb.position.set(-PW / 2 + 0.46, PY - PH / 2 - 0.42, 0.02);
        g.add(lb);

        scene!.add(g);
        frames.push({ slot, side, a, poster, group: g, mesh: pr });
      });
    } catch {
      setWebglSupported(false);
    }

    const clipRoom = (q: number, s: number, ty: number) => {
      if (q >= 1) {
        canvas.style.clipPath = "none";
        return;
      }
      const w = door.offsetWidth;
      const h = door.offsetHeight;
      const ox = door.offsetLeft + w * 0.5;
      const oy = door.offsetTop + h * 0.56;
      canvas.style.clipPath = `polygon(${HOLE.map(
        ([x, y]) =>
          `${ox + (x - 0.5) * w * s}px ${oy + (y - 0.56) * h * s + ty}px`,
      ).join(", ")})`;
    };

    const resize = () => {
      const h = view.clientHeight;
      const w = view.clientWidth;
      const A = h * 1.6;
      const B = h * 1.2;
      const zoom =
        1.06 *
        Math.max(
          w / Math.max(1, door.offsetWidth * 0.79),
          h / Math.max(1, door.offsetHeight * 0.76),
        );
      metricsRef.current = { A, B, zoom };
      stage.style.height = `${h + A + B + TOUR_SCROLL_PX}px`;

      if (renderer && cam) {
        renderer.setSize(w, h, false);
        cam.aspect = w / Math.max(1, h);
        cam.updateProjectionMatrix();
      }
    };

    window.addEventListener("resize", resize);
    resize();

    // Camera & focus state machine inspired by print-gallery.html
    const st = {
      mode: "walk" as "walk" | "glide" | "focus",
      focusSlot: -1,
      pose: { th: 0, ...WALK_POSE } as CameraPose,
      glide: null as {
        from: CameraPose;
        to: CameraPose;
        t0: number;
        dur: number;
        then: () => void;
      } | null,
      hoverSlot: -1,
    };

    const portrait = () =>
      window.innerWidth < window.innerHeight && window.innerWidth < 1100;

    const getWalkBase = () => (portrait() ? WALK_MOBILE : WALK_POSE);
    const getFocusPose = (a: number, side: "out" | "in"): CameraPose => {
      const isInn = side === "in";
      const base = portrait()
        ? isInn
          ? FOCUS_IN_M
          : FOCUS_OUT_M
        : isInn
          ? FOCUS_IN
          : FOCUS_OUT;
      return { th: a, ...base };
    };

    const ray = new THREE.Raycaster();
    const ndc = new THREE.Vector2();
    const posterMeshes = frames.map((f) => f.mesh);

    const pickSlot = (x: number, y: number): number => {
      if (!cam) return -1;
      const rect = canvas.getBoundingClientRect();
      ndc.x = ((x - rect.left) / rect.width) * 2 - 1;
      ndc.y = -((y - rect.top) / rect.height) * 2 + 1;
      ray.setFromCamera(ndc, cam);
      const hit = ray.intersectObjects(posterMeshes, false)[0];
      return hit ? (hit.object.userData.slot as number) : -1;
    };

    const focusSlot = (slot: number) => {
      const f = frames[slot];
      if (!f) return;
      let a = f.a;
      while (a - st.pose.th > Math.PI) a -= TAU;
      while (a - st.pose.th < -Math.PI) a += TAU;

      st.focusSlot = slot;
      setActivePoster(f.poster);
      setIsFocused(true);

      const target = getFocusPose(a, f.side);
      const dur = reduce ? 0 : 950;
      st.glide = {
        from: { ...st.pose },
        to: target,
        t0: performance.now(),
        dur,
        then: () => {
          st.mode = "focus";
        },
      };
      st.mode = "glide";
    };

    const stepBack = () => {
      if (st.mode === "walk") return;
      setIsFocused(false);
      setActivePoster(null);
      const walkTarget = { th: st.pose.th, ...getWalkBase() };
      const dur = reduce ? 0 : 650;
      st.glide = {
        from: { ...st.pose },
        to: walkTarget,
        t0: performance.now(),
        dur,
        then: () => {
          st.mode = "walk";
          st.focusSlot = -1;
        },
      };
      st.mode = "glide";
    };

    const stepPrint = (dir: number) => {
      if (st.mode !== "walk") stepBack();
      window.scrollBy({
        top: dir * (TOUR_SCROLL_PX / N),
        behavior: reduce ? "auto" : "smooth",
      });
    };

    actionsRef.current = {
      stepPrint,
      stepBack,
      openFocused: () => {
        if (st.focusSlot >= 0 && frames[st.focusSlot]) {
          setModalPoster(frames[st.focusSlot].poster);
        }
      },
    };

    let drag: { x: number; lastX: number; moved: boolean } | null = null;

    const onPointerDown = (e: PointerEvent) => {
      drag = { x: e.clientX, lastX: e.clientX, moved: false };
    };

    const onPointerMove = (e: PointerEvent) => {
      if (drag) {
        const dx = e.clientX - drag.lastX;
        drag.lastX = e.clientX;
        if (Math.abs(e.clientX - drag.x) > 6) {
          drag.moved = true;
          if (st.mode !== "walk") stepBack();
          window.scrollBy(0, -dx * 2.2);
        }
        return;
      }

      const s = pickSlot(e.clientX, e.clientY);
      if (s !== st.hoverSlot) {
        st.hoverSlot = s;
        canvas.style.cursor = s >= 0 ? "pointer" : "grab";
        const f = s >= 0 ? frames[s] : null;
        setHoverTitle(
          f
            ? f.poster.kind === "history"
              ? f.poster.data.title
              : f.poster.data.acehnese_text
            : null,
        );
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!drag) return;
      const wasMoved = drag.moved;
      drag = null;
      if (wasMoved) return;

      const s = pickSlot(e.clientX, e.clientY);
      if (st.mode === "walk" && s >= 0) {
        focusSlot(s);
      } else if (st.mode === "focus") {
        if (s === st.focusSlot) {
          setModalPoster(frames[s].poster);
        } else if (s >= 0) {
          focusSlot(s);
        } else {
          stepBack();
        }
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setModalPoster((prev) => {
          if (prev) return null;
          stepBack();
          return null;
        });
        return;
      }
      if (document.activeElement === doorRef.current) return;
      const rect = stage.getBoundingClientRect();
      if (rect.bottom <= 0 || rect.top > window.innerHeight) return;

      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        stepPrint(1);
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        stepPrint(-1);
      }
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("keydown", onKeyDown);

    let p: number | null = null;
    let lastScrollY = window.scrollY;
    let lastTime = performance.now();
    let rafId = 0;

    const tmpL = new THREE.Vector3();

    const applyPose = (pose: CameraPose) => {
      if (!cam) return;
      const c = Math.cos(pose.th);
      const s = Math.sin(pose.th);
      cam.position.set(pose.r * c, pose.y, pose.r * s);
      const tx = s;
      const tz = -c;
      const dx = Math.cos(pose.yaw) * tx + Math.sin(pose.yaw) * c;
      const dz = Math.cos(pose.yaw) * tz + Math.sin(pose.yaw) * s;
      tmpL.set(cam.position.x + dx, pose.y + pose.pitch, cam.position.z + dz);
      cam.lookAt(tmpL);
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (Math.abs(window.scrollY - lastScrollY) > 4) {
        lastScrollY = window.scrollY;
        if (st.mode !== "walk") stepBack();
      }

      const stageRect = stage.getBoundingClientRect();
      if (stageRect.bottom <= 0 || stageRect.top > window.innerHeight) {
        setInTour((prev) => (prev ? false : prev));
        rafId = requestAnimationFrame(tick);
        return;
      }
      const y = Math.max(0, -stageRect.top);
      p =
        p === null || reduce
          ? y
          : p + (y - p) * (1 - Math.exp(-dt / 0.36));

      const { A, B, zoom } = metricsRef.current;
      const open = clamp(p / A);
      const q = clamp((p - A) / B);
      const t = clamp((p - A - B) / TOUR_SCROLL_PX);

      if (leftLeafRef.current) {
        leftLeafRef.current.style.transform = `rotateY(${open * 88}deg)`;
      }
      if (rightLeafRef.current) {
        rightLeafRef.current.style.transform = `rotateY(${-open * 88}deg)`;
      }
      if (backRef.current) {
        backRef.current.style.opacity = String(1 - clamp(open * 2));
      }

      const s = reduce ? 1 : Math.pow(zoom, q);
      const ty = reduce ? 0 : -0.06 * door.offsetHeight * q;
      door.style.transform = `translateY(${ty}px) scale(${s})`;

      if (leavesRef.current) {
        leavesRef.current.style.opacity = String(1 - clamp((q - 0.5) / 0.3));
      }
      gate.style.opacity = reduce ? String(1 - q) : "1";
      gate.style.visibility = q >= 1 ? "hidden" : "visible";
      clipRoom(reduce && q > 0 ? 1 : q, s, ty);

      if (tipRef.current) {
        tipRef.current.textContent =
          open < 1
            ? "Scroll untuk membuka pintu"
            : q < 1
              ? "Scroll lagi untuk masuk"
              : "";
      }

      const tourActive = q >= 1;
      setInTour((prev) => (prev !== tourActive ? tourActive : prev));

      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${t})`;
      }

      if (countRef.current) {
        if (st.mode === "focus" || st.mode === "glide") {
          countRef.current.textContent =
            "Klik poster untuk membuka cerita · Esc untuk mundur";
        } else {
          countRef.current.textContent =
            t > 0.98
              ? "Scroll untuk lanjut ke kuis & kamus"
              : "Galeri poster · Scroll atau klik poster";
        }
      }

      if (renderer && scene && cam && stageRect.bottom > 0) {
        const walkTh = (1 - q) * 0.22 - t * TAU;
        if (st.mode === "walk") {
          st.pose = { th: walkTh, ...getWalkBase() };
        } else if (st.mode === "glide" && st.glide) {
          const u =
            st.glide.dur <= 0
              ? 1
              : Math.min(1, (now - st.glide.t0) / st.glide.dur);
          st.pose = glidePose(st.glide.from, st.glide.to, u);
          if (u >= 1) {
            const done = st.glide.then;
            st.glide = null;
            done();
          }
        }

        const hoverK = 1 - Math.exp(-dt / 0.12);
        for (const f of frames) {
          const target = f.slot === st.hoverSlot ? 1.07 : 1;
          const cur = f.group.scale.x + (target - f.group.scale.x) * hoverK;
          f.group.scale.setScalar(cur);
          const glow = (cur - 1) / 0.07;
          const frameMesh = f.group.children[2] as THREE.Mesh;
          (frameMesh.material as THREE.MeshBasicMaterial).color.setRGB(
            0.72 + glow * 0.55,
            0.54 + glow * 0.42,
            0.24 + glow * 0.18,
          );
          (f.mesh.material as THREE.MeshBasicMaterial).color.setScalar(
            1 + glow * 0.22,
          );
        }

        applyPose(st.pose);
        cam.fov = portrait() ? 66 : 50;
        cam.updateProjectionMatrix();
        renderer.render(scene, cam);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("keydown", onKeyDown);
      scene?.traverse((obj) => {
        const mesh = obj as THREE.Mesh;
        mesh.geometry?.dispose();
        const materials = Array.isArray(mesh.material)
          ? mesh.material
          : mesh.material
            ? [mesh.material]
            : [];
        for (const material of materials) {
          (material as THREE.MeshBasicMaterial).map?.dispose();
          material.dispose();
        }
      });
      renderer?.dispose();
    };
  }, [tourWords]);

  const posterModal = modalPoster ? (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="poster-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-md"
            onClick={() => setModalPoster(null)}
          >
            <div
              className="relative w-full max-w-lg rounded-3xl border border-white/20 bg-slate-800/90 p-6 text-white shadow-2xl backdrop-blur-xl sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                aria-label="Tutup detail poster"
                onClick={() => setModalPoster(null)}
                className="absolute top-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
              >
                <X className="h-5 w-5" />
              </button>

              {modalPoster.kind === "history" ? (
                <>
                  <span className="inline-block rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-amber-300">
                    {modalPoster.data.category} · {modalPoster.data.era}
                  </span>
                  <h2
                    id="poster-modal-title"
                    className="mt-3 text-3xl font-bold text-white"
                  >
                    {modalPoster.data.title}
                  </h2>
                  <p className="mt-1 text-base font-medium text-slate-200">
                    {modalPoster.data.subtitle}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-slate-200/90">
                    {modalPoster.data.summary}
                  </p>

                  <div className="mt-5 rounded-2xl border border-white/15 bg-slate-950/45 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                      Kosakata Aceh Terkait
                    </p>
                    <p className="mt-1 text-xl font-bold text-amber-300">
                      {modalPoster.data.acehWord}
                    </p>
                    <p className="text-sm text-slate-200">
                      Arti: {modalPoster.data.indonesian_textWord}
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <span className="inline-block rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-amber-300">
                    Kosakata #{modalPoster.data.tour_order} ·{" "}
                    {getCategoryById(modalPoster.data.category_id)?.name ??
                      "Umum"}
                  </span>
                  <h2
                    id="poster-modal-title"
                    className="mt-3 text-4xl font-bold text-white"
                  >
                    {modalPoster.data.acehnese_text_text}
                  </h2>
                  <p className="mt-2 text-xl text-slate-200">
                    Bahasa Indonesia: {modalPoster.data.indonesian_text_text}
                  </p>
                </>
              )}

              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => setModalPoster(null)}
                  className="inline-flex min-h-11 items-center rounded-full bg-white px-6 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
  ) : null;

  if (!webglSupported) {
    return (
      <section id="tur" className="mx-auto max-w-6xl px-4 py-16 text-white">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold">
              Galeri Pahlawan &amp; Sejarah Aceh
            </h1>
            <p className="mt-2 text-slate-200/80">
              Perangkat ini tidak mendukung WebGL 3D. Klik poster di bawah untuk
              membaca kisah pahlawan &amp; sejarah Aceh.
            </p>
          </div>
          <button
            type="button"
            onClick={handleSkipTour}
            className="min-h-11 rounded-full bg-slate-900 px-6 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Lanjut ke Beranda
          </button>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {HISTORY_POSTERS.map((poster) => (
            <button
              key={poster.id}
              type="button"
              onClick={() => setModalPoster({ kind: "history", data: poster })}
              className="rounded-2xl border border-white/20 bg-white/10 p-5 text-left backdrop-blur-md transition hover:bg-white/20"
            >
              <span className="font-mono text-xs text-amber-300">
                {poster.era}
              </span>
              <h2 className="mt-1 text-lg font-bold text-white">
                {poster.title}
              </h2>
              <p className="mt-1 text-sm text-slate-200/80">
                {poster.subtitle}
              </p>
            </button>
          ))}
        </div>
        {posterModal}
      </section>
    );
  }

  return (
    <div id="tur" ref={stageRef} className="relative">
      <AcehPediaPreloader />
      <div
        ref={viewRef}
        className="sticky top-0 h-[100dvh] w-full overflow-hidden bg-[#2B1A10]"
      >
        <canvas
          ref={canvasRef}
          role="img"
          aria-label="Lorong galeri poster pahlawan dan kosakata Aceh"
          className="absolute inset-0 h-full w-full"
        />

        {/* Gerbang Pintu Aceh */}
        <div
          ref={gateRef}
          className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
        >
          <button
            ref={doorRef}
            type="button"
            onClick={handleDoorClick}
            aria-label="Buka pintu Pintu Aceh"
            style={{
              width: "min(92vw, calc(74vh * 545 / 570))",
              aspectRatio: "545 / 570",
              transformOrigin: "50% 56%",
            }}
            className="pointer-events-auto relative flex-none cursor-pointer border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-white"
          >
            <span
              ref={backRef}
              aria-hidden="true"
              style={{ clipPath: BACK_CLIP_POLYGON }}
              className="absolute inset-0 bg-[#2B1A10]"
            />
            <div
              ref={leavesRef}
              style={{ perspective: "1400px" }}
              className="pointer-events-none absolute inset-0"
            >
              {/* eslint-disable @next/next/no-img-element */}
              <img
                ref={leftLeafRef}
                src="/door/leaf-left.webp"
                alt=""
                style={{ transformOrigin: "9.7% 50%" }}
                className="pointer-events-none absolute inset-0 h-full w-full object-contain"
              />
              <img
                ref={rightLeafRef}
                src="/door/leaf-right.webp"
                alt=""
                style={{ transformOrigin: "90.1% 50%" }}
                className="pointer-events-none absolute inset-0 h-full w-full object-contain"
              />
            </div>
            <img
              src="/door/frame.webp"
              alt="Bingkai ukiran Pintu Aceh"
              className="pointer-events-none absolute inset-0 h-full w-full object-contain"
            />
            {/* eslint-enable @next/next/no-img-element */}
          </button>
        </div>

        <button
          type="button"
          onClick={handleSkipTour}
          className="absolute top-4 right-4 z-30 min-h-11 rounded-full border border-white/20 bg-[#0F171E]/85 px-5 text-sm font-semibold text-white shadow-lg backdrop-blur-md transition hover:border-[#E9B44C]/60 hover:bg-[#0F171E]"
        >
          Lewati tur
        </button>

        {/* Tip membuka pintu */}
        <p
          ref={tipRef}
          aria-live="polite"
          className="pointer-events-none absolute right-0 bottom-6 left-0 text-center text-sm font-semibold tracking-wide text-[#F2ECE2] drop-shadow-[0_2px_6px_rgba(0,0,0,0.95)] sm:text-base"
        >
          Scroll untuk membuka pintu
        </p>

        {/* Progress Bar Tur 3D */}
        {inTour && (
          <div className="pointer-events-none fixed top-0 right-0 left-0 z-20 h-1 bg-white/15">
            <div
              ref={progressRef}
              className="h-full origin-left bg-gradient-to-r from-[#B8893E] to-[#E9B44C] transition-transform duration-100"
            />
          </div>
        )}

        {/* HUD Tur 3D Terpadu */}
        {inTour && (
          <>
            {isFocused && activePoster && (
              <div className="absolute bottom-20 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2">
                <button
                  type="button"
                  onClick={() => actionsRef.current?.openFocused()}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#E9B44C] px-5 text-sm font-bold text-[#0F171E] shadow-xl transition hover:bg-[#F2C66D]"
                >
                  <Eye className="h-4 w-4" />
                  Lihat Detail Poster
                </button>
                <button
                  type="button"
                  onClick={() => actionsRef.current?.stepBack()}
                  className="inline-flex min-h-11 items-center rounded-full border border-white/25 bg-[#0F171E]/85 px-4 text-sm font-medium text-white backdrop-blur-md transition hover:bg-[#0F171E]"
                >
                  Kembali
                </button>
              </div>
            )}

            {hoverTitle && !isFocused && (
              <div className="modal-in pointer-events-none absolute bottom-20 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 rounded-full border border-[#E9B44C]/60 bg-[#0F171E]/90 px-4 py-2 text-sm font-semibold whitespace-nowrap text-[#F2ECE2] shadow-xl backdrop-blur-md">
                <MousePointerClick className="h-4 w-4 text-[#E9B44C]" />
                Klik untuk membuka {hoverTitle}
              </div>
            )}

            <div className="absolute bottom-4 left-1/2 z-20 flex w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 items-center justify-between gap-2 rounded-full border border-white/15 bg-[#0F171E]/85 p-1.5 shadow-xl backdrop-blur-md">
              <button
                type="button"
                aria-label="Poster sebelumnya"
                onClick={() => actionsRef.current?.stepPrint(-1)}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-[#E9B44C] hover:text-[#0F171E]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <span
                ref={countRef}
                aria-live="polite"
                className="truncate px-2 text-center text-xs font-medium text-slate-100 sm:text-sm"
              >
                Galeri poster · Scroll atau klik poster
              </span>

              <button
                type="button"
                aria-label="Poster berikutnya"
                onClick={() => actionsRef.current?.stepPrint(1)}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-[#E9B44C] hover:text-[#0F171E]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </>
        )}

        {posterModal}
      </div>
    </div>
  );
}
