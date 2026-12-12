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
    renderer.toneMappingExposure = theme === 'dark' ? 1.15 : 1.05;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0, 5.4);

    // Studio lighting
    const ambient = new THREE.AmbientLight(
      theme === 'dark' ? 0xd4b8f4 : 0xf5eff8,
      theme === 'dark' ? 1.2 : 1.5,
    );
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfff6eb, 2.1);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const roseLight = new THREE.PointLight(
      theme === 'dark' ? 0xefafc4 : 0xdda3b2,
      3.2,
      14,
    );
    roseLight.position.set(-3.2, -1.8, 3.2);
    scene.add(roseLight);

    const lavenderLight = new THREE.PointLight(
      theme === 'dark' ? 0xd4b8f4 : 0x9b79c6,
      2.6,
      14,
    );
    lavenderLight.position.set(3.2, 2.4, 2.5);
    scene.add(lavenderLight);

    const group = new THREE.Group();
    scene.add(group);

    // Flowing sculptural ribbon (translucent lavender glass)
    const ribbonGeometry = new THREE.TorusKnotGeometry(1.12, 0.29, 180, 32, 2, 3);
    const glassMaterial = new THREE.MeshPhysicalMaterial({
      color: theme === 'dark' ? 0xd4b8f4 : 0xe9e1f8,
      roughness: 0.16,
      metalness: 0.05,
      transmission: 0.72,
      thickness: 1.1,
      ior: 1.44,
      clearcoat: 1,
      clearcoatRoughness: 0.12,
      transparent: true,
      opacity: theme === 'dark' ? 0.88 : 0.92,
    });
    const ribbonMesh = new THREE.Mesh(ribbonGeometry, glassMaterial);
    group.add(ribbonMesh);

    // Thin champagne-gold orbital rings
    const goldMat = new THREE.MeshStandardMaterial({
      color: theme === 'dark' ? 0xdcc29b : 0xc5a276,
      metalness: 0.82,
      roughness: 0.24,
    });

    const orbit1Geo = new THREE.TorusGeometry(1.88, 0.013, 16, 128);
    const orbit1 = new THREE.Mesh(orbit1Geo, goldMat);
    orbit1.rotation.set(Math.PI / 3.2, Math.PI / 6, 0);
    group.add(orbit1);

    const orbit2Geo = new THREE.TorusGeometry(2.12, 0.009, 16, 128);
    const roseMat = new THREE.MeshStandardMaterial({
      color: theme === 'dark' ? 0xefafc4 : 0xdda3b2,
      metalness: 0.55,
      roughness: 0.32,
    });
    const orbit2 = new THREE.Mesh(orbit2Geo, roseMat);
    orbit2.rotation.set(-Math.PI / 3.5, -Math.PI / 5, 0.4);
    group.add(orbit2);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      ribbonMesh.rotation.y = t * 0.18;
      ribbonMesh.rotation.x = Math.sin(t * 0.24) * 0.16;

      orbit1.rotation.z = t * 0.12;
      orbit2.rotation.z = -t * 0.09;

      const targetX = pointerRef.current.y * 0.24;
      const targetY = pointerRef.current.x * 0.32;
      group.rotation.x += (targetX - group.rotation.x) * 0.06;
      group.rotation.y += (targetY - group.rotation.y) * 0.06;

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
      orbit1Geo.dispose();
      orbit2Geo.dispose();
      goldMat.dispose();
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
      className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-[2rem] border border-borderSubtle bg-bgSurface/65 backdrop-blur-sm shadow-editorial"
      style={{
        background:
          'radial-gradient(circle at 26% 24%, var(--hero-glow-lavender), transparent 64%), radial-gradient(circle at 78% 76%, var(--hero-glow-rose), transparent 58%), var(--bg-surface)',
      }}
    >
      <div
        ref={containerRef}
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      />

      {/* Subtle centered SS glass seal */}
      <div
        className="pointer-events-none relative z-10 flex flex-col items-center justify-center rounded-full border border-borderSubtle/80 bg-bgSurface/60 p-7 backdrop-blur-md shadow-soft transition-transform duration-300 ease-out"
        style={{
          transform: `translate3d(${tiltX * -6}px, ${tiltY * -6}px, 0)`,
        }}
      >
        <SSMonogram size={76} framed />
      </div>

      {/* Architectural corner captions */}
      <div className="pointer-events-none absolute top-4 left-4 flex items-center gap-2 rounded-full border border-borderSubtle/70 bg-bgSurface/75 px-3 py-1 backdrop-blur-md font-mono text-[10px] tracking-[0.14em] uppercase text-textPrimary">
        <span className="h-1.5 w-1.5 rounded-full bg-champagneGold" />
        <span>Portfolio · 2026</span>
      </div>
      <div className="pointer-events-none absolute bottom-4 right-4 rounded-full border border-borderSubtle/70 bg-bgSurface/75 px-3 py-1 backdrop-blur-md font-mono text-[10px] tracking-[0.14em] uppercase text-textPrimary">
        Vijayawada · CSE 9.0
      </div>
    </div>
  );
}
