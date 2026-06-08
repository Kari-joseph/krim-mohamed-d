/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { ThemeMode } from '../types';

interface DesalinationLab3DProps {
  theme: ThemeMode;
}

export default function DesalinationLab3D({ theme }: DesalinationLab3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [activePreset, setActivePreset] = useState<'plant' | 'intake' | 'ro' | 'tank'>('plant');
  const [showFlow, setShowFlow] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  // Stats display
  const stats = [
    { value: '300 000', unit: 'm³/day', label: 'potable produced' },
    { value: '68 bar', unit: 'psi rating', label: 'HP feed pressure' },
    { value: '45%', unit: 'percentage', label: 'recovery rate' },
    { value: '99.8%', unit: 'rejection', label: 'salt rejection' },
    { value: '94%', unit: 'recovery', label: 'ERI energy recovery' },
    { value: '180 ppm', unit: 'TDS range', label: 'average permeate TDS' },
  ];

  // Camera presets
  const presets = {
    plant: { tx: 4, ty: 4, tz: 0, r: 35, ph: 0.45, th: 0.2 },
    intake: { tx: -16, ty: 1.5, tz: 0, r: 16, ph: 0.35, th: 0.5 },
    ro: { tx: 6, ty: 4, tz: -1, r: 18, ph: 0.38, th: 0.1 },
    tank: { tx: 18, ty: 5, tz: -3, r: 16, ph: 0.42, th: -0.3 },
  };

  // State refs to communicate with Three.js rendering loop
  const stateRef = useRef({
    theme,
    activePreset,
    showFlow,
    isPaused,
    phi: presets.plant.ph,
    theta: presets.plant.th,
    radius: presets.plant.r,
    target: new THREE.Vector3(4, 4, 0),
    destTarget: new THREE.Vector3(4, 4, 0),
  });

  useEffect(() => {
    stateRef.current.theme = theme;
  }, [theme]);

  useEffect(() => {
    stateRef.current.showFlow = showFlow;
  }, [showFlow]);

  useEffect(() => {
    stateRef.current.isPaused = isPaused;
  }, [isPaused]);

  // Handle Preset Transitions
  const handlePresetChange = (preset: 'plant' | 'intake' | 'ro' | 'tank') => {
    setActivePreset(preset);
    const p = presets[preset];
    stateRef.current.destTarget.set(p.tx, p.ty, p.tz);
    stateRef.current.phi = p.ph;
    stateRef.current.theta = p.th;
    stateRef.current.radius = p.r;
  };

  useEffect(() => {
    const wrap = mountRef.current;
    if (!wrap) return;

    // Dimensions
    const W = wrap.clientWidth;
    const H = 480;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setSize(W, H);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const getBgColor = () => (stateRef.current.theme === 'orange' ? 0x070400 : 0x020714);
    renderer.setClearColor(getBgColor(), 1);
    wrap.appendChild(renderer.domElement);

    // Scene
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(getBgColor(), 0.02);

    // Camera
    const camera = new THREE.PerspectiveCamera(45, W / H, 0.1, 500);
    const initialP = presets[stateRef.current.activePreset];
    camera.position.set(
      initialP.tx + initialP.r * Math.sin(initialP.th) * Math.cos(initialP.ph),
      initialP.ty + initialP.r * Math.sin(initialP.ph),
      initialP.tz + initialP.r * Math.cos(initialP.th) * Math.cos(initialP.ph)
    );

    // Lights
    const ambientLight = new THREE.AmbientLight(0x2d3b4e, 1.2);
    scene.add(ambientLight);

    const sun = new THREE.DirectionalLight(0xffedd9, 1.5);
    sun.position.set(25, 45, 15);
    sun.castShadow = true;
    sun.shadow.mapSize.width = 1024;
    sun.shadow.mapSize.height = 1024;
    sun.shadow.camera.near = 0.5;
    sun.shadow.camera.far = 100;
    const shadowDist = 30;
    sun.shadow.camera.left = -shadowDist;
    sun.shadow.camera.right = shadowDist;
    sun.shadow.camera.top = shadowDist;
    sun.shadow.camera.bottom = -shadowDist;
    scene.add(sun);

    const hemlight = new THREE.HemisphereLight(0x7fbfff, 0x1b2d42, 0.5);
    scene.add(hemlight);

    const getAccentColors = () => {
      const isO = stateRef.current.theme === 'orange';
      return {
        accent: isO ? 0xf472b6 : 0x00a8e8, // Pinkish-orange vs Cyan-blue
        accent2: isO ? 0xf05a28 : 0x38c5f5,
      };
    };

    const colors = getAccentColors();
    const seaGlow = new THREE.PointLight(colors.accent, 2.5, 20);
    seaGlow.position.set(-16, 2, 0);
    scene.add(seaGlow);

    const roGlow = new THREE.PointLight(colors.accent2, 2.5, 20);
    roGlow.position.set(6, 4, -1);
    scene.add(roGlow);

    // Materials helper
    const materials = {
      concrete: new THREE.MeshStandardMaterial({ color: 0x223242, roughness: 0.8 }),
      steel: new THREE.MeshStandardMaterial({ color: 0x1d354a, metalness: 0.8, roughness: 0.3 }),
      steelBrushed: new THREE.MeshStandardMaterial({ color: 0x2b4c69, metalness: 0.9, roughness: 0.15 }),
      accent: new THREE.MeshStandardMaterial({ color: colors.accent, emissive: colors.accent, emissiveIntensity: 0.3, roughness: 0.4 }),
      accent2: new THREE.MeshStandardMaterial({ color: colors.accent2, emissive: colors.accent2, emissiveIntensity: 0.25, roughness: 0.5 }),
      seawater: new THREE.MeshStandardMaterial({ color: 0x00446b, transparent: true, opacity: 0.78, roughness: 0.2 }),
      seaDeep: new THREE.MeshStandardMaterial({ color: 0x011b2b, roughness: 0.9 }),
      heavyPipe: new THREE.MeshStandardMaterial({ color: 0x0b2133, roughness: 0.6 }),
      pipeClean: new THREE.MeshStandardMaterial({ color: 0x015478, emissive: 0x002c4f, roughness: 0.4 }),
      baseGround: new THREE.MeshStandardMaterial({ color: 0x0b1621, roughness: 0.9 }),
      buildingSheet: new THREE.MeshStandardMaterial({ color: 0x122432, roughness: 0.7, metalness: 0.5 }),
      glass: new THREE.MeshStandardMaterial({ color: colors.accent, transparent: true, opacity: 0.25, roughness: 0.1 }),
      brineFluid: new THREE.MeshStandardMaterial({ color: 0x002280, transparent: true, opacity: 0.8, roughness: 0.3 }),
      roof: new THREE.MeshStandardMaterial({ color: 0x162a3a, roughness: 0.7 }),
    };

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Core Floor Grid / Ground
    const ground = new THREE.Mesh(new THREE.BoxGeometry(86, 0.4, 52), materials.baseGround);
    ground.position.set(3, -0.6, 0);
    ground.receiveShadow = true;
    rootGroup.add(ground);

    // 1. RAW SEA WATER INTAKE TOWER
    const seaIntakeGroup = new THREE.Group();
    const seaWaterMesh = new THREE.Mesh(new THREE.BoxGeometry(32, 1.4, 25), materials.seawater);
    seaWaterMesh.position.set(-18, -0.6, 0);
    seaWaterMesh.receiveShadow = true;
    seaIntakeGroup.add(seaWaterMesh);

    const seaFloor = new THREE.Mesh(new THREE.BoxGeometry(32, 0.5, 25), materials.seaDeep);
    seaFloor.position.set(-18, -2.5, 0);
    seaIntakeGroup.add(seaFloor);

    // Intake crib vertical shaft
    const cribTower = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 3.8, 16), materials.steel);
    cribTower.position.set(-20, -1, 0);
    cribTower.castShadow = true;
    seaIntakeGroup.add(cribTower);

    const cribHead = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.3, 0.6, 16), materials.steelBrushed);
    cribHead.position.set(-20, -2.6, 0);
    seaIntakeGroup.add(cribHead);

    // Connecting main intake GRP conduit to pretreatment
    const intakePiping = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 11, 12), materials.heavyPipe);
    intakePiping.rotation.z = Math.PI / 2;
    intakePiping.position.set(-14.5, -0.6, 0);
    seaIntakeGroup.add(intakePiping);

    seaIntakeGroup.position.set(-12, 0, 0);
    rootGroup.add(seaIntakeGroup);

    // 2. CHEMICAL PRETREATMENT / LAMELLES & DAF CLARIFIER
    const pretreatGroup = new THREE.Group();
    const pad = new THREE.Mesh(new THREE.BoxGeometry(8, 0.4, 8), materials.concrete);
    pad.position.set(0, -0.2, 3);
    pad.receiveShadow = true;
    pretreatGroup.add(pad);

    // Multi-media structural filters
    const filterCylinders: THREE.Mesh[] = [];
    for (let i = 0; i < 3; i++) {
      const fTank = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, 4.4, 18), materials.heavyPipe);
      fTank.position.set(-2.5 + i * 2.5, 2.0, 3);
      fTank.castShadow = true;
      fTank.receiveShadow = true;
      pretreatGroup.add(fTank);
      filterCylinders.push(fTank);

      const fRing = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.25, 0.2, 18), materials.accent);
      fRing.position.set(-2.5 + i * 2.5, 4.15, 3);
      pretreatGroup.add(fRing);
    }
    pretreatGroup.position.set(-4, 0, 0);
    rootGroup.add(pretreatGroup);

    // 3. REVERSE OSMOSIS building enclosure (Industrial framing)
    const roGroup = new THREE.Group();
    const roSlab = new THREE.Mesh(new THREE.BoxGeometry(14, 0.4, 10), materials.concrete);
    roSlab.position.set(6, -0.2, 0);
    roSlab.receiveShadow = true;
    roGroup.add(roSlab);

    // Structural columns
    const columns = [
      [-1, -4.8], [-1, 4.8], [6, -4.8], [6, 4.8], [13, -4.8], [13, 4.8]
    ];
    columns.forEach(([colX, colZ]) => {
      const col = new THREE.Mesh(new THREE.BoxGeometry(0.3, 5.8, 0.3), materials.buildingSheet);
      col.position.set(colX, 2.7, colZ);
      roGroup.add(col);
    });

    const rearWall = new THREE.Mesh(new THREE.BoxGeometry(14, 5.8, 0.2), materials.buildingSheet);
    rearWall.position.set(6, 2.7, -4.9);
    rearWall.receiveShadow = true;
    roGroup.add(rearWall);

    const roRoof = new THREE.Mesh(new THREE.BoxGeometry(14.4, 0.3, 10.4), materials.roof);
    roRoof.position.set(6, 5.8, 0);
    roRoof.castShadow = true;
    roGroup.add(roRoof);

    // Render 10 RO Pressure vessels (high pressure tubes) arranged inside the building
    const vesselTubes: THREE.Mesh[] = [];
    for (let level = 0; level < 2; level++) {
      for (let col = 0; col < 5; col++) {
        const vessel = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 3.2, 16), materials.steelBrushed);
        vessel.rotation.z = Math.PI / 2;
        vessel.position.set(2.2 + col * 2, 1.4 + level * 2.2, -1.8 + level * 3.4);
        vessel.castShadow = true;
        roGroup.add(vessel);
        vesselTubes.push(vessel);

        // Fitting brackets
        const hpRing = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.47, 0.15, 12), materials.accent);
        hpRing.rotation.z = Math.PI / 2;
        hpRing.position.set(2.2 + col * 2, 1.4 + level * 2.2, -1.8 + level * 3.4);
        roGroup.add(hpRing);
      }
    }

    // High Pressure Pump and split case motor
    const hpPumpBase = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.8, 1.1), materials.steel);
    hpPumpBase.position.set(2.2, 0.4, 2.4);
    roGroup.add(hpPumpBase);

    const hpMotor = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 1.6, 16), materials.accent2);
    hpMotor.rotation.z = Math.PI / 2;
    hpMotor.position.set(2.2, 0.4, 2.4);
    roGroup.add(hpMotor);

    roGroup.position.set(1, 0, -4);
    rootGroup.add(roGroup);

    // 4. ENERGY RECOVERY UNITS (ERI PX Q300 Pressure Exchanger rotors)
    const eriGroup = new THREE.Group();
    const eriSlab = new THREE.Mesh(new THREE.BoxGeometry(6, 0.4, 4), materials.concrete);
    eriSlab.position.set(13.5, -0.2, 3.5);
    eriSlab.receiveShadow = true;
    eriGroup.add(eriSlab);

    const pxExchangeRotors: THREE.Mesh[] = [];
    for (let i = 0; i < 3; i++) {
      // Outer shell
      const shell = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 1.8, 20), materials.steelBrushed);
      shell.position.set(12.0 + i * 1.5, 0.9, 3.5);
      shell.castShadow = true;
      eriGroup.add(shell);

      // Rotating inner wheel
      const pxWheel = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 1.5, 8), materials.accent);
      pxWheel.position.set(12.0 + i * 1.5, 0.9, 3.5);
      eriGroup.add(pxWheel);
      pxExchangeRotors.push(pxWheel);
    }
    rootGroup.add(eriGroup);

    // 5. POTABLE WATER STORAGE & REMINERALIZATION TANK
    const tankGroup = new THREE.Group();
    const tankPad = new THREE.Mesh(new THREE.BoxGeometry(11, 0.4, 11), materials.concrete);
    tankPad.position.set(0, -0.2, 0);
    tankPad.receiveShadow = true;
    tankGroup.add(tankPad);

    const mainReservoir = new THREE.Mesh(new THREE.CylinderGeometry(4.6, 4.6, 7.5, 32), materials.steel);
    mainReservoir.position.set(0, 3.75, 0);
    mainReservoir.castShadow = true;
    mainReservoir.receiveShadow = true;
    tankGroup.add(mainReservoir);

    const topCone = new THREE.Mesh(new THREE.ConeGeometry(4.8, 1.6, 32), materials.roof);
    topCone.position.set(0, 8.35, 0);
    tankGroup.add(topCone);

    // Band markers
    const levelBand = new THREE.Mesh(new THREE.CylinderGeometry(4.65, 4.65, 0.25, 32), materials.accent2);
    levelBand.position.set(0, 5.8, 0);
    tankGroup.add(levelBand);

    tankGroup.position.set(23, 0, -3);
    rootGroup.add(tankGroup);

    // 6. HIGH SALINITY BRINE REJECT & OUTFALL CONDUIT
    const brineGroup = new THREE.Group();
    const brinePipe = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 14, 8), materials.brineFluid);
    brinePipe.rotation.z = Math.PI / 2;
    brinePipe.position.set(-11, -1.2, 4.5);
    brineGroup.add(brinePipe);

    const diffuser = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.5, 12), materials.steelBrushed);
    diffuser.rotation.x = Math.PI / 2;
    diffuser.position.set(-18, -2.1, 4.5);
    brineGroup.add(diffuser);

    brineGroup.position.set(-6, -0.4, 4);
    rootGroup.add(brineGroup);

    // 7. PIPING INTERCONNECTORS
    const interconnectPipingGroup = new THREE.Group();
    const addPipe = (from: number[], to: number[], r = 0.16) => {
      const dx = to[0] - from[0];
      const dy = to[1] - from[1];
      const dz = to[2] - from[2];
      const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);
      const mid = [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2, (from[2] + to[2]) / 2];

      const connector = new THREE.Mesh(new THREE.CylinderGeometry(r, r, distance, 8), materials.pipeClean);
      connector.position.set(mid[0], mid[1], mid[2]);
      connector.lookAt(new THREE.Vector3(to[0], to[1], to[2]));
      connector.rotateX(Math.PI / 2);
      interconnectPipingGroup.add(connector);
    };

    // Connections between parts
    addPipe([-12, -0.2, 0], [-4, -0.2, 3]);
    addPipe([-4, -0.2, 3], [1, -0.2, -4]);
    addPipe([1, -0.2, -4], [18, -0.2, 3.5]); // Pretreated inlet to Ro/Eri back
    addPipe([18, -0.2, 3.5], [23, -0.2, -3]); // RO Permeate manifold heading to calcite remineralization/storage tank

    rootGroup.add(interconnectPipingGroup);

    // 8. ACTIVE DESALINATION PARTICLE FLUID ENGINE
    const particlesArray: THREE.Mesh[] = [];

    const triggerParticleSpawn = (type: 'seawater' | 'potable' | 'brine') => {
      const pColor = type === 'seawater' ? 0x0088ff : type === 'potable' ? 0x00ebff : 0x0a22bf;
      const pGeo = new THREE.SphereGeometry(0.12, 6, 4);
      const pMat = new THREE.MeshPhongMaterial({
        color: pColor,
        emissive: pColor,
        emissiveIntensity: 0.5,
        transparent: true,
        opacity: 0.85,
      });

      const pMesh = new THREE.Mesh(pGeo, pMat);

      let velocity = new THREE.Vector3();
      let lifespan = 200;

      if (type === 'seawater') {
        pMesh.position.set(-24 + Math.random() * 2, -1 + Math.random() * 0.4, (Math.random() - 0.5) * 2);
        velocity.set(0.14, 0, 0);
        lifespan = 200;
      } else if (type === 'potable') {
        pMesh.position.set(7, 1.2 + Math.random() * 1.5, -4.5 + Math.random() * 2);
        velocity.set(0.1, 0, 0.05);
        lifespan = 180;
      } else {
        pMesh.position.set(7, -0.3, 4.5);
        velocity.set(-0.13, -0.015, -0.01);
        lifespan = 155;
      }

      const particleData = {
        mesh: pMesh,
        vel: velocity,
        life: 0,
        maxLife: lifespan,
      };

      // Attaching data dynamically to three object properties securely
      (pMesh as any).customData = particleData;

      particlesArray.push(pMesh);
      scene.add(pMesh);
    };

    // User drag handler variables
    let isUserDragging = false;
    let oldPointerX = 0;
    let oldPointerY = 0;

    const setupOrbitControls = () => {
      const element = renderer.domElement;

      const onMouseDown = (e: MouseEvent) => {
        isUserDragging = true;
        oldPointerX = e.clientX;
        oldPointerY = e.clientY;
      };

      const onTouchStart = (e: TouchEvent) => {
        if (e.touches.length === 1) {
          isUserDragging = true;
          oldPointerX = e.touches[0].clientX;
          oldPointerY = e.touches[0].clientY;
        }
      };

      const onMouseUp = () => {
        isUserDragging = false;
      };

      const onMouseMove = (e: MouseEvent) => {
        if (!isUserDragging) return;
        const dx = e.clientX - oldPointerX;
        const dy = e.clientY - oldPointerY;

        stateRef.current.theta -= dx * 0.005;
        stateRef.current.phi = Math.max(0.05, Math.min(Math.PI / 2.1, stateRef.current.phi + dy * 0.005));

        oldPointerX = e.clientX;
        oldPointerY = e.clientY;
      };

      const onTouchMove = (e: TouchEvent) => {
        if (!isUserDragging || e.touches.length !== 1) return;
        const dx = e.touches[0].clientX - oldPointerX;
        const dy = e.touches[0].clientY - oldPointerY;

        stateRef.current.theta -= dx * 0.005;
        stateRef.current.phi = Math.max(0.05, Math.min(Math.PI / 2.1, stateRef.current.phi + dy * 0.005));

        oldPointerX = e.touches[0].clientX;
        oldPointerY = e.touches[0].clientY;
      };

      const onWheel = (e: WheelEvent) => {
        stateRef.current.radius = Math.max(10, Math.min(65, stateRef.current.radius + e.deltaY * 0.04));
        e.preventDefault();
      };

      element.addEventListener('mousedown', onMouseDown);
      element.addEventListener('touchstart', onTouchStart, { passive: true });
      window.addEventListener('mouseup', onMouseUp);
      window.addEventListener('touchend', onMouseUp);
      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('touchmove', onTouchMove, { passive: true });
      element.addEventListener('wheel', onWheel, { passive: false });

      return () => {
        element.removeEventListener('mousedown', onMouseDown);
        element.removeEventListener('touchstart', onTouchStart);
        window.removeEventListener('mouseup', onMouseUp);
        window.removeEventListener('touchend', onMouseUp);
        window.removeEventListener('mousemove', onMouseMove);
        window.removeEventListener('touchmove', onTouchMove);
        element.removeEventListener('wheel', onWheel);
      };
    };

    const cleanupControls = setupOrbitControls();

    let animationFrameId = 0;
    let cycle = 0;

    // Render loop
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      if (!stateRef.current.isPaused) {
        cycle++;
      }

      // Smooth camera interpolation towards presets
      stateRef.current.target.lerp(stateRef.current.destTarget, 0.06);
      const target = stateRef.current.target;
      const radius = stateRef.current.radius;
      const theta = stateRef.current.theta;
      const phi = stateRef.current.phi;

      camera.position.set(
        target.x + radius * Math.sin(theta) * Math.cos(phi),
        target.y + radius * Math.sin(phi),
        target.z + radius * Math.cos(theta) * Math.cos(phi)
      );
      camera.lookAt(target);

      // Animate rotative energy exchangers and motors when active
      if (!stateRef.current.isPaused) {
        pxExchangeRotors.forEach((r, idx) => {
          r.rotation.y += 0.035 * (1 + idx * 0.15);
        });

        // Pulsating light effects in desalination channels
        seaGlow.intensity = 2.0 + Math.sin(cycle * 0.04) * 0.45;
        roGlow.intensity = 2.2 + Math.sin(cycle * 0.06) * 0.35;

        // Active particle flow simulation
        if (stateRef.current.showFlow && cycle % 3 === 0) {
          if (Math.random() < 0.7) triggerParticleSpawn('seawater');
          if (Math.random() < 0.5) triggerParticleSpawn('potable');
          if (Math.random() < 0.35) triggerParticleSpawn('brine');
        }

        // Cycle through current active particles
        for (let i = particlesArray.length - 1; i >= 0; i--) {
          const p = particlesArray[i];
          const data = (p as any).customData;
          if (data) {
            data.life++;
            p.position.add(data.vel);
            (p.material as any).opacity = (1 - data.life / data.maxLife) * 0.85;

            if (data.life >= data.maxLife) {
              scene.remove(p);
              p.geometry.dispose();
              (p.material as THREE.Material).dispose();
              particlesArray.splice(i, 1);
            }
          }
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      const newW = wrap.clientWidth;
      renderer.setSize(newW, H);
      camera.aspect = newW / H;
      camera.updateProjectionMatrix();
    };
    window.addEventListener('resize', handleResize);

    // Initial trigger
    handlePresetChange('plant');

    // Return cleanup routine
    return () => {
      window.removeEventListener('resize', handleResize);
      cleanupControls();
      cancelAnimationFrame(animationFrameId);

      // Dispose geometries and materials
      rootGroup.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          if (object.geometry) object.geometry.dispose();
          if (object.material) {
            if (Array.isArray(object.material)) {
              object.material.forEach((mat) => mat.dispose());
            } else {
              object.material.dispose();
            }
          }
        }
      });

      particlesArray.forEach((p) => {
        scene.remove(p);
        p.geometry.dispose();
        if (Array.isArray(p.material)) {
          p.material.forEach((m) => m.dispose());
        } else {
          p.material.dispose();
        }
      });

      seaGlow.dispose();
      roGlow.dispose();
      ambientLight.dispose();
      sun.dispose();
      hemlight.dispose();

      if (wrap.contains(renderer.domElement)) {
        wrap.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div id="lab3d" className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden backdrop-blur-xl shadow-2xl transition-all duration-300">
      
      {/* 300 000 m³/day Water Lab Branding Header */}
      <div className="bg-slate-950/40 border-b border-white/10 px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 backdrop-blur-md">
        <div>
          <span className="text-cyan-400 font-mono text-xs tracking-widest uppercase block mb-1">Interactive 3D Sandbox</span>
          <h3 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
            Desalination Process Laboratory
          </h3>
        </div>
        
        {/* Toggle Preset Views */}
        <div className="flex flex-wrap gap-2">
          {(['plant', 'intake', 'ro', 'tank'] as const).map((viewKey) => {
            const labels = { plant: 'Master Plant', intake: 'Seawater Intake', ro: 'Reverse Osmosis', tank: 'Potable Storage' };
            const isSel = activePreset === viewKey;
            return (
              <button
                key={viewKey}
                id={`btn-view-${viewKey}`}
                onClick={() => handlePresetChange(viewKey)}
                className={`px-3 py-1.5 rounded-lg font-mono text-xs tracking-wider uppercase border transition-all duration-200 cursor-pointer ${
                  isSel
                    ? theme === 'orange'
                      ? 'bg-orange-500 border-orange-400 text-slate-950 font-semibold shadow-lg shadow-orange-500/20'
                      : 'bg-cyan-500 border-cyan-400 text-slate-950 font-semibold shadow-lg shadow-cyan-500/20'
                    : 'bg-white/5 border-white/10 text-slate-400 hover:border-white/20 hover:text-slate-200 backdrop-blur-sm'
                }`}
              >
                {labels[viewKey]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Simulator Drawing Canvas Mount Area */}
      <div className="relative w-full h-[480px] bg-slate-950/70" ref={mountRef}>
        <div className="absolute top-4 left-4 bg-slate-950/70 backdrop-blur-md border border-white/10 py-2.5 px-4 rounded-xl z-10 max-w-sm pointer-events-none">
          <span className="text-slate-500 font-mono text-[9px] block uppercase tracking-widest leading-none mb-1">Interactive Guidance</span>
          <p className="text-xs text-slate-350 leading-relaxed">
            Drag to Rotate Camera. Mouse-scroll to Zoom. Feel free to pivot around the industrial assets to inspect alignment and mechanical grids.
          </p>
        </div>

        {/* Floating status tag indicator */}
        <div className="absolute top-4 right-4 flex items-center gap-2 bg-slate-950/70 backdrop-blur-md border border-white/10 py-1.5 px-4 rounded-full z-10 pointer-events-none">
          <span className={`w-2 h-2 rounded-full ${showFlow && !isPaused ? 'bg-emerald-400 animate-pulse' : 'bg-slate-600'}`}></span>
          <span className="font-mono text-[10px] tracking-wider text-slate-300 uppercase">
            {showFlow && !isPaused ? 'Hydraulic Flow Active' : 'Hydraulic Systems Standby'}
          </span>
        </div>
      </div>

      {/* Operating Simulation Dashboard Controls */}
      <div className="bg-slate-950/40 border-t border-white/10 p-4 flex flex-col sm:flex-row items-center justify-between gap-4 backdrop-blur-md">
        <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
          <button
            onClick={() => setShowFlow(!showFlow)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-mono text-xs tracking-wider uppercase border cursor-pointer transition-all duration-300 ${
              showFlow
                ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300 shadow-md shadow-emerald-500/10'
                : 'bg-white/5 border-white/10 text-slate-450 hover:text-slate-200 hover:border-white/20'
            }`}
          >
            <span className={`w-3 h-3 rounded-full border border-current flex items-center justify-center text-[8px] ${showFlow ? 'bg-current' : ''}`}></span>
            ⚡ Simulate Water Flow
          </button>

          <button
            onClick={() => setIsPaused(!isPaused)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg font-mono text-xs tracking-wider uppercase border border-white/10 bg-white/5 text-slate-300 hover:border-white/20 hover:text-white transition-all cursor-pointer"
          >
            {isPaused ? '▶ Resume Motor Rotation' : '⏸ Pause Simulation'}
          </button>
        </div>

        <div className="text-right w-full sm:w-auto hidden md:block">
          <span className="text-[11px] font-mono text-slate-500 uppercase tracking-widest">
            3D Graphics Engine: Pure WebGL / Three.js
          </span>
        </div>
      </div>

      {/* Grid of Key Technical Process Stats */}
      <div className="grid grid-cols-2 md:grid-cols-6 border-t border-white/10 divide-x divide-y md:divide-y-0 divide-white/10 bg-slate-950/35">
        {stats.map((stat, idx) => (
          <div key={idx} className="p-4 flex flex-col justify-center bg-transparent hover:bg-white/5 transition-colors duration-200">
            <span className="text-xs font-mono text-slate-500 uppercase tracking-wider block mb-1">
              {stat.label}
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-lg font-bold tracking-tight text-white">{stat.value}</span>
              <span className="text-[10px] text-cyan-400 font-mono uppercase">{stat.unit}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
