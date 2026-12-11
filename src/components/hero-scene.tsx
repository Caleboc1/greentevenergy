"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

export default function HeroScene() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    if (window.innerWidth < 768) {
      return;
    }

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0a1511, 0.028);

    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    camera.position.set(0, 0.85, 7.6);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    mount.appendChild(renderer.domElement);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const room = new RoomEnvironment();
    scene.environment = pmrem.fromScene(room, 0.04).texture;
    scene.environmentIntensity = 0.95;

    const glowCanvas = document.createElement("canvas");
    glowCanvas.width = 256;
    glowCanvas.height = 256;
    const context = glowCanvas.getContext("2d");
    if (context) {
      const gradient = context.createRadialGradient(128, 128, 0, 128, 128, 128);
      gradient.addColorStop(0, "rgba(216,242,110,0.62)");
      gradient.addColorStop(0.32, "rgba(46,84,64,0.24)");
      gradient.addColorStop(1, "rgba(10,21,17,0)");
      context.fillStyle = gradient;
      context.fillRect(0, 0, 256, 256);
    }
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: new THREE.CanvasTexture(glowCanvas),
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    glow.scale.set(11, 11, 1);
    glow.position.set(0, 0.1, -1.2);
    scene.add(glow);

    const rig = new THREE.Group();
    rig.rotation.set(0.22, 0, -0.18);
    scene.add(rig);

    const metal = new THREE.MeshPhysicalMaterial({
      color: 0xd6d0c2,
      metalness: 1,
      roughness: 0.22,
      clearcoat: 1,
      clearcoatRoughness: 0.12,
    });

    const outerRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.78, 0.035, 12, 180),
      metal,
    );
    rig.add(outerRing);

    const belt = new THREE.Mesh(
      new THREE.TorusGeometry(1.78, 0.105, 24, 180),
      new THREE.MeshPhysicalMaterial({
        color: 0x0f2b20,
        metalness: 0.85,
        roughness: 0.36,
        clearcoat: 1,
      }),
    );
    rig.add(belt);

    const disc = new THREE.Mesh(
      new THREE.CylinderGeometry(1.34, 1.34, 0.035, 96),
      new THREE.MeshPhysicalMaterial({
        color: 0x0b2119,
        metalness: 0.35,
        roughness: 0.12,
        clearcoat: 1,
        transparent: true,
        opacity: 0.94,
      }),
    );
    disc.rotation.x = Math.PI / 2;
    rig.add(disc);

    const panelMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x174433,
      metalness: 0.9,
      roughness: 0.26,
      clearcoat: 1,
      clearcoatRoughness: 0.1,
      iridescence: 0.4,
      iridescenceIOR: 1.3,
    });

    const panels: THREE.Mesh<THREE.BoxGeometry, THREE.MeshPhysicalMaterial>[] = [];
    for (let i = 0; i < 12; i += 1) {
      const angle = (i / 12) * Math.PI * 2;
      const panel = new THREE.Mesh(
        new THREE.BoxGeometry(0.58, 0.055, 0.24),
        panelMaterial,
      );
      panel.position.set(Math.cos(angle) * 1.82, Math.sin(angle) * 1.82, 0);
      panel.rotation.z = angle + Math.PI / 2;
      rig.add(panel);
      panels.push(panel);
    }

    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.3, 1),
      new THREE.MeshPhysicalMaterial({
        color: 0xd8f26e,
        metalness: 0.2,
        roughness: 0.16,
        clearcoat: 1,
        emissive: 0x1b2b0b,
        emissiveIntensity: 1.2,
      }),
    );
    rig.add(core);

    const count = 90;
    const particles = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const r = 2.6 + Math.random() * 3.4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.cos(phi) * 0.6;
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    particles.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particleLines = new THREE.Points(
      particles,
      new THREE.PointsMaterial({
        color: 0xd8f26e,
        size: 0.018,
        transparent: true,
        opacity: 0.65,
        depthWrite: false,
      }),
    );
    scene.add(particleLines);

    const key = new THREE.SpotLight(0xfff1d6, 420, 40, Math.PI / 5, 0.45, 1.6);
    key.position.set(-4.5, 5.5, 6.5);
    scene.add(key);

    const rim = new THREE.SpotLight(0x9fc7ff, 320, 40, Math.PI / 6, 0.55, 1.6);
    rim.position.set(5.5, 0.5, -4.5);
    scene.add(rim);

    const fill = new THREE.PointLight(0xd8f26e, 60, 22, 2);
    fill.position.set(0, -2.6, 4);
    scene.add(fill);

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const scroll = { value: 0 };

    const onScroll = () => {
      const max =
        document.documentElement.scrollHeight - window.innerHeight;
      scroll.value =
        max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    };

    const onPointer = (event: PointerEvent) => {
      pointer.tx = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = (event.clientY / window.innerHeight) * 2 - 1;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointer, { passive: true });
    onScroll();

    const resize = () => {
      const width = mount.clientWidth || 1;
      const height = mount.clientHeight || 1;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
      renderer.setSize(width, height);
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(mount);
    resize();

    const clock = new THREE.Clock();

    const animate = () => {
      const time = clock.elapsedTime;
      const motion = reduceMotion ? 0 : 1;

      pointer.x += (pointer.tx - pointer.x) * 0.055;
      pointer.y += (pointer.ty - pointer.y) * 0.055;

      rig.rotation.y =
        scroll.value * 1.4 + Math.sin(time * 0.18) * 0.12 * motion;
      rig.rotation.x =
        0.22 + Math.sin(time * 0.28) * 0.025 * motion + pointer.y * 0.05 * motion;
      rig.rotation.z = -0.18 + pointer.x * 0.07 * motion;

      panels.forEach((panel, index) => {
        const angle = Math.atan2(panel.position.y, panel.position.x);
        panel.rotation.z =
          angle + Math.PI / 2 + Math.sin(time * 0.35 + index) * 0.04 * motion;
      });

      const zoom = 1 - scroll.value * 0.16;
      camera.position.set(
        pointer.x * 0.45 * motion,
        0.85 + pointer.y * 0.2 * motion,
        7.6 * zoom,
      );
      camera.lookAt(0, 0.15, 0);

      const pulse = reduceMotion ? 1 : 1 + Math.sin(time * 0.6) * 0.03;
      glow.scale.setScalar((9.5 + scroll.value * 2.2) * pulse);

      particleLines.rotation.y = time * 0.02 * motion;

      renderer.render(scene, camera);
    };

    renderer.setAnimationLoop(animate);

    return () => {
      renderer.setAnimationLoop(null);
      resizeObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointer);
      pmrem.dispose();
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          const material = object.material as THREE.Material | THREE.Material[];
          if (Array.isArray(material)) {
            material.forEach((item) => item.dispose());
          } else {
            material.dispose();
          }
        }
      });
      glow.material.map?.dispose();
      glow.material.dispose();
      particleLines.material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="absolute inset-0"
      role="img"
      aria-label="A slowly rotating metallic solar ring lit by a studio light"
    >
      <div className="absolute left-1/2 top-1/2 h-[68%] w-[68%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(216,242,110,0.18),transparent_68%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,transparent_18%,rgba(5,13,10,0.7)_100%)]" />
    </div>
  );
}