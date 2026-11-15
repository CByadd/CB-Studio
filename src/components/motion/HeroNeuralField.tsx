"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export default function HeroNeuralField() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [activeMetrics, setActiveMetrics] = useState({
    activeWeights: "405B Parameters",
    attentionHeads: "128 Heads",
    vramUsed: "82.4 GB / H100",
    inferenceLatency: "18.4 ms",
  });

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let width = container.clientWidth;
    let height = container.clientHeight;

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050508, 0.0018);

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
    camera.position.set(0, 0, 180);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    // 2. Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const pointLightViolet = new THREE.PointLight(0x8b5cf6, 40, 250);
    pointLightViolet.position.set(-60, 40, 60);
    scene.add(pointLightViolet);

    const pointLightCyan = new THREE.PointLight(0x06b6d4, 40, 250);
    pointLightCyan.position.set(60, -40, 60);
    scene.add(pointLightCyan);

    // 3. Build Neural Network Architecture (4 Layers)
    const neuralGroup = new THREE.Group();
    scene.add(neuralGroup);

    interface NodeData {
      pos: THREE.Vector3;
      layer: number;
      index: number;
    }

    const layerX = [-80, -25, 30, 85];
    const layerConfigs = [
      { countY: 5, countZ: 3, label: "Input Embeddings" },
      { countY: 7, countZ: 4, label: "Multi-Head Attention" },
      { countY: 8, countZ: 4, label: "Feed-Forward Swarm" },
      { countY: 4, countZ: 2, label: "Verified Projection" },
    ];

    const allNodes: NodeData[] = [];
    const nodeSpheres: THREE.Mesh[] = [];

    // Shared Geometries & Materials
    const nodeGeometry = new THREE.SphereGeometry(1.4, 16, 16);
    const nodeMaterialViolet = new THREE.MeshStandardMaterial({
      color: 0x8b5cf6,
      emissive: 0x7c3aed,
      emissiveIntensity: 0.8,
      roughness: 0.2,
      metalness: 0.8,
    });
    const nodeMaterialCyan = new THREE.MeshStandardMaterial({
      color: 0x06b6d4,
      emissive: 0x0891b2,
      emissiveIntensity: 0.8,
      roughness: 0.2,
      metalness: 0.8,
    });
    const nodeMaterialCore = new THREE.MeshStandardMaterial({
      color: 0xf1f1f5,
      emissive: 0xffffff,
      emissiveIntensity: 0.6,
      roughness: 0.1,
      metalness: 0.9,
    });

    layerConfigs.forEach((cfg, layerIdx) => {
      const lx = layerX[layerIdx];
      const spacingY = 14;
      const spacingZ = 16;
      const startY = -((cfg.countY - 1) * spacingY) / 2;
      const startZ = -((cfg.countZ - 1) * spacingZ) / 2;

      for (let y = 0; y < cfg.countY; y++) {
        for (let z = 0; z < cfg.countZ; z++) {
          const py = startY + y * spacingY + (Math.random() - 0.5) * 2;
          const pz = startZ + z * spacingZ + (Math.random() - 0.5) * 2;
          const pos = new THREE.Vector3(lx, py, pz);

          const mat =
            layerIdx === 0
              ? nodeMaterialViolet
              : layerIdx === 1
              ? (y + z) % 2 === 0
                ? nodeMaterialViolet
                : nodeMaterialCyan
              : layerIdx === 2
              ? nodeMaterialCyan
              : nodeMaterialCore;

          const sphere = new THREE.Mesh(nodeGeometry, mat);
          sphere.position.copy(pos);
          neuralGroup.add(sphere);

          nodeSpheres.push(sphere);
          allNodes.push({ pos, layer: layerIdx, index: allNodes.length });
        }
      }
    });

    // 4. Create Synaptic Connections Between Adjacent Layers
    const linePositions: number[] = [];
    const lineColors: number[] = [];
    const colorViolet = new THREE.Color(0x8b5cf6);
    const colorCyan = new THREE.Color(0x06b6d4);

    interface Synapse {
      start: THREE.Vector3;
      end: THREE.Vector3;
    }
    const synapses: Synapse[] = [];

    for (let i = 0; i < allNodes.length; i++) {
      for (let j = 0; j < allNodes.length; j++) {
        const nodeA = allNodes[i];
        const nodeB = allNodes[j];
        if (nodeB.layer === nodeA.layer + 1) {
          const dist = nodeA.pos.distanceTo(nodeB.pos);
          // Connect to close nodes in next layer
          if (dist < 42 || Math.random() < 0.18) {
            linePositions.push(
              nodeA.pos.x,
              nodeA.pos.y,
              nodeA.pos.z,
              nodeB.pos.x,
              nodeB.pos.y,
              nodeB.pos.z
            );

            const c = nodeA.layer === 0 ? colorViolet : colorCyan;
            lineColors.push(c.r, c.g, c.b, c.r, c.g, c.b);
            synapses.push({ start: nodeA.pos, end: nodeB.pos });
          }
        }
      }
    }

    const linesGeometry = new THREE.BufferGeometry();
    linesGeometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(linePositions, 3)
    );
    linesGeometry.setAttribute(
      "color",
      new THREE.Float32BufferAttribute(lineColors, 3)
    );

    const linesMaterial = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.22,
      blending: THREE.AdditiveBlending,
    });

    const linesMesh = new THREE.LineSegments(linesGeometry, linesMaterial);
    neuralGroup.add(linesMesh);

    // 5. Active Signal Pulses Traveling Along Synapses
    const pulseCount = 36;
    const pulseSpheres: { mesh: THREE.Mesh; synapseIdx: number; progress: number; speed: number }[] = [];
    const pulseGeometry = new THREE.SphereGeometry(0.8, 8, 8);
    const pulseMaterial = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
    });

    for (let p = 0; p < pulseCount; p++) {
      const pMesh = new THREE.Mesh(pulseGeometry, pulseMaterial);
      neuralGroup.add(pMesh);
      pulseSpheres.push({
        mesh: pMesh,
        synapseIdx: Math.floor(Math.random() * synapses.length),
        progress: Math.random(),
        speed: 0.008 + Math.random() * 0.014,
      });
    }

    // 6. Ambient Floating Token Particle Field
    const particleCount = 200;
    const particleGeometry = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);

    for (let k = 0; k < particleCount * 3; k += 3) {
      particlePositions[k] = (Math.random() - 0.5) * 260;
      particlePositions[k + 1] = (Math.random() - 0.5) * 160;
      particlePositions[k + 2] = (Math.random() - 0.5) * 160;
    }

    particleGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(particlePositions, 3)
    );

    const particleMaterial = new THREE.PointsMaterial({
      color: 0x8b5cf6,
      size: 1.2,
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending,
    });

    const particleField = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particleField);

    // 7. Mouse & Interactive Movement
    let mouseX = 0;
    let mouseY = 0;
    let targetRotY = 0;
    let targetRotX = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = (e.clientX - rect.left) / width - 0.5;
      const y = (e.clientY - rect.top) / height - 0.5;
      targetRotY = x * 0.6;
      targetRotX = -y * 0.4;
    };

    window.addEventListener("mousemove", handleMouseMove);

    // 8. Resize Handler
    const handleResize = () => {
      if (!container) return;
      width = container.clientWidth;
      height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener("resize", handleResize);

    // 9. Animation Loop
    let clock = new THREE.Clock();
    let animId: number;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      const time = clock.getElapsedTime();

      // Smooth camera / group rotation with mouse tracking
      neuralGroup.rotation.y += (targetRotY - neuralGroup.rotation.y) * 0.05 + 0.001;
      neuralGroup.rotation.x += (targetRotX - neuralGroup.rotation.x) * 0.05;

      // Ambient particle slow drift
      particleField.rotation.y = time * 0.02;

      // Update Synaptic Signal Pulses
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

      // Subtle breathing pulse on attention nodes
      nodeSpheres.forEach((sphere, sIdx) => {
        const scale = 1 + Math.sin(time * 3 + sIdx * 0.4) * 0.12;
        sphere.scale.set(scale, scale, scale);
      });

      renderer.render(scene, camera);
    };

    animate();

    // 10. Clean up
    return () => {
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
    <div className="relative w-full h-full min-h-[460px] md:min-h-[580px] flex items-center justify-center overflow-hidden bg-[#07070b]/60 border border-white/10">
      {/* Background ambient radial gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(139,92,246,0.12)_0,transparent_60%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_60%,rgba(6,182,212,0.10)_0,transparent_60%)] pointer-events-none" />

      {/* Top HUD Telemetry */}
      <div className="absolute top-0 left-0 right-0 p-3.5 bg-[#0a0a10]/80 backdrop-blur-md border-b border-white/10 flex items-center justify-between z-20 font-mono text-[10px] text-[#9494A8]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#06B6D4] animate-pulse" />
          <span className="text-[#F1F1F5] font-bold">NEURAL_TOPOLOGY // TRANSFORMER_3D</span>
        </div>
        <div className="hidden sm:flex items-center gap-4 text-[#9494A8]">
          <span>ATTN_HEADS: 128</span>
          <span className="text-white/20">|</span>
          <span className="text-[#8B5CF6]">FP8 KV-CACHE ACTIVE</span>
        </div>
      </div>

      {/* Layer Annotations overlay along the X axis */}
      <div className="absolute bottom-12 left-6 right-6 z-20 hidden md:grid grid-cols-4 gap-2 font-mono text-[9px] pointer-events-none">
        <div className="p-2 bg-[#09090e]/70 border border-white/10 text-center">
          <span className="text-[#8B5CF6] block font-bold">L1 // EMBEDDINGS</span>
          <span className="text-[#9494A8]">Dense Multi-Vector</span>
        </div>
        <div className="p-2 bg-[#09090e]/70 border border-white/10 text-center">
          <span className="text-[#8B5CF6] block font-bold">L2 // SELF-ATTENTION</span>
          <span className="text-[#9494A8]">FlashAttention-3</span>
        </div>
        <div className="p-2 bg-[#09090e]/70 border border-white/10 text-center">
          <span className="text-[#06B6D4] block font-bold">L3 // FFN SWARM</span>
          <span className="text-[#9494A8]">Distributed MoE</span>
        </div>
        <div className="p-2 bg-[#09090e]/70 border border-white/10 text-center">
          <span className="text-white block font-bold">L4 // PROJECTION</span>
          <span className="text-[#9494A8]">Grammar Schema</span>
        </div>
      </div>

      {/* 3D WebGL Canvas Mount */}
      <div ref={mountRef} className="w-full h-full cursor-crosshair" />

      {/* Bottom Status Bar */}
      <div className="absolute bottom-0 left-0 right-0 p-3 bg-[#0a0a10]/80 border-t border-white/10 flex items-center justify-between z-20 font-mono text-[10px] text-[#9494A8]">
        <div className="flex items-center gap-3">
          <span className="text-[#8B5CF6]">CLUSTER: NVIDIA H100 SXM5</span>
          <span className="text-white/20">/</span>
          <span>LATENCY: 18.4ms</span>
        </div>
        <span className="text-[#06B6D4]">CURSOR PARALLAX ACTIVE</span>
      </div>
    </div>
  );
}
