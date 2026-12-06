"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

interface NetcradHeroSceneProps {
  reducedMotion?: boolean;
}

interface PacketNode {
  curve: THREE.CatmullRomCurve3;
  speed: number;
  offset: number;
}

export function NetcradHeroScene({ reducedMotion = false }: NetcradHeroSceneProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 1200;
    const height = container.clientHeight || 720;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000000);
    scene.fog = new THREE.FogExp2(0x000000, 0.042);

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 120);
    // Asymmetric lower-right hero framing matching CyberSafePoint composition
    const baseCamPos = new THREE.Vector3(-9.5, 9.2, 14.5);
    const lookTarget = new THREE.Vector3(1.8, -0.4, 0.2);
    camera.position.copy(baseCamPos);
    camera.lookAt(lookTarget);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    container.appendChild(renderer.domElement);

    const disposables: Array<{ dispose: () => void }> = [];
    const track = <T extends { dispose: () => void }>(item: T): T => {
      disposables.push(item);
      return item;
    };

    // Studio & crimson/orange rim lighting for matte obsidian blocks
    const ambient = new THREE.AmbientLight(0x1e222d, 1.4);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xe5eaf4, 2.2);
    keyLight.position.set(-10, 18, 12);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xffffff, 1.3);
    rimLight.position.set(14, 10, -8);
    scene.add(rimLight);

    const coreOrangeLight = new THREE.PointLight(0xff4d1c, 28, 22, 1.5);
    coreOrangeLight.position.set(3.2, 2.3, 0.6);
    scene.add(coreOrangeLight);

    const coreRedLight = new THREE.PointLight(0xd91c1c, 22, 18, 1.6);
    coreRedLight.position.set(5.4, 1.4, -1.6);
    scene.add(coreRedLight);

    const rootGroup = new THREE.Group();
    // Shift landscape down and right so upper-left stays clean pure black behind headline
    rootGroup.position.set(1.6, -2.0, 0.0);
    scene.add(rootGroup);

    // Subtle ground grid
    const gridHelper = new THREE.GridHelper(38, 38, 0x262936, 0x11131a);
    gridHelper.position.y = -0.02;
    rootGroup.add(gridHelper);

    // Server / architectural matte block matrix
    const darkBlockMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x1b1e26,
        metalness: 0.72,
        roughness: 0.36,
      })
    );
    const midBlockMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x2a2f3a,
        metalness: 0.78,
        roughness: 0.28,
      })
    );
    const brightEdgeMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x4b5263,
        metalness: 0.85,
        roughness: 0.22,
      })
    );
    const unitBoxGeo = track(new THREE.BoxGeometry(1, 1, 1));

    // Deterministic pseudo-random helper
    const hash2d = (x: number, z: number) => {
      const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453123;
      return s - Math.floor(s);
    };

    const instancedDark: THREE.Matrix4[] = [];
    const instancedMid: THREE.Matrix4[] = [];
    const instancedBright: THREE.Matrix4[] = [];
    const dummy = new THREE.Object3D();

    const vulnMarkers: THREE.Mesh[] = [];
    const vulnRingGeo = track(new THREE.BoxGeometry(0.42, 0.08, 0.42));
    const vulnMat = track(
      new THREE.MeshBasicMaterial({
        color: 0xff5e1a,
        transparent: true,
        opacity: 0.92,
      })
    );

    for (let gx = -12; gx <= 12; gx++) {
      for (let gz = -10; gz <= 10; gz++) {
        // Leave clear recessed plaza around the hero glass monolith
        const inCoreFootprint = gx >= 1 && gx <= 6 && gz >= -3 && gz <= 2;
        if (inCoreFootprint) continue;

        const r = hash2d(gx, gz);
        if (r < 0.14) continue;

        const distFromCore = Math.hypot(gx - 3.5, gz + 0.5);
        const densityBoost = Math.max(0.25, 1.35 - distFromCore * 0.065);
        const scaleX = 0.72 + hash2d(gx + 11, gz) * 0.65;
        const scaleZ = 0.72 + hash2d(gx, gz + 17) * 0.65;
        const blockH = (0.35 + Math.pow(hash2d(gx + 3, gz + 5), 1.4) * 2.1) * densityBoost;

        dummy.position.set(gx * 1.12, blockH * 0.5, gz * 1.12);
        dummy.scale.set(scaleX, blockH, scaleZ);
        dummy.updateMatrix();

        if (r > 0.88) {
          instancedBright.push(dummy.matrix.clone());
        } else if (r > 0.52) {
          instancedMid.push(dummy.matrix.clone());
        } else {
          instancedDark.push(dummy.matrix.clone());
        }

        // Subtle highlighted vulnerability node caps on select server towers
        if (r > 0.955 && distFromCore < 9.5) {
          const beacon = new THREE.Mesh(vulnRingGeo, vulnMat);
          beacon.position.set(gx * 1.12, blockH + 0.05, gz * 1.12);
          rootGroup.add(beacon);
          vulnMarkers.push(beacon);
        }
      }
    }

    const addInstanced = (matrices: THREE.Matrix4[], mat: THREE.MeshStandardMaterial) => {
      if (matrices.length === 0) return;
      const mesh = new THREE.InstancedMesh(unitBoxGeo, mat, matrices.length);
      matrices.forEach((m, idx) => mesh.setMatrixAt(idx, m));
      mesh.instanceMatrix.needsUpdate = true;
      rootGroup.add(mesh);
    };

    addInstanced(instancedDark, darkBlockMat);
    addInstanced(instancedMid, midBlockMat);
    addInstanced(instancedBright, brightEdgeMat);

    // ── Central Monumental Translucent Glass Audit Core (CyberSafePoint Homage) ──
    const monolithGroup = new THREE.Group();
    monolithGroup.position.set(3.4, 0, -0.4);
    rootGroup.add(monolithGroup);

    // Inner incandescent crimson/orange reactor core
    const innerCoreGeo = track(new THREE.BoxGeometry(3.8, 2.9, 3.8));
    const innerCoreMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0x991108,
        emissive: 0xd9260d,
        emissiveIntensity: 1.5,
        metalness: 0.25,
        roughness: 0.25,
        clearcoat: 1.0,
      })
    );
    const innerCore = new THREE.Mesh(innerCoreGeo, innerCoreMat);
    innerCore.position.y = 1.55;
    monolithGroup.add(innerCore);

    // Outer transmissive ruby/orange architectural glass monolith
    const outerGlassGeo = track(new THREE.BoxGeometry(5.6, 3.8, 5.4));
    const outerGlassMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0xc2180c,
        emissive: 0x5c0602,
        emissiveIntensity: 0.85,
        roughness: 0.14,
        metalness: 0.12,
        transmission: 0.58,
        thickness: 2.2,
        ior: 1.52,
        transparent: true,
        opacity: 0.84,
      })
    );
    const outerGlass = new THREE.Mesh(outerGlassGeo, outerGlassMat);
    outerGlass.position.y = 1.95;
    monolithGroup.add(outerGlass);

    // Metallic titanium structural frame ribs wrapping foreground edge like reference chrome rails
    const railMat = track(
      new THREE.MeshStandardMaterial({
        color: 0xe2e8f0,
        metalness: 0.94,
        roughness: 0.12,
      })
    );
    const frameEdgesGeo = track(new THREE.EdgesGeometry(outerGlassGeo));
    const frameLines = new THREE.LineSegments(
      frameEdgesGeo,
      track(
        new THREE.LineBasicMaterial({
          color: 0xff6b35,
          transparent: true,
          opacity: 0.52,
        })
      )
    );
    frameLines.position.copy(outerGlass.position);
    monolithGroup.add(frameLines);

    // Foreground bright metallic bridge rail (distinctive architectural highlight)
    const railTop = new THREE.Mesh(track(new THREE.BoxGeometry(6.8, 0.09, 0.09)), railMat);
    railTop.position.set(-1.1, 2.35, 3.6);
    monolithGroup.add(railTop);
    const railPostL = new THREE.Mesh(track(new THREE.BoxGeometry(0.09, 2.4, 0.09)), railMat);
    railPostL.position.set(-4.45, 1.15, 3.6);
    monolithGroup.add(railPostL);
    const railPostR = new THREE.Mesh(track(new THREE.BoxGeometry(0.09, 2.4, 0.09)), railMat);
    railPostR.position.set(2.25, 1.15, 3.6);
    monolithGroup.add(railPostR);

    // Sweeping horizontal laser audit scan plane inside core
    const scanBeamGeo = track(new THREE.BoxGeometry(5.85, 0.07, 5.65));
    const scanBeamMat = track(
      new THREE.MeshBasicMaterial({
        color: 0xff8a2b,
        transparent: true,
        opacity: 0.88,
      })
    );
    const scanBeam = new THREE.Mesh(scanBeamGeo, scanBeamMat);
    scanBeam.position.y = 1.8;
    monolithGroup.add(scanBeam);

    // ── Flowing Orange/Red Audit Particle Streams Across Infrastructure ──
    const streamCurves: THREE.CatmullRomCurve3[] = [
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-12, 1.35, 5.2),
        new THREE.Vector3(-5.5, 1.75, 3.8),
        new THREE.Vector3(0.4, 2.05, 1.8),
        new THREE.Vector3(5.8, 2.15, -0.4),
        new THREE.Vector3(12.5, 2.45, -2.8),
      ]),
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-11.5, 1.05, 7.6),
        new THREE.Vector3(-4.2, 1.45, 5.2),
        new THREE.Vector3(2.8, 1.65, 2.4),
        new THREE.Vector3(8.5, 1.85, -1.2),
        new THREE.Vector3(13.5, 2.1, -4.6),
      ]),
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(11.8, 2.2, 4.6),
        new THREE.Vector3(6.8, 1.9, 1.2),
        new THREE.Vector3(2.2, 1.5, -1.4),
        new THREE.Vector3(-3.8, 1.3, -4.2),
        new THREE.Vector3(-10.5, 1.1, -6.8),
      ]),
    ];

    // Glowing optical connection trace lines
    const streamLineMat = track(
      new THREE.LineBasicMaterial({
        color: 0xf47721,
        transparent: true,
        opacity: 0.28,
      })
    );
    streamCurves.forEach((curve) => {
      const pts = curve.getPoints(80);
      const geo = track(new THREE.BufferGeometry().setFromPoints(pts));
      rootGroup.add(new THREE.Line(geo, streamLineMat));
    });

    // Dense glowing orange/red streaming data particles (reminiscent of reference particle ribbons)
    const particleCount = 640;
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);
    const particleMeta: Array<PacketNode & { jitterY: number; jitterZ: number }> = [];

    const cOrange = new THREE.Color(0xff6b1a);
    const cRed = new THREE.Color(0xff2a1a);
    const cAmber = new THREE.Color(0xffaa44);

    for (let i = 0; i < particleCount; i++) {
      const curve = streamCurves[i % streamCurves.length];
      const offset = (i / particleCount + hash2d(i, 9) * 0.08) % 1;
      const speed = 0.055 + hash2d(i, 3) * 0.055;
      const jitterY = (hash2d(i, 19) - 0.5) * 0.55;
      const jitterZ = (hash2d(i, 23) - 0.5) * 0.72;
      particleMeta.push({ curve, speed, offset, jitterY, jitterZ });

      const pt = curve.getPointAt(offset);
      particlePositions[i * 3] = pt.x;
      particlePositions[i * 3 + 1] = pt.y + jitterY;
      particlePositions[i * 3 + 2] = pt.z + jitterZ;

      const mix = hash2d(i, 41);
      const col = mix > 0.68 ? cAmber : mix > 0.32 ? cOrange : cRed;
      particleColors[i * 3] = col.r;
      particleColors[i * 3 + 1] = col.g;
      particleColors[i * 3 + 2] = col.b;
    }

    const particlesGeo = track(new THREE.BufferGeometry());
    particlesGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(particlePositions, 3)
    );
    particlesGeo.setAttribute(
      "color",
      new THREE.BufferAttribute(particleColors, 3)
    );
    const particlesMat = track(
      new THREE.PointsMaterial({
        size: 0.145,
        vertexColors: true,
        transparent: true,
        opacity: 0.94,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    const particleCloud = new THREE.Points(particlesGeo, particlesMat);
    rootGroup.add(particleCloud);

    // Pointer parallax state
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handlePointerMove = (e: PointerEvent) => {
      if (reducedMotion) return;
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointer.targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    // Pause rendering when scrolled off-screen
    let isInView = true;
    const io = new IntersectionObserver(
      (entries) => {
        isInView = entries.some((entry) => entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    const handleResize = () => {
      if (!container) return;
      const nw = container.clientWidth || 1200;
      const nh = container.clientHeight || 720;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    const ro = new ResizeObserver(handleResize);
    ro.observe(container);

    const clock = new THREE.Clock();
    let rafId = 0;

    // Initial render for static reduced-motion state
    renderer.render(scene, camera);

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (reducedMotion || !isInView) return;

      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;

      // Smooth pointer parallax camera drift
      pointer.x += (pointer.targetX - pointer.x) * 0.05;
      pointer.y += (pointer.targetY - pointer.y) * 0.05;
      camera.position.x = baseCamPos.x + pointer.x * 0.65;
      camera.position.y = baseCamPos.y - pointer.y * 0.42;
      camera.position.z = baseCamPos.z + Math.sin(elapsed * 0.25) * 0.22;
      camera.lookAt(lookTarget);

      // Pulse inner core reactor & vertical laser scanner
      innerCoreMat.emissiveIntensity = 1.25 + Math.sin(elapsed * 2.1) * 0.35;
      coreOrangeLight.intensity = 24 + Math.sin(elapsed * 2.4) * 5.5;
      scanBeam.position.y = 1.95 + Math.sin(elapsed * 1.45) * 1.55;

      // Pulse vulnerability indicators
      const vulnPulse = 0.55 + 0.45 * Math.sin(elapsed * 3.4);
      vulnMat.opacity = vulnPulse;

      // Advance streaming data particles along curves
      const posAttr = particlesGeo.getAttribute("position") as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        const meta = particleMeta[i];
        meta.offset = (meta.offset + dt * meta.speed) % 1;
        const pt = meta.curve.getPointAt(meta.offset);
        const wave = Math.sin(elapsed * 2.2 + i * 0.15) * 0.06;
        arr[i * 3] = pt.x;
        arr[i * 3 + 1] = pt.y + meta.jitterY + wave;
        arr[i * 3 + 2] = pt.z + meta.jitterZ;
      }
      posAttr.needsUpdate = true;

      renderer.render(scene, camera);
    };

    if (!reducedMotion) {
      rafId = requestAnimationFrame(animate);
    }

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      disposables.forEach((item) => item.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [reducedMotion]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="h-full w-full select-none"
    />
  );
}
