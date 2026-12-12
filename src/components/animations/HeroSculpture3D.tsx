import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { SSMonogram } from '@/components/common/SSMonogram';
import { HeroSculptureFallback } from './HeroSculptureFallback';
import type { ThemeMode } from '@/types/portfolio';

interface HeroSculpture3DProps {
  theme: ThemeMode;
  tiltX: number;
  tiltY: number;
}

export default function HeroSculpture3D({
  theme,
  tiltX,
  tiltY,
}: HeroSculpture3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [webglFailed, setWebglFailed] = useState(false);

  pointerRef.current.x = tiltX;
  pointerRef.current.y = tiltY;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'low-power',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = container.clientWidth || 420;
    const height = container.clientHeight || 480;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = theme === 'dark' ? 1.18 : 1.08;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0, 6.25);

    // Multi-point studio lighting for rich 3D depth
    const ambient = new THREE.AmbientLight(
      theme === 'dark' ? 0xd4b8f4 : 0xf7f2fc,
      theme === 'dark' ? 1.35 : 1.65,
    );
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfffaf3, 2.3);
    keyLight.position.set(4.5, 5.2, 5.5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(
      theme === 'dark' ? 0xd4b8f4 : 0xcab3ee,
      1.5,
    );
    rimLight.position.set(-4, 3, -3);
    scene.add(rimLight);

    const roseLight = new THREE.PointLight(
      theme === 'dark' ? 0xefafc4 : 0xdda3b2,
      3.4,
      14,
    );
    roseLight.position.set(-3.2, -1.8, 3.4);
    scene.add(roseLight);

    const lavenderLight = new THREE.PointLight(
      theme === 'dark' ? 0xd4b8f4 : 0x9b79c6,
      3.0,
      14,
    );
    lavenderLight.position.set(3.2, 2.4, 2.8);
    scene.add(lavenderLight);

    const group = new THREE.Group();
    scene.add(group);

    // Flowing translucent lavender glass sculptural ribbon (fitted cleanly inside frame)
    const ribbonGeometry = new THREE.TorusKnotGeometry(0.92, 0.24, 200, 36, 2, 3);
    const glassMaterial = new THREE.MeshPhysicalMaterial({
      color: theme === 'dark' ? 0xd4b8f4 : 0xeee7fa,
      roughness: 0.14,
      metalness: 0.04,
      transmission: 0.76,
      thickness: 1.25,
      ior: 1.46,
      clearcoat: 1,
      clearcoatRoughness: 0.1,
      sheen: 0.85,
      sheenRoughness: 0.35,
      sheenColor: new THREE.Color(theme === 'dark' ? 0xefafc4 : 0xdda3b2),
      transparent: true,
      opacity: theme === 'dark' ? 0.9 : 0.94,
    });
    const ribbonMesh = new THREE.Mesh(ribbonGeometry, glassMaterial);
    group.add(ribbonMesh);

    // Subtle faceted inner crystal prism for added 3D depth
    const coreGeo = new THREE.OctahedronGeometry(0.42, 0);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: theme === 'dark' ? 0xefafc4 : 0x613b70,
      metalness: 0.15,
      roughness: 0.18,
      clearcoat: 1,
      transparent: true,
      opacity: 0.32,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    group.add(coreMesh);

    // Delicate orbital rings sized cleanly inside frame bounds
    const plumMat = new THREE.MeshStandardMaterial({
      color: theme === 'dark' ? 0xd4b8f4 : 0x8d69a6,
      metalness: 0.72,
      roughness: 0.22,
    });

    const orbit1Geo = new THREE.TorusGeometry(1.48, 0.009, 16, 140);
    const orbit1 = new THREE.Mesh(orbit1Geo, plumMat);
    orbit1.rotation.set(Math.PI / 3.1, Math.PI / 6.5, 0);
    group.add(orbit1);

    const roseMat = new THREE.MeshStandardMaterial({
      color: theme === 'dark' ? 0xefafc4 : 0xdda3b2,
      metalness: 0.65,
      roughness: 0.25,
    });
    const orbit2Geo = new THREE.TorusGeometry(1.66, 0.008, 16, 140);
    const orbit2 = new THREE.Mesh(orbit2Geo, roseMat);
    orbit2.rotation.set(-Math.PI / 3.4, -Math.PI / 5.2, 0.4);
    group.add(orbit2);

    // Orbiting 3D pearl nodes attached to the orbital rings
    const nodeGeo = new THREE.SphereGeometry(0.038, 20, 20);
    const nodeMat = new THREE.MeshPhysicalMaterial({
      color: theme === 'dark' ? 0xdcc29b : 0xc5a276,
      metalness: 0.75,
      roughness: 0.18,
      clearcoat: 1,
    });
    const pearl1 = new THREE.Mesh(nodeGeo, nodeMat);
    pearl1.position.set(1.48, 0, 0);
    orbit1.add(pearl1);

    const pearl2 = new THREE.Mesh(nodeGeo, nodeMat);
    pearl2.position.set(-1.66, 0, 0);
    orbit2.add(pearl2);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      ribbonMesh.rotation.y = t * 0.22;
      ribbonMesh.rotation.x = Math.sin(t * 0.28) * 0.18;

      coreMesh.rotation.y = -t * 0.35;
      coreMesh.rotation.z = t * 0.16;

      orbit1.rotation.z = t * 0.24;
      orbit2.rotation.z = -t * 0.19;

      const targetX = pointerRef.current.y * 0.26;
      const targetY = pointerRef.current.x * 0.34;
      group.rotation.x += (targetX - group.rotation.x) * 0.07;
      group.rotation.y += (targetY - group.rotation.y) * 0.07;

      renderer?.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth || 420;
      const h = container.clientHeight || 480;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      ribbonGeometry.dispose();
      glassMaterial.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      orbit1Geo.dispose();
      orbit2Geo.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      plumMat.dispose();
      roseMat.dispose();
      renderer?.dispose();
      if (container.contains(renderer?.domElement ?? null)) {
        container.innerHTML = '';
      }
    };
  }, [theme]);

  if (webglFailed) {
    return <HeroSculptureFallback tiltX={tiltX} tiltY={tiltY} />;
  }

  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-[2rem] border border-borderSubtle bg-bgSurface/70 backdrop-blur-md shadow-elevated"
      style={{
        background:
          'radial-gradient(circle at 26% 24%, var(--hero-glow-lavender), transparent 64%), radial-gradient(circle at 78% 76%, var(--hero-glow-rose), transparent 58%), var(--bg-surface)',
        boxShadow: 'var(--shadow-elevated), var(--surface-bevel)',
      }}
    >
      <div
        ref={containerRef}
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      />

      {/* Centered floating 3D glass medallion */}
      <div
        className="pointer-events-none relative z-10 flex flex-col items-center justify-center rounded-full border border-borderSubtle/90 bg-bgSurface/65 p-6 sm:p-7 backdrop-blur-md shadow-elevated transition-transform duration-300 ease-out"
        style={{
          transform: `translate3d(${tiltX * -8}px, ${tiltY * -8}px, 32px)`,
          boxShadow: 'var(--shadow-elevated), var(--surface-bevel)',
        }}
      >
        <SSMonogram size={72} framed />
      </div>

      {/* Architectural corner badges */}
      <div className="pointer-events-none absolute top-4 left-4 flex items-center gap-2 rounded-full border border-borderSubtle/80 bg-bgSurface/80 px-3 py-1 backdrop-blur-md font-mono text-[10px] tracking-[0.14em] uppercase text-textPrimary shadow-soft">
        <span className="h-1.5 w-1.5 rounded-full bg-royalPlum" />
        <span>Portfolio · 2026</span>
      </div>
      <div className="pointer-events-none absolute bottom-4 right-4 rounded-full border border-borderSubtle/80 bg-bgSurface/80 px-3 py-1 backdrop-blur-md font-mono text-[10px] tracking-[0.14em] uppercase text-textPrimary shadow-soft">
        Vijayawada · CSE 9.0
      </div>
    </div>
  );
}
