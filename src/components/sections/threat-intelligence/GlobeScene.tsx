"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import {
  NETCRADUS_OFFICES,
  OFFICE_LIST,
  ILLUSTRATIVE_THREAT_ORIGINS,
  createEarthTextures,
  createCountryBorderGeometry,
  buildGreatCircleCurve,
  latLonToVec3,
  slerpUnitVec3,
  evaluateGlobeCamera,
  clamp01,
  lerp,
} from "./cartography";

interface GlobeSceneProps {
  progressRef: React.MutableRefObject<number>;
  isInViewRef: React.MutableRefObject<boolean>;
  reducedMotion?: boolean;
  staticProgress?: number;
}

/**
 * Builds a sleek, recognizable 3D executive swept-wing aircraft aligned along +Z (nose forward),
 * +Y (dorsal vertical fin up), and +X/-X (wingspan).
 */
function createAircraftModel(): THREE.Group {
  const aircraft = new THREE.Group();

  const bodyMat = new THREE.MeshStandardMaterial({
    color: 0xfaf7f0,
    metalness: 0.3,
    roughness: 0.28,
    transparent: true,
    opacity: 1,
  });

  const trimMat = new THREE.MeshStandardMaterial({
    color: 0x171717,
    metalness: 0.45,
    roughness: 0.35,
    transparent: true,
    opacity: 1,
  });

  const accentMat = new THREE.MeshStandardMaterial({
    color: 0xf47721,
    emissive: new THREE.Color(0xf47721),
    emissiveIntensity: 0.65,
    roughness: 0.3,
    transparent: true,
    opacity: 1,
  });

  // Main cylindrical fuselage along Z
  const fuselageGeo = new THREE.CylinderGeometry(0.11, 0.09, 1.15, 16);
  fuselageGeo.rotateX(Math.PI / 2);
  const fuselage = new THREE.Mesh(fuselageGeo, bodyMat);
  aircraft.add(fuselage);

  // Tapered nose cone (+Z)
  const noseGeo = new THREE.ConeGeometry(0.11, 0.42, 16);
  noseGeo.rotateX(Math.PI / 2);
  noseGeo.translate(0, 0, 0.785);
  const nose = new THREE.Mesh(noseGeo, bodyMat);
  aircraft.add(nose);

  // Dark cockpit canopy strip
  const canopyGeo = new THREE.SphereGeometry(0.085, 12, 10);
  canopyGeo.scale(0.82, 0.65, 1.55);
  canopyGeo.translate(0, 0.065, 0.52);
  const canopy = new THREE.Mesh(canopyGeo, trimMat);
  aircraft.add(canopy);

  // Tapered aft tailcone (-Z)
  const tailConeGeo = new THREE.ConeGeometry(0.09, 0.34, 14);
  tailConeGeo.rotateX(-Math.PI / 2);
  tailConeGeo.translate(0, 0.01, -0.745);
  const tailCone = new THREE.Mesh(tailConeGeo, bodyMat);
  aircraft.add(tailCone);

  // Swept-back main wings (symmetric pair)
  const wingShape = new THREE.Shape();
  wingShape.moveTo(0, 0.28);
  wingShape.lineTo(0.96, -0.34);
  wingShape.lineTo(0.96, -0.49);
  wingShape.lineTo(0, -0.18);
  wingShape.closePath();

  const wingExtrude = { depth: 0.026, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.008, bevelSegments: 2 };
  const rightWingGeo = new THREE.ExtrudeGeometry(wingShape, wingExtrude);
  rightWingGeo.rotateX(-Math.PI / 2);
  rightWingGeo.translate(0.06, -0.02, 0.05);
  const rightWing = new THREE.Mesh(rightWingGeo, bodyMat);
  rightWing.rotation.z = 0.05; // Subtle dihedral
  aircraft.add(rightWing);

  const leftWingGeo = rightWingGeo.clone();
  leftWingGeo.scale(-1, 1, 1);
  const leftWing = new THREE.Mesh(leftWingGeo, bodyMat);
  leftWing.rotation.z = -0.05;
  aircraft.add(leftWing);

  // Winglets with Netcradus orange tip accents
  [-1, 1].forEach((side) => {
    const wingletGeo = new THREE.BoxGeometry(0.02, 0.12, 0.13);
    const winglet = new THREE.Mesh(wingletGeo, accentMat);
    winglet.position.set(side * 1.0, 0.08, -0.35);
    winglet.rotation.z = side * -0.25;
    winglet.rotation.y = side * -0.18;
    aircraft.add(winglet);
  });

  // Twin underwing engine nacelles
  [-1, 1].forEach((side) => {
    const podGeo = new THREE.CylinderGeometry(0.048, 0.042, 0.34, 12);
    podGeo.rotateX(Math.PI / 2);
    const pod = new THREE.Mesh(podGeo, trimMat);
    pod.position.set(side * 0.34, -0.07, 0.04);
    aircraft.add(pod);

    const intakeRingGeo = new THREE.TorusGeometry(0.046, 0.009, 8, 16);
    const intakeRing = new THREE.Mesh(intakeRingGeo, accentMat);
    intakeRing.position.set(side * 0.34, -0.07, 0.21);
    aircraft.add(intakeRing);
  });

  // Vertical stabilizer fin + Netcradus orange dorsal tip
  const finShape = new THREE.Shape();
  finShape.moveTo(0, 0);
  finShape.lineTo(-0.34, 0);
  finShape.lineTo(-0.52, 0.36);
  finShape.lineTo(-0.36, 0.36);
  finShape.closePath();

  const finGeo = new THREE.ExtrudeGeometry(finShape, {
    depth: 0.022,
    bevelEnabled: false,
  });
  finGeo.rotateY(Math.PI / 2);
  finGeo.translate(-0.011, 0.06, -0.42);
  const fin = new THREE.Mesh(finGeo, trimMat);
  aircraft.add(fin);

  const finTipGeo = new THREE.BoxGeometry(0.026, 0.055, 0.16);
  const finTip = new THREE.Mesh(finTipGeo, accentMat);
  finTip.position.set(0, 0.39, -0.84);
  aircraft.add(finTip);

  // Horizontal tailplanes
  const hStabShape = new THREE.Shape();
  hStabShape.moveTo(0, 0.08);
  hStabShape.lineTo(0.36, -0.14);
  hStabShape.lineTo(0.36, -0.22);
  hStabShape.lineTo(0, -0.06);
  hStabShape.closePath();

  const rHStabGeo = new THREE.ExtrudeGeometry(hStabShape, { depth: 0.016, bevelEnabled: false });
  rHStabGeo.rotateX(-Math.PI / 2);
  rHStabGeo.translate(0.03, 0.04, -0.66);
  aircraft.add(new THREE.Mesh(rHStabGeo, bodyMat));

  const lHStabGeo = rHStabGeo.clone();
  lHStabGeo.scale(-1, 1, 1);
  aircraft.add(new THREE.Mesh(lHStabGeo, bodyMat));

  // Subtle navigation beacon on dorsal spine
  const beaconGeo = new THREE.SphereGeometry(0.036, 10, 10);
  const beacon = new THREE.Mesh(beaconGeo, accentMat);
  beacon.position.set(0, 0.125, -0.05);
  aircraft.add(beacon);

  return aircraft;
}

