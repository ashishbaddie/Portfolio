'use client';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';

// Kinetic chrome-and-glass sculpture. Rotates when idle, follows the cursor, eases back on leave.
export default function Sculpture() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    const hero = cv?.closest('section') as HTMLElement | null;
    const host = cv?.parentElement;
    if (!cv || !hero || !host) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let r: THREE.WebGLRenderer;
    try { r = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true }); } catch { return; }
    r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    r.outputColorSpace = THREE.SRGBColorSpace;
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 1.1;

    const scene = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(30, 1, 0.1, 60);
    cam.position.set(0, 0, 11);

    // Procedural studio environment for reflections.
    const ec = document.createElement('canvas');
    ec.width = 512; ec.height = 256;
    const g = ec.getContext('2d')!;
    const gr = g.createLinearGradient(0, 0, 0, 256);
    gr.addColorStop(0, '#0b1a2c'); gr.addColorStop(0.55, '#02050a'); gr.addColorStop(1, '#000');
    g.fillStyle = gr; g.fillRect(0, 0, 512, 256);
    ([[30, 40, 26, 150, '#5CE1E6'], [150, 70, 70, 90, '#477BFF'], [290, 30, 12, 170, '#EAF2F7'], [380, 80, 44, 120, '#5CE1E6'], [470, 50, 20, 140, '#477BFF']] as const)
      .forEach((b) => { g.fillStyle = b[4]; g.fillRect(b[0], b[1], b[2], b[3]); });
    const envTex = new THREE.CanvasTexture(ec);
    envTex.mapping = THREE.EquirectangularReflectionMapping;
    envTex.colorSpace = THREE.SRGBColorSpace;
    const pmrem = new THREE.PMREMGenerator(r);
    scene.environment = pmrem.fromEquirectangular(envTex).texture;
    pmrem.dispose();

    const chrome = new THREE.MeshStandardMaterial({ color: 0x151a22, metalness: 1, roughness: 0.16, envMapIntensity: 1.5 });
    const glass = new THREE.MeshPhysicalMaterial({ color: 0x5ce1e6, metalness: 0.2, roughness: 0.04, transparent: true, opacity: 0.38, clearcoat: 1, envMapIntensity: 2.2 });
    const edge = new THREE.LineBasicMaterial({ color: 0x5ce1e6, transparent: true, opacity: 0.55 });
    const glow = new THREE.MeshBasicMaterial({ color: 0x5ce1e6 });
    const blue = new THREE.MeshBasicMaterial({ color: 0x477bff });

    const grp = new THREE.Group();
    scene.add(grp);
    const plateGeo = new THREE.BoxGeometry(1.9, 0.06, 0.8);
    const edgeGeo = new THREE.EdgesGeometry(plateGeo);
    const plates: THREE.Mesh[] = [];
    for (let i = 0; i < 16; i++) {
      const m = new THREE.Mesh(plateGeo, i % 2 ? glass : chrome);
      m.position.y = (i - 7.5) * 0.26;
      m.add(new THREE.LineSegments(edgeGeo, edge));
      grp.add(m); plates.push(m);
    }
    const knotGeo = new THREE.TorusKnotGeometry(1.75, 0.1, 200, 10, 2, 3);
    const knot = new THREE.Mesh(knotGeo, chrome);
    knot.rotation.x = 1.1; grp.add(knot);
    const ringGeo = new THREE.TorusGeometry(2.6, 0.012, 6, 160);
    const r1 = new THREE.Mesh(ringGeo, glow); r1.rotation.x = 1.35;
    const r2 = new THREE.Mesh(ringGeo, blue); r2.rotation.set(0.5, 0.9, 0); r2.scale.setScalar(0.82);
    const shardGeo = new THREE.OctahedronGeometry(0.22, 0);
    const shard = new THREE.Mesh(shardGeo, glow);
    grp.add(r1, r2, shard);

    const l1 = new THREE.PointLight(0x5ce1e6, 140, 0, 2); l1.position.set(-5, 4, 5);
    const l2 = new THREE.PointLight(0x477bff, 200, 0, 2); l2.position.set(5, -3, 4);
    scene.add(l1, l2, new THREE.AmbientLight(0x223344, 2));
    grp.rotation.x = 0.22;

    const size = () => {
      const w = host.clientWidth || 300, h = host.clientHeight || 300;
      r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
    };
    size();
    host.classList.add('ready');
    cv.style.opacity = '1';

    let tx = 0, ty = 0, cx = 0, cy = 0, vis = true, raf = 0;
    const t0 = performance.now();
    const frame = (now: number) => {
      raf = 0;
      const t = (now - t0) / 1000;
      cx += (tx - cx) * 0.05; cy += (ty - cy) * 0.05;
      grp.rotation.y = t * 0.16 + cx; grp.rotation.x = 0.22 + cy;
      grp.position.set(cx * 0.35, -cy * 0.3, 0);
      plates.forEach((p, i) => { p.rotation.y = i * 0.34 + Math.sin(t * 0.45) * 0.18 * (i / 8 - 1); });
      knot.rotation.z = -t * 0.12; r1.rotation.z = t * 0.25; r2.rotation.z = -t * 0.2;
      shard.position.set(Math.cos(t * 0.7) * 2.6, Math.sin(t * 0.5) * 1.4, Math.sin(t * 0.7) * 2.6);
      r.render(scene, cam);
      if (vis && !document.hidden) raf = requestAnimationFrame(frame);
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };

    const ro = new ResizeObserver(() => { size(); if (reduce) r.render(scene, cam); });
    ro.observe(host);

    let cleanup = () => {};
    if (reduce) {
      grp.rotation.y = 0.7; r.render(scene, cam);
    } else {
      const aim = (e: PointerEvent) => {
        const b = hero.getBoundingClientRect(), k = e.pointerType === 'touch' ? 0.55 : 1;
        tx = ((e.clientX - b.left) / b.width - 0.5) * 1.3 * k;
        ty = ((e.clientY - b.top) / b.height - 0.5) * 0.7 * k;
      };
      const rest = () => { tx = 0; ty = 0; };
      hero.addEventListener('pointermove', aim, { passive: true });
      hero.addEventListener('pointerdown', aim, { passive: true });
      hero.addEventListener('pointerleave', rest);
      hero.addEventListener('pointercancel', rest);
      hero.addEventListener('pointerup', rest);
      const io = new IntersectionObserver((en) => { vis = en[0].isIntersecting; if (vis) kick(); });
      io.observe(hero);
      document.addEventListener('visibilitychange', kick);
      kick();
      cleanup = () => {
        hero.removeEventListener('pointermove', aim); hero.removeEventListener('pointerdown', aim);
        hero.removeEventListener('pointerleave', rest); hero.removeEventListener('pointercancel', rest);
        hero.removeEventListener('pointerup', rest); io.disconnect();
        document.removeEventListener('visibilitychange', kick);
      };
    }

    return () => {
      cleanup(); cancelAnimationFrame(raf); ro.disconnect();
      [plateGeo, edgeGeo, knotGeo, ringGeo, shardGeo].forEach((x) => x.dispose());
      envTex.dispose();
      [chrome, glass, edge, glow, blue].forEach((m) => m.dispose());
      r.dispose();
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-1000" />;
}
