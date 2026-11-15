"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export default function HeroNeuralField() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(true);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Check reduced motion preference
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = container.clientWidth;
    let height = container.clientHeight;

    // 1. Scene & Camera with Token Palettes
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0xf7f7f5, 0.002);

    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 1000);
    const getTargetZ = (asp: number) => {
      const halfTargetW = 90;
      const halfTargetH = 54;
      const tanHalfFov = Math.tan(THREE.MathUtils.degToRad(22)); // FOV 44 half angle
      const zByWidth = halfTargetW / (tanHalfFov * Math.max(asp, 0.7));
      const zByHeight = halfTargetH / tanHalfFov;
      return Math.max(165, zByWidth, zByHeight);
    };
    camera.position.set(0, 0, getTargetZ(width / height));

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
    container.appendChild(renderer.domElement);

    // 2. Subtle Instrument Lighting (White Architecture)
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambientLight);

    const keyLight = new THREE.PointLight(0xd9381e, 14, 320);
    keyLight.position.set(-60, 40, 70);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x0e1013, 8, 300);
    rimLight.position.set(60, -40, 70);
    scene.add(rimLight);

    // 3. Neural Group (Instrument Palette: Carbon nodes, Graphite secondary, Vermilion signal)
    const neuralGroup = new THREE.Group();
    scene.add(neuralGroup);

    interface NodeData {
      pos: THREE.Vector3;
      layer: number;
    }

    // 16:9 Architecture (150 width : 84 height = 1.785 : 1)
    const layerX = [-75, -25, 25, 75];
    const layerConfigs = [
      { countY: 6, countZ: 3, label: "L1: EMBEDDINGS" },
      { countY: 7, countZ: 4, label: "L2: MULTI-HEAD ATTENTION" },
      { countY: 8, countZ: 4, label: "L3: LATENT MANIFOLD" },
      { countY: 5, countZ: 2, label: "L4: VERIFIED PROJECTION" },
    ];

    const allNodes: NodeData[] = [];
    const nodeSpheres: THREE.Mesh[] = [];

    const nodeGeometry = new THREE.SphereGeometry(1.7, 14, 14);
    const nodeMaterialGraphite = new THREE.MeshStandardMaterial({
      color: 0x111215,
      roughness: 0.3,
      metalness: 0.5,
    });
    const nodeMaterialBone = new THREE.MeshStandardMaterial({
      color: 0x767882,
      roughness: 0.4,
      metalness: 0.3,
    });
    const nodeMaterialSignal = new THREE.MeshStandardMaterial({
      color: 0xd9381e,
      emissive: 0xd9381e,
      emissiveIntensity: 0.6,
      roughness: 0.2,
      metalness: 0.7,
    });

    layerConfigs.forEach((cfg, layerIdx) => {
      const lx = layerX[layerIdx];
      const spacingY = 12;
      const spacingZ = 14;
      const startY = -((cfg.countY - 1) * spacingY) / 2;
      const startZ = -((cfg.countZ - 1) * spacingZ) / 2;

      for (let y = 0; y < cfg.countY; y++) {
        for (let z = 0; z < cfg.countZ; z++) {
          const pos = new THREE.Vector3(
            lx + (Math.random() - 0.5) * 3,
            startY + y * spacingY + (Math.random() - 0.5) * 2,
            startZ + z * spacingZ + (Math.random() - 0.5) * 2
          );

          // Assign material: mostly dark graphite, some bone highlights, few amber signals
          const roll = Math.random();
          const mat =
            roll < 0.12
              ? nodeMaterialSignal
              : roll < 0.4
              ? nodeMaterialBone
              : nodeMaterialGraphite;

          const sphere = new THREE.Mesh(nodeGeometry, mat);
          sphere.position.copy(pos);
          neuralGroup.add(sphere);

          nodeSpheres.push(sphere);
          allNodes.push({ pos, layer: layerIdx });
        }
      }
    });

    // 4. Connecting Hairline Wires (Crisp connection lattice)
    const linePositions: number[] = [];
    const synapses: { start: THREE.Vector3; end: THREE.Vector3 }[] = [];

    for (let i = 0; i < allNodes.length; i++) {
      for (let j = 0; j < allNodes.length; j++) {
        const a = allNodes[i];
        const b = allNodes[j];
        if (b.layer === a.layer + 1) {
          const dist = a.pos.distanceTo(b.pos);
          if (dist < 64 || Math.random() < 0.2) {
            linePositions.push(a.pos.x, a.pos.y, a.pos.z, b.pos.x, b.pos.y, b.pos.z);
            synapses.push({ start: a.pos, end: b.pos });
          }
        }
      }
    }

    const linesGeometry = new THREE.BufferGeometry();
    linesGeometry.setAttribute("position", new THREE.Float32BufferAttribute(linePositions, 3));

    const linesMaterial = new THREE.LineBasicMaterial({
      color: 0x111215,
      transparent: true,
      opacity: 0.11,
    });

    const linesMesh = new THREE.LineSegments(linesGeometry, linesMaterial);
    neuralGroup.add(linesMesh);

    // 5. Signal Pulses in Swiss Vermilion (#D9381E)
    const pulseCount = 36;
    const pulseSpheres: { mesh: THREE.Mesh; synapseIdx: number; progress: number; speed: number }[] = [];
    const pulseGeometry = new THREE.SphereGeometry(0.9, 10, 10);
    const pulseMaterial = new THREE.MeshBasicMaterial({
      color: 0xd9381e,
      transparent: true,
      opacity: 0.85,
    });

    for (let p = 0; p < pulseCount; p++) {
      const pMesh = new THREE.Mesh(pulseGeometry, pulseMaterial);
      neuralGroup.add(pMesh);
      pulseSpheres.push({
        mesh: pMesh,
        synapseIdx: Math.floor(Math.random() * synapses.length),
        progress: Math.random(),
        speed: 0.005 + Math.random() * 0.01,
      });
    }

    // 6. Interactive Cursor Parallax
    let mouseX = 0;
    let mouseY = 0;
    let targetRotY = 0;
    let targetRotX = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const normX = (e.clientX - rect.left) / rect.width - 0.5;
      const normY = (e.clientY - rect.top) / rect.height - 0.5;
      mouseX = normX;
      mouseY = normY;
      targetRotY = normX * 0.22;
      targetRotX = -normY * 0.18;
    };

    window.addEventListener("mousemove", handleMouseMove);

    // 7. Intersection Observer: Pause rendering when offscreen
    let isVisible = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    // 8. Responsive Resize
    const handleResize = () => {
      if (!container) return;
      width = container.clientWidth;
      height = container.clientHeight;
      const currentAspect = width / height;
      camera.aspect = currentAspect;
      camera.position.z = getTargetZ(currentAspect);
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener("resize", handleResize);

    // 9. Animation Loop (Frame-Capped & Paused when Offscreen)
    let animId: number;
    let lastTime = 0;
    const targetFps = 60;
    const interval = 1000 / targetFps;

    const animate = (currentTime: number) => {
      animId = requestAnimationFrame(animate);

      if (!isVisible) return;

      const elapsed = currentTime - lastTime;
      if (elapsed < interval) return;
      lastTime = currentTime - (elapsed % interval);

      if (!prefersReducedMotion) {
        neuralGroup.rotation.y += (targetRotY - neuralGroup.rotation.y) * 0.04 + 0.0006;
        neuralGroup.rotation.x += (targetRotX - neuralGroup.rotation.x) * 0.04;

        pulseSpheres.forEach((pulse) => {
          pulse.progress += pulse.speed;
          if (pulse.progress >= 1) {
            pulse.progress = 0;
            pulse.synapseIdx = Math.floor(Math.random() * synapses.length);
          }
          const syn = synapses[pulse.synapseIdx];
          if (syn) {
            pulse.mesh.position.lerpVectors(syn.start, syn.end, pulse.progress);
          }
        });
      }

      renderer.render(scene, camera);
    };

    animId = requestAnimationFrame(animate);

    return () => {
      observer.disconnect();
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animId);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div className="relative w-full h-full min-h-[380px] sm:min-h-[420px] lg:min-h-[480px] flex items-center justify-center overflow-hidden">
      {/* 3D WebGL Canvas */}
      <div ref={mountRef} className="w-full h-full cursor-crosshair" />

      {/* Subtle floating telemetry pill */}
      <div className="absolute bottom-2 right-2 px-3 py-1 bg-[var(--bg-raised-1)]/80 border border-[var(--rule-subtle)] backdrop-blur-sm flex items-center gap-2.5 z-20 font-mono text-[10px] text-[var(--text-secondary)]">
        <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
        <span className="text-[var(--text-muted)]">TOPOLOGY:</span>
        <span className="text-[var(--text-primary)] font-mono tabular-nums">4-STAGE TENSOR MESH</span>
      </div>
    </div>
  );
}