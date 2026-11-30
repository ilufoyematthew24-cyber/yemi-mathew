import { useEffect, useRef } from 'react';
import type { ShowcaseShape } from '../data/portfolioData';

interface Interactive3DCanvasProps {
  shape: ShowcaseShape;
  accent: string;
  wireframe: boolean;
  ariaLabel: string;
  className?: string;
}

interface GeometryData {
  vertices: [number, number, number][];
  edges: [number, number][];
  faces: number[][];
}

function buildGeometry(shape: ShowcaseShape): GeometryData {
  const vertices: [number, number, number][] = [];
  const edges: [number, number][] = [];
  const faces: number[][] = [];

  if (shape === 'torusKnot') {
    const steps = 84;
    const radial = 10;
    for (let i = 0; i < steps; i++) {
      const u = (i / steps) * Math.PI * 2;
      const p = 2;
      const q = 3;
      const r = 1.05 + 0.42 * Math.cos(q * u);
      const cx = r * Math.cos(p * u);
      const cy = r * Math.sin(p * u);
      const cz = 0.45 * Math.sin(q * u);

      const tx = -p * r * Math.sin(p * u) - 0.42 * q * Math.sin(q * u) * Math.cos(p * u);
      const ty = p * r * Math.cos(p * u) - 0.42 * q * Math.sin(q * u) * Math.sin(p * u);
      const tz = 0.45 * q * Math.cos(q * u);
      const tLen = Math.hypot(tx, ty, tz) || 1;
      const nx = -ty / tLen;
      const ny = tx / tLen;
      const nz = 0;
      const bx = (ty * nz - tz * ny) / tLen;
      const by = (tz * nx - tx * nz) / tLen;
      const bz = (tx * ny - ty * nx) / tLen;

      for (let j = 0; j < radial; j++) {
        const v = (j / radial) * Math.PI * 2;
        const tubeR = 0.24;
        vertices.push([
          cx + tubeR * (Math.cos(v) * nx + Math.sin(v) * bx),
          cy + tubeR * (Math.cos(v) * ny + Math.sin(v) * by),
          cz + tubeR * (Math.cos(v) * nz + Math.sin(v) * bz),
        ]);
      }
    }
    for (let i = 0; i < steps; i++) {
      const nextI = (i + 1) % steps;
      for (let j = 0; j < radial; j++) {
        const nextJ = (j + 1) % radial;
        const a = i * radial + j;
        const b = nextI * radial + j;
        const c = nextI * radial + nextJ;
        const d = i * radial + nextJ;
        faces.push([a, b, c, d]);
        edges.push([a, b], [a, d]);
      }
    }
  } else if (shape === 'icosahedron') {
    const t = (1 + Math.sqrt(5)) / 2;
    const raw: [number, number, number][] = [
      [-1, t, 0],
      [1, t, 0],
      [-1, -t, 0],
      [1, -t, 0],
      [0, -1, t],
      [0, 1, t],
      [0, -1, -t],
      [0, 1, -t],
      [t, 0, -1],
      [t, 0, 1],
      [-t, 0, -1],
      [-t, 0, 1],
    ];
    raw.forEach(([x, y, z]) => {
      const l = Math.hypot(x, y, z);
      vertices.push([(x / l) * 1.45, (y / l) * 1.45, (z / l) * 1.45]);
    });
    const tris = [
      [0, 11, 5],
      [0, 5, 1],
      [0, 1, 7],
      [0, 7, 10],
      [0, 10, 11],
      [1, 5, 9],
      [5, 11, 4],
      [11, 10, 2],
      [10, 7, 6],
      [7, 1, 8],
      [3, 9, 4],
      [3, 4, 2],
      [3, 2, 6],
      [3, 6, 8],
      [3, 8, 9],
      [4, 9, 5],
      [2, 4, 11],
      [6, 2, 10],
      [8, 6, 7],
      [9, 8, 1],
    ];
    tris.forEach((f) => {
      faces.push(f);
      edges.push([f[0], f[1]], [f[1], f[2]], [f[2], f[0]]);
    });
  } else if (shape === 'capsuleRing') {
    const rings = 14;
    const segs = 24;
    for (let i = 0; i <= rings; i++) {
      const phi = (i / rings) * Math.PI;
      for (let j = 0; j < segs; j++) {
        const theta = (j / segs) * Math.PI * 2;
        const rad = 1.25 * Math.sin(phi);
        const y = 1.25 * Math.cos(phi) * 0.72;
        vertices.push([rad * Math.cos(theta), y, rad * Math.sin(theta)]);
      }
    }
    for (let i = 0; i < rings; i++) {
      for (let j = 0; j < segs; j++) {
        const nj = (j + 1) % segs;
        const a = i * segs + j;
        const b = (i + 1) * segs + j;
        const c = (i + 1) * segs + nj;
        const d = i * segs + nj;
        faces.push([a, b, c, d]);
        if (i % 2 === 0) edges.push([a, b], [a, d]);
      }
    }
  } else {
    const ringDefs = [
      { r: 1.45, tiltX: 0.2, tiltZ: 0.1 },
      { r: 1.12, tiltX: 1.1, tiltZ: 0.5 },
      { r: 0.78, tiltX: 0.5, tiltZ: 1.2 },
    ];
    ringDefs.forEach((ring) => {
      const segs = 36;
      const startIdx = vertices.length;
      for (let i = 0; i < segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        const x = Math.cos(a) * ring.r;
        const y = Math.sin(a) * ring.r;
        const z = 0;
        const y1 = y * Math.cos(ring.tiltX) - z * Math.sin(ring.tiltX);
        const z1 = y * Math.sin(ring.tiltX) + z * Math.cos(ring.tiltX);
        const x2 = x * Math.cos(ring.tiltZ) - y1 * Math.sin(ring.tiltZ);
        const y2 = x * Math.sin(ring.tiltZ) + y1 * Math.cos(ring.tiltZ);
        vertices.push([x2, y2, z1]);
        edges.push([startIdx + i, startIdx + ((i + 1) % segs)]);
      }
    });
  }

  return { vertices, edges, faces };
}

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace('#', '');
  const num = parseInt(clean, 16);
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function Interactive3DCanvas({
  shape,
  accent,
  wireframe,
  ariaLabel,
  className = '',
}: Interactive3DCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const wireframeRef = useRef(wireframe);

  useEffect(() => {
    wireframeRef.current = wireframe;
  }, [wireframe]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const geometry = buildGeometry(shape);
    let rotX = 0.45;
    let rotY = 0.6;
    let velX = 0.002;
    let velY = 0.0055;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let width = 1;
    let height = 1;
    let rafId = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, rect.width * dpr);
      canvas.height = Math.max(1, rect.height * dpr);
      width = canvas.width;
      height = canvas.height;
    };

    const project = ([x, y, z]: [number, number, number]) => {
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const x1 = x * cosY - z * sinY;
      const z1 = z * cosY + x * sinY;
      const y2 = y * cosX - z1 * sinX;
      const z2 = z1 * cosX + y * sinX;
      const fov = 4.2;
      const scale = (Math.min(width, height) * 0.42) / (fov + z2);
      return {
        x: width / 2 + x1 * scale,
        y: height / 2 + y2 * scale,
        z: z2,
        rx: x1,
        ry: y2,
        rz: z2,
      };
    };

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);

      if (!dragging) {
        rotY += velY;
        rotX += velX;
        velY = velY * 0.98 + 0.0045 * 0.02;
        velX = velX * 0.98 + 0.0018 * 0.02;
      }

      const projected = geometry.vertices.map((v) => project(v));
      const isWire = wireframeRef.current;

      if (!isWire && geometry.faces.length > 0) {
        const sortedFaces = geometry.faces
          .map((face) => {
            const pts = face.map((idx) => projected[idx]);
            const avgZ = pts.reduce((acc, p) => acc + p.z, 0) / pts.length;
            return { pts, avgZ };
          })
          .sort((a, b) => b.avgZ - a.avgZ);

        sortedFaces.forEach(({ pts }) => {
          const p0 = pts[0];
          const p1 = pts[1];
          const p2 = pts[2];
          const ux = p1.rx - p0.rx;
          const uy = p1.ry - p0.ry;
          const uz = p1.rz - p0.rz;
          const vx = p2.rx - p0.rx;
          const vy = p2.ry - p0.ry;
          const vz = p2.rz - p0.rz;
          const nx = uy * vz - uz * vy;
          const ny = uz * vx - ux * vz;
          const nz = ux * vy - uy * vx;
          const nLen = Math.hypot(nx, ny, nz) || 1;
          const light = Math.max(0.12, (-nx * 0.45 - ny * 0.55 - nz * 0.7) / nLen);

          ctx.beginPath();
          ctx.moveTo(pts[0].x, pts[0].y);
          for (let k = 1; k < pts.length; k++) ctx.lineTo(pts[k].x, pts[k].y);
          ctx.closePath();

          const shade = Math.round(16 + light * 42);
          ctx.fillStyle = `rgb(${shade}, ${shade + 4}, ${shade + 6})`;
          ctx.fill();
          ctx.strokeStyle = hexToRgba(accent, 0.14 + light * 0.38);
          ctx.lineWidth = 1;
          ctx.stroke();
        });
      } else {
        ctx.lineWidth = shape === 'gyro' ? 2.2 : 1.15;
        geometry.edges.forEach(([a, b]) => {
          const pa = projected[a];
          const pb = projected[b];
          const depthAlpha = Math.max(0.15, Math.min(0.95, 0.68 - (pa.z + pb.z) * 0.14));
          ctx.strokeStyle = hexToRgba(accent, depthAlpha);
          ctx.beginPath();
          ctx.moveTo(pa.x, pa.y);
          ctx.lineTo(pb.x, pb.y);
          ctx.stroke();
        });
      }
    };

    const startDrag = (x: number, y: number) => {
      dragging = true;
      lastX = x;
      lastY = y;
    };

    const moveDrag = (x: number, y: number) => {
      if (!dragging) return;
      const dx = x - lastX;
      const dy = y - lastY;
      rotY += dx * 0.01;
      rotX += dy * 0.01;
      velY = dx * 0.0018;
      velX = dy * 0.0018;
      lastX = x;
      lastY = y;
      if (prefersReduced) renderFrame();
    };

    const endDrag = () => {
      dragging = false;
    };

    const onMouseDown = (e: MouseEvent) => startDrag(e.clientX, e.clientY);
    const onMouseMove = (e: MouseEvent) => moveDrag(e.clientX, e.clientY);
    const onTouchStart = (e: TouchEvent) => {
      if (e.touches[0]) startDrag(e.touches[0].clientX, e.touches[0].clientY);
    };
    const onTouchMove = (e: TouchEvent) => {
      if (dragging && e.touches[0]) moveDrag(e.touches[0].clientX, e.touches[0].clientY);
    };

    canvas.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', endDrag);
    canvas.addEventListener('touchstart', onTouchStart, { passive: true });
    canvas.addEventListener('touchmove', onTouchMove, { passive: true });
    canvas.addEventListener('touchend', endDrag);
    window.addEventListener('resize', resize);

    resize();

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const animate = () => {
      renderFrame();
      if (!prefersReduced) {
        rafId = requestAnimationFrame(animate);
      }
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      canvas.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', endDrag);
      canvas.removeEventListener('touchstart', onTouchStart);
      canvas.removeEventListener('touchmove', onTouchMove);
      canvas.removeEventListener('touchend', endDrag);
      window.removeEventListener('resize', resize);
    };
  }, [shape, accent]);

  return (
    <canvas
      ref={canvasRef}
      aria-label={ariaLabel}
      className={`h-full w-full block cursor-grab active:cursor-grabbing ${className}`}
    />
  );
}
