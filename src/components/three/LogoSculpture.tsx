import React, { useRef, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface LogoSculptureProps {
  reducedMotion?: boolean;
  scrollProgress?: number;
  offsetX?: number;
  scale?: number;
  revealKey?: number;
}

export const LogoSculpture: React.FC<LogoSculptureProps> = ({
  reducedMotion = false,
  scrollProgress = 0,
  offsetX = 0,
  scale = 1.05,
  revealKey = 0,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const layersRef = useRef<THREE.Group>(null);
  const haloRef = useRef<THREE.Mesh>(null);
  const revealStartRef = useRef<number | null>(null);

  useEffect(() => {
    revealStartRef.current = null;
  }, [revealKey]);

  // Load the authentic Yazhven 3D sculpture texture & normal map
  const { diffuseTexture, normalTexture } = useMemo(() => {
    const loader = new THREE.TextureLoader();
    const diffuse = loader.load('/logo/yazhven-sculpture.png');
    const normal = loader.load('/logo/yazhven-sculpture-normal.png');

    diffuse.colorSpace = THREE.SRGBColorSpace;
    diffuse.minFilter = THREE.LinearMipmapLinearFilter;
    diffuse.magFilter = THREE.LinearFilter;
    diffuse.generateMipmaps = true;

    normal.minFilter = THREE.LinearMipmapLinearFilter;
    normal.magFilter = THREE.LinearFilter;

    return { diffuseTexture: diffuse, normalTexture: normal };
  }, []);

  // 1. Pearl-white porcelain front material with reactive normal bevels
  const frontMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        map: diffuseTexture,
        normalMap: normalTexture,
        normalScale: new THREE.Vector2(0.95, 0.95),
        transparent: true,
        alphaTest: 0.02,
        roughness: 0.24,
        metalness: 0.2,
        clearcoat: 0.85,
        clearcoatRoughness: 0.14,
        reflectivity: 0.9,
        side: THREE.FrontSide,
        depthWrite: true,
      }),
    [diffuseTexture, normalTexture],
  );

  // 2. Volumetric depth slice material matching chrome/cyan obsidian video palette
  const extrusionMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        map: diffuseTexture,
        color: new THREE.Color('#38BDF8'),
        emissive: new THREE.Color('#0E7490'),
        emissiveIntensity: 0.48,
        transparent: true,
        alphaTest: 0.08,
        roughness: 0.25,
        metalness: 0.55,
        side: THREE.DoubleSide,
      }),
    [diffuseTexture],
  );

  // 3. Back face material
  const backMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        map: diffuseTexture,
        color: new THREE.Color('#F0EAF8'),
        transparent: true,
        alphaTest: 0.05,
        roughness: 0.32,
        metalness: 0.15,
        side: THREE.BackSide,
      }),
    [diffuseTexture],
  );

  // Plane dimensions matching the exact 1015 x 536 aspect ratio of the Yazhven logo sculpture
  const width = 3.55;
  const height = width / (1015 / 536);

  // Slices defining the physical 3D thickness (volumetric extrusion)
  const depthSlices = useMemo(() => {
    const count = 12;
    const totalDepth = 0.18;
    const slices: number[] = [];
    for (let i = 1; i <= count; i++) {
      slices.push(-(i / count) * totalDepth);
    }
    return slices;
  }, []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    if (scrollProgress >= 1.05) return;

    const t = state.clock.getElapsedTime();
    if (revealStartRef.current === null) {
      revealStartRef.current = t;
    }

    const elapsed = t - revealStartRef.current;
    const revealDuration = 1.35;
    const rawProgress = reducedMotion ? 1 : Math.min(1, elapsed / revealDuration);
    const easedReveal = 1 - Math.pow(1 - rawProgress, 3);

    // Z-depth emergence from deep space (-4.2 -> 0) + initial reveal spin
    const revealZ = (1 - easedReveal) * -4.2;
    const revealRotY = (1 - easedReveal) * -0.85;
    const revealScale = scale * (0.45 + 0.55 * easedReveal);

    if (haloRef.current) {
      haloRef.current.rotation.z += delta * 0.25;
      const haloScale = 0.75 + 0.35 * easedReveal;
      haloRef.current.scale.setScalar(haloScale);
    }

    if (!reducedMotion) {
      const floatY = Math.sin(t * 0.45) * 0.04;
      const floatRotZ = Math.sin(t * 0.3) * 0.015;

      const targetPointerX = (state.pointer.x * Math.PI) / 11;
      const targetPointerY = -(state.pointer.y * Math.PI) / 15;

      const scrollRotY = scrollProgress * Math.PI * 0.45;
      const scrollRotX = scrollProgress * Math.PI * 0.12;
      const scrollY = -scrollProgress * 0.55;

      groupRef.current.position.x = THREE.MathUtils.damp(
        groupRef.current.position.x,
        offsetX,
        5,
        delta,
      );
      groupRef.current.position.y = THREE.MathUtils.damp(
        groupRef.current.position.y,
        floatY + scrollY,
        4.5,
        delta,
      );
      groupRef.current.position.z = THREE.MathUtils.damp(
        groupRef.current.position.z,
        revealZ,
        5.5,
        delta,
      );

      groupRef.current.rotation.x = THREE.MathUtils.damp(
        groupRef.current.rotation.x,
        targetPointerY + scrollRotX,
        4.5,
        delta,
      );
      groupRef.current.rotation.y = THREE.MathUtils.damp(
        groupRef.current.rotation.y,
        revealRotY + targetPointerX + scrollRotY + Math.sin(t * 0.2) * 0.03,
        4.5,
        delta,
      );
      groupRef.current.rotation.z = THREE.MathUtils.damp(
        groupRef.current.rotation.z,
        floatRotZ,
        4.5,
        delta,
      );
      groupRef.current.scale.setScalar(
        THREE.MathUtils.damp(groupRef.current.scale.x, revealScale, 6, delta),
      );
    } else {
      groupRef.current.position.set(offsetX, 0, 0);
      groupRef.current.scale.setScalar(scale);
    }
  });

  return (
    <group ref={groupRef} dispose={null} position={[offsetX, 0, 0]} scale={scale}>
      <group ref={layersRef}>
        {/* Subtle 3D Depth Orbital Ring behind sculpture */}
        <mesh ref={haloRef} position={[0, 0, -0.45]}>
          <torusGeometry args={[1.95, 0.014, 16, 120]} />
          <meshStandardMaterial
            color="#38BDF8"
            emissive="#38BDF8"
            emissiveIntensity={0.85}
            transparent
            opacity={0.45}
          />
        </mesh>

        {/* Front Face: Authentic Pearl-White Yazhven Sculpture with beveled normal lighting */}
        <mesh position={[0, 0, 0.02]} material={frontMaterial} castShadow>
          <planeGeometry args={[width, height, 48, 24]} />
        </mesh>

        {/* Volumetric Depth Slices: Creates tangible 3D thickness in Electric Violet as the logo turns */}
        {depthSlices.map((zOffset, index) => (
          <mesh key={index} position={[0, 0, zOffset]} material={extrusionMaterial}>
            <planeGeometry args={[width, height, 16, 8]} />
          </mesh>
        ))}

        {/* Back Face: Clean porcelain backplate */}
        <mesh position={[0, 0, -0.19]} material={backMaterial}>
          <planeGeometry args={[width, height, 32, 16]} />
        </mesh>
      </group>
    </group>
  );
};
