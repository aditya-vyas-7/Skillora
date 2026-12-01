import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface NaturalSkilloraEmblemProps {
  scrollProgress?: number; // 0 (hero) to 1 (scrolled down)
  interactive?: boolean;
}

export const NaturalSkilloraEmblem: React.FC<NaturalSkilloraEmblemProps> = ({
  scrollProgress = 0,
  interactive = true,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<number>(scrollProgress);
  scrollRef.current = scrollProgress;
  const [hasWebGLError, setHasWebGLError] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Check WebGL availability
    const checkWebGL = () => {
      try {
        const canvas = document.createElement('canvas');
        return !!(
          window.WebGLRenderingContext &&
          (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
        );
      } catch (e) {
        return false;
      }
    };

    if (!checkWebGL()) {
      setHasWebGLError(true);
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const isMobile = width < 768 || ('ontouchstart' in window && width < 1024);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isMobile, // Enable antialias only on desktop for peak mobile FPS
        alpha: true,
        powerPreference: isMobile ? 'default' : 'high-performance',
      });
    } catch (e) {
      console.warn('WebGL initialization failed, falling back to aesthetic 2D mode', e);
      setHasWebGLError(true);
      return;
    }

    // Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 1000);
    camera.position.set(0, 0, isMobile ? 8.5 : 7.5);

    // Renderer setup: Cap DPR on mobile to 1.0 - 1.2 to prevent battery drain
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.25 : 2.0));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    // Soft shadows enabled only on desktop
    if (!isMobile) {
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    } else {
      renderer.shadowMap.enabled = false;
    }

    container.appendChild(renderer.domElement);

    // Master Group
    const masterGroup = new THREE.Group();
    scene.add(masterGroup);

    // Emblem Group
    const emblemGroup = new THREE.Group();
    masterGroup.add(emblemGroup);

    // -----------------------------------------------------------------
    // 1. CERAMIC CURVED 'S'
    // Mobile: 48 tubular segments, 14 radial segments
    // Desktop: 128 tubular segments, 32 radial segments
    // -----------------------------------------------------------------
    const sPoints = [
      new THREE.Vector3(0.55, 1.35, 0.05),
      new THREE.Vector3(0.2, 1.55, 0.1),
      new THREE.Vector3(-0.5, 1.35, 0.15),
      new THREE.Vector3(-0.7, 0.85, 0.1),
      new THREE.Vector3(-0.4, 0.35, 0.05),
      new THREE.Vector3(0.0, 0.05, 0.0),
      new THREE.Vector3(0.45, -0.3, -0.05),
      new THREE.Vector3(0.7, -0.8, -0.05),
      new THREE.Vector3(0.45, -1.35, 0.05),
      new THREE.Vector3(-0.25, -1.45, 0.1),
      new THREE.Vector3(-0.6, -1.25, 0.05),
    ];

    const sCurve = new THREE.CatmullRomCurve3(sPoints);
    const tubularSegs = isMobile ? 48 : 128;
    const radialSegs = isMobile ? 14 : 32;
    const sTubeGeo = new THREE.TubeGeometry(sCurve, tubularSegs, 0.22, radialSegs, false);
    sTubeGeo.computeVertexNormals();

    const ceramicMaterial = isMobile
      ? new THREE.MeshStandardMaterial({
          color: 0x8b5cf6,
          roughness: 0.35,
          metalness: 0.15,
          emissive: 0x3b0764,
          emissiveIntensity: 0.3,
        })
      : new THREE.MeshPhysicalMaterial({
          color: 0x8b5cf6,
          emissive: 0x3b0764,
          emissiveIntensity: 0.35,
          roughness: 0.28,
          metalness: 0.12,
          clearcoat: 0.75,
          clearcoatRoughness: 0.18,
          sheen: 0.9,
          sheenColor: new THREE.Color(0xd8b4fe),
          flatShading: false,
        });

    const sMesh = new THREE.Mesh(sTubeGeo, ceramicMaterial);
    if (!isMobile) {
      sMesh.castShadow = true;
      sMesh.receiveShadow = true;
    }
    emblemGroup.add(sMesh);

    // Outer glow trim
    const sTrimGeo = new THREE.TubeGeometry(sCurve, isMobile ? 32 : 96, 0.23, isMobile ? 8 : 16, false);
    const sTrimMat = new THREE.MeshBasicMaterial({
      color: 0xc4b5fd,
      wireframe: true,
      transparent: true,
      opacity: 0.12,
    });
    const sTrimMesh = new THREE.Mesh(sTrimGeo, sTrimMat);
    emblemGroup.add(sTrimMesh);

    // -----------------------------------------------------------------
    // 2. ORGANIC STEM & LEAVES
    // -----------------------------------------------------------------
    const stemPoints = [
      new THREE.Vector3(0.05, -1.2, 0.12),
      new THREE.Vector3(-0.15, -0.6, 0.18),
      new THREE.Vector3(0.1, 0.05, 0.15),
      new THREE.Vector3(0.25, 0.7, 0.18),
      new THREE.Vector3(0.0, 1.25, 0.12),
    ];
    const stemCurve = new THREE.CatmullRomCurve3(stemPoints);
    const stemGeo = new THREE.TubeGeometry(stemCurve, isMobile ? 32 : 64, 0.07, isMobile ? 8 : 16, false);
    const stemMat = new THREE.MeshStandardMaterial({
      color: 0x10b981,
      emissive: 0x064e3b,
      emissiveIntensity: 0.35,
      roughness: 0.4,
      metalness: 0.1,
    });
    const stemMesh = new THREE.Mesh(stemGeo, stemMat);
    emblemGroup.add(stemMesh);

    // Parametric Leaves
    const createLeaf = (scale: number, rotationZ: number, x: number, y: number, z: number) => {
      const leafShape = new THREE.Shape();
      leafShape.moveTo(0, 0);
      leafShape.bezierCurveTo(0.25, 0.25, 0.35, 0.7, 0, 1.0);
      leafShape.bezierCurveTo(-0.35, 0.7, -0.25, 0.25, 0, 0);

      const extrudeSettings = {
        depth: 0.04,
        bevelEnabled: true,
        bevelSegments: isMobile ? 2 : 6,
        steps: isMobile ? 1 : 3,
        bevelSize: 0.015,
        bevelThickness: 0.015,
      };

      const leafGeo = new THREE.ExtrudeGeometry(leafShape, extrudeSettings);
      leafGeo.center();
      leafGeo.computeVertexNormals();

      const leafMat = new THREE.MeshStandardMaterial({
        color: 0x34d399,
        emissive: 0x059669,
        emissiveIntensity: 0.4,
        roughness: 0.35,
        metalness: 0.1,
      });

      const leafMesh = new THREE.Mesh(leafGeo, leafMat);
      leafMesh.scale.set(scale, scale, scale);
      leafMesh.rotation.z = rotationZ;
      leafMesh.position.set(x, y, z);
      return leafMesh;
    };

    const leaf1 = createLeaf(0.55, -0.85, 0.35, 0.85, 0.22);
    const leaf2 = createLeaf(0.48, 0.95, -0.32, 0.45, 0.22);
    const leaf3 = createLeaf(0.6, -1.05, 0.42, -0.25, 0.2);
    const leaf4 = createLeaf(0.45, 0.75, -0.35, -0.7, 0.2);
    emblemGroup.add(leaf1);
    emblemGroup.add(leaf2);
    emblemGroup.add(leaf3);
    emblemGroup.add(leaf4);

    // -----------------------------------------------------------------
    // 3. THE OPEN BOOK (Dimensional Layered Pages with Warm Ochre-Gold)
    // -----------------------------------------------------------------
    const bookGroup = new THREE.Group();
    bookGroup.position.set(0, -1.5, 0);

    const goldMaterial = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: 0x78350f,
      emissiveIntensity: 0.35,
      roughness: 0.3,
      metalness: 0.85,
    });

    const pageWhiteMaterial = new THREE.MeshStandardMaterial({
      color: 0xfffbeb,
      roughness: 0.5,
      metalness: 0.05,
    });

    const pageCount = isMobile ? 2 : 4; // Fewer layered pages on mobile
    const createPageWing = (isRight: boolean) => {
      const wingGroup = new THREE.Group();
      const sign = isRight ? 1 : -1;

      for (let i = 0; i < pageCount; i++) {
        const pageShape = new THREE.Shape();
        pageShape.moveTo(0, 0);
        pageShape.bezierCurveTo(
          0.4 * sign, -0.05,
          0.9 * sign, 0.15,
          1.25 * sign, 0.12 - i * 0.02
        );
        pageShape.lineTo(1.25 * sign, -0.35 - i * 0.02);
        pageShape.bezierCurveTo(
          0.9 * sign, -0.32,
          0.4 * sign, -0.45,
          0, -0.4
        );
        pageShape.closePath();

        const extrudeSettings = {
          depth: 0.65 - i * 0.04,
          bevelEnabled: true,
          bevelSegments: isMobile ? 2 : 4,
          steps: 1,
          bevelSize: 0.015,
          bevelThickness: 0.015,
        };

        const pageGeo = new THREE.ExtrudeGeometry(pageShape, extrudeSettings);
        pageGeo.computeVertexNormals();

        const mat = i === 0 ? goldMaterial : pageWhiteMaterial;
        const pageMesh = new THREE.Mesh(pageGeo, mat);
        pageMesh.position.z = -0.3 + i * 0.03;
        wingGroup.add(pageMesh);
      }

      return wingGroup;
    };

    const leftWing = createPageWing(false);
    const rightWing = createPageWing(true);
    bookGroup.add(leftWing);
    bookGroup.add(rightWing);

    const spineGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.75, isMobile ? 12 : 24);
    spineGeo.rotateX(Math.PI / 2);
    const spineMesh = new THREE.Mesh(spineGeo, goldMaterial);
    spineMesh.position.set(0, -0.2, 0);
    bookGroup.add(spineMesh);

    emblemGroup.add(bookGroup);

    // -----------------------------------------------------------------
    // 4. MICRO-ORBITAL ENVIRONMENT & METALLIC ACCENT RINGS
    // -----------------------------------------------------------------
    const orbitGroup = new THREE.Group();
    masterGroup.add(orbitGroup);

    const ringSegs = isMobile ? 48 : 128;
    const ringRadial = isMobile ? 10 : 24;

    const ring1Geo = new THREE.TorusGeometry(2.35, 0.018, ringRadial, ringSegs);
    const ring1 = new THREE.Mesh(ring1Geo, goldMaterial);
    ring1.rotation.x = Math.PI / 3.2;
    ring1.rotation.y = Math.PI / 7;
    orbitGroup.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(2.65, 0.015, ringRadial, ringSegs);
    const ring2Mat = new THREE.MeshStandardMaterial({
      color: 0xa855f7,
      roughness: 0.25,
      metalness: 0.8,
      emissive: 0x581c87,
      emissiveIntensity: 0.4,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = -Math.PI / 2.8;
    ring2.rotation.z = Math.PI / 5;
    orbitGroup.add(ring2);

    // Orbital Nodes (4 key markers)
    const orbitalNodesData = [
      { radius: 0.16, orbitRadius: 2.35, speed: 0.75, color: 0xf59e0b, angle: 0, ring: ring1 },
      { radius: 0.14, orbitRadius: 2.35, speed: 0.75, color: 0x10b981, angle: Math.PI, ring: ring1 },
      { radius: 0.15, orbitRadius: 2.65, speed: -0.6, color: 0x8b5cf6, angle: Math.PI / 2, ring: ring2 },
      { radius: 0.13, orbitRadius: 2.65, speed: -0.6, color: 0x38bdf8, angle: (Math.PI * 3) / 2, ring: ring2 },
    ];

    const orbitalNodeMeshes = orbitalNodesData.map((d) => {
      const geo = new THREE.SphereGeometry(d.radius, isMobile ? 12 : 24, isMobile ? 12 : 24);
      const mat = new THREE.MeshStandardMaterial({
        color: d.color,
        emissive: d.color,
        emissiveIntensity: 0.8,
        roughness: 0.2,
        metalness: 0.7,
      });
      const mesh = new THREE.Mesh(geo, mat);
      orbitGroup.add(mesh);
      return { mesh, ...d };
    });

    // -----------------------------------------------------------------
    // 5. AMBIENT PARTICLE FIELD (Stardust)
    // 90 on mobile, 380 on desktop
    // -----------------------------------------------------------------
    const particleCount = isMobile ? 90 : 380;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePositions[i] = (Math.random() - 0.5) * (isMobile ? 10 : 16);
      particlePositions[i + 1] = (Math.random() - 0.5) * (isMobile ? 10 : 14);
      particlePositions[i + 2] = (Math.random() - 0.5) * (isMobile ? 6 : 10);
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xe0e7ff,
      size: isMobile ? 0.05 : 0.045,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // -----------------------------------------------------------------
    // 6. CINEMATIC LIGHTING
    // -----------------------------------------------------------------
    const ambientLight = new THREE.AmbientLight(0x2e1065, 1.4);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xe9d5ff, 2.6);
    keyLight.position.set(5, 7, 6);
    scene.add(keyLight);

    const goldUpLight = new THREE.PointLight(0xf59e0b, 2.8, 12);
    goldUpLight.position.set(0, -3.2, 3);
    scene.add(goldUpLight);

    if (!isMobile) {
      const rimLight = new THREE.PointLight(0xa855f7, 2.4, 16);
      rimLight.position.set(-5, 3, -4);
      scene.add(rimLight);

      const emeraldAccent = new THREE.PointLight(0x10b981, 1.6, 12);
      emeraldAccent.position.set(4, -1, 3);
      scene.add(emeraldAccent);
    }

    // -----------------------------------------------------------------
    // 7. MOUSE & TOUCH PARALLAX
    // -----------------------------------------------------------------
    let targetRotationX = 0;
    let targetRotationY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      if (!interactive || isMobile) return;
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      targetRotationY = x * 0.35;
      targetRotationX = -y * 0.25;
    };

    // Smooth touch interaction on mobile
    const handleTouchMove = (e: TouchEvent) => {
      if (!interactive || !e.touches[0]) return;
      const touch = e.touches[0];
      const x = (touch.clientX / window.innerWidth) * 2 - 1;
      const y = -(touch.clientY / window.innerHeight) * 2 + 1;
      targetRotationY = x * 0.2;
      targetRotationX = -y * 0.15;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const newW = container.clientWidth || window.innerWidth;
      const newH = container.clientHeight || window.innerHeight;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };
    window.addEventListener('resize', handleResize);

    // -----------------------------------------------------------------
    // 8. ANIMATION LOOP
    // -----------------------------------------------------------------
    let animId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Smooth cursor/touch lerp
      masterGroup.rotation.y += (targetRotationY - masterGroup.rotation.y) * 0.05;
      masterGroup.rotation.x += (targetRotationX - masterGroup.rotation.x) * 0.05;

      // Natural gentle continuous rotation & breathing
      emblemGroup.rotation.y = Math.sin(t * 0.45) * 0.2;
      emblemGroup.position.y = Math.sin(t * 1.1) * 0.1;

      // Organic leaf breathing
      leaf1.rotation.x = Math.sin(t * 1.5) * 0.08;
      leaf2.rotation.x = Math.cos(t * 1.3) * 0.08;
      leaf3.rotation.x = Math.sin(t * 1.4 + 1) * 0.08;
      leaf4.rotation.x = Math.cos(t * 1.2 + 2) * 0.08;

      // Orbiting rings & nodes
      ring1.rotation.z += 0.003;
      ring2.rotation.z -= 0.0025;

      orbitalNodeMeshes.forEach((n) => {
        n.angle += 0.012 * n.speed;
        const x = Math.cos(n.angle) * n.orbitRadius;
        const y = Math.sin(n.angle) * n.orbitRadius * Math.sin(n.ring.rotation.x);
        const z = Math.sin(n.angle) * n.orbitRadius * Math.cos(n.ring.rotation.x);
        n.mesh.position.set(x, y, z);
      });

      // Ambient particle drift
      particles.rotation.y += 0.0005;

      // Scroll-Driven Kinetic Transition
      const sp = scrollRef.current || 0;
      const mobileScaleMult = isMobile ? 0.75 : 1.0;
      const targetScale = THREE.MathUtils.lerp(1.0 * mobileScaleMult, 0.45 * mobileScaleMult, Math.min(sp * 2.2, 1));
      const targetPosX = THREE.MathUtils.lerp(0, isMobile ? 1.5 : 3.2, Math.min(sp * 2.0, 1));
      const targetPosY = THREE.MathUtils.lerp(0, isMobile ? 1.2 : 1.8, Math.min(sp * 2.0, 1));
      const targetPosZ = THREE.MathUtils.lerp(0, -2.5, Math.min(sp * 2.0, 1));

      masterGroup.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.06);
      masterGroup.position.x += (targetPosX - masterGroup.position.x) * 0.06;
      masterGroup.position.y += (targetPosY - masterGroup.position.y) * 0.06;
      masterGroup.position.z += (targetPosZ - masterGroup.position.z) * 0.06;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animId);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      sTubeGeo.dispose();
      stemGeo.dispose();
      ring1Geo.dispose();
      ring2Geo.dispose();
      particleGeo.dispose();
      renderer.dispose();
    };
  }, [interactive]);

  if (hasWebGLError) {
    // Graceful Aesthetic 2D Degradation Fallback
    return (
      <div className="w-full h-full flex items-center justify-center relative select-none pointer-events-none overflow-hidden">
        {/* Soft Radial Ambient Aura */}
        <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-gradient-to-tr from-brand-600/30 via-amber-500/20 to-emerald-500/20 blur-3xl animate-pulse" />
        
        {/* Aesthetic SVG Natural Emblem Fallback */}
        <div className="relative z-10 flex flex-col items-center">
          <svg
            viewBox="0 0 200 240"
            className="w-44 h-52 sm:w-56 sm:h-64 drop-shadow-[0_20px_40px_rgba(139,92,246,0.35)]"
          >
            {/* Outer Orbital Rings */}
            <ellipse
              cx="100"
              cy="120"
              rx="90"
              ry="45"
              fill="none"
              stroke="#f59e0b"
              strokeWidth="1.5"
              strokeDasharray="4 6"
              className="animate-spin origin-center opacity-60"
              style={{ animationDuration: '30s' }}
            />
            <ellipse
              cx="100"
              cy="120"
              rx="95"
              ry="38"
              fill="none"
              stroke="#8b5cf6"
              strokeWidth="1.2"
              className="opacity-50"
              transform="rotate(-25 100 120)"
            />

            {/* Dimensional Ceramic 'S' */}
            <path
              d="M 125,50 C 95,35 65,55 70,85 C 75,115 130,120 130,155 C 130,185 95,200 68,185"
              fill="none"
              stroke="url(#ceramicGradient)"
              strokeWidth="18"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Organic Leaves */}
            <path
              d="M 98,80 C 115,70 125,85 118,100 C 105,100 95,90 98,80 Z"
              fill="url(#leafGradient)"
              className="drop-shadow-md"
            />
            <path
              d="M 78,140 C 60,135 55,150 65,160 C 75,158 82,148 78,140 Z"
              fill="url(#leafGradient)"
              className="drop-shadow-md"
            />

            {/* Open Book Wings at Base */}
            <path
              d="M 100,195 Q 125,185 150,190 L 145,208 Q 125,202 100,210 Z"
              fill="#f59e0b"
              opacity="0.9"
            />
            <path
              d="M 100,195 Q 75,185 50,190 L 55,208 Q 75,202 100,210 Z"
              fill="#f59e0b"
              opacity="0.9"
            />

            {/* Gradients */}
            <defs>
              <linearGradient id="ceramicGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#c4b5fd" />
                <stop offset="50%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#6d28d9" />
              </linearGradient>
              <linearGradient id="leafGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#34d399" />
                <stop offset="100%" stopColor="#059669" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      className="w-full h-full pointer-events-none select-none relative"
      style={{ minHeight: '100%' }}
    />
  );
};
