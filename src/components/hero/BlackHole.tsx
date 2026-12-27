"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { PINNED_QUERY } from "@/lib/mobileMotion";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { fragmentShader, vertexShader } from "./blackHoleShader";

const REST_TILT = 0.17;
const REST_ROLL = 0.3;
const FLARE_SECONDS = 5;

const UNIFORMS = ["uCenter", "uUnit", "uTime", "uTilt", "uRoll", "uFlare", "uFade"] as const;

interface Input {
  /** Posisi kursor relatif ke pusat, kira-kira -1 sampai 1 */
  lookX: number;
  lookY: number;
  dragging: boolean;
  dragTilt: number;
  dragRoll: number;
  /** 0 di atas halaman, 1 saat hero selesai dilewati */
  scroll: number;
  /** Khusus HP: 0 di atas halaman, 1 saat kamera sudah masuk ke lubangnya. null di desktop */
  dive: number | null;
  flareAngle: number;
  flareStart: number;
}

const damp = (from: number, to: number, speed: number, dt: number) =>
  to + (from - to) * Math.exp(-speed * dt);
const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

const smooth = (v: number) => v * v * (3 - 2 * v);

/** Di layar lebar canvas menjulur ke bawah hero (lg:h-[125%]) supaya gasnya tidak terpotong. */
const heroHeight = (width: number, height: number) => (width >= 1024 ? height / 1.25 : height);

/** Letak pusat dan ukuran black hole di dalam canvas, dalam piksel CSS. */
function placement(width: number, canvasHeight: number, dive: number | null) {
  if (dive !== null) {
    return {
      x: width * 0.5,
      y: canvasHeight * (0.3 + 0.2 * smooth(dive)),
      unit: Math.min(canvasHeight * 0.036, width * 0.066),
    };
  }
  const height = heroHeight(width, canvasHeight);
  return width >= 1024
    ? { x: width * 0.695, y: height * 0.5, unit: Math.min(height * 0.06, width * 0.037) }
    : { x: width * 0.5, y: height * 0.54, unit: Math.min(height * 0.068, width * 0.062) };
}

function createProgram(gl: WebGL2RenderingContext) {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertexShader],
    [gl.FRAGMENT_SHADER, fragmentShader],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.warn("Shader black hole gagal dikompilasi:", gl.getProgramInfoLog(program));
    return null;
  }
  return program;
}

