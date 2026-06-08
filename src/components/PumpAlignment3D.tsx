/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export default function PumpAlignment3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Alignment settings in state (controlled by user sliders)
  const [verticalOffset, setVerticalOffset] = useState(0.45); // in mm (0 to 1 mm, target is 0.00)
  const [radialAngle, setRadialAngle] = useState(0.38); // in degrees (-1 to 1 deg, target is 0.00)
  const [shimFront, setShimFront] = useState(0.40); // Shimming adjustment front feet
  const [shimRear, setShimRear] = useState(0.50); // Shimming adjustment rear feet

  // Derived real alignment calculations
  const parsedVert = Math.abs(verticalOffset - 0.00).toFixed(2);
  const parsedAng = Math.abs(radialAngle - 0.00).toFixed(2);
  const totalOffsetVal = (parseFloat(parsedVert) * 0.4 + parseFloat(parsedAng) * 0.6);
  
  let statusText = 'Critical Misalignment - Severe Vibration';
  let statusColor = 'text-red-400 bg-red-500/10 border-red-500/20';
  
  if (totalOffsetVal < 0.05) {
    statusText = 'Excellent (API 610 Standard Passed)';
    statusColor = 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
  } else if (totalOffsetVal < 0.18) {
    statusText = 'Acceptable (Commercial Limit Met)';
    statusColor = 'text-amber-400 bg-yellow-500/10 border-yellow-500/20';
  }

  // Ref to communicate with Three.js rendering loop
  const valuesRef = useRef({
    verticalOffset,
    radialAngle,
    shimFront,
    shimRear,
  });

  useEffect(() => {
    valuesRef.current = { verticalOffset, radialAngle, shimFront, shimRear };
  }, [verticalOffset, radialAngle, shimFront, shimRear]);

  // Handle automatic shim calibration assistant
  const performAutoCalibrate = () => {
    setVerticalOffset(0.00);
    setRadialAngle(0.00);
    setShimFront(0.00);
    setShimRear(0.00);
  };

  useEffect(() => {
    const parentContainer = containerRef.current;
    if (!parentContainer) return;

    const width = parentContainer.clientWidth;
    const height = 400;

    // WebGL Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.setClearColor(0x020714, 1);
    parentContainer.appendChild(renderer.domElement);

    // Scene
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x020714, 0.03);

    // Camera
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(-6, 7, 10);

    // Lights
    const ambientLight = new THREE.AmbientLight(0x32485a, 1.4);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(0xfff5e6, 1.6);
    mainLight.position.set(-5, 12, 5);
    mainLight.castShadow = true;
    mainLight.shadow.mapSize.width = 512;
    mainLight.shadow.mapSize.height = 512;
    scene.add(mainLight);

    const supportLight = new THREE.DirectionalLight(0x38c5f5, 0.5);
    supportLight.position.set(5, 5, -5);
    scene.add(supportLight);

    // Materials
    const materials = {
      basePlate: new THREE.MeshStandardMaterial({ color: 0x182433, roughness: 0.7 }),
      pumpCasing: new THREE.MeshStandardMaterial({ color: 0x015468, roughness: 0.4 }),
      motorCasing: new THREE.MeshStandardMaterial({ color: 0xf07800, roughness: 0.3, metalness: 0.2 }),
      steelShaft: new THREE.MeshStandardMaterial({ color: 0xc1d5f5, metalness: 0.9, roughness: 0.1 }),
      couplingDisk: new THREE.MeshStandardMaterial({ color: 0x4a6a8a, metalness: 0.8, roughness: 0.2 }),
      dialIndicator: new THREE.MeshStandardMaterial({ color: 0xd9e5f5, roughness: 0.4 }),
      indicatorNeedle: new THREE.MeshStandardMaterial({ color: 0xe11d48, emissive: 0x5a0010 }),
      laserRay: new THREE.MeshBasicMaterial({ color: 0xff0044, transparent: true, opacity: 0.8 }),
      greenIndicator: new THREE.MeshStandardMaterial({ color: 0x00f0aa, emissive: 0x005533 }),
      concrete: new THREE.MeshStandardMaterial({ color: 0x223242, roughness: 0.8 }),
      steel: new THREE.MeshStandardMaterial({ color: 0x1d354a, metalness: 0.8, roughness: 0.3 }),
    };

    const sceneGroup = new THREE.Group();
    scene.add(sceneGroup);

    // 1. Foundation Base plate
    const basePlate = new THREE.Mesh(new THREE.BoxGeometry(6.5, 0.4, 3.2), materials.basePlate);
    basePlate.position.set(0, -0.2, 0);
    basePlate.receiveShadow = true;
    sceneGroup.add(basePlate);

    // 2. STABLE PUMP (Always remains aligned as baseline reference)
    const pumpGroup = new THREE.Group();
    const pumpVolute = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 1.2, 18), materials.pumpCasing);
    pumpVolute.rotation.z = Math.PI / 2;
    pumpVolute.position.set(-1.8, 0.9, 0);
    pumpVolute.castShadow = true;
    pumpVolute.receiveShadow = true;
    pumpGroup.add(pumpVolute);

    // Inlet flange
    const pumpInlet = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.3, 12), materials.pumpCasing);
    pumpInlet.position.set(-1.8, 1.6, 0);
    pumpGroup.add(pumpInlet);

    // Pump Shaft extension
    const pumpShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 1.2, 16), materials.steelShaft);
    pumpShaft.rotation.z = Math.PI / 2;
    pumpShaft.position.set(-0.8, 0.9, 0);
    pumpGroup.add(pumpShaft);

    // Pump side coupling
    const pumpCoupling = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.25, 20), materials.couplingDisk);
    pumpCoupling.rotation.z = Math.PI / 2;
    pumpCoupling.position.set(-0.31, 0.9, 0);
    pumpGroup.add(pumpCoupling);

    // Add casing feet
    const feetP1 = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.4, 0.4), materials.basePlate);
    feetP1.position.set(-2.2, 0.2, -1.1);
    pumpGroup.add(feetP1);
    const feetP2 = feetP1.clone(); feetP2.position.set(-2.2, 0.2, 1.1);
    pumpGroup.add(feetP2);

    rootGroupAdd(pumpGroup);

    // 3. MISALIGNED / ADJUSTABLE MOTOR
    const motorGroup = new THREE.Group();
    const motorCasing = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.72, 2.0, 18), materials.motorCasing);
    motorCasing.rotation.z = Math.PI / 2;
    motorCasing.position.set(1.4, 0.9, 0);
    motorCasing.castShadow = true;
    motorCasing.receiveShadow = true;
    motorGroup.add(motorCasing);

    // Cooling ribs/fins
    for (let r = 0; r < 5; r++) {
      const rib = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.76, 0.1, 16), materials.concrete);
      rib.rotation.z = Math.PI / 2;
      rib.position.set(0.8 + r * 0.3, 0.9, 0);
      motorGroup.add(rib);
    }

    // Motor Shaft extension
    const motorShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 1.1, 16), materials.steelShaft);
    motorShaft.rotation.z = Math.PI / 2;
    motorShaft.position.set(0.1, 0.9, 0);
    motorGroup.add(motorShaft);

    // Motor side coupling
    const motorCoupling = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.25, 20), materials.couplingDisk);
    motorCoupling.rotation.z = Math.PI / 2;
    motorCoupling.position.set(-0.35, 0.9, 0);
    motorGroup.add(motorCoupling);

    // Casing feet
    const feetM1 = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.4, 0.4), materials.steel);
    feetM1.position.set(0.7, 0.2, -1.0);
    motorGroup.add(feetM1);
    const feetM2 = feetM1.clone(); feetM2.position.set(0.7, 0.2, 1.0);
    motorGroup.add(feetM2);
    const feetM3 = feetM1.clone(); feetM3.position.set(2.1, 0.2, -1.0);
    motorGroup.add(feetM3);
    const feetM4 = feetM1.clone(); feetM4.position.set(2.1, 0.2, 1.0);
    motorGroup.add(feetM4);

    rootGroupAdd(motorGroup);

    // 4. DIAL GAUGE/LASER ALIGNMENT SYSTEM
    const alignmentToolsGroup = new THREE.Group();
    
    // Laser lines showing direct shaft mismatch
    const laserRayGeometry = new THREE.CylinderGeometry(0.015, 0.015, 1, 6);
    const laserRay = new THREE.Mesh(laserRayGeometry, materials.laserRay);
    laserRay.rotation.z = Math.PI / 2;
    laserRay.position.set(-0.15, 0.9, 0);
    alignmentToolsGroup.add(laserRay);

    // Dial indicator bracket
    const indicatorStem = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.7, 8), materials.steelShaft);
    indicatorStem.position.set(-0.3, 1.3, 0);
    alignmentToolsGroup.add(indicatorStem);

    const indicatorDial = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.1, 16), materials.dialIndicator);
    indicatorDial.rotation.x = Math.PI / 2;
    indicatorDial.position.set(-0.3, 1.6, 0.1);
    alignmentToolsGroup.add(indicatorDial);

    const needle = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.18, 0.02), materials.indicatorNeedle);
    needle.position.set(-0.3, 1.6, 0.17);
    alignmentToolsGroup.add(needle);

    rootGroupAdd(alignmentToolsGroup);

    function rootGroupAdd(g: THREE.Group) {
      g.traverse(mesh => {
        if (mesh instanceof THREE.Mesh) {
          mesh.castShadow = true;
          mesh.receiveShadow = true;
        }
      });
      sceneGroup.add(g);
    }

    // Interactive Drag controls
    let isDraggingCanvas = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let cameraTheta = 0.5;
    let cameraPhi = 0.45;
    let cameraRadius = 13;

    const setupInteractiveControls = () => {
      const canvasEl = renderer.domElement;

      const down = (x: number, y: number) => {
        isDraggingCanvas = true;
        dragStartX = x;
        dragStartY = y;
      };

      const move = (x: number, y: number) => {
        if (!isDraggingCanvas) return;
        const dx = x - dragStartX;
        const dy = y - dragStartY;

        cameraTheta -= dx * 0.005;
        cameraPhi = Math.max(0.05, Math.min(Math.PI / 2.1, cameraPhi + dy * 0.005));

        dragStartX = x;
        dragStartY = y;
      };

      const up = () => {
        isDraggingCanvas = false;
      };

      canvasEl.addEventListener('mousedown', e => down(e.clientX, e.clientY));
      canvasEl.addEventListener('touchstart', e => {
        if (e.touches.length === 1) down(e.touches[0].clientX, e.touches[0].clientY);
      }, { passive: true });

      window.addEventListener('mouseup', up);
      window.addEventListener('touchend', up);
      
      window.addEventListener('mousemove', e => move(e.clientX, e.clientY));
      window.addEventListener('touchmove', e => {
        if (e.touches.length === 1) move(e.touches[0].clientX, e.touches[0].clientY);
      }, { passive: true });

      canvasEl.addEventListener('wheel', e => {
        cameraRadius = Math.max(8, Math.min(25, cameraRadius + e.deltaY * 0.02));
        e.preventDefault();
      }, { passive: false });

      return () => {
        canvasEl.removeEventListener('mousedown', e => down(e.clientX, e.clientY));
        window.removeEventListener('mouseup', up);
        window.removeEventListener('touchend', up);
      };
    };

    const cleanupInteractive = setupInteractiveControls();

    let renderLoopId = 0;

    // Render loop
    const render = () => {
      renderLoopId = requestAnimationFrame(render);

      // Interpolate target camera position
      camera.position.set(
        cameraRadius * Math.sin(cameraTheta) * Math.cos(cameraPhi),
        cameraRadius * Math.sin(cameraPhi),
        cameraRadius * Math.cos(cameraTheta) * Math.cos(cameraPhi)
      );
      camera.lookAt(new THREE.Vector3(0, 0.8, 0));

      // Retrieve dynamic alignment values from state
      const { verticalOffset: vOff, radialAngle: rAng } = valuesRef.current;

      // 1. Physically manifest the alignment offset by displacing the motorGroup
      // Target Vertical position is 0.9- y displacements
      motorGroup.position.y = (vOff - 0.0) * -0.5; // Offset shifts it offset down/up
      motorGroup.rotation.y = (rAng - 0.0) * -0.08; // Yaw angular deflection

      // 2. Adjust Laser connection line coordinates to stretch from adjusted pumps to motor couplings
      const totalDistY = motorGroup.position.y;
      const angleRef = motorGroup.rotation.y;
      
      laserRay.position.y = 0.9 + totalDistY * 0.5;
      laserRay.rotation.z = Math.PI / 2 + angleRef * 0.5;

      // 3. Shake dial needles in proportion of mismatch to look highly interactive
      const overallMisalignment = Math.abs(vOff) + Math.abs(rAng);
      needle.rotation.z = Math.sin(Date.now() * 0.01) * overallMisalignment * 0.5;

      renderer.render(scene, camera);
    };

    render();

    const resize = () => {
      const newW = parentContainer.clientWidth;
      renderer.setSize(newW, height);
      camera.aspect = newW / height;
      camera.updateProjectionMatrix();
    };
    window.addEventListener('resize', resize);

    return () => {
      window.removeEventListener('resize', resize);
      cleanupInteractive();
      cancelAnimationFrame(renderLoopId);

      // Clean memory
      sceneGroup.traverse(mesh => {
        if (mesh instanceof THREE.Mesh) {
          if (mesh.geometry) mesh.geometry.dispose();
          if (mesh.material) {
            if (Array.isArray(mesh.material)) mesh.material.forEach(m => m.dispose());
            else mesh.material.dispose();
          }
        }
      });

      ambientLight.dispose();
      mainLight.dispose();
      supportLight.dispose();

      if (parentContainer.contains(renderer.domElement)) {
        parentContainer.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden backdrop-blur-xl shadow-2xl transition-all duration-300">
      
      {/* Alignment Header */}
      <div className="bg-slate-950/40 px-6 py-4 border-b border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 backdrop-blur-md">
        <div>
          <span className="text-cyan-400 font-mono text-xs tracking-widest uppercase block mb-1">Commissioning Diagnostics</span>
          <h4 className="text-lg font-bold text-white flex items-center gap-2">
            3D Dial-Gauge &amp; Laser Shaft Alignment
          </h4>
        </div>
        
        {/* Status indicator */}
        <div className={`px-4 py-1.5 rounded-full border text-xs font-mono tracking-wide ${statusColor} transition-all duration-300`}>
          {statusText}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
        
        {/* 3D Canvas rendering column */}
        <div className="lg:col-span-8 relative w-full h-[400px]" ref={containerRef}>
          <div className="absolute top-4 left-4 bg-slate-950/70 border border-white/10 p-3 rounded-lg z-10 pointer-events-none max-w-xs backdrop-blur-md">
            <span className="text-slate-500 font-mono text-[9px] block uppercase mb-1">Aligning Challenge</span>
            <p className="text-xs text-slate-350">
              Adjust shimming knobs and axial angle to level the orange motor shaft with the green pump baseline.
            </p>
          </div>
        </div>

        {/* Sliders Calibration panel column */}
        <div className="lg:col-span-4 p-6 bg-slate-950/35 flex flex-col justify-between gap-6">
          <div className="space-y-5">
            <div>
              <h5 className="text-sm font-semibold text-slate-200 mb-1">Calibration Panel</h5>
              <p className="text-xs text-slate-500">Fine-tune rotating shims to match API tolerances.</p>
            </div>

            {/* Vertical Offset */}
            <div>
              <div className="flex justify-between text-xs font-mono mb-1.5">
                <span className="text-slate-400">Vertical Offset (Shims)</span>
                <span className={verticalOffset === 0 ? 'text-emerald-400' : 'text-slate-200'}>
                  {verticalOffset === 0 ? 'Perfect' : `${verticalOffset.toFixed(2)} mm`}
                </span>
              </div>
              <input
                type="range"
                min="0.00"
                max="1.00"
                step="0.05"
                value={verticalOffset}
                onChange={(e) => setVerticalOffset(parseFloat(e.target.value))}
                className="w-full accent-cyan-500 bg-slate-800 cursor-pointer h-1 rounded"
              />
            </div>

            {/* Angular Thrust */}
            <div>
              <div className="flex justify-between text-xs font-mono mb-1.5">
                <span className="text-slate-400">Radial Angular Dev (Yaw)</span>
                <span className={radialAngle === 0 ? 'text-emerald-400' : 'text-slate-200'}>
                  {radialAngle === 0 ? 'Perfect' : `${radialAngle.toFixed(2)}°`}
                </span>
              </div>
              <input
                type="range"
                min="-0.80"
                max="0.80"
                step="0.04"
                value={radialAngle}
                onChange={(e) => setRadialAngle(parseFloat(e.target.value))}
                className="w-full accent-cyan-500 bg-slate-800 cursor-pointer h-1 rounded"
              />
            </div>

            {/* Simulated dial reading */}
            <div className="border border-white/10 rounded-lg p-3 bg-white/5 space-y-2 backdrop-blur-sm">
              <span className="text-[10px] font-mono text-slate-500 uppercase block tracking-wider">Dial Indicator Readout</span>
              <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                <div>
                  <span className="text-slate-500 block">Radial Offset:</span>
                  <span className={parsedVert === '0.00' ? 'text-emerald-400' : 'text-slate-300'}>{parsedVert} mm</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Angular Offset:</span>
                  <span className={parsedAng === '0.00' ? 'text-emerald-400' : 'text-slate-300'}>{parsedAng}°</span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t border-white/10">
            <button
              onClick={performAutoCalibrate}
              className="w-full bg-white/5 text-cyan-400 border border-cyan-500/30 hover:border-cyan-400 hover:bg-white/10 px-4 py-2.5 rounded-lg font-mono text-xs tracking-wider uppercase transition-all duration-300 cursor-pointer"
            >
              🛠️ Auto Laser Calibration
            </button>
            <p className="text-[10px] text-slate-500 leading-normal text-center">
              Target maximum limit: 0.05 mm parallel / 0.03° angular matching.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
