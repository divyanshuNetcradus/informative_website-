"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

interface NetcradHeroSceneProps {
  reducedMotion?: boolean;
}

interface HorizontalParticle {
  t: number;
  speed: number;
  streamIndex: number;
  jitterY: number;
  jitterZ: number;
  phase: number;
}

export function NetcradHeroScene({
  reducedMotion = false,
}: NetcradHeroSceneProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 1280;
    const height = container.clientHeight || 760;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000000);
    scene.fog = new THREE.FogExp2(0x000000, 0.046);

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 120);
    // Asymmetric lower-right perspective matching the CyberSafePoint reference
    const baseCamPos = new THREE.Vector3(-10.6, 8.2, 13.8);
    const lookTarget = new THREE.Vector3(2.2, 0.25, -0.2);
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
    renderer.toneMappingExposure = 1.24;
    container.appendChild(renderer.domElement);

    const disposables: Array<{ dispose: () => void }> = [];
    const track = <T extends { dispose: () => void }>(item: T): T => {
      disposables.push(item);
      return item;
    };

    // Cinematic lighting: cool silver key light for matte grey blocks + dynamic red core glow
    const ambient = new THREE.AmbientLight(0x181a20, 1.35);
    scene.add(ambient);

    const silverKeyLight = new THREE.DirectionalLight(0xeef2f7, 2.5);
    silverKeyLight.position.set(-9, 16, 12);
    scene.add(silverKeyLight);

    const backRimLight = new THREE.DirectionalLight(0xffffff, 1.45);
    backRimLight.position.set(12, 11, -10);
    scene.add(backRimLight);

    // Subtle red lights animating reflections across the central cube & surrounding landscape
    const redLightA = new THREE.PointLight(0xff1e0a, 34, 20, 1.45);
    redLightA.position.set(3.2, 3.2, 0.6);
    scene.add(redLightA);

    const redLightB = new THREE.PointLight(0xd91408, 26, 18, 1.5);
    redLightB.position.set(5.4, 2.2, -1.5);
    scene.add(redLightB);

    const redBounceLight = new THREE.PointLight(0xff4218, 18, 16, 1.6);
    redBounceLight.position.set(1.2, 1.4, 2.8);
    scene.add(redBounceLight);

    const root = new THREE.Group();
    // Anchor landscape along the lower and right portions of the viewport
    root.position.set(2.0, -2.15, -0.3);
    scene.add(root);

    // Subtle dark digital grid surrounding the architecture
    const grid = new THREE.GridHelper(44, 44, 0x262a34, 0x0f1117);
    grid.position.y = -0.02;
    root.add(grid);

    // Matte dark grey geometric architectural landscape blocks (Instanced for 60fps)
    const darkBlockMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x16181e,
        metalness: 0.72,
        roughness: 0.34,
      })
    );
    const midBlockMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x282c36,
        metalness: 0.78,
        roughness: 0.28,
      })
    );
    const brightTopMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x565c6b,
        metalness: 0.86,
        roughness: 0.2,
      })
    );
    const boxGeo = track(new THREE.BoxGeometry(1, 1, 1));

    const hash2d = (x: number, z: number) => {
      const v = Math.sin(x * 127.1 + z * 311.7) * 43758.5453123;
      return v - Math.floor(v);
    };

    const darkMats: THREE.Matrix4[] = [];
    const midMats: THREE.Matrix4[] = [];
    const brightMats: THREE.Matrix4[] = [];
    const dummy = new THREE.Object3D();

    for (let gx = -15; gx <= 14; gx++) {
      for (let gz = -11; gz <= 11; gz++) {
        // Reserve clear central footprint for the monumental crimson glass cube
        const insideMonolith = gx >= 1 && gx <= 6 && gz >= -3 && gz <= 2;
        if (insideMonolith) continue;

        const r = hash2d(gx, gz);
        if (r < 0.1) continue;

        const dist = Math.hypot(gx - 3.5, gz + 0.5);
        const falloff = Math.max(0.22, 1.38 - dist * 0.055);
        const sx = 0.74 + hash2d(gx + 5, gz) * 0.62;
        const sz = 0.74 + hash2d(gx, gz + 9) * 0.62;
        const h = (0.38 + Math.pow(hash2d(gx + 2, gz + 7), 1.35) * 2.15) * falloff;

        dummy.position.set(gx * 1.12, h * 0.5, gz * 1.12);
        dummy.scale.set(sx, h, sz);
        dummy.updateMatrix();

        // Catch brighter metallic silver tones in foreground-left near the chrome rail
        const inForegroundHighlightZone = gx >= -4 && gx <= 2 && gz >= 2 && gz <= 6;
        if (inForegroundHighlightZone && r > 0.62) {
          brightMats.push(dummy.matrix.clone());
        } else if (r > 0.86) {
          brightMats.push(dummy.matrix.clone());
        } else if (r > 0.48) {
          midMats.push(dummy.matrix.clone());
        } else {
          darkMats.push(dummy.matrix.clone());
        }
      }
    }

    const pushInstanced = (list: THREE.Matrix4[], mat: THREE.MeshStandardMaterial) => {
      if (!list.length) return;
      const inst = new THREE.InstancedMesh(boxGeo, mat, list.length);
      list.forEach((m, i) => inst.setMatrixAt(i, m));
      inst.instanceMatrix.needsUpdate = true;
      root.add(inst);
    };

    pushInstanced(darkMats, darkBlockMat);
    pushInstanced(midMats, midBlockMat);
    pushInstanced(brightMats, brightTopMat);

    // ── Monumental Central Dark-Crimson Glossy Structure (Reference Focal Cube) ──
    const monolithGroup = new THREE.Group();
    monolithGroup.position.set(3.5, 0, -0.45);
    root.add(monolithGroup);

    // Stepped internal geometric chamber producing rich deep internal red reflections
    const innerChamberGeo = track(new THREE.BoxGeometry(4.1, 2.95, 4.1));
    const innerChamberMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x3b0303,
        emissive: 0xa80d07,
        emissiveIntensity: 1.25,
        metalness: 0.45,
        roughness: 0.22,
      })
    );
    const innerChamber = new THREE.Mesh(innerChamberGeo, innerChamberMat);
    innerChamber.position.y = 1.5;
    monolithGroup.add(innerChamber);

    // Glossy outer ruby-obsidian cube housing with clearcoat reflections
    const outerCubeGeo = track(new THREE.BoxGeometry(5.95, 3.85, 5.75));
    const outerCubeMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0x5c0505,
        emissive: 0x260202,
        emissiveIntensity: 0.75,
        metalness: 0.25,
        roughness: 0.08,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
        transmission: 0.56,
        thickness: 2.0,
        ior: 1.5,
        transparent: true,
        opacity: 0.84,
      })
    );
    const outerCube = new THREE.Mesh(outerCubeGeo, outerCubeMat);
    outerCube.position.y = 1.96;
    monolithGroup.add(outerCube);

    // Crisp subtle crimson-highlighted edges on the central cube
    const cubeEdges = new THREE.LineSegments(
      track(new THREE.EdgesGeometry(outerCubeGeo)),
      track(
        new THREE.LineBasicMaterial({
          color: 0xff3b1f,
          transparent: true,
          opacity: 0.45,
        })
      )
    );
    cubeEdges.position.copy(outerCube.position);
    monolithGroup.add(cubeEdges);

    // Floating red light reflection patches shimmering gently across top face
    const shimmerGroup = new THREE.Group();
    shimmerGroup.position.set(0, 3.9, 0);
    monolithGroup.add(shimmerGroup);

    const shimmerGeo = track(new THREE.PlaneGeometry(1.15, 0.72));
    const shimmerMat = track(
      new THREE.MeshBasicMaterial({
        color: 0xff2a14,
        transparent: true,
        opacity: 0.34,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );

    const shimmers: Array<{ mesh: THREE.Mesh; baseX: number; baseZ: number; speed: number }> = [];
    const shimmerCoords: Array<[number, number, number]> = [
      [-1.4, -1.2, 0.7],
      [0.6, -1.6, 0.9],
      [-0.8, 0.8, 0.55],
      [1.5, 0.7, 0.8],
      [0.1, -0.2, 0.65],
    ];
    shimmerCoords.forEach(([sx, sz, spd]) => {
      const m = new THREE.Mesh(shimmerGeo, shimmerMat);
      m.rotation.x = -Math.PI / 2;
      m.position.set(sx, 0, sz);
      shimmerGroup.add(m);
      shimmers.push({ mesh: m, baseX: sx, baseZ: sz, speed: spd });
    });

    // Bright specular metallic perimeter frame rail in foreground-left of cube
    const chromeMat = track(
      new THREE.MeshStandardMaterial({
        color: 0xf1f5f9,
        metalness: 0.96,
        roughness: 0.08,
      })
    );
    const railTop = new THREE.Mesh(track(new THREE.BoxGeometry(7.1, 0.085, 0.085)), chromeMat);
    railTop.position.set(-1.3, 2.38, 3.65);
    monolithGroup.add(railTop);

    const railLegLeft = new THREE.Mesh(track(new THREE.BoxGeometry(0.085, 2.42, 0.085)), chromeMat);
    railLegLeft.position.set(-4.8, 1.18, 3.65);
    monolithGroup.add(railLegLeft);

    const railLegRight = new THREE.Mesh(track(new THREE.BoxGeometry(0.085, 2.42, 0.085)), chromeMat);
    railLegRight.position.set(2.2, 1.18, 3.65);
    monolithGroup.add(railLegRight);

    // Secondary thin perpendicular rail receding right side
    const railSide = new THREE.Mesh(track(new THREE.BoxGeometry(0.06, 0.06, 6.2)), chromeMat);
    railSide.position.set(2.2, 2.38, 0.58);
    monolithGroup.add(railSide);

    // ── Horizontal Red-Orange Digital Particle Streams ──
    const streamCurves: THREE.CatmullRomCurve3[] = [
      // Main foreground horizontal band passing across dark blocks & front of cube
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-15, 1.45, 5.4),
        new THREE.Vector3(-7, 1.72, 4.1),
        new THREE.Vector3(0, 1.98, 2.2),
        new THREE.Vector3(6.5, 2.15, 0.1),
        new THREE.Vector3(14.5, 2.4, -2.5),
      ]),
      // Mid-depth ribbon cutting directly through the crimson glass monolith
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-14, 1.15, 3.1),
        new THREE.Vector3(-5.5, 1.48, 1.6),
        new THREE.Vector3(2.5, 1.82, -0.3),
        new THREE.Vector3(8.5, 2.02, -2.1),
        new THREE.Vector3(15.5, 2.28, -4.4),
      ]),
      // Far-right trailing horizon ribbon
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-13, 1.1, 8.2),
        new THREE.Vector3(-4, 1.38, 6.1),
        new THREE.Vector3(3.5, 1.68, 3.4),
        new THREE.Vector3(10.5, 1.92, 0.2),
        new THREE.Vector3(16, 2.1, -2.2),
      ]),
    ];

    const particleCount = 860;
    const pPos = new Float32Array(particleCount * 3);
    const pCol = new Float32Array(particleCount * 3);
    const pMeta: HorizontalParticle[] = [];

    const colBrightOrange = new THREE.Color(0xff6b2b);
    const colRedOrange = new THREE.Color(0xff3814);
    const colEmber = new THREE.Color(0xff8e42);

    for (let i = 0; i < particleCount; i++) {
      const streamIndex = i % streamCurves.length;
      const t = (i / particleCount + hash2d(i, 13) * 0.09) % 1;
      const speed = 0.045 + hash2d(i, 7) * 0.045;
      const jitterY = (hash2d(i, 29) - 0.5) * 0.55;
      const jitterZ = (hash2d(i, 37) - 0.5) * 0.78;
      const phase = hash2d(i, 53) * Math.PI * 2;
      pMeta.push({ t, speed, streamIndex, jitterY, jitterZ, phase });

      const pt = streamCurves[streamIndex].getPointAt(t);
      pPos[i * 3] = pt.x;
      pPos[i * 3 + 1] = pt.y + jitterY;
      pPos[i * 3 + 2] = pt.z + jitterZ;

      const mix = hash2d(i, 61);
      const col = mix > 0.7 ? colEmber : mix > 0.3 ? colBrightOrange : colRedOrange;
      pCol[i * 3] = col.r;
      pCol[i * 3 + 1] = col.g;
      pCol[i * 3 + 2] = col.b;
    }

    const pGeo = track(new THREE.BufferGeometry());
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
    pGeo.setAttribute("color", new THREE.BufferAttribute(pCol, 3));

    const pMat = track(
      new THREE.PointsMaterial({
        size: 0.135,
        vertexColors: true,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    const particlePoints = new THREE.Points(pGeo, pMat);
    root.add(particlePoints);

    // Subtle pointer parallax
    const ptr = { x: 0, y: 0, tx: 0, ty: 0 };
    const handlePointerMove = (e: PointerEvent) => {
      if (reducedMotion) return;
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      ptr.tx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      ptr.ty = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    let isInView = true;
    const io = new IntersectionObserver(
      (entries) => {
        isInView = entries.some((entry) => entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    const ro = new ResizeObserver(() => {
      const nw = container.clientWidth || 1280;
      const nh = container.clientHeight || 760;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    });
    ro.observe(container);

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    // Render initial static frame immediately (covers reduced-motion users cleanly)
    renderer.render(scene, camera);

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      if (reducedMotion || !isInView) {
        lastTime = now;
        return;
      }

      const dt = Math.min(Math.max(0, (now - lastTime) / 1000), 0.05);
      lastTime = now;
      elapsed += dt;

      // Gentle cinematic camera drift + subtle pointer parallax
      ptr.x += (ptr.tx - ptr.x) * 0.045;
      ptr.y += (ptr.ty - ptr.y) * 0.045;

      camera.position.x = baseCamPos.x + Math.sin(elapsed * 0.22) * 0.28 + ptr.x * 0.55;
      camera.position.y = baseCamPos.y + Math.cos(elapsed * 0.18) * 0.14 - ptr.y * 0.35;
      camera.position.z = baseCamPos.z + Math.sin(elapsed * 0.2) * 0.22;
      camera.lookAt(lookTarget);

      // Subtle movement of red light reflections across central structure
      redLightA.position.x = 3.2 + Math.sin(elapsed * 0.65) * 1.1;
      redLightA.position.z = 0.6 + Math.cos(elapsed * 0.55) * 0.9;
      redLightB.intensity = 24 + Math.sin(elapsed * 1.3) * 5;
      innerChamberMat.emissiveIntensity = 1.1 + Math.sin(elapsed * 1.4) * 0.25;

      shimmers.forEach((s) => {
        s.mesh.position.x = s.baseX + Math.sin(elapsed * s.speed) * 0.45;
        s.mesh.position.z = s.baseZ + Math.cos(elapsed * s.speed * 0.85) * 0.35;
      });

      // Continuous horizontal flow of glowing red-orange digital particles
      const posAttr = pGeo.getAttribute("position") as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        const meta = pMeta[i];
        meta.t = (meta.t + dt * meta.speed) % 1;
        const pt = streamCurves[meta.streamIndex].getPointAt(meta.t);
        const ripple = Math.sin(elapsed * 2.1 + meta.phase) * 0.055;
        arr[i * 3] = pt.x;
        arr[i * 3 + 1] = pt.y + meta.jitterY + ripple;
        arr[i * 3 + 2] = pt.z + meta.jitterZ;
      }
      posAttr.needsUpdate = true;

      renderer.render(scene, camera);
    };

    if (!reducedMotion) {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      disposables.forEach((d) => d.dispose());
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
