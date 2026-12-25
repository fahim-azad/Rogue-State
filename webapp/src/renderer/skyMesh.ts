import * as THREE from 'three';
import type { SkySample } from '../game/world/sky';

export interface SkyRig {
  group: THREE.Group;
  update(sky: SkySample, cameraPos: THREE.Vector3): void;
}

export function createSkyRig(): SkyRig {
  const group = new THREE.Group();

  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uTopColor: { value: new THREE.Color('#3f8fd8') },
      uHorizonColor: { value: new THREE.Color('#c9e4f5') },
    },
    vertexShader: `
      varying vec3 vLocalPos;
      void main() {
        vLocalPos = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 uTopColor;
      uniform vec3 uHorizonColor;
      varying vec3 vLocalPos;
      void main() {
        float h = normalize(vLocalPos).y;
        float t = clamp(pow(max(h, 0.0), 0.55), 0.0, 1.0);
        vec3 col = mix(uHorizonColor, uTopColor, t);
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });

  const dome = new THREE.Mesh(new THREE.SphereGeometry(950, 24, 16), mat);
  group.add(dome);

  // Sun disc
  const sunGeo = new THREE.CircleGeometry(38, 24);
  const sunMat = new THREE.MeshBasicMaterial({ color: '#fff3cc', depthWrite: false, fog: false });
  const sunMesh = new THREE.Mesh(sunGeo, sunMat);
  group.add(sunMesh);

  // Stars (visible at night)
  const starCount = 260;
  const starPositions = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(0.15 + Math.random() * 0.85);
    const r = 820;
    starPositions[i * 3] = Math.sin(phi) * Math.cos(theta) * r;
    starPositions[i * 3 + 1] = Math.cos(phi) * r;
    starPositions[i * 3 + 2] = Math.sin(phi) * Math.sin(theta) * r;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
  const starMat = new THREE.PointsMaterial({
    color: '#ffffff',
    size: 4.5,
    sizeAttenuation: false,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    fog: false,
  });
  const stars = new THREE.Points(starGeo, starMat);
  group.add(stars);

  return {
    group,
    update(sky: SkySample, cameraPos: THREE.Vector3) {
      group.position.copy(cameraPos);
      mat.uniforms.uTopColor.value.set(sky.topColor);
      mat.uniforms.uHorizonColor.value.set(sky.horizonColor);
      sunMesh.position.set(sky.sunDir.x * 760, sky.sunDir.y * 760, sky.sunDir.z * 760);
      sunMesh.lookAt(cameraPos);
      sunMat.color.set(sky.sunColor);
      sunMesh.visible = sky.nightFactor < 0.72;
      starMat.opacity = Math.max(0, (sky.nightFactor - 0.35) * 1.4);
    },
  };
}
