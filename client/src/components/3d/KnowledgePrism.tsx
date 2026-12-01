import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const KnowledgePrism: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Scene, Camera, Renderer
    const width = container.clientWidth || 500;
    const height = container.clientHeight || 500;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 6;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Main Group for Mouse Reactive Tilt
    const prismGroup = new THREE.Group();
    scene.add(prismGroup);

    // 1. Central Knowledge Prism (Icosahedron faceted core)
    const geometry = new THREE.IcosahedronGeometry(1.3, 0);
    const material = new THREE.MeshPhongMaterial({
      color: 0x7c3aed,
      emissive: 0x4c1d95,
      specular: 0xa78bfa,
      shininess: 90,
      flatShading: true,
      transparent: true,
      opacity: 0.88,
    });
    const prismMesh = new THREE.Mesh(geometry, material);
    prismGroup.add(prismMesh);

    // Wireframe overlay for high-tech EdTech aesthetic
    const wireframeMat = new THREE.MeshBasicMaterial({
      color: 0xc4b5fd,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    });
    const wireframeMesh = new THREE.Mesh(geometry, wireframeMat);
    wireframeMesh.scale.set(1.02, 1.02, 1.02);
    prismGroup.add(wireframeMesh);

    // Inner Glowing Core (Amber / Gold Energy representing Skillora Originals)
    const coreGeo = new THREE.OctahedronGeometry(0.65, 0);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      wireframe: true,
      transparent: true,
      opacity: 0.7,
    });
    const innerCore = new THREE.Mesh(coreGeo, coreMat);
    prismGroup.add(innerCore);

    // 2. Orbiting Rings (3 inclined rings)
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0x8b5cf6,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    });
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.015, 16, 64), ringMat1);
    ring1.rotation.x = Math.PI / 3;
    prismGroup.add(ring1);

    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x10b981, // Emerald outcome
      wireframe: true,
      transparent: true,
      opacity: 0.25,
    });
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.5, 0.012, 16, 64), ringMat2);
    ring2.rotation.x = -Math.PI / 4;
    ring2.rotation.y = Math.PI / 6;
    prismGroup.add(ring2);

    // 3. Orbiting Skill Nodes
    const nodeConfigs = [
      { color: 0x8b5cf6, size: 0.16, orbitRadius: 2.2, speed: 0.8, yOffset: 0.2 }, // Tech/AI
      { color: 0x10b981, size: 0.14, orbitRadius: 2.5, speed: -0.6, yOffset: -0.3 }, // Outcomes/Finance
      { color: 0xf59e0b, size: 0.15, orbitRadius: 1.9, speed: 1.1, yOffset: 0.5 }, // Originals/Readiness
      { color: 0x38bdf8, size: 0.13, orbitRadius: 2.7, speed: -0.4, yOffset: -0.1 }, // UI/UX
    ];

    const nodes = nodeConfigs.map((cfg) => {
      const nodeGeo = new THREE.SphereGeometry(cfg.size, 16, 16);
      const nodeMat = new THREE.MeshStandardMaterial({
        color: cfg.color,
        emissive: cfg.color,
        emissiveIntensity: 0.6,
        roughness: 0.2,
      });
      const mesh = new THREE.Mesh(nodeGeo, nodeMat);
      scene.add(mesh);
      return { mesh, ...cfg, angle: Math.random() * Math.PI * 2 };
    });

    // 4. Ambient Sparkles / Starfield Particles
    const particleCount = 180;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePositions[i] = (Math.random() - 0.5) * 10;
      particlePositions[i + 1] = (Math.random() - 0.5) * 10;
      particlePositions[i + 2] = (Math.random() - 0.5) * 6;
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xc4b5fd,
      size: 0.035,
      transparent: true,
      opacity: 0.6,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const pointLightPurple = new THREE.PointLight(0x8b5cf6, 3, 20);
    pointLightPurple.position.set(4, 4, 4);
    scene.add(pointLightPurple);

    const pointLightAmber = new THREE.PointLight(0xf59e0b, 2.5, 20);
    pointLightAmber.position.set(-4, -3, 3);
    scene.add(pointLightAmber);

    // Mouse Interaction
    let targetRotationX = 0;
    let targetRotationY = 0;
    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      mouseX = x / (rect.width / 2);
      mouseY = y / (rect.height / 2);
      targetRotationY = mouseX * 0.45;
      targetRotationX = mouseY * 0.35;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Resize Handler
    const handleResize = () => {
      if (!container) return;
      const newW = container.clientWidth;
      const newH = container.clientHeight;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };
    window.addEventListener('resize', handleResize);

    // Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      // Smooth Lerp Tilt towards cursor
      prismGroup.rotation.y += (targetRotationY - prismGroup.rotation.y) * 0.06;
      prismGroup.rotation.x += (targetRotationX - prismGroup.rotation.x) * 0.06;

      // Autonomous continuous rotation
      prismMesh.rotation.y += 0.005;
      prismMesh.rotation.x += 0.003;
      wireframeMesh.rotation.y += 0.006;
      innerCore.rotation.y -= 0.012;
      innerCore.rotation.z += 0.008;

      ring1.rotation.z += 0.004;
      ring2.rotation.z -= 0.003;
      particles.rotation.y += 0.0008;

      // Orbit Skill Nodes
      nodes.forEach((node) => {
        node.angle += 0.012 * node.speed;
        const x = Math.cos(node.angle) * node.orbitRadius;
        const z = Math.sin(node.angle) * node.orbitRadius;
        const y = Math.sin(elapsed * 1.5 + node.angle) * 0.3 + node.yOffset;
        node.mesh.position.set(x, y, z);
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      geometry.dispose();
      material.dispose();
      wireframeMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div className="relative w-full h-[420px] lg:h-[480px] flex items-center justify-center select-none pointer-events-none">
      <div ref={mountRef} className="w-full h-full pointer-events-auto" />
      {/* Subtle Bottom Glow Accent */}
      <div className="absolute -bottom-8 w-3/4 h-16 bg-brand-600/20 blur-3xl rounded-full pointer-events-none" />
    </div>
  );
};
