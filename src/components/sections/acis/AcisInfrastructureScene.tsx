"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import {
  ACIS_SUBSYSTEMS,
  ANCHORS,
  SUBSYSTEM_LIST,
  type AcisSubsystemId,
  clamp01,
} from "./acisSimulationData";

interface AcisInfrastructureSceneProps {
  simProgressRef: React.MutableRefObject<number>;
  isInViewRef: React.MutableRefObject<boolean>;
  selectedSubsystem: AcisSubsystemId | null;
  onSelectSubsystem: (id: AcisSubsystemId | null) => void;
  activeStepNumber: number;
  resetViewNonce: number;
  reducedMotion?: boolean;
  isPlaying?: boolean;
}

function createStudioEnv(renderer: THREE.WebGLRenderer): THREE.Texture {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x090e1a);

  const overhead = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 16),
    new THREE.MeshBasicMaterial({ color: 0x3b4e70, side: THREE.DoubleSide })
  );
  overhead.position.set(0, 8, 0);
  overhead.rotation.x = Math.PI / 2;
  envScene.add(overhead);

  const cyanStrip = new THREE.Mesh(
    new THREE.PlaneGeometry(12, 3),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide })
  );
  cyanStrip.position.set(-8, 4, 3);
  cyanStrip.rotation.y = Math.PI / 2;
  envScene.add(cyanStrip);

  const orangeStrip = new THREE.Mesh(
    new THREE.PlaneGeometry(10, 3),
    new THREE.MeshBasicMaterial({ color: 0xf47721, side: THREE.DoubleSide })
  );
  orangeStrip.position.set(8, 3.5, -2);
  orangeStrip.rotation.y = -Math.PI / 2;
  envScene.add(orangeStrip);

  const rt = pmrem.fromScene(envScene, 0.04);
  pmrem.dispose();
  [overhead, cyanStrip, orangeStrip].forEach((m) => {
    m.geometry.dispose();
    (m.material as THREE.Material).dispose();
  });
  return rt.texture;
}

/**
 * Builds a realistic multi-cabinet enterprise server cluster with blade slots and dynamic LED bar.
 */
function createServerCluster(
  rackCount: number,
  chassisMat: THREE.Material,
  metalMat: THREE.Material
) {
  const group = new THREE.Group();
  const ledMats: THREE.MeshStandardMaterial[] = [];

  const pad = new THREE.Mesh(
    new THREE.BoxGeometry(rackCount * 0.56 + 0.35, 0.08, 0.96),
    chassisMat
  );
  pad.position.y = 0.04;
  pad.receiveShadow = true;
  group.add(pad);

  for (let i = 0; i < rackCount; i++) {
    const offsetX = (i - (rackCount - 1) / 2) * 0.52;
    const rack = new THREE.Group();
    rack.position.set(offsetX, 0.08, 0);

    const cabinet = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.88, 0.62), chassisMat);
    cabinet.position.y = 0.44;
    cabinet.castShadow = true;
    cabinet.receiveShadow = true;
    rack.add(cabinet);

    // Top metallic cap
    const cap = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.04, 0.64), metalMat);
    cap.position.y = 0.9;
    rack.add(cap);

    // Blade louvers on front face
    for (let b = 0; b < 5; b++) {
      const slot = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.04, 0.02), metalMat);
      slot.position.set(0, 0.2 + b * 0.14, 0.315);
      rack.add(slot);
    }

    // Dynamic status LED rail
    const ledMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: new THREE.Color(0x38bdf8),
      emissiveIntensity: 0.9,
      roughness: 0.25,
    });
    ledMats.push(ledMat);
    const led = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.72, 0.02), ledMat);
    led.position.set(0.14, 0.46, 0.32);
    rack.add(led);

    group.add(rack);
  }

  return { group, ledMats };
}

/**
 * Builds an architectural hardware module for SIEM, Threat Intel, SOAR, or Red Teaming.
 */
function createSubsystemRack(
  id: AcisSubsystemId,
  chassisMat: THREE.Material,
  metalMat: THREE.Material,
  glassMat: THREE.Material
) {
  const group = new THREE.Group();

  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.68, 0.1, 8), chassisMat);
  base.position.y = 0.05;
  base.receiveShadow = true;
  group.add(base);

  const collarMat = new THREE.MeshStandardMaterial({
    color: id === "soar" ? 0xf47721 : 0x38bdf8,
    emissive: new THREE.Color(id === "soar" ? 0xf47721 : 0x38bdf8),
    emissiveIntensity: 0.45,
    roughness: 0.3,
  });

  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.02, 10, 32), collarMat);
  collar.rotation.x = Math.PI / 2;
  collar.position.y = 0.11;
  group.add(collar);

  const coreMat = new THREE.MeshStandardMaterial({
    color: id === "soar" ? 0xf47721 : 0x38bdf8,
    emissive: new THREE.Color(id === "soar" ? 0xf47721 : 0x38bdf8),
    emissiveIntensity: 0.85,
    roughness: 0.2,
  });

  if (id === "siem") {
    // Telemetry ingestion bank: 3 wide stepped analyzer blades
    [-0.22, 0, 0.22].forEach((z, idx) => {
      const blade = new THREE.Mesh(
        new THREE.BoxGeometry(0.76 - idx * 0.08, 0.56 + idx * 0.1, 0.14),
        chassisMat
      );
      blade.position.set(0, 0.38 + idx * 0.05, z);
      blade.castShadow = true;
      group.add(blade);
    });
    const glassFin = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.62, 0.04), glassMat);
    glassFin.position.set(0, 0.42, 0.32);
    group.add(glassFin);
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.04, 0.05), coreMat);
    bar.position.set(0, 0.72, 0.22);
    group.add(bar);
  } else if (id === "threat-intel") {
    // Twin glass-clad correlation towers
    [-0.2, 0.2].forEach((x) => {
      const tower = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.78, 0.32), chassisMat);
      tower.position.set(x, 0.48, 0);
      tower.castShadow = true;
      group.add(tower);

      const core = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.64, 0.06), coreMat);
      core.position.set(x, 0.49, 0.17);
      group.add(core);
    });
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.06, 0.26), metalMat);
    bridge.position.y = 0.88;
    group.add(bridge);
  } else if (id === "soar") {
    // Orchestration blade tower with orange actuator rails
    const tower = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.84, 0.58), chassisMat);
    tower.position.y = 0.52;
    tower.castShadow = true;
    group.add(tower);

    const glassSleeve = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.45, 0.64), glassMat);
    glassSleeve.position.y = 0.56;
    group.add(glassSleeve);

    for (let i = 0; i < 3; i++) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.035, 0.66), coreMat);
      rail.position.y = 0.34 + i * 0.22;
      group.add(rail);
    }
  } else {
    // Red Teaming: precision adversarial validation unit with twin directional probes
    const chassis = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.42, 0.66, 6), chassisMat);
    chassis.position.y = 0.43;
    chassis.castShadow = true;
    group.add(chassis);

    const topCap = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, 0.08, 6), metalMat);
    topCap.position.y = 0.8;
    group.add(topCap);

    [-0.14, 0.14].forEach((x) => {
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.025, 0.38, 8), metalMat);
      mast.position.set(x, 0.98, 0);
      group.add(mast);

      const emitter = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 10), coreMat);
      emitter.position.set(x, 1.18, 0);
      group.add(emitter);
    });
  }

  return { group, collarMat, coreMat };
}

