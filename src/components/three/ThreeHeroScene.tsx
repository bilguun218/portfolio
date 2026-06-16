"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

type FloatingObject = {
  mesh: THREE.Mesh;
  spin: THREE.Vector3;
  floatOffset: number;
  baseY: number;
};

export function ThreeHeroScene() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x03030a, 0.055);

    const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 100);
    camera.position.set(0, 0.35, 7.2);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
      preserveDrawingBuffer: true,
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    mount.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    const ambient = new THREE.AmbientLight(0x6a7bff, 1.15);
    scene.add(ambient);

    const keyLight = new THREE.PointLight(0xb448ff, 35, 14);
    keyLight.position.set(-4, 3, 4);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x39f6ff, 28, 14);
    rimLight.position.set(4, -2, 5);
    scene.add(rimLight);

    const makeMaterial = (color: number, emissive: number) =>
      new THREE.MeshPhysicalMaterial({
        color,
        emissive,
        emissiveIntensity: 0.18,
        metalness: 0.62,
        roughness: 0.22,
        clearcoat: 0.72,
        clearcoatRoughness: 0.18,
        transparent: true,
        opacity: 0.92,
      });

    const materials = [
      makeMaterial(0x8c42ff, 0x4f22aa),
      makeMaterial(0x2fb8ff, 0x0b75aa),
      makeMaterial(0xff4fd8, 0x7a1d69),
      makeMaterial(0xf4f8ff, 0x27457a),
    ];

    const shapes = [
      new THREE.Mesh(new THREE.IcosahedronGeometry(0.86, 2), materials[0]),
      new THREE.Mesh(
        new THREE.TorusKnotGeometry(0.56, 0.16, 160, 18),
        materials[1],
      ),
      new THREE.Mesh(new THREE.OctahedronGeometry(0.72, 1), materials[2]),
      new THREE.Mesh(
        new THREE.BoxGeometry(0.88, 0.88, 0.88, 3, 3, 3),
        materials[3],
      ),
    ];

    const positions = [
      [-2.15, 0.8, 0.1],
      [1.65, 1.1, -0.2],
      [-0.2, -1.05, 0.45],
      [2.4, -0.62, -0.55],
    ];

    const floatingObjects: FloatingObject[] = shapes.map((shape, index) => {
      shape.position.set(
        positions[index][0],
        positions[index][1],
        positions[index][2],
      );
      const spin = new THREE.Vector3(
        0.18 + index * 0.04,
        0.24 + index * 0.035,
        0.08 + index * 0.025,
      );
      group.add(shape);

      const edges = new THREE.LineSegments(
        new THREE.EdgesGeometry(shape.geometry),
        new THREE.LineBasicMaterial({
          color: index % 2 ? 0x39f6ff : 0xd9a6ff,
          transparent: true,
          opacity: 0.34,
        }),
      );
      edges.scale.setScalar(1.014);
      shape.add(edges);

      return {
        mesh: shape,
        spin,
        floatOffset: index * 1.4,
        baseY: positions[index][1],
      };
    });

    const ringGroup = new THREE.Group();
    const ringMaterial = new THREE.LineBasicMaterial({
      color: 0x7cd9ff,
      transparent: true,
      opacity: 0.24,
    });
    [2.7, 3.45, 4.1].forEach((radius, index) => {
      const ring = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(
          new THREE.EllipseCurve(
            0,
            0,
            radius,
            radius * 0.42,
            0,
            Math.PI * 2,
            false,
            index * 0.4,
          ).getPoints(180),
        ),
        ringMaterial,
      );
      ring.rotation.x = Math.PI / 2.8 + index * 0.08;
      ring.rotation.z = index * 0.45;
      ringGroup.add(ring);
    });
    group.add(ringGroup);

    const pointer = new THREE.Vector2(0, 0);
    const targetPointer = new THREE.Vector2(0, 0);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;

    const handlePointerMove = (event: PointerEvent) => {
      targetPointer.x = (event.clientX / window.innerWidth - 0.5) * 2;
      targetPointer.y = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    const resize = () => {
      const width = mount.clientWidth || window.innerWidth;
      const height = mount.clientHeight || window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("resize", resize);
    resize();

    const clock = new THREE.Clock();
    const animate = () => {
      const elapsed = clock.getElapsedTime();

      pointer.lerp(targetPointer, 0.055);
      group.rotation.y =
        pointer.x * 0.18 + elapsed * (reducedMotion ? 0.015 : 0.055);
      group.rotation.x = -pointer.y * 0.08;
      ringGroup.rotation.z = elapsed * (reducedMotion ? 0.02 : 0.11);

      floatingObjects.forEach(({ mesh, spin, floatOffset, baseY }) => {
        mesh.rotation.x += spin.x * (reducedMotion ? 0.001 : 0.006);
        mesh.rotation.y += spin.y * (reducedMotion ? 0.001 : 0.006);
        mesh.rotation.z += spin.z * (reducedMotion ? 0.001 : 0.004);
        mesh.position.y =
          baseY + Math.sin(elapsed * 1.2 + floatOffset) * 0.13;
      });

      camera.position.x += (pointer.x * 0.45 - camera.position.x) * 0.025;
      camera.position.y +=
        (-pointer.y * 0.28 + 0.35 - camera.position.y) * 0.025;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
      frame = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", resize);
      scene.traverse((object) => {
        if (
          object instanceof THREE.Mesh ||
          object instanceof THREE.LineSegments ||
          object instanceof THREE.Line
        ) {
          object.geometry.dispose();
          if (Array.isArray(object.material)) {
            object.material.forEach((material) => material.dispose());
          } else {
            object.material.dispose();
          }
        }
      });
      materials.forEach((material) => material.dispose());
      ringMaterial.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-12 h-[58vh] min-h-[430px] md:inset-y-0 md:left-auto md:right-0 md:h-auto md:w-[58vw]"
    />
  );
}