export function GlobeScene({
  progressRef,
  isInViewRef,
  reducedMotion = false,
  staticProgress = 0.04,
}: GlobeSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);
  const labelRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    // --- 1. Scene, Camera & High-DPI Renderer ---
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      34,
      (container.clientWidth || 800) / (container.clientHeight || 600),
      0.1,
      50
    );

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth || 800, container.clientHeight || 600, false);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;

    // --- 2. Restrained Studio Lighting ---
    const ambient = new THREE.AmbientLight(0xf5f1e8, 0.95);
    scene.add(ambient);

    const hemi = new THREE.HemisphereLight(0xfffdf9, 0x262930, 0.7);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfffcf5, 2.05);
    keyLight.position.set(-3.5, 2.8, 4.2);
    scene.add(keyLight);

    const warmRimLight = new THREE.DirectionalLight(0xf47721, 0.85);
    warmRimLight.position.set(4.0, 1.2, -2.5);
    scene.add(warmRimLight);

    const fillLight = new THREE.DirectionalLight(0xe6dfd0, 0.55);
    fillLight.position.set(2.5, -2.2, 2.5);
    scene.add(fillLight);

    // --- 3. 3D Earth Group ---
    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    const { colorMap, roughnessMap, bumpMap } = createEarthTextures();
    const earthGeo = new THREE.SphereGeometry(1, 96, 64);
    const earthMat = new THREE.MeshStandardMaterial({
      map: colorMap,
      roughnessMap,
      bumpMap,
      bumpScale: 0.015,
      metalness: 0.08,
      roughness: 0.9,
    });
    const earthMesh = new THREE.Mesh(earthGeo, earthMat);
    worldGroup.add(earthMesh);

    // Crisp 3D vector coastlines & country boundary lines
    const { coastlinesGeo, bordersGeo } = createCountryBorderGeometry(1.0018);
    const coastMat = new THREE.LineBasicMaterial({
      color: 0xfffbf2,
      transparent: true,
      opacity: 0.34,
    });
    const borderMat = new THREE.LineBasicMaterial({
      color: 0xd8d0c0,
      transparent: true,
      opacity: 0.18,
    });
    worldGroup.add(new THREE.LineSegments(coastlinesGeo, coastMat));
    worldGroup.add(new THREE.LineSegments(bordersGeo, borderMat));

    // Restrained Fresnel atmospheric rim halo around Earth
    const haloGeo = new THREE.SphereGeometry(1.085, 64, 48);
    const haloMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      transparent: true,
      depthWrite: false,
      uniforms: {
        uColorCream: { value: new THREE.Color(0xefe8d8) },
        uColorOrange: { value: new THREE.Color(0xf47721) },
      },
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vViewPosition;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          vViewPosition = -mvPosition.xyz;
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform vec3 uColorCream;
        uniform vec3 uColorOrange;
        varying vec3 vNormal;
        varying vec3 vViewPosition;
        void main() {
          vec3 viewDir = normalize(vViewPosition);
          float facing = clamp(dot(vNormal, -viewDir), 0.0, 1.0);
          float outerFade = smoothstep(0.0, 0.36, facing);
          float innerFade = 1.0 - smoothstep(0.36, 0.88, facing);
          float rim = outerFade * innerFade;
          vec3 col = mix(uColorCream, uColorOrange, 0.25);
          gl_FragColor = vec4(col, rim * 0.55);
        }
      `,
    });
    const haloMesh = new THREE.Mesh(haloGeo, haloMat);
    worldGroup.add(haloMesh);

    // Subtle architectural orbital meridian ring framing the globe
    const orbitRingGeo = new THREE.RingGeometry(1.135, 1.139, 128);
    const orbitRingMat = new THREE.MeshBasicMaterial({
      color: 0x171717,
      transparent: true,
      opacity: 0.12,
      side: THREE.DoubleSide,
    });
    const orbitRing = new THREE.Mesh(orbitRingGeo, orbitRingMat);
    orbitRing.rotation.x = Math.PI * 0.42;
    orbitRing.rotation.y = -0.22;
    scene.add(orbitRing);

    // --- 4. Verified Office Location Beacons (USA, UK, India) ---
    const markerObjects: {
      id: "usa" | "uk" | "india";
      worldPos: THREE.Vector3;
      pulseRing: THREE.Mesh;
      pulseMat: THREE.MeshBasicMaterial;
      coreMesh: THREE.Mesh;
    }[] = [];

    OFFICE_LIST.forEach((office) => {
      const surfacePos = latLonToVec3(office.lat, office.lon, 1.005);
      const normal = surfacePos.clone().normalize();
      const quat = new THREE.Quaternion().setFromUnitVectors(
        new THREE.Vector3(0, 0, 1),
        normal
      );

      // Core Netcradus orange beacon sphere
      const coreGeo = new THREE.SphereGeometry(0.017, 16, 16);
      const coreMat = new THREE.MeshStandardMaterial({
        color: 0xf47721,
        emissive: new THREE.Color(0xf47721),
        emissiveIntensity: 0.75,
        roughness: 0.25,
      });
      const coreMesh = new THREE.Mesh(coreGeo, coreMat);
      coreMesh.position.copy(surfacePos);
      worldGroup.add(coreMesh);

      // Vertical precision pin stem
      const stemGeo = new THREE.CylinderGeometry(0.0028, 0.0028, 0.042, 8);
      stemGeo.rotateX(Math.PI / 2);
      const stemMat = new THREE.MeshBasicMaterial({
        color: 0xf47721,
        transparent: true,
        opacity: 0.85,
      });
      const stem = new THREE.Mesh(stemGeo, stemMat);
      stem.position.copy(normal.clone().multiplyScalar(1.024));
      stem.quaternion.copy(quat);
      worldGroup.add(stem);

      const tipGeo = new THREE.SphereGeometry(0.011, 12, 12);
      const tipMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
      const tip = new THREE.Mesh(tipGeo, tipMat);
      tip.position.copy(normal.clone().multiplyScalar(1.046));
      worldGroup.add(tip);

      // Static perimeter halo ring
      const baseRingGeo = new THREE.RingGeometry(0.028, 0.033, 32);
      const baseRingMat = new THREE.MeshBasicMaterial({
        color: 0xf47721,
        transparent: true,
        opacity: 0.55,
        side: THREE.DoubleSide,
      });
      const baseRing = new THREE.Mesh(baseRingGeo, baseRingMat);
      baseRing.position.copy(surfacePos);
      baseRing.quaternion.copy(quat);
      worldGroup.add(baseRing);

      // Animated expanding pulse ring
      const pulseGeo = new THREE.RingGeometry(0.025, 0.031, 32);
      const pulseMat = new THREE.MeshBasicMaterial({
        color: 0xf47721,
        transparent: true,
        opacity: 0.5,
        side: THREE.DoubleSide,
      });
      const pulseRing = new THREE.Mesh(pulseGeo, pulseMat);
      pulseRing.position.copy(surfacePos);
      pulseRing.quaternion.copy(quat);
      worldGroup.add(pulseRing);

      markerObjects.push({
        id: office.id,
        worldPos: normal.clone().multiplyScalar(1.055),
        pulseRing,
        pulseMat,
        coreMesh,
      });
    });

    // --- 5. UK -> India Progressive Flight Trajectory & Unified Global Mesh Arcs ---
    const flightCurve = buildGreatCircleCurve(
      NETCRADUS_OFFICES.uk,
      NETCRADUS_OFFICES.india,
      1.008,
      0.095,
      128
    );

    // Subtle baseline dotted route guide UK -> India
    const guidePoints = flightCurve.getPoints(96);
    const guideGeo = new THREE.BufferGeometry().setFromPoints(guidePoints);
    const guideMat = new THREE.LineDashedMaterial({
      color: 0xf47721,
      dashSize: 0.025,
      gapSize: 0.02,
      transparent: true,
      opacity: 0.28,
    });
    const guideLine = new THREE.Line(guideGeo, guideMat);
    guideLine.computeLineDistances();
    worldGroup.add(guideLine);

    // Progressive solid Netcradus orange 3D flight trail behind aircraft
    const tubeSegments = 140;
    const radialSegments = 8;
    const flightTubeGeo = new THREE.TubeGeometry(
      flightCurve,
      tubeSegments,
      0.0055,
      radialSegments,
      false
    );
    const totalTubeIndices = flightTubeGeo.index
      ? flightTubeGeo.index.count
      : flightTubeGeo.attributes.position.count;
    const flightTubeMat = new THREE.MeshStandardMaterial({
      color: 0xf47721,
      emissive: new THREE.Color(0xf47721),
      emissiveIntensity: 0.8,
      roughness: 0.3,
    });
    const flightTube = new THREE.Mesh(flightTubeGeo, flightTubeMat);
    flightTubeGeo.setDrawRange(0, 0);
    worldGroup.add(flightTube);

    // Transatlantic USA <-> UK & Global USA <-> India network arcs
    const usaUkCurve = buildGreatCircleCurve(
      NETCRADUS_OFFICES.usa,
      NETCRADUS_OFFICES.uk,
      1.006,
      0.07,
      80
    );
    const usaUkTubeGeo = new THREE.TubeGeometry(usaUkCurve, 80, 0.0038, 6, false);
    const usaUkTubeMat = new THREE.MeshBasicMaterial({
      color: 0xf47721,
      transparent: true,
      opacity: 0.55,
    });
    worldGroup.add(new THREE.Mesh(usaUkTubeGeo, usaUkTubeMat));

    const usaIndiaCurve = buildGreatCircleCurve(
      NETCRADUS_OFFICES.usa,
      NETCRADUS_OFFICES.india,
      1.008,
      0.16,
      96
    );
    const usaIndiaTubeGeo = new THREE.TubeGeometry(usaIndiaCurve, 96, 0.0032, 6, false);
    const usaIndiaTubeMat = new THREE.MeshBasicMaterial({
      color: 0xf47721,
      transparent: true,
      opacity: 0.32,
    });
    worldGroup.add(new THREE.Mesh(usaIndiaTubeGeo, usaIndiaTubeMat));

    // Moving cybersecurity signal packets along unified network & UK-India corridor
    const packetGeo = new THREE.SphereGeometry(0.011, 10, 10);
    const packetMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.9,
    });
    const packets = [
      { curve: usaUkCurve, speed: 0.28, offset: 0, mesh: new THREE.Mesh(packetGeo, packetMat) },
      { curve: usaUkCurve, speed: 0.28, offset: 0.5, mesh: new THREE.Mesh(packetGeo, packetMat) },
      { curve: flightCurve, speed: 0.24, offset: 0.2, mesh: new THREE.Mesh(packetGeo, packetMat) },
      { curve: flightCurve, speed: 0.24, offset: 0.7, mesh: new THREE.Mesh(packetGeo, packetMat) },
      { curve: usaIndiaCurve, speed: 0.2, offset: 0.35, mesh: new THREE.Mesh(packetGeo, packetMat) },
    ];
    packets.forEach((p) => worldGroup.add(p.mesh));

    // --- 6. Sleek 3D Executive Aircraft Model ---
    const aircraftGroup = createAircraftModel();
    aircraftGroup.scale.setScalar(0.068);
    aircraftGroup.visible = false;
    worldGroup.add(aircraftGroup);

    // Subtle luminous motion trail sphere directly behind aircraft tail
    const contrailGeo = new THREE.SphereGeometry(0.014, 12, 12);
    const contrailMat = new THREE.MeshBasicMaterial({
      color: 0xf47721,
      transparent: true,
      opacity: 0.75,
    });
    const contrailGlow = new THREE.Mesh(contrailGeo, contrailMat);
    contrailGlow.visible = false;
    worldGroup.add(contrailGlow);

    // --- 7. Scene 6 Illustrative Threat Vectors & Interception Shields ---
    const threatItems = ILLUSTRATIVE_THREAT_ORIGINS.map((item) => {
      const target = NETCRADUS_OFFICES[item.targetId];
      const curve = buildGreatCircleCurve(
        { lat: item.lat, lon: item.lon },
        { lat: target.lat, lon: target.lon },
        1.007,
        0.045,
        48
      );
      const pts = curve.getPoints(48);
      const cutIndex = Math.floor(pts.length * item.interceptT);
      const clippedPts = pts.slice(0, cutIndex + 1);
      const geo = new THREE.BufferGeometry().setFromPoints(clippedPts);
      const mat = new THREE.LineDashedMaterial({
        color: 0xa8a298,
        dashSize: 0.02,
        gapSize: 0.015,
        transparent: true,
        opacity: 0,
      });
      const line = new THREE.Line(geo, mat);
      line.computeLineDistances();
      worldGroup.add(line);

      const stopPos = clippedPts[clippedPts.length - 1];
      const normal = stopPos.clone().normalize();
      const quat = new THREE.Quaternion().setFromUnitVectors(
        new THREE.Vector3(0, 0, 1),
        normal
      );

      const shieldGeo = new THREE.RingGeometry(0.022, 0.03, 28);
      const shieldMat = new THREE.MeshBasicMaterial({
        color: 0xf47721,
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
      });
      const shieldRing = new THREE.Mesh(shieldGeo, shieldMat);
      shieldRing.position.copy(stopPos);
      shieldRing.quaternion.copy(quat);
      worldGroup.add(shieldRing);

      return { line, mat, shieldRing, shieldMat, totalPts: clippedPts.length };
    });

    // --- 8. Resize Observer ---
    const handleResize = () => {
      if (!container || !canvas) return;
      const w = container.clientWidth || 800;
      const h = container.clientHeight || 600;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    const resizeObs = new ResizeObserver(handleResize);
    resizeObs.observe(container);

    // --- 9. Render Loop (Synchronized with Scroll Progress + Subtle Idle Rotation) ---
    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;
    const upVec = new THREE.Vector3(0, 1, 0);
    let hasRenderedInitial = false;

    const renderFrame = (now: number) => {
      const dt = Math.max(0, Math.min(0.05, (now - lastTime) / 1000));
      lastTime = now;

      if (hasRenderedInitial && !isInViewRef.current) {
        rafId = requestAnimationFrame(renderFrame);
        return;
      }
      hasRenderedInitial = true;

      if (!reducedMotion && isInViewRef.current) {
        elapsed += dt;
      }

      const rawProgress = reducedMotion ? staticProgress : progressRef.current;
      const cw = container.clientWidth || 800;
      const ch = container.clientHeight || 600;
      const isCompact = cw < 500;
      const camState = evaluateGlobeCamera(rawProgress, isCompact, cw / ch);

      // Subtle idle rotation in Scene 1 & Scene 5/6 so Earth feels alive even before scroll
      const idleFactor =
        rawProgress < 0.14
          ? 1 - clamp01((rawProgress - 0.08) / 0.06)
          : rawProgress > 0.75
            ? clamp01((rawProgress - 0.75) / 0.08)
            : 0;
      const swayAngle = reducedMotion ? 0 : Math.sin(elapsed * 0.4) * 0.08 * idleFactor;

      // Rotate camera direction smoothly with sway
      const camDir = camState.targetDir.clone().applyAxisAngle(upVec, swayAngle).normalize();
      const camPos = camDir.clone().multiplyScalar(camState.distance);

      // Subtle screen bias so floating office cards sit beside the selected location cleanly
      const rightDir = new THREE.Vector3().crossVectors(upVec, camDir).normalize();
      const lookTarget = rightDir.clone().multiplyScalar(camState.screenBiasX);
      camera.position.copy(camPos).add(lookTarget);
      camera.lookAt(lookTarget);
      camera.updateMatrixWorld();

      if (shadowRef.current) {
        const originProj = new THREE.Vector3(0, 0, 0).project(camera);
        const shadowXPct = Math.max(15, Math.min(85, (originProj.x * 0.5 + 0.5) * 100));
        shadowRef.current.style.left = `${shadowXPct.toFixed(2)}%`;
      }

      // Subtle orbital ring drift
      orbitRing.rotation.z = elapsed * 0.06;

      // Progressive UK -> India route drawing
      const activeTubeCount = Math.floor(totalTubeIndices * camState.flightProgress);
      // Ensure count aligns to triangles (multiple of 3)
      const alignedCount = activeTubeCount - (activeTubeCount % 3);
      flightTubeGeo.setDrawRange(0, alignedCount);

      // 3D Aircraft placement, heading orientation & banking along UK -> India arc
      if (camState.aircraftOpacity > 0.02) {
        aircraftGroup.visible = true;
        contrailGlow.visible = true;
        const t = clamp01(camState.flightProgress);
        const pos = flightCurve.getPointAt(t);
        const tangent = flightCurve.getTangentAt(t).normalize();
        const radialUp = pos.clone().normalize();
        const right = new THREE.Vector3().crossVectors(radialUp, tangent).normalize();
        const correctedUp = new THREE.Vector3().crossVectors(tangent, right).normalize();

        // Build exact right-handed orientation matrix (nose along +Z, dorsal up along +Y)
        const basis = new THREE.Matrix4().makeBasis(right, correctedUp, tangent);
        aircraftGroup.position.copy(pos);
        aircraftGroup.quaternion.setFromRotationMatrix(basis);
        // Subtle mid-flight bank angle for cinematic realism
        aircraftGroup.rotateZ(Math.sin(t * Math.PI) * -0.14);

        // Scale slightly up during flight so aircraft stays clearly recognizable
        const flightScale = (isCompact ? 0.062 : 0.074) * (0.85 + 0.3 * Math.sin(t * Math.PI));
        aircraftGroup.scale.setScalar(flightScale * camState.aircraftOpacity);

        // Position luminous orange beacon trail immediately aft of aircraft
        contrailGlow.position.copy(pos).addScaledVector(tangent, -0.045);
        contrailMat.opacity = 0.65 * camState.aircraftOpacity;
      } else {
        aircraftGroup.visible = false;
        contrailGlow.visible = false;
      }

      // Network arc strength & animated telemetry signal packets
      usaUkTubeMat.opacity = 0.25 + camState.networkStrength * 0.55;
      usaIndiaTubeMat.opacity = rawProgress > 0.70 ? camState.networkStrength * 0.42 : 0.12;

      packets.forEach((p, idx) => {
        const showFlightPacket = p.curve === flightCurve ? camState.flightProgress > 0.25 : true;
        p.mesh.visible = showFlightPacket && !reducedMotion;
        if (!p.mesh.visible) return;

        const maxT = p.curve === flightCurve ? Math.max(0.05, camState.flightProgress) : 1;
        const tVal = ((elapsed * p.speed + p.offset) % 1) * maxT;
        p.mesh.position.copy(p.curve.getPointAt(tVal));
        p.mesh.scale.setScalar(idx < 2 ? 0.95 : 0.8);
      });

      // Office beacon pulses & HTML marker label projection
      const w = container.clientWidth || 800;
      const h = container.clientHeight || 600;

      markerObjects.forEach((m, idx) => {
        const isActive =
          (m.id === "uk" && camState.ukPulse > 0.15) ||
          (m.id === "india" && camState.indiaPulse > 0.15) ||
          (m.id === "usa" && camState.usaPulse > 0.15) ||
          rawProgress < 0.15 ||
          rawProgress > 0.74;

        const phase = (elapsed * 0.75 + idx * 0.33) % 1;
        const scale = 1 + phase * (isActive ? 2.1 : 1.2);
        m.pulseRing.scale.setScalar(scale);
        m.pulseMat.opacity = (1 - phase) * (isActive ? 0.72 : 0.32);

        // Project 3D beacon tip to 2D viewport for crisp HTML country label
        const labelEl = labelRefs.current[m.id];
        if (labelEl) {
          const toMarker = m.worldPos.clone().normalize();
          const dotCam = toMarker.dot(camDir);
          if (dotCam > 0.14 && camState.revealOpacity < 0.75) {
            const proj = m.worldPos.clone().project(camera);
            const sx = (proj.x * 0.5 + 0.5) * w;
            const sy = (-proj.y * 0.5 + 0.5) * h;

            // Offset cleanly away from center arcs while keeping pills inside container bounds
            const dx = m.id === "usa" ? -12 : 12;
            const dy = m.id === "uk" ? -26 : -10;
            const tx = m.id === "usa" ? "-100%" : "0%";
            const clampedX =
              m.id === "usa"
                ? Math.max(72, sx + dx)
                : m.id === "india"
                  ? Math.min(w - 78, sx + dx)
                  : Math.max(12, Math.min(w - 130, sx + dx));

            labelEl.style.opacity = `${clamp01((dotCam - 0.14) / 0.18).toFixed(2)}`;
            labelEl.style.transform = `translate3d(${clampedX.toFixed(1)}px, ${(sy + dy).toFixed(1)}px, 0) translateX(${tx})`;
          } else {
            labelEl.style.opacity = "0";
          }
        }
      });

      // Scene 6 illustrative threat paths & interception shields
      const tPhase = camState.threatPhase;
      threatItems.forEach((item, idx) => {
        if (tPhase <= 0.02) {
          item.mat.opacity = 0;
          item.shieldMat.opacity = 0;
          return;
        }
        const drawFrac = clamp01(tPhase / 0.55);
        item.line.geometry.setDrawRange(0, Math.floor(item.totalPts * drawFrac));
        item.mat.opacity = 0.65 * (1 - clamp01((tPhase - 0.65) / 0.35) * 0.45);

        const shieldT = clamp01((tPhase - 0.42) / 0.58);
        const pulse = ((elapsed * 0.9 + idx * 0.2) % 1) * 0.5;
        item.shieldRing.scale.setScalar(0.8 + (shieldT + pulse) * 1.4);
        item.shieldMat.opacity = shieldT * (1 - pulse) * 0.85;
      });

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObs.disconnect();
      colorMap.dispose();
      roughnessMap.dispose();
      bumpMap.dispose();
      earthGeo.dispose();
      earthMat.dispose();
      coastlinesGeo.dispose();
      bordersGeo.dispose();
      coastMat.dispose();
      borderMat.dispose();
      haloGeo.dispose();
      haloMat.dispose();
      orbitRingGeo.dispose();
      orbitRingMat.dispose();
      flightTubeGeo.dispose();
      flightTubeMat.dispose();
      usaUkTubeGeo.dispose();
      usaUkTubeMat.dispose();
      usaIndiaTubeGeo.dispose();
      usaIndiaTubeMat.dispose();
      guideGeo.dispose();
      guideMat.dispose();
      packetGeo.dispose();
      packetMat.dispose();
      contrailGeo.dispose();
      contrailMat.dispose();
      threatItems.forEach((t) => {
        t.line.geometry.dispose();
        t.mat.dispose();
        t.shieldRing.geometry.dispose();
        t.shieldMat.dispose();
      });
      renderer.dispose();
    };
  }, [progressRef, isInViewRef, reducedMotion, staticProgress]);

  return (
    <div ref={containerRef} className="relative w-full h-full">
      {/* Subtle Architectural Floor Shadow grounding the 3D Earth on Warm Cream */}
      <div
        ref={shadowRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 bottom-[5%] -translate-x-1/2 w-[44%] max-w-[420px] h-9 rounded-full blur-2xl"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(23,23,23,0.18) 0%, rgba(23,23,23,0) 72%)",
        }}
      />

      <canvas
        ref={canvasRef}
        className="w-full h-full block select-none"
        aria-label="Interactive 3D Earth showing Netcradus offices in USA, United Kingdom, and India and the UK to India flight corridor"
      />

      {/* Crisp Projected HTML Location Badges */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {OFFICE_LIST.map((office) => (
          <div
            key={office.id}
            ref={(el) => {
              labelRefs.current[office.id] = el;
            }}
            style={{ opacity: 0 }}
            className="absolute top-0 left-0 will-change-transform transition-opacity duration-150"
          >
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/95 border border-[#D4CDBE] shadow-[0_2px_10px_rgba(23,23,23,0.08)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F47721]" />
              <span className="text-[10px] font-mono font-semibold tracking-[0.14em] uppercase text-[#171717] whitespace-nowrap">
                {office.id === "uk" ? "UNITED KINGDOM" : office.id === "india" ? "INDIA" : "USA"}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
