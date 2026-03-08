// WorldBuilder.ts - Terrain generation, skybox, lighting, and world rendering
import * as THREE from 'three';

export class WorldBuilder {
  scene: THREE.Scene;
  terrainMesh: THREE.Mesh | null = null;
  grassMeshes: THREE.InstancedMesh | null = null;
  trees: THREE.Group[] = [];
  rocks: THREE.Group[] = [];
  buildings: THREE.Group[] = [];

  constructor(scene: THREE.Scene) {
    this.scene = scene;
  }

  buildWorld() {
    this.setupLighting();
    this.createSkybox();
    this.createTerrain();
    this.createGrass();
    this.createTrees();
    this.createRocks();
    this.createVillage();
    this.createWater();
  }

  private setupLighting() {
    // Ambient light
    const ambientLight = new THREE.AmbientLight(0x404060, 0.6);
    this.scene.add(ambientLight);

    // Directional light (sun)
    const directionalLight = new THREE.DirectionalLight(0xffffff, 1.0);
    directionalLight.position.set(50, 50, 50);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 2048;
    directionalLight.shadow.mapSize.height = 2048;
    directionalLight.shadow.camera.near = 0.5;
    directionalLight.shadow.camera.far = 200;
    directionalLight.shadow.camera.left = -100;
    directionalLight.shadow.camera.right = 100;
    directionalLight.shadow.camera.top = 100;
    directionalLight.shadow.camera.bottom = -100;
    this.scene.add(directionalLight);

    // Hemisphere light
    const hemisphereLight = new THREE.HemisphereLight(0x87ceeb, 0x3d5c3d, 0.4);
    this.scene.add(hemisphereLight);
  }

  private createSkybox() {
    const skyGeometry = new THREE.SphereGeometry(500, 32, 32);
    const skyMaterial = new THREE.ShaderMaterial({
      uniforms: {
        topColor: { value: new THREE.Color(0x0077ff) },
        bottomColor: { value: new THREE.Color(0xffffff) },
        offset: { value: 33 },
        exponent: { value: 0.6 },
      },
      vertexShader: `
        varying vec3 vWorldPosition;
        void main() {
          vec4 worldPosition = modelMatrix * vec4(position, 1.0);
          vWorldPosition = worldPosition.xyz;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 topColor;
        uniform vec3 bottomColor;
        uniform float offset;
        uniform float exponent;
        varying vec3 vWorldPosition;
        void main() {
          float h = normalize(vWorldPosition + offset).y;
          gl_FragColor = vec4(mix(bottomColor, topColor, max(pow(max(h, 0.0), exponent), 0.0)), 1.0);
        }
      `,
      side: THREE.BackSide,
    });
    const sky = new THREE.Mesh(skyGeometry, skyMaterial);
    this.scene.add(sky);
  }

  private createTerrain() {
    const size = 200;
    const segments = 100;
    const geometry = new THREE.PlaneGeometry(size, size, segments, segments);
    const positionAttribute = geometry.attributes.position;

    // Generate terrain height
    for (let i = 0; i < positionAttribute.count; i++) {
      const x = positionAttribute.getX(i);
      const z = positionAttribute.getY(i);
      let y = 0;
      
      // Multiple octaves of noise (simple sine-based for now)
      y += Math.sin(x * 0.05) * 2 + Math.cos(z * 0.05) * 2;
      y += Math.sin(x * 0.1 + 1) * 1 + Math.cos(z * 0.1 + 1) * 1;
      y += Math.sin(x * 0.2 + 2) * 0.5 + Math.cos(z * 0.2 + 2) * 0.5;
      
      // Flatten village area
      const distFromCenter = Math.sqrt(x * x + z * z);
      if (distFromCenter < 30) {
        y *= distFromCenter / 30;
      }
      
      positionAttribute.setZ(i, y);
    }

    geometry.computeVertexNormals();

    const material = new THREE.MeshStandardMaterial({
      color: 0x4a7c4a,
      roughness: 0.8,
      metalness: 0.1,
    });

    const terrain = new THREE.Mesh(geometry, material);
    terrain.rotation.x = -Math.PI / 2;
    terrain.receiveShadow = true;
    this.terrainMesh = terrain;
    this.scene.add(terrain);
  }