/**
 * Builds a clean, stylized 3D external attacker silhouette at a cyber terminal
 * sitting outside the protected infrastructure perimeter.
 */
function createAttackerUnit(chassisMat: THREE.Material, metalMat: THREE.Material) {
  const group = new THREE.Group();

  // Floating octagonal dark plinth outside the perimeter edge
  const plinth = new THREE.Mesh(
    new THREE.CylinderGeometry(0.56, 0.66, 0.14, 8),
    chassisMat
  );
  plinth.position.y = 0.07;
  plinth.receiveShadow = true;
  plinth.castShadow = true;
  group.add(plinth);

  const ringMat = new THREE.MeshStandardMaterial({
    color: 0xf47721,
    emissive: new THREE.Color(0xf47721),
    emissiveIntensity: 0.75,
    roughness: 0.3,
  });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.02, 10, 32), ringMat);
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 0.15;
  group.add(ring);

  const cloakMat = new THREE.MeshStandardMaterial({
    color: 0x10141f,
    metalness: 0.45,
    roughness: 0.62,
  });

  // Tapered angular torso silhouette
  const torso = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16, 0.3, 0.46, 6),
    cloakMat
  );
  torso.position.set(-0.08, 0.38, 0);
  torso.castShadow = true;
  group.add(torso);

  // Broad shoulder silhouette
  const shoulders = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 0.13, 0.48),
    cloakMat
  );
  shoulders.position.set(-0.06, 0.56, 0);
  shoulders.castShadow = true;
  group.add(shoulders);

  // Stylized faceted hood head facing +X toward enterprise gateway
  const headCore = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 12), cloakMat);
  headCore.position.set(-0.03, 0.74, 0);
  headCore.castShadow = true;
  group.add(headCore);

  const hoodShell = new THREE.Mesh(
    new THREE.ConeGeometry(0.2, 0.34, 6),
    cloakMat
  );
  hoodShell.position.set(-0.07, 0.81, 0);
  hoodShell.rotation.z = 0.32;
  hoodShell.castShadow = true;
  group.add(hoodShell);

  // Clean glowing orange cyber-visor slit (distinguishes threat actor visually)
  const visorMat = new THREE.MeshStandardMaterial({
    color: 0xf47721,
    emissive: new THREE.Color(0xf47721),
    emissiveIntensity: 1.2,
    roughness: 0.2,
  });
  const visor = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.038, 0.16), visorMat);
  visor.position.set(0.08, 0.74, 0);
  group.add(visor);

  // Compact angled hacker terminal facing the silhouette
  const consoleStand = new THREE.Mesh(
    new THREE.CylinderGeometry(0.035, 0.05, 0.32, 8),
    metalMat
  );
  consoleStand.position.set(0.26, 0.3, 0);
  group.add(consoleStand);

  const terminalFrame = new THREE.Mesh(
    new THREE.BoxGeometry(0.04, 0.24, 0.42),
    chassisMat
  );
  terminalFrame.position.set(0.26, 0.48, 0);
  terminalFrame.rotation.z = 0.35;
  terminalFrame.castShadow = true;
  group.add(terminalFrame);

  const screenMat = new THREE.MeshStandardMaterial({
    color: 0xf47721,
    emissive: new THREE.Color(0xf47721),
    emissiveIntensity: 0.85,
    roughness: 0.25,
  });
  const screenGlow = new THREE.Mesh(
    new THREE.BoxGeometry(0.046, 0.18, 0.36),
    screenMat
  );
  screenGlow.position.set(0.256, 0.48, 0);
  screenGlow.rotation.z = 0.35;
  group.add(screenGlow);

  return { group, ringMat, visorMat, screenMat };
}