function createRenderer(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl2", {
    antialias: false,
    powerPreference: "high-performance",
    // Tanpa GPU sungguhan lebih baik pakai gambar diam
    failIfMajorPerformanceCaveat: true,
  });
  const program = gl && createProgram(gl);
  if (!gl || !program) return null;

  gl.useProgram(program);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  // Satu segitiga yang menutup seluruh layar
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "position");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
  const u = Object.fromEntries(
    UNIFORMS.map((name) => [name, gl.getUniformLocation(program, name)])
  ) as Record<(typeof UNIFORMS)[number], WebGLUniformLocation | null>;

  // Dirender lebih rapat dari layar supaya tepinya halus, lalu turun sendiri kalau GPU tidak kuat
  let quality = 1.5;
  let frames = 0;
  let frameTime = 1 / 60;
  const view = { time: 4, tilt: REST_TILT, roll: REST_ROLL, zoom: 1, fade: 1, dive: 0 };

  const resize = () => {
    canvas.width = Math.max(1, Math.round(canvas.clientWidth * quality));
    canvas.height = Math.max(1, Math.round(canvas.clientHeight * quality));
  };

  const draw = (input: Input) => {
    const place = placement(
      canvas.clientWidth,
      canvas.clientHeight,
      input.dive === null ? null : view.dive
    );
    const age = (performance.now() - input.flareStart) / 1000 / FLARE_SECONDS;
    const strength = age < 1 ? clamp(age * 8, 0, 1) * clamp((1 - age) * 6, 0, 1) : 0;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(u.uCenter, place.x * quality, canvas.height - place.y * quality);
    gl.uniform1f(u.uUnit, place.unit * view.zoom * quality);
    gl.uniform1f(u.uTime, view.time);
    gl.uniform1f(u.uTilt, view.tilt);
    gl.uniform1f(u.uRoll, view.roll);
    gl.uniform1f(u.uFade, view.fade);
    gl.uniform3f(u.uFlare, input.flareAngle, clamp(age, 0, 1), strength);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  /** Pose awal yang tajam, dipakai kalau perangkat tidak kuat menjalankan animasinya. */
  const drawStill = (input: Input) => {
    Object.assign(view, { tilt: REST_TILT, roll: REST_ROLL, zoom: 1, fade: 1, dive: 0 });
    quality = 1;
    resize();
    draw({ ...input, flareStart: -Infinity });
  };

  /**
   * Mengukur kecepatan sebenarnya, bukan menebak dari jenis perangkat. Batas 30 fps
   * (mode hemat daya di HP) hanya menurunkan ketajaman sedikit.
   * Mengembalikan false kalau versi paling ringan pun masih tersendat.
   */
  const keepsUp = (elapsed: number) => {
    // Jeda panjang berarti tab sempat ditinggal, bukan GPU yang lambat
    if (elapsed > 0.5) return true;
    frames += 1;
    // Lewati detik pertama: browser masih sibuk memuat halaman
    if (frames < 40) return true;
    frameTime += (elapsed - frameTime) * 0.08;
    if (frames % 30 !== 0) return true;
    const floor = frameTime > 0.038 ? 0.5 : 1;
    if (frameTime > 0.022 && quality > floor) {
      quality = Math.max(floor, quality * 0.75);
      resize();
    } else if (frameTime > 0.045) {
      return false;
    }
    return true;
  };

  /** Mengembalikan false kalau animasinya sebaiknya dihentikan. */
  const step = (input: Input, elapsed: number) => {
    // Layar sudah tertutup hitam (lihat `dark` di HeroSection), tidak perlu menggambar
    if (input.dive !== null && input.dive > 0.8 && view.dive > 0.8) {
      view.dive = input.dive;
      return true;
    }
    if (!keepsUp(elapsed)) return false;
    const dt = Math.min(elapsed, 0.05);

    view.time += dt;
    if (!input.dragging) {
      input.dragTilt = damp(input.dragTilt, 0, 2.2, dt);
      input.dragRoll = damp(input.dragRoll, 0, 2.2, dt);
    }
    const sway = Math.sin(view.time * 0.22) * 0.02;
    const dive = input.dive ?? 0;
    const tilt =
      REST_TILT + sway + input.lookY * 0.1 + input.dragTilt + input.scroll * 0.5 + dive * 0.95;
    const roll = REST_ROLL + input.lookX * 0.07 + input.dragRoll;
    const speed = input.dragging ? 16 : 4;
    view.tilt = damp(view.tilt, tilt, speed, dt);
    view.roll = damp(view.roll, roll, speed, dt);
    view.dive = damp(view.dive, dive, 10, dt);
    // Eksponensial, supaya laju mendekatnya terasa tetap dari jauh sampai masuk
    const zoom = Math.pow(11, smooth(clamp(dive / 0.92, 0, 1)));
    view.zoom = damp(view.zoom, (1 + input.scroll * 0.5) * zoom, 10, dt);
    view.fade = damp(view.fade, 1 - smooth(clamp((input.scroll - 0.2) / 0.6, 0, 1)), 10, dt);
    draw(input);
    return true;
  };

  const dispose = () => {
    gl.deleteBuffer(buffer);
    gl.deleteProgram(program);
  };
  return { resize, draw, drawStill, step, dispose };
}

type Renderer = NonNullable<ReturnType<typeof createRenderer>>;

/** Arah titik yang diklik, dihitung balik ke bidang cincin yang miring. */
function diskAngle(x: number, y: number) {
  const c = Math.cos(REST_ROLL);
  const s = Math.sin(REST_ROLL);
  return Math.atan2((-s * x + c * y) / -Math.sin(REST_TILT + 0.15), c * x + s * y);
}

