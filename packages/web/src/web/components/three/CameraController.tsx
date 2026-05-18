import { useFrame, useThree } from '@react-three/fiber';
import { useSiteStore } from '../../store/useSiteStore';
import * as THREE from 'three';

const clamp01 = (value: number) => Math.max(0, Math.min(1, value));

export function CameraController() {
  const { camera } = useThree();
  const lookAtTarget = new THREE.Vector3();

  useFrame((_, delta) => {
    const { scrollProgress, activePortal, pointer } = useSiteStore.getState();

    if (activePortal) return;

    const d = Math.min(delta, 0.05);
    const tiltT = clamp01(scrollProgress / 0.3);
    const descendT = clamp01((scrollProgress - 0.08) / 0.47);
    const forwardT = clamp01((scrollProgress - 0.52) / 0.33);
    const footerT = clamp01((scrollProgress - 0.84) / 0.16);
    const isTouch = 'ontouchstart' in window;

    const targetX = isTouch ? 0 : pointer.x * 0.25;
    const targetY = -36.5 * descendT - 7.5 * footerT + (isTouch ? 0 : pointer.y * 0.12);
    const targetZ = 6 + forwardT * 9.5;

    camera.position.x = THREE.MathUtils.damp(camera.position.x, targetX, 3.5, d);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, targetY, 3.2, d);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, targetZ, 3.2, d);

    lookAtTarget.set(
      isTouch ? 0 : pointer.x * 0.45,
      camera.position.y - 1.15 - tiltT * 4.8,
      -2.5 - forwardT * 1.5
    );
    camera.lookAt(lookAtTarget);

    if (!isTouch) {
      camera.rotation.z = THREE.MathUtils.damp(camera.rotation.z, pointer.x * -0.015, 4, d);
    }
  });

  return null;
}