export function AcisInfrastructureScene({
  simProgressRef,
  isInViewRef,
  selectedSubsystem,
  onSelectSubsystem,
  activeStepNumber,
  resetViewNonce,
  reducedMotion = false,
  isPlaying = true,
}: AcisInfrastructureSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const attackerLabelRef = useRef<HTMLDivElement | null>(null);
  const labelRefs = useRef<Record<AcisSubsystemId, HTMLButtonElement | null>>({
    siem: null,
    "threat-intel": null,
    swarm: null,
    soar: null,
    "red-teaming": null,
  });

  const selectedRef = useRef<AcisSubsystemId | null>(selectedSubsystem);
  const activeStepRef = useRef<number>(activeStepNumber);
  const isPlayingRef = useRef<boolean>(isPlaying);
  const orbitTargetRef = useRef({ yaw: 0, pitch: 0 });

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    selectedRef.current = selectedSubsystem;
  }, [selectedSubsystem]);

  useEffect(() => {
    activeStepRef.current = activeStepNumber;
  }, [activeStepNumber]);

  useEffect(() => {
    orbitTargetRef.current = { yaw: 0, pitch: 0 };
  }, [resetViewNonce]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const w0 = container.clientWidth || 1000;
    const h0 = container.clientHeight || 640;

    // --- 1. Scene, Isometric-Angle Camera, High-DPI Renderer ---
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, w0 / h0, 0.1, 60);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, w0 < 768 ? 1.5 : 2));
    renderer.setSize(w0, h0, false);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const envTexture = createStudioEnv(renderer);
    scene.environment = envTexture;

    // --- 2. Cinematic Enterprise Lighting ---
    scene.add(new THREE.AmbientLight(0x9fb3d1, 0.55));
    scene.add(new THREE.HemisphereLight(0x3b5278, 0x0b0f18, 0.8));

    const keyLight = new THREE.DirectionalLight(0xeef6ff, 1.9);
    keyLight.position.set(-7, 11, 8);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 2;
    keyLight.shadow.camera.far = 28;
    const sc = 7.5;
    keyLight.shadow.camera.left = -sc;
    keyLight.shadow.camera.right = sc;
    keyLight.shadow.camera.top = sc;
    keyLight.shadow.camera.bottom = -sc;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const orangeRim = new THREE.DirectionalLight(0xf47721, 1.15);
    orangeRim.position.set(8, 5, -6);
    scene.add(orangeRim);

    const cyanFill = new THREE.DirectionalLight(0x38bdf8, 0.85);
    cyanFill.position.set(-6, 3, -7);
    scene.add(cyanFill);

    // --- 3. Shared Architectural Materials ---
    const chassisMat = new THREE.MeshStandardMaterial({
      color: 0x161c27,
      metalness: 0.72,
      roughness: 0.34,
    });
    const metalMat = new THREE.MeshStandardMaterial({
      color: 0x2f3a4d,
      metalness: 0.88,
      roughness: 0.24,
    });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xb8d4f0,
      transmission: 0.62,
      transparent: true,
      opacity: 0.82,
      roughness: 0.12,
      ior: 1.45,
      thickness: 0.2,
    });

    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    // --- 4. Architectural Raised Data-Centre Floor Plinth ---
    const deck = new THREE.Mesh(
      new THREE.BoxGeometry(11.6, 0.28, 7.6),
      new THREE.MeshStandardMaterial({ color: 0x0d121d, metalness: 0.45, roughness: 0.62 })
    );
    deck.position.y = -0.14;
    deck.receiveShadow = true;
    worldGroup.add(deck);

    const deckRim = new THREE.Mesh(
      new THREE.BoxGeometry(11.68, 0.05, 7.68),
      metalMat
    );
    deckRim.position.y = -0.01;
    worldGroup.add(deckRim);

    const floorGrid = new THREE.GridHelper(11, 22, 0x223047, 0x162033);
    floorGrid.position.y = 0.016;
    worldGroup.add(floorGrid);

    // --- 5. Central Autonomous Swarm Intelligence Hub & 3 Agents ---
    const swarmGroup = new THREE.Group();
    swarmGroup.position.set(...ANCHORS.swarmHub);
    worldGroup.add(swarmGroup);

    const swarmBase = new THREE.Mesh(
      new THREE.CylinderGeometry(1.42, 1.56, 0.18, 8),
      chassisMat
    );
    swarmBase.position.y = -0.36;
    swarmBase.receiveShadow = true;
    swarmGroup.add(swarmBase);

    const swarmPlinth = new THREE.Mesh(
      new THREE.CylinderGeometry(0.85, 0.96, 0.22, 8),
      metalMat
    );
    swarmPlinth.position.y = -0.18;
    swarmPlinth.castShadow = true;
    swarmGroup.add(swarmPlinth);

    const swarmCoreMat = new THREE.MeshStandardMaterial({
      color: 0xf47721,
      emissive: new THREE.Color(0xf47721),
      emissiveIntensity: 0.9,
      roughness: 0.22,
    });

    const swarmGlassCylinder = new THREE.Mesh(
      new THREE.CylinderGeometry(0.56, 0.56, 1.05, 16),
      glassMat
    );
    swarmGlassCylinder.position.y = 0.45;
    swarmGlassCylinder.castShadow = true;
    swarmGroup.add(swarmGlassCylinder);

    // Stacked neural compute rings inside central glass tower
    const coreDiscs: THREE.Mesh[] = [];
    for (let i = 0; i < 4; i++) {
      const disc = new THREE.Mesh(
        new THREE.CylinderGeometry(0.42 - i * 0.03, 0.42 - i * 0.03, 0.08, 8),
        i === 1 || i === 2 ? swarmCoreMat : metalMat
      );
      disc.position.y = 0.14 + i * 0.22;
      swarmGroup.add(disc);
      coreDiscs.push(disc);
    }

    const swarmSpine = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.08, 1.02, 12),
      swarmCoreMat
    );
    swarmSpine.position.y = 0.46;
    swarmGroup.add(swarmSpine);

    const swarmTopCap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.45, 0.58, 0.12, 8),
      chassisMat
    );
    swarmTopCap.position.y = 1.03;
    swarmGroup.add(swarmTopCap);

    // Three Agents (Identity, Endpoint, Network) mounted around Swarm Hub
    const agentAnchors = [ANCHORS.agentIdentity, ANCHORS.agentEndpoint, ANCHORS.agentNetwork];
    const agentObjects = agentAnchors.map((pos) => {
      const ag = new THREE.Group();
      ag.position.set(...pos);
      worldGroup.add(ag);

      const pod = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.42, 0.32), chassisMat);
      pod.position.y = -0.18;
      pod.castShadow = true;
      ag.add(pod);

      const bladeMat = new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: new THREE.Color(0x38bdf8),
        emissiveIntensity: 0.35,
        roughness: 0.25,
      });
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.22, 0.14), bladeMat);
      blade.position.y = 0.12;
      ag.add(blade);

      return { group: ag, bladeMat };
    });

    // --- 6. Enterprise Infrastructure: Server Clusters, Endpoints & External Gateway ---
    const clusterA = createServerCluster(3, chassisMat, metalMat);
    clusterA.group.position.set(...ANCHORS.serverClusterA);
    clusterA.group.rotation.y = -Math.PI / 6;
    worldGroup.add(clusterA.group);

    const clusterB = createServerCluster(3, chassisMat, metalMat);
    clusterB.group.position.set(...ANCHORS.serverClusterB);
    worldGroup.add(clusterB.group);

    // Endpoint Workstation Cluster (compromised & isolated in Steps 2 -> 7, protected in Step 9)
    const endpointGroup = new THREE.Group();
    endpointGroup.position.set(...ANCHORS.endpointCluster);
    worldGroup.add(endpointGroup);

    const endpointPad = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.08, 1.05), chassisMat);
    endpointPad.position.y = -0.2;
    endpointPad.receiveShadow = true;
    endpointGroup.add(endpointPad);

    const endpointLedMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: new THREE.Color(0x38bdf8),
      emissiveIntensity: 0.75,
    });

    [-0.38, 0.38].forEach((x) => {
      const desk = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.26, 0.46), metalMat);
      desk.position.set(x, -0.02, 0);
      desk.castShadow = true;
      endpointGroup.add(desk);

      const screen = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.24, 0.03), chassisMat);
      screen.position.set(x, 0.24, -0.1);
      endpointGroup.add(screen);

      const screenFace = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.2, 0.035), endpointLedMat);
      screenFace.position.set(x, 0.24, -0.095);
      endpointGroup.add(screenFace);
    });

    // Containment Isolation Barrier around Endpoint Cluster (visible Step 7..8)
    const isolationMat = new THREE.MeshStandardMaterial({
      color: 0xf47721,
      emissive: new THREE.Color(0xf47721),
      emissiveIntensity: 0.65,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
    });
    const isolationWall = new THREE.Mesh(
      new THREE.CylinderGeometry(0.95, 0.95, 0.72, 4, 1, true),
      isolationMat
    );
    isolationWall.rotation.y = Math.PI / 4;
    isolationWall.position.y = 0.14;
    endpointGroup.add(isolationWall);

    // Target Asset Impact Highlight Halo (illuminates when attacker payload hits endpoint cluster)
    const targetHitMat = new THREE.MeshBasicMaterial({
      color: 0xf47721,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
    });
    const targetHitRing = new THREE.Mesh(
      new THREE.RingGeometry(0.84, 1.02, 48),
      targetHitMat
    );
    targetHitRing.rotation.x = -Math.PI / 2;
    targetHitRing.position.set(0, -0.15, 0);
    endpointGroup.add(targetHitRing);

    // --- 6b. External Attacker Silhouette Outside Perimeter ---
    const attackerUnit = createAttackerUnit(chassisMat, metalMat);
    attackerUnit.group.position.set(...ANCHORS.externalAttacker);
    worldGroup.add(attackerUnit.group);

    // External Network Node & Edge Gateway Firewall
    const extNode = new THREE.Group();
    extNode.position.set(...ANCHORS.externalNet);
    worldGroup.add(extNode);
    const extTower = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.36, 0.65, 6), chassisMat);
    extTower.position.y = 0.02;
    extTower.castShadow = true;
    extNode.add(extTower);
    const extBeaconMat = new THREE.MeshStandardMaterial({
      color: 0xef4444,
      emissive: new THREE.Color(0xef4444),
      emissiveIntensity: 0.9,
    });
    const extBeacon = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.08, 6), extBeaconMat);
    extBeacon.position.y = 0.38;
    extNode.add(extBeacon);

    const gatewayGroup = new THREE.Group();
    gatewayGroup.position.set(...ANCHORS.gateway);
    worldGroup.add(gatewayGroup);
    const gatewayBody = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.78, 0.88), chassisMat);
    gatewayBody.position.y = 0.12;
    gatewayBody.castShadow = true;
    gatewayGroup.add(gatewayBody);
    const firewallGateMat = new THREE.MeshStandardMaterial({
      color: 0xf47721,
      emissive: new THREE.Color(0xf47721),
      emissiveIntensity: 0.9,
      transparent: true,
      opacity: 0,
    });
    const firewallGate = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 0.95, 1.3),
      firewallGateMat
    );
    firewallGate.position.set(-0.35, 0.25, 0);
    gatewayGroup.add(firewallGate);

    // --- 7. Four Specialized ACIS Subsystem Clusters ---
    const siemRack = createSubsystemRack("siem", chassisMat, metalMat, glassMat);
    siemRack.group.position.set(...ANCHORS.siem);
    worldGroup.add(siemRack.group);

    const tiRack = createSubsystemRack("threat-intel", chassisMat, metalMat, glassMat);
    tiRack.group.position.set(...ANCHORS.threatIntel);
    worldGroup.add(tiRack.group);

    const soarRack = createSubsystemRack("soar", chassisMat, metalMat, glassMat);
    soarRack.group.position.set(...ANCHORS.soar);
    worldGroup.add(soarRack.group);

    const redTeamRack = createSubsystemRack("red-teaming", chassisMat, metalMat, glassMat);
    redTeamRack.group.position.set(...ANCHORS.redTeaming);
    worldGroup.add(redTeamRack.group);

    // SIEM Detection Sweep Ring
    const scanRingMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
    });
    const scanRing = new THREE.Mesh(new THREE.RingGeometry(0.95, 1.04, 48), scanRingMat);
    scanRing.rotation.x = -Math.PI / 2;
    scanRing.position.set(ANCHORS.siem[0], 0.06, ANCHORS.siem[2]);
    worldGroup.add(scanRing);

    // --- 8. Directional Optical Conduits & Moving Data Packets ---
    const makeConduit = (
      points: [number, number, number][],
      colorHex: number,
      radius = 0.022
    ) => {
      const vecs = points.map((p) => new THREE.Vector3(...p));
      const curve = new THREE.CatmullRomCurve3(vecs);
      const geo = new THREE.TubeGeometry(curve, 40, radius, 6, false);
      const mat = new THREE.MeshStandardMaterial({
        color: colorHex,
        emissive: new THREE.Color(colorHex),
        emissiveIntensity: 0.45,
        transparent: true,
        opacity: 0.3,
        roughness: 0.3,
      });
      const mesh = new THREE.Mesh(geo, mat);
      worldGroup.add(mesh);
      return { curve, geo, mat, mesh };
    };

    const yTrack = 0.07;
    const cAttackerPath = makeConduit(
      [
        [ANCHORS.externalAttacker[0] + 0.35, 0.24, ANCHORS.externalAttacker[2]],
        [-5.85, 0.22, -0.35],
        [ANCHORS.externalNet[0], yTrack + 0.02, ANCHORS.externalNet[2]],
      ],
      0xf47721,
      0.026
    );
    const cAttackIngress = makeConduit(
      [
        [ANCHORS.externalNet[0], yTrack, ANCHORS.externalNet[2]],
        [ANCHORS.gateway[0], yTrack, ANCHORS.gateway[2]],
      ],
      0xef4444,
      0.026
    );
    const cAttackLateral = makeConduit(
      [
        [ANCHORS.gateway[0], yTrack, ANCHORS.gateway[2]],
        [-2.5, yTrack, 0.85],
        [ANCHORS.endpointCluster[0], yTrack, ANCHORS.endpointCluster[2]],
        [0.15, yTrack, 1.4],
        [ANCHORS.serverClusterA[0], yTrack, ANCHORS.serverClusterA[2]],
      ],
      0xef4444,
      0.024
    );
    const cSiemLogs = makeConduit(
      [
        [ANCHORS.gateway[0], yTrack, ANCHORS.gateway[2]],
        [ANCHORS.siem[0], yTrack, ANCHORS.siem[2]],
        [ANCHORS.endpointCluster[0], yTrack, ANCHORS.endpointCluster[2]],
      ],
      0x38bdf8,
      0.022
    );
    const cSiemToTI = makeConduit(
      [
        [ANCHORS.siem[0], yTrack + 0.04, ANCHORS.siem[2]],
        [0, yTrack + 0.1, 2.25],
        [ANCHORS.threatIntel[0], yTrack + 0.04, ANCHORS.threatIntel[2]],
      ],
      0x38bdf8,
      0.022
    );
    const cTIToSwarm = makeConduit(
      [
        [ANCHORS.threatIntel[0], yTrack + 0.04, ANCHORS.threatIntel[2]],
        [1.2, yTrack + 0.16, 0.95],
        [ANCHORS.swarmHub[0], yTrack + 0.25, ANCHORS.swarmHub[2]],
      ],
      0xf47721,
      0.024
    );
    const cSwarmToSoar = makeConduit(
      [
        [ANCHORS.swarmHub[0], yTrack + 0.25, ANCHORS.swarmHub[2]],
        [1.35, yTrack + 0.16, -0.9],
        [ANCHORS.soar[0], yTrack + 0.04, ANCHORS.soar[2]],
      ],
      0xf47721,
      0.026
    );
    const cSoarContain = makeConduit(
      [
        [ANCHORS.soar[0], yTrack, ANCHORS.soar[2]],
        [1.25, yTrack + 0.08, -2.5],
        [-1.8, yTrack + 0.08, -2.5],
        [ANCHORS.gateway[0], yTrack, ANCHORS.gateway[2]],
      ],
      0xf47721,
      0.024
    );
    const cSoarEndpoint = makeConduit(
      [
        [ANCHORS.soar[0], yTrack, ANCHORS.soar[2]],
        [1.6, yTrack, 0.75],
        [ANCHORS.endpointCluster[0], yTrack, ANCHORS.endpointCluster[2]],
      ],
      0xf47721,
      0.024
    );
    const cRedTeamProbe = makeConduit(
      [
        [ANCHORS.redTeaming[0], yTrack + 0.04, ANCHORS.redTeaming[2]],
        [-2.9, yTrack + 0.12, -1.1],
        [ANCHORS.gateway[0], yTrack + 0.04, ANCHORS.gateway[2]],
      ],
      0x38bdf8,
      0.02
    );
    const cRedTeamEndpoint = makeConduit(
      [
        [ANCHORS.redTeaming[0], yTrack + 0.04, ANCHORS.redTeaming[2]],
        [-1.95, yTrack + 0.12, 0.2],
        [ANCHORS.endpointCluster[0], yTrack + 0.04, ANCHORS.endpointCluster[2]],
      ],
      0x38bdf8,
      0.02
    );
    const cLearningLoop = makeConduit(
      [
        [ANCHORS.redTeaming[0], yTrack + 0.1, ANCHORS.redTeaming[2]],
        [-1.2, yTrack + 0.28, -0.95],
        [ANCHORS.swarmHub[0], yTrack + 0.4, ANCHORS.swarmHub[2]],
        [1.2, yTrack + 0.28, 0.95],
        [ANCHORS.threatIntel[0], yTrack + 0.1, ANCHORS.threatIntel[2]],
      ],
      0x10b981,
      0.024
    );

    const allConduits = [
      cAttackerPath,
      cAttackIngress,
      cAttackLateral,
      cSiemLogs,
      cSiemToTI,
      cTIToSwarm,
      cSwarmToSoar,
      cSoarContain,
      cSoarEndpoint,
      cRedTeamProbe,
      cRedTeamEndpoint,
      cLearningLoop,
    ];

    // Pooled Data Packet Spheres
    const packetGeo = new THREE.SphereGeometry(0.068, 10, 10);
    const createPackets = (
      conduit: ReturnType<typeof makeConduit>,
      colorHex: number,
      count: number,
      speed: number
    ) => {
      const mat = new THREE.MeshBasicMaterial({ color: colorHex });
      const items = Array.from({ length: count }, (_, idx) => {
        const mesh = new THREE.Mesh(packetGeo, mat);
        mesh.visible = false;
        worldGroup.add(mesh);
        return { mesh, offset: idx / count };
      });
      return { conduit, mat, items, speed };
    };

    const pAttackerIn = createPackets(cAttackerPath, 0xf47721, 3, 0.75);
    const pAttackIn = createPackets(cAttackIngress, 0xf47721, 4, 0.65);
    const pAttackLat = createPackets(cAttackLateral, 0xf47721, 5, 0.45);
    const pSiem = createPackets(cSiemLogs, 0x38bdf8, 4, 0.55);
    const pSiemTI = createPackets(cSiemToTI, 0x38bdf8, 3, 0.55);
    const pTISwarm = createPackets(cTIToSwarm, 0xf47721, 3, 0.6);
    const pSwarmSoar = createPackets(cSwarmToSoar, 0xf47721, 3, 0.65);
    const pSoarGw = createPackets(cSoarContain, 0xf47721, 4, 0.55);
    const pSoarEp = createPackets(cSoarEndpoint, 0xf47721, 4, 0.55);
    const pRedGw = createPackets(cRedTeamProbe, 0x38bdf8, 3, 0.65);
    const pRedEp = createPackets(cRedTeamEndpoint, 0x38bdf8, 3, 0.65);
    const pLearn = createPackets(cLearningLoop, 0x10b981, 5, 0.45);

    const allPacketGroups = [
      pAttackerIn,
      pAttackIn,
      pAttackLat,
      pSiem,
      pSiemTI,
      pTISwarm,
      pSwarmSoar,
      pSoarGw,
      pSoarEp,
      pRedGw,
      pRedEp,
      pLearn,
    ];

    // --- 9. Interactive Pointer Orbit Controls ---
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let curYaw = 0;
    let curPitch = 0;

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      orbitTargetRef.current.yaw = Math.max(
        -0.55,
        Math.min(0.55, orbitTargetRef.current.yaw - dx * 0.0045)
      );
      orbitTargetRef.current.pitch = Math.max(
        -0.18,
        Math.min(0.24, orbitTargetRef.current.pitch + dy * 0.003)
      );
    };
    const onPointerUp = () => {
      dragging = false;
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    // --- 10. Resize Observer ---
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 1000;
      const h = container.clientHeight || 640;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, w < 768 ? 1.5 : 2));
      renderer.setSize(w, h, false);
    };
    const resizeObs = new ResizeObserver(handleResize);
    resizeObs.observe(container);

    // --- 11. Render Loop ---
    let rafId = 0;
    let lastTs = performance.now();
    let elapsed = 0;
    const tempVec = new THREE.Vector3();

    const colCyan = new THREE.Color(0x38bdf8);
    const colRed = new THREE.Color(0xef4444);
    const colOrange = new THREE.Color(0xf47721);
    const colGreen = new THREE.Color(0x10b981);

    let hasRenderedInitial = false;

    const renderFrame = (now: number) => {
      const dt = Math.max(0, Math.min(0.05, (now - lastTs) / 1000));
      lastTs = now;

      if (hasRenderedInitial && !isInViewRef.current && !dragging) {
        rafId = requestAnimationFrame(renderFrame);
        return;
      }
      hasRenderedInitial = true;

      if (!reducedMotion && isInViewRef.current && isPlayingRef.current) {
        elapsed += dt;
      }

      const p = simProgressRef.current;
      const w = container.clientWidth || 1000;
      const h = container.clientHeight || 640;
      const isCompact = w < 768;

      // Smooth orbit damping around isometric hero angle
      curYaw += (orbitTargetRef.current.yaw - curYaw) * 0.08;
      curPitch += (orbitTargetRef.current.pitch - curPitch) * 0.08;

      const baseDist = isCompact ? 18.8 : 14.5;
      const isoAzimuth = Math.PI * 0.25 + curYaw + (reducedMotion ? 0 : Math.sin(elapsed * 0.25) * 0.03);
      const isoElev = 0.62 + curPitch;
      camera.position.set(
        Math.cos(isoElev) * Math.sin(isoAzimuth) * baseDist,
        Math.sin(isoElev) * baseDist,
        Math.cos(isoElev) * Math.cos(isoAzimuth) * baseDist
      );
      camera.lookAt(0, 0.25, 0);
      camera.updateMatrixWorld();

      // Determine simulation phase envelopes
      const attackActive = p >= 0.0 && p < 0.72;
      const lateralActive = p >= 0.09 && p < 0.7;
      const siemActive = p >= 0.19 && p < 0.55;
      const tiActive = p >= 0.3 && p < 0.62;
      const swarmActive = p >= 0.41 && (p < 0.75 || p >= 0.91);
      const soarActive = p >= 0.53 && p < 0.78;
      const isolatedActive = p >= 0.64 && p < 0.88;
      const redTeamActive = p >= 0.75 && p < 0.87;
      const protectedActive = p >= 0.84;
      const learningActive = p >= 0.91;

      // Animate conduits & data packets
      const updatePacketGroup = (
        grp: ReturnType<typeof createPackets>,
        active: boolean,
        emissiveBoost = 0.85
      ) => {
        grp.conduit.mat.opacity = active ? 0.82 : 0.16;
        grp.conduit.mat.emissiveIntensity = active ? emissiveBoost : 0.18;
        grp.items.forEach((item) => {
          item.mesh.visible = active && !reducedMotion;
          if (!item.mesh.visible) return;
          const t = (elapsed * grp.speed + item.offset) % 1;
          item.mesh.position.copy(grp.conduit.curve.getPointAt(t));
        });
      };

      updatePacketGroup(pAttackerIn, attackActive, 1.15);
      updatePacketGroup(pAttackIn, attackActive, 1.1);
      updatePacketGroup(pAttackLat, lateralActive, 1.1);
      updatePacketGroup(pSiem, siemActive, 0.9);
      updatePacketGroup(pSiemTI, tiActive || siemActive, 0.9);
      updatePacketGroup(pTISwarm, tiActive, 1.0);
      updatePacketGroup(pSwarmSoar, soarActive, 1.0);
      updatePacketGroup(pSoarGw, soarActive || isolatedActive, 1.0);
      updatePacketGroup(pSoarEp, soarActive || isolatedActive, 1.0);
      updatePacketGroup(pRedGw, redTeamActive, 1.0);
      updatePacketGroup(pRedEp, redTeamActive, 1.0);
      updatePacketGroup(pLearn, learningActive, 1.1);

      // Attacker unit & Target asset impact pulse
      attackerUnit.ringMat.emissiveIntensity = attackActive ? 1.15 : 0.25;
      attackerUnit.visorMat.emissiveIntensity = attackActive ? 1.45 : 0.35;
      attackerUnit.screenMat.emissiveIntensity = attackActive ? 1.05 : 0.2;
      if (!reducedMotion) {
        attackerUnit.group.position.y =
          ANCHORS.externalAttacker[1] + Math.sin(elapsed * 2.1) * 0.025;
      }

      const targetImpactActive = p >= 0.07 && p < 0.72;
      const targetPulse = !reducedMotion ? 0.5 + 0.5 * Math.sin(elapsed * 4.5) : 0.7;
      targetHitMat.opacity +=
        ((targetImpactActive ? 0.32 + targetPulse * 0.32 : 0) - targetHitMat.opacity) * 0.14;
      targetHitRing.scale.setScalar(
        targetImpactActive ? 0.95 + targetPulse * 0.18 : 0.95
      );

      // Update infrastructure status LEDs (Red alert -> Amber isolation -> Green verified)
      const targetInfraColor = protectedActive
        ? colGreen
        : isolatedActive
          ? colOrange
          : lateralActive
            ? colRed
            : colCyan;

      endpointLedMat.color.lerp(targetInfraColor, 0.12);
      endpointLedMat.emissive.lerp(targetInfraColor, 0.12);
      clusterA.ledMats.forEach((m) => {
        m.color.lerp(targetInfraColor, 0.12);
        m.emissive.lerp(targetInfraColor, 0.12);
      });
      clusterB.ledMats.forEach((m) => {
        m.color.lerp(protectedActive ? colGreen : colCyan, 0.12);
        m.emissive.lerp(protectedActive ? colGreen : colCyan, 0.12);
      });

      // Endpoint isolation barrier & Gateway firewall drop plane (Step 7..8)
      const isoTarget = isolatedActive ? 0.34 : 0;
      isolationMat.opacity += (isoTarget - isolationMat.opacity) * 0.14;
      isolationMat.color.lerp(protectedActive ? colGreen : colOrange, 0.15);
      isolationMat.emissive.lerp(protectedActive ? colGreen : colOrange, 0.15);

      const fwTarget = isolatedActive || redTeamActive ? 0.42 : 0;
      firewallGateMat.opacity += (fwTarget - firewallGateMat.opacity) * 0.14;
      firewallGateMat.color.lerp(protectedActive ? colGreen : colOrange, 0.15);

      // SIEM detection scanning ring (Step 3)
      if (siemActive && !reducedMotion) {
        const sPhase = (elapsed * 0.85) % 1;
        scanRing.scale.setScalar(0.5 + sPhase * 3.8);
        scanRingMat.opacity = (1 - sPhase) * 0.45;
      } else {
        scanRingMat.opacity = 0;
      }

      // Swarm Hub core intensity & subtle disc motion
      swarmCoreMat.emissiveIntensity = swarmActive || learningActive ? 1.4 : 0.72;
      swarmCoreMat.emissive.lerp(protectedActive ? colGreen : colOrange, 0.08);
      coreDiscs.forEach((d, idx) => {
        if (!reducedMotion) {
          d.rotation.y = elapsed * (idx % 2 === 0 ? 0.3 : -0.25);
        }
      });

      // Identity, Endpoint, Network Agents around Swarm Hub
      agentObjects.forEach((ag, idx) => {
        const active = swarmActive || soarActive || protectedActive;
        const c = protectedActive ? colGreen : swarmActive ? colOrange : colCyan;
        ag.bladeMat.color.lerp(c, 0.12);
        ag.bladeMat.emissive.lerp(c, 0.12);
        ag.bladeMat.emissiveIntensity = active ? 1.15 : 0.35;
        if (!reducedMotion) {
          ag.group.position.y = ANCHORS.agentIdentity[1] + Math.sin(elapsed * 2 + idx) * 0.02;
        }
      });

      // Highlight subsystem collars
      const subMap: Record<AcisSubsystemId, ReturnType<typeof createSubsystemRack> | null> = {
        siem: siemRack,
        "threat-intel": tiRack,
        swarm: null,
        soar: soarRack,
        "red-teaming": redTeamRack,
      };
      SUBSYSTEM_LIST.forEach((sub) => {
        const rack = subMap[sub.id];
        if (!rack) return;
        const isStepActive = sub.activeSteps.includes(activeStepRef.current);
        const isSelected = selectedRef.current === sub.id;
        rack.collarMat.emissiveIntensity = isSelected || isStepActive ? 1.25 : 0.35;
        rack.coreMat.emissiveIntensity = isSelected || isStepActive ? 1.35 : 0.65;
      });

      // Project Attacker label & 5 subtle interactive subsystem labels onto screen coordinates
      if (attackerLabelRef.current) {
        tempVec.set(
          ANCHORS.attackerLabelPos[0],
          isCompact ? 2.05 : 1.42,
          ANCHORS.attackerLabelPos[2]
        );
        tempVec.project(camera);
        const rawAx = (tempVec.x * 0.5 + 0.5) * w - (isCompact ? 28 : 0);
        const rawAy = (-tempVec.y * 0.5 + 0.5) * h - (isCompact ? 12 : 0);
        const ax = Math.max(52, Math.min(w - 58, rawAx));
        const ay = Math.max(36, Math.min(h - 38, rawAy));
        attackerLabelRef.current.style.transform = `translate3d(${ax.toFixed(1)}px, ${ay.toFixed(1)}px, 0) translate(-50%, -100%)`;
      }

      SUBSYSTEM_LIST.forEach((sub) => {
        const el = labelRefs.current[sub.id];
        if (!el) return;
        tempVec.set(...sub.position);
        tempVec.project(camera);
        const sx = Math.max(76, Math.min(w - 76, (tempVec.x * 0.5 + 0.5) * w));
        const sy = Math.max(44, Math.min(h - 44, (-tempVec.y * 0.5 + 0.5) * h));
        el.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -100%)`;
      });

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObs.disconnect();
      canvas.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      envTexture.dispose();
      packetGeo.dispose();
      allConduits.forEach((c) => {
        c.geo.dispose();
        c.mat.dispose();
      });
      allPacketGroups.forEach((g) => g.mat.dispose());
      worldGroup.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry?.dispose();
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material?.dispose();
        }
      });
      renderer.dispose();
    };
  }, [simProgressRef, isInViewRef, reducedMotion]);

  return (
    <div ref={containerRef} className="relative w-full h-full">
      <canvas
        ref={canvasRef}
        className="w-full h-full block select-none cursor-grab active:cursor-grabbing"
        aria-label="Interactive 3D ACIS Autonomous Cyber Defence Infrastructure showing SIEM, Threat Intelligence, Swarm Intelligence, SOAR, and Red Teaming"
      />

      {/* Subtle Interactive Subsystem & External Attacker Labels */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          ref={attackerLabelRef}
          className={`pointer-events-none absolute top-0 left-0 will-change-transform rounded-lg border px-2 sm:px-2.5 py-0.5 sm:py-1 text-[9px] sm:text-[10px] font-mono font-semibold uppercase tracking-[0.14em] backdrop-blur-md flex items-center gap-1.5 shadow-lg transition-colors duration-200 ${
            activeStepNumber <= 7
              ? "bg-[#1A0E0C]/92 border-[#F47721]/70 text-[#FDBA74]"
              : "bg-[#0B1220]/80 border-white/15 text-slate-400"
          }`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              activeStepNumber <= 7 ? "bg-[#F47721]" : "bg-slate-500"
            }`}
          />
          <span className="whitespace-nowrap">ATTACKER</span>
        </div>

        {SUBSYSTEM_LIST.map((sub) => {
          const isStepActive = sub.activeSteps.includes(activeStepNumber);
          const isSelected = selectedSubsystem === sub.id;
          const isHighlighted = isSelected || isStepActive;

          return (
            <button
              key={sub.id}
              type="button"
              ref={(el) => {
                labelRefs.current[sub.id] = el;
              }}
              onClick={() => onSelectSubsystem(isSelected ? null : sub.id)}
              className={`pointer-events-auto absolute top-0 left-0 will-change-transform rounded-lg border px-2.5 py-1 text-[10.5px] font-manrope font-semibold tracking-wide transition-colors duration-200 cursor-pointer backdrop-blur-md flex items-center gap-1.5 shadow-lg ${
                isHighlighted
                  ? "bg-[#111827]/95 border-[#F47721] text-white"
                  : "bg-[#0B1220]/85 border-white/15 text-[#CBD5E1] hover:border-[#F47721]/70 hover:text-white"
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  isHighlighted ? "bg-[#F47721]" : "bg-[#38BDF8]"
                }`}
              />
              <span className="whitespace-nowrap">{sub.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