export function BlackHole({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const renderer = useRef<Renderer | null>(null);
  const pointer = useRef({ x: 0, y: 0, travelled: 0 });
  const input = useRef<Input>({
    lookX: 0,
    lookY: 0,
    dragging: false,
    dragTilt: 0,
    dragRoll: 0,
    scroll: 0,
    dive: null,
    flareAngle: 0,
    flareStart: -Infinity,
  });
  const reduced = useReducedMotionSafe();
  const [status, setStatus] = useState<"loading" | "ready" | "failed">("loading");
  const [onScreen, setOnScreen] = useState(true);
  const [tooSlow, setTooSlow] = useState(false);
  const running = status === "ready" && onScreen && !tooSlow && !reduced;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    // Tentukan posisinya sebelum gambar pertama supaya tidak melompat di HP
    if (window.matchMedia(PINNED_QUERY).matches) input.current.dive = 0;
    const created = createRenderer(canvas);
    renderer.current = created;
    const refresh = () => {
      created?.resize();
      created?.draw(input.current);
    };
    const sizes = new ResizeObserver(refresh);
    sizes.observe(canvas);
    // Berhenti merender saat hero tidak terlihat supaya sisa halaman tetap ringan
    const visibility = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting));
    visibility.observe(canvas);
    const id = requestAnimationFrame(() => setStatus(created ? "ready" : "failed"));
    return () => {
      cancelAnimationFrame(id);
      sizes.disconnect();
      visibility.disconnect();
      created?.dispose();
      renderer.current = null;
    };
  }, []);

  useEffect(() => {
    if (!running) return;
    let last = performance.now();
    let id = requestAnimationFrame(function frame(now) {
      if (renderer.current?.step(input.current, (now - last) / 1000) === false) {
        renderer.current.drawStill(input.current);
        setTooSlow(true);
        return;
      }
      last = now;
      id = requestAnimationFrame(frame);
    });
    return () => cancelAnimationFrame(id);
  }, [running]);

  useEffect(() => {
    if (!running) return;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      input.current.lookX = clamp((e.clientX / window.innerWidth - 0.6) * 2, -1, 1);
      input.current.lookY = clamp((e.clientY / window.innerHeight - 0.5) * 2, -1, 1);
    };
    const onScroll = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const hero = canvas.closest("section");
      if (hero && window.matchMedia(PINNED_QUERY).matches) {
        input.current.scroll = 0;
        input.current.dive = clamp(
          window.scrollY / Math.max(1, hero.offsetHeight - canvas.clientHeight),
          0,
          1
        );
        return;
      }
      const height = heroHeight(canvas.clientWidth, canvas.clientHeight);
      input.current.dive = null;
      input.current.scroll = clamp(window.scrollY / height, 0, 1);
    };
    // Memiringkan HP ikut menggeser sudut pandang. iOS butuh izin khusus, jadi di sana diam saja
    let level: number | null = null;
    const onTilt = (e: DeviceOrientationEvent) => {
      if (e.beta === null || e.gamma === null) return;
      level ??= e.beta;
      input.current.lookX = clamp(e.gamma / 22, -1.6, 1.6);
      input.current.lookY = clamp((e.beta - level) / 18, -1.6, 1.6);
    };
    onScroll();
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    if (window.matchMedia("(pointer: coarse)").matches) {
      window.addEventListener("deviceorientation", onTilt);
    }
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("deviceorientation", onTilt);
    };
  }, [running]);

  const onPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!running) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    pointer.current = { x: e.clientX, y: e.clientY, travelled: 0 };
    input.current.dragging = true;
  };

  const onPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!input.current.dragging) return;
    const dx = e.clientX - pointer.current.x;
    const dy = e.clientY - pointer.current.y;
    input.current.dragRoll -= dx * 0.004;
    input.current.dragTilt = clamp(input.current.dragTilt + dy * 0.005, -0.6, 1.3);
    pointer.current = {
      x: e.clientX,
      y: e.clientY,
      travelled: pointer.current.travelled + Math.abs(dx) + Math.abs(dy),
    };
  };

  const endDrag = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!input.current.dragging) return;
    input.current.dragging = false;
    if (e.type !== "pointerup" || pointer.current.travelled > 6) return;
    // Klik tanpa menggeser: lempar segumpal gas ke arah titik itu
    const rect = e.currentTarget.getBoundingClientRect();
    const place = placement(rect.width, rect.height, input.current.dive);
    input.current.flareAngle = diskAngle(
      e.clientX - rect.left - place.x,
      place.y - (e.clientY - rect.top)
    );
    input.current.flareStart = performance.now();
  };

  return (
    <div className={className}>
      {status === "failed" ? (
        <Image
          src="/image/black-hole-mono.webp"
          alt="Black hole with a ring of gas bending around it"
          fill
          loading="eager"
          sizes="100vw"
          className="object-cover object-[90%_50%] lg:object-center pinned:bottom-auto pinned:h-[60%]!"
        />
      ) : (
        <canvas
          ref={canvasRef}
          role="img"
          aria-label="Black hole with a ring of gas bending around it"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          className={cn(
            "absolute inset-x-0 top-0 h-full w-full touch-pan-y select-none [mask-image:linear-gradient(to_bottom,black_82%,transparent)] transition-opacity duration-1000 motion-reduce:transition-none lg:h-[125%] lg:[mask-image:linear-gradient(to_bottom,black_68%,transparent)] pinned:[mask-image:none]",
            status === "ready" ? "opacity-100" : "opacity-0",
            running && "cursor-grab active:cursor-grabbing"
          )}
        />
      )}
    </div>
  );
}