  private createGrass() {
    const grassGeometry = new THREE.ConeGeometry(0.1, 0.3, 4);
    const grassMaterial = new THREE.MeshStandardMaterial({ 
      color: 0x2d5a2d,
      roughness: 0.9,
    });
    
    const count = 2000;
    const grass = new THREE.InstancedMesh(grassGeometry, grassMaterial, count);
    
    const dummy = new THREE.Object3D();
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 160;
      const z = (Math.random() - 0.5) * 160;
      
      // Don't place grass in village
      const distFromCenter = Math.sqrt(x * x + z * z);
      if (distFromCenter < 25) continue;
      
      const y = this.getTerrainHeight(x, z);
      dummy.position.set(x, y + 0.15, z);
      dummy.rotation.y = Math.random() * Math.PI;
      dummy.scale.setScalar(0.8 + Math.random() * 0.4);
      dummy.updateMatrix();
      grass.setMatrixAt(i, dummy.matrix);
    }
    
    this.grassMeshes = grass;
    this.scene.add(grass);
  }

  private createTrees() {
    for (let i = 0; i < 50; i++) {
      const tree = this.createTree();
      let x, z;
      let attempts = 0;
      do {
        x = (Math.random() - 0.5) * 150;
        z = (Math.random() - 0.5) * 150;
        attempts++;
      } while (Math.sqrt(x * x + z * z) < 35 && attempts < 100);
      
      const y = this.getTerrainHeight(x, z);
      tree.position.set(x, y, z);
      tree.rotation.y = Math.random() * Math.PI * 2;
      const scale = 0.8 + Math.random() * 0.6;
      tree.scale.setScalar(scale);
      this.trees.push(tree);
      this.scene.add(tree);
    }
  }

  private createTree(): THREE.Group {
    const group = new THREE.Group();
    
    // Trunk
    const trunkGeometry = new THREE.CylinderGeometry(0.2, 0.3, 2, 8);
    const trunkMaterial = new THREE.MeshStandardMaterial({ color: 0x8b4513 });
    const trunk = new THREE.Mesh(trunkGeometry, trunkMaterial);
    trunk.position.y = 1;
    trunk.castShadow = true;
    group.add(trunk);
    
    // Leaves
    const leavesGeometry = new THREE.ConeGeometry(1.5, 3, 8);
    const leavesMaterial = new THREE.MeshStandardMaterial({ color: 0x228b22 });
    const leaves1 = new THREE.Mesh(leavesGeometry, leavesMaterial);
    leaves1.position.y = 3;
    leaves1.castShadow = true;
    group.add(leaves1);
    
    const leaves2 = new THREE.Mesh(
      new THREE.ConeGeometry(1.2, 2.5, 8),
      leavesMaterial
    );
    leaves2.position.y = 4.5;
    leaves2.castShadow = true;
    group.add(leaves2);
    
    return group;
  }

  private createRocks() {
    for (let i = 0; i < 30; i++) {
      const rock = this.createRock();
      const x = (Math.random() - 0.5) * 120;
      const z = (Math.random() - 0.5) * 120;
      if (Math.sqrt(x * x + z * z) < 30) continue;
      const y = this.getTerrainHeight(x, z);
      rock.position.set(x, y, z);
      rock.rotation.y = Math.random() * Math.PI * 2;
      const scale = 0.5 + Math.random() * 1.5;
      rock.scale.setScalar(scale);
      this.rocks.push(rock);
      this.scene.add(rock);
    }
  }

  private createRock(): THREE.Group {
    const group = new THREE.Group();
    const geometry = new THREE.DodecahedronGeometry(0.8, 0);
    const material = new THREE.MeshStandardMaterial({ 
      color: 0x696969,
      roughness: 0.9,
    });
    const rock = new THREE.Mesh(geometry, material);
    rock.castShadow = true;
    rock.receiveShadow = true;
    group.add(rock);
    return group;
  }

  private createVillage() {
    // Central plaza
    const plazaGeometry = new THREE.CircleGeometry(12, 32);
    const plazaMaterial = new THREE.MeshStandardMaterial({ 
      color: 0x8b7355,
      roughness: 0.9,
    });
    const plaza = new THREE.Mesh(plazaGeometry, plazaMaterial);
    plaza.rotation.x = -Math.PI / 2;
    plaza.position.y = 0.01;
    plaza.receiveShadow = true;
    this.scene.add(plaza);

    // Village well
    const well = this.createWell();
    well.position.set(0, 0, 0);
    this.scene.add(well);

    // Houses
    const housePositions = [
      { x: -8, z: 8 }, { x: 8, z: 8 }, { x: -8, z: -8 }, { x: 8, z: -8 },
      { x: 0, z: 12 }, { x: 0, z: -12 }, { x: -12, z: 0 }, { x: 12, z: 0 },
    ];

    housePositions.forEach((pos, i) => {
      const house = this.createHouse();
      house.position.set(pos.x, 0, pos.z);
      house.rotation.y = (i % 2 === 0 ? 1 : -1) * Math.PI / 2 * (Math.floor(i / 2));
      this.buildings.push(house);
      this.scene.add(house);
    });
  }

  private createHouse(): THREE.Group {
    const group = new THREE.Group();
    
    // Base
    const baseGeometry = new THREE.BoxGeometry(4, 3, 4);
    const baseMaterial = new THREE.MeshStandardMaterial({ color: 0xc2b280 });
    const base = new THREE.Mesh(baseGeometry, baseMaterial);
    base.position.y = 1.5;
    base.castShadow = true;
    base.receiveShadow = true;
    group.add(base);
    
    // Roof
    const roofGeometry = new THREE.ConeGeometry(3.2, 2, 4);
    const roofMaterial = new THREE.MeshStandardMaterial({ color: 0x8b0000 });
    const roof = new THREE.Mesh(roofGeometry, roofMaterial);
    roof.position.y = 4;
    roof.rotation.y = Math.PI / 4;
    roof.castShadow = true;
    group.add(roof);
    
    // Door
    const doorGeometry = new THREE.BoxGeometry(1, 1.8, 0.1);
    const doorMaterial = new THREE.MeshStandardMaterial({ color: 0x4a2c0a });
    const door = new THREE.Mesh(doorGeometry, doorMaterial);
    door.position.set(0, 0.9, 2.01);
    group.add(door);
    
    return group;
  }

  private createWell(): THREE.Group {
    const group = new THREE.Group();
    
    // Stone base
    const baseGeometry = new THREE.CylinderGeometry(1.2, 1.2, 0.8, 16);
    const baseMaterial = new THREE.MeshStandardMaterial({ color: 0x696969 });
    const base = new THREE.Mesh(baseGeometry, baseMaterial);
    base.position.y = 0.4;
    base.castShadow = true;
    base.receiveShadow = true;
    group.add(base);
    
    // Water
    const waterGeometry = new THREE.CircleGeometry(0.9, 16);
    const waterMaterial = new THREE.MeshBasicMaterial({ 
      color: 0x1e90ff,
      transparent: true,
      opacity: 0.7,
    });
    const water = new THREE.Mesh(waterGeometry, waterMaterial);
    water.rotation.x = -Math.PI / 2;
    water.position.y = 0.5;
    group.add(water);
    
    // Roof supports
    const poleGeometry = new THREE.CylinderGeometry(0.08, 0.08, 2.5, 8);
    const poleMaterial = new THREE.MeshStandardMaterial({ color: 0x8b4513 });
    [-0.5, 0.5].forEach(x => {
      const pole = new THREE.Mesh(poleGeometry, poleMaterial);
      pole.position.set(x, 2.05, 0);
      pole.castShadow = true;
      group.add(pole);
    });
    
    // Roof beam
    const beamGeometry = new THREE.BoxGeometry(1.2, 0.1, 0.1);
    const beam = new THREE.Mesh(beamGeometry, poleMaterial);
    beam.position.y = 3.3;
    beam.castShadow = true;
    group.add(beam);
    
    return group;
  }

  private createWater() {
    const waterGeometry = new THREE.CircleGeometry(20, 32);
    const waterMaterial = new THREE.MeshStandardMaterial({
      color: 0x1e90ff,
      transparent: true,
      opacity: 0.7,
      roughness: 0.1,
      metalness: 0.3,
    });
    const water = new THREE.Mesh(waterGeometry, waterMaterial);
    water.rotation.x = -Math.PI / 2;
    water.position.set(50, 0.02, 50);
    this.scene.add(water);
  }

  getTerrainHeight(x: number, z: number): number {
    let y = 0;
    y += Math.sin(x * 0.05) * 2 + Math.cos(z * 0.05) * 2;
    y += Math.sin(x * 0.1 + 1) * 1 + Math.cos(z * 0.1 + 1) * 1;
    y += Math.sin(x * 0.2 + 2) * 0.5 + Math.cos(z * 0.2 + 2) * 0.5;
    
    const distFromCenter = Math.sqrt(x * x + z * z);
    if (distFromCenter < 30) {
      y *= distFromCenter / 30;
    }
    
    return y;
  }

  update(_time: number) {
    // Animate grass
    if (this.grassMeshes) {
      // Simple animation could be added here
    }
  }
}
