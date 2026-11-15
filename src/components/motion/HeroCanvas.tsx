"use client";

import React, { useEffect, useRef } from "react";

export default function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;
    let dpr = 1;

    // Mouse coordinates for 3D tilt
    let mouseX = 0;
    let mouseY = 0;
    let targetRotX = 0.2;
    let targetRotY = 0.3;
    let rotX = 0.2;
    let rotY = 0.3;

    // Setup 3D Architectural Node Lattice
    interface Point3D {
      x: number;
      y: number;
      z: number;
      ox: number;
      oy: number;
      oz: number;
    }

    const points: Point3D[] = [];
    const size = 180;
    const steps = 3;
    const stepSize = (size * 2) / (steps - 1);

    for (let x = 0; x < steps; x++) {
      for (let y = 0; y < steps; y++) {
        for (let z = 0; z < steps; z++) {
          const px = -size + x * stepSize;
          const py = -size + y * stepSize;
          const pz = -size + z * stepSize;
          // Exclude center to create hollow technical core
          if (x === 1 && y === 1 && z === 1) continue;
          points.push({ x: px, y: py, z: pz, ox: px, oy: py, oz: pz });
        }
      }
    }

    // Connect lines between nearby lattice vertices
    const edges: [number, number][] = [];
    const maxDist = stepSize * 1.15;
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        const dx = points[i].ox - points[j].ox;
        const dy = points[i].oy - points[j].oy;
        const dz = points[i].oz - points[j].oz;
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist <= maxDist) {
          edges.push([i, j]);
        }
      }
    }

    // Secondary inner wireframe octahedron in red
    const innerPoints: Point3D[] = [
      { x: 0, y: -size * 0.7, z: 0, ox: 0, oy: -size * 0.7, oz: 0 },
      { x: 0, y: size * 0.7, z: 0, ox: 0, oy: size * 0.7, oz: 0 },
      { x: -size * 0.7, y: 0, z: 0, ox: -size * 0.7, oy: 0, oz: 0 },
      { x: size * 0.7, y: 0, z: 0, ox: size * 0.7, oy: 0, oz: 0 },
      { x: 0, y: 0, z: -size * 0.7, ox: 0, oy: 0, oz: -size * 0.7 },
      { x: 0, y: 0, z: size * 0.7, ox: 0, oy: 0, oz: size * 0.7 },
    ];

    const innerEdges: [number, number][] = [
      [0, 2], [0, 3], [0, 4], [0, 5],
      [1, 2], [1, 3], [1, 4], [1, 5],
      [2, 4], [4, 3], [3, 5], [5, 2]
    ];

    // Resize handler
    const handleResize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = (e.clientX - rect.left) / width - 0.5;
      const y = (e.clientY - rect.top) / height - 0.5;
      targetRotY = x * 1.2;
      targetRotX = -y * 1.2;
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Pulse animation progress
    let pulseT = 0;

    // Render loop
    const render = () => {
      pulseT += 0.015;
      rotX += (targetRotX - rotX) * 0.05 + 0.002;
      rotY += (targetRotY - rotY) * 0.05 + 0.0035;

      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5;
      const fov = 420;

      // 3D rotation matrix
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);

      const project = (p: Point3D) => {
        // Rotate Y
        const x1 = p.ox * cosY + p.oz * sinY;
        const z1 = -p.ox * sinY + p.oz * cosY;
        // Rotate X
        const y2 = p.oy * cosX - z1 * sinX;
        const z2 = p.oy * sinX + z1 * cosX + 480;

        const scale = fov / Math.max(z2, 100);
        return {
          px: cx + x1 * scale,
          py: cy + y2 * scale,
          z: z2,
          scale,
        };
      };

      // Project outer vertices
      const projectedOuter = points.map(project);
      // Project inner vertices
      const projectedInner = innerPoints.map(project);

      // Draw background ambient grid lines
      ctx.strokeStyle = "rgba(255, 255, 255, 0.03)";
      ctx.lineWidth = 1;
      const gridSpan = 300;
      for (let g = -gridSpan; g <= gridSpan; g += 100) {
        ctx.beginPath();
        ctx.moveTo(cx + g, cy - gridSpan);
        ctx.lineTo(cx + g, cy + gridSpan);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(cx - gridSpan, cy + g);
        ctx.lineTo(cx + gridSpan, cy + g);
        ctx.stroke();
      }

      // Draw outer architectural lattice lines
      ctx.lineWidth = 1;
      for (const [i, j] of edges) {
        const p1 = projectedOuter[i];
        const p2 = projectedOuter[j];
        const avgZ = (p1.z + p2.z) / 2;
        const alpha = Math.max(0.04, Math.min(0.28, 1 - (avgZ - 280) / 400));

        ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.beginPath();
        ctx.moveTo(p1.px, p1.py);
        ctx.lineTo(p2.px, p2.py);
        ctx.stroke();
      }

      // Draw inner octahedron with signature red laser lines
      for (const [i, j] of innerEdges) {
        const p1 = projectedInner[i];
        const p2 = projectedInner[j];
        ctx.strokeStyle = "rgba(229, 57, 53, 0.55)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(p1.px, p1.py);
        ctx.lineTo(p2.px, p2.py);
        ctx.stroke();
      }

      // Draw moving laser pulse along one path
      const pulseIdx = Math.floor(pulseT) % innerEdges.length;
      const [eA, eB] = innerEdges[pulseIdx];
      const pA = projectedInner[eA];
      const pB = projectedInner[eB];
      const frac = pulseT % 1;
      const pulseX = pA.px + (pB.px - pA.px) * frac;
      const pulseY = pA.py + (pB.py - pA.py) * frac;

      ctx.fillStyle = "#E53935";
      ctx.shadowColor = "#E53935";
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.arc(pulseX, pulseY, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      // Draw outer nodes
      for (let i = 0; i < projectedOuter.length; i++) {
        const p = projectedOuter[i];
        const isCorner =
          Math.abs(points[i].ox) > size * 0.9 &&
          Math.abs(points[i].oy) > size * 0.9;
        
        ctx.fillStyle = isCorner ? "#E53935" : "rgba(255, 255, 255, 0.4)";
        ctx.beginPath();
        ctx.arc(p.px, p.py, isCorner ? 2.5 : 1.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw technical HUD labels around core
      ctx.font = "9px 'JetBrains Mono', monospace";
      ctx.fillStyle = "rgba(255, 255, 255, 0.25)";
      ctx.fillText(`SYS.MATRX // ${(rotX * 57.3).toFixed(1)}°X ${(rotY * 57.3).toFixed(1)}°Y`, cx - 70, cy + size + 45);
      ctx.fillText(`NODES: ${points.length + innerPoints.length} | EDGES: ${edges.length + innerEdges.length}`, cx - 70, cy + size + 60);

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="relative w-full h-full min-h-[440px] md:min-h-[560px] flex items-center justify-center overflow-hidden">
      {/* Background radial gradient spotlight */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(229,57,53,0.06)_0,transparent_65%)] pointer-events-none" />

      {/* Crosshair accents */}
      <div className="absolute top-8 left-8 font-mono text-[10px] text-white/20 select-none hidden sm:block">
        + 40.7128° N, 74.0060° W // GRID_ACTIVE
      </div>
      <div className="absolute top-8 right-8 font-mono text-[10px] text-[#E53935]/40 select-none hidden sm:block">
        [ SYSTEM ONLINE — 60 FPS ]
      </div>
      <div className="absolute bottom-8 left-8 font-mono text-[10px] text-white/20 select-none hidden sm:block">
        AXIS: 3D_TESSERACT // CORE_V4
      </div>

      <canvas
        ref={canvasRef}
        className="w-full h-full block cursor-crosshair"
      />
    </div>
  );
}
