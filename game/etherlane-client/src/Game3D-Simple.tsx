import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export function Game3D() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    try {
      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0x1a0a2e);
      scene.fog = new THREE.FogExp2(0x1a0a2e, 0.015);

      const camera = new THREE.PerspectiveCamera(
        75,
        containerRef.current.clientWidth / containerRef.current.clientHeight,
        0.1,
        1000
      );
      camera.position.set(0, 8, 15);

      const renderer = new THREE.WebGLRenderer({ antialias: true });
      renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      containerRef.current.appendChild(renderer.domElement);

      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.05;
      controls.maxPolarAngle = Math.PI / 2.1;
      controls.minDistance = 5;
      controls.maxDistance = 40;

      const ambientLight = new THREE.AmbientLight(0x6060aa, 0.5);
      scene.add(ambientLight);

      const directionalLight = new THREE.DirectionalLight(0xffe0b0, 1.0);
      directionalLight.position.set(15, 25, 15);
      directionalLight.castShadow = true;
      directionalLight.shadow.mapSize.width = 1024;
      directionalLight.shadow.mapSize.height = 1024;
      directionalLight.shadow.camera.near = 0.5;
      directionalLight.shadow.camera.far = 100;
      directionalLight.shadow.camera.left = -40;
      directionalLight.shadow.camera.right = 40;
      directionalLight.shadow.camera.top = 40;
      directionalLight.shadow.camera.bottom = -40;
      scene.add(directionalLight);

      const moonLight = new THREE.DirectionalLight(0xaaaaff, 0.4);
      moonLight.position.set(-15, 20, -15);
      scene.add(moonLight);

      const groundGeometry = new THREE.PlaneGeometry(150, 150, 50, 50);
      const vertices = groundGeometry.attributes.position.array as Float32Array;
      for (let i = 0; i < vertices.length; i += 3) {
        vertices[i + 2] = Math.sin(vertices[i] * 0.08) * Math.cos(vertices[i + 1] * 0.08) * 0.5;
      }
      groundGeometry.computeVertexNormals();

      const groundMaterial = new THREE.MeshStandardMaterial({
        color: 0x2a4d1f,
        roughness: 0.95,
        metalness: 0.0
      });
      const ground = new THREE.Mesh(groundGeometry, groundMaterial);
      ground.rotation.x = -Math.PI / 2;
      ground.receiveShadow = true;
      scene.add(ground);

      const characterGroup = new THREE.Group();

      const bodyGeometry = new THREE.CapsuleGeometry(0.5, 1.4, 8, 16);
      const bodyMaterial = new THREE.MeshStandardMaterial({
        color: 0x5a0090,
        metalness: 0.1,
        roughness: 0.7
      });
      const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
      body.position.y = 1.4;
      body.castShadow = true;
      characterGroup.add(body);

      const headGeometry = new THREE.SphereGeometry(0.35, 32, 32);
      const headMaterial = new THREE.MeshStandardMaterial({
        color: 0xf4c4b4,
        metalness: 0.0,
        roughness: 0.8
      });
      const head = new THREE.Mesh(headGeometry, headMaterial);
      head.position.y = 2.4;
      head.castShadow = true;
      characterGroup.add(head);

      scene.add(characterGroup);

      const treeGroup = new THREE.Group();
      for (let i = 0; i < 20; i++) {
        const angle = (i / 20) * Math.PI * 2;
        const radius = 10 + Math.random() * 20;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        const scale = 0.8 + Math.random() * 0.6;

        const trunkGeometry = new THREE.CylinderGeometry(0.2 * scale, 0.35 * scale, 3 * scale, 8);
        const trunkMaterial = new THREE.MeshStandardMaterial({ color: 0x4a2f15 });
        const trunk = new THREE.Mesh(trunkGeometry, trunkMaterial);
        trunk.position.set(x, 1.5 * scale, z);
        trunk.castShadow = true;
        treeGroup.add(trunk);

        const foliageGeometry = new THREE.ConeGeometry(1.0 * scale, 2.0 * scale, 8);
        const foliageMaterial = new THREE.MeshStandardMaterial({ color: 0x1a5a1a });
        const foliage = new THREE.Mesh(foliageGeometry, foliageMaterial);
        foliage.position.set(x, 3.5 * scale, z);
        foliage.castShadow = true;
        treeGroup.add(foliage);
      }
      scene.add(treeGroup);

      const starGeometry = new THREE.BufferGeometry();
      const starCount = 1000;
      const positions = new Float32Array(starCount * 3);
      const colors = new Float32Array(starCount * 3);

      for (let i = 0; i < starCount * 3; i += 3) {
        const radius = 60 + Math.random() * 100;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.random() * Math.PI * 0.5;
        positions[i] = radius * Math.sin(phi) * Math.cos(theta);
        positions[i + 1] = radius * Math.cos(phi) + 30;
        positions[i + 2] = radius * Math.sin(phi) * Math.sin(theta);
        colors[i] = 1;
        colors[i + 1] = 1;
        colors[i + 2] = 1;
      }
      starGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      starGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      const starMaterial = new THREE.PointsMaterial({
        size: 0.2,
        vertexColors: true,
        transparent: true,
        opacity: 0.8
      });
      const stars = new THREE.Points(starGeometry, starMaterial);
      scene.add(stars);

      let time = 0;
      function animate() {
        requestAnimationFrame(animate);
        controls.update();
        time += 0.016;

        stars.rotation.y += 0.0001;
        characterGroup.position.y = 0.1 + Math.sin(time * 2) * 0.05;

        renderer.render(scene, camera);
      }
      animate();

      function handleResize() {
        if (!containerRef.current) return;
        camera.aspect = containerRef.current.clientWidth / containerRef.current.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
      }
      window.addEventListener('resize', handleResize);

      return () => {
        window.removeEventListener('resize', handleResize);
        containerRef.current?.removeChild(renderer.domElement);
        renderer.dispose();
      };
    } catch (error) {
      console.error('Game3D initialization error:', error);
    }
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full"
      style={{ height: '500px', borderRadius: '12px', overflow: 'hidden', background: '#1a0a2e' }}
    />
  );
}
