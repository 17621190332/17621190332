import * as THREE from 'three';

export class WuxiaEffects {
  scene: THREE.Scene;
  private groups: THREE.Group[] = [];

  constructor(scene: THREE.Scene) {
    this.scene = scene;
  }

  setWeather(_weather: 'clear' | 'rain' | 'snow' | 'fog' | 'wind') {
  }

  createRain(): THREE.Group {
    const group = new THREE.Group();
    const rainCount = 5000;
    const rainGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(rainCount * 3);
    const velocities = new Float32Array(rainCount);

    for (let i = 0; i < rainCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 100;
      positions[i * 3 + 1] = Math.random() * 50;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 100;
      velocities[i] = 5 + Math.random() * 10;
    }

    rainGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const rainMaterial = new THREE.PointsMaterial({
      color: 0xaaaaff,
      size: 0.15,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending
    });

    const rain = new THREE.Points(rainGeometry, rainMaterial);
    group.add(rain);

    group.userData = {
      type: 'rain',
      velocities: velocities,
      rain: rain
    };

    this.scene.add(group);
    this.groups.push(group);
    return group;
  }

  createSnow(): THREE.Group {
    const group = new THREE.Group();
    const snowCount = 3000;
    const snowGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(snowCount * 3);
    const velocities = new Float32Array(snowCount * 2);

    for (let i = 0; i < snowCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 100;
      positions[i * 3 + 1] = Math.random() * 50;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 100;
      velocities[i * 2] = 1 + Math.random() * 2;
      velocities[i * 2 + 1] = (Math.random() - 0.5) * 0.5;
    }

    snowGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const snowMaterial = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.25,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending
    });

    const snow = new THREE.Points(snowGeometry, snowMaterial);
    group.add(snow);

    group.userData = {
      type: 'snow',
      velocities: velocities,
      snow: snow
    };

    this.scene.add(group);
    this.groups.push(group);
    return group;
  }

  createFog(): THREE.Group {
    const group = new THREE.Group();
    const fogCount = 20;

    for (let i = 0; i < fogCount; i++) {
      const fogGeometry = new THREE.SphereGeometry(5 + Math.random() * 10, 16, 16);
      const fogMaterial = new THREE.MeshStandardMaterial({
        color: 0xcccccc,
        transparent: true,
        opacity: 0.15,
        roughness: 1,
        metalness: 0
      });
      const fog = new THREE.Mesh(fogGeometry, fogMaterial);
      fog.position.set(
        (Math.random() - 0.5) * 80,
        1 + Math.random() * 5,
        (Math.random() - 0.5) * 80
      );
      fog.scale.set(1, 0.3, 1);
      fog.userData.speed = 0.002 + Math.random() * 0.005;
      fog.userData.baseX = fog.position.x;
      fog.userData.baseZ = fog.position.z;
      fog.userData.range = 10 + Math.random() * 20;
      group.add(fog);
    }

    group.userData = {
      type: 'fog'
    };

    this.scene.add(group);
    this.groups.push(group);
    return group;
  }

  createWind(): THREE.Group {
    const group = new THREE.Group();
    const leafCount = 500;
    const leafGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(leafCount * 3);
    const velocities = new Float32Array(leafCount * 3);
    const rotations = new Float32Array(leafCount * 3);

    for (let i = 0; i < leafCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 100;
      positions[i * 3 + 1] = Math.random() * 30;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 100;
      
      velocities[i * 3] = 2 + Math.random() * 3;
      velocities[i * 3 + 1] = 0.5 + Math.random();
      velocities[i * 3 + 2] = 1 + Math.random() * 2;
      
      rotations[i * 3] = Math.random() * Math.PI * 2;
      rotations[i * 3 + 1] = Math.random() * Math.PI * 2;
      rotations[i * 3 + 2] = Math.random() * Math.PI * 2;
    }

    leafGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const leafColors = [0x228b22, 0x32cd32, 0x90ee90, 0x9acd32];
    const leafMaterial = new THREE.PointsMaterial({
      color: leafColors[Math.floor(Math.random() * leafColors.length)],
      size: 0.2,
      transparent: true,
      opacity: 0.7
    });

    const leaves = new THREE.Points(leafGeometry, leafMaterial);
    group.add(leaves);

    group.userData = {
      type: 'wind',
      velocities: velocities,
      rotations: rotations,
      leaves: leaves
    };

    this.scene.add(group);
    this.groups.push(group);
    return group;
  }

  createSwordSlash(position: THREE.Vector3, direction: THREE.Vector3, _color: number = 0x00ffff): THREE.Group {
    const group = new THREE.Group();
    
    const geometry = new THREE.PlaneGeometry(4, 0.3);
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const gradient = ctx.createLinearGradient(0, 0, 256, 0);
      gradient.addColorStop(0, 'rgba(0, 255, 255, 0)');
      gradient.addColorStop(0.3, 'rgba(0, 255, 255, 0.8)');
      gradient.addColorStop(0.5, 'rgba(255, 255, 255, 1)');
      gradient.addColorStop(0.7, 'rgba(0, 255, 255, 0.8)');
      gradient.addColorStop(1, 'rgba(0, 255, 255, 0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 256, 64);
    }
    const texture = new THREE.CanvasTexture(canvas);
    const material = new THREE.MeshBasicMaterial({
      map: texture,
      transparent: true,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.copy(position);
    mesh.lookAt(position.clone().add(direction));
    group.add(mesh);

    const sparkCount = 50;
    const sparkGeometry = new THREE.BufferGeometry();
    const sparkPositions = new Float32Array(sparkCount * 3);
    const sparkColors = new Float32Array(sparkCount * 3);
    const sparkSizes = new Float32Array(sparkCount);

    for (let i = 0; i < sparkCount; i++) {
      sparkPositions[i * 3] = position.x + (Math.random() - 0.5) * 2;
      sparkPositions[i * 3 + 1] = position.y + (Math.random() - 0.5) * 2;
      sparkPositions[i * 3 + 2] = position.z + (Math.random() - 0.5) * 2;
      
      sparkColors[i * 3] = 1;
      sparkColors[i * 3 + 1] = 1;
      sparkColors[i * 3 + 2] = 1;
      
      sparkSizes[i] = Math.random() * 0.2 + 0.1;
    }

    sparkGeometry.setAttribute('position', new THREE.BufferAttribute(sparkPositions, 3));
    sparkGeometry.setAttribute('color', new THREE.BufferAttribute(sparkColors, 3));
    sparkGeometry.setAttribute('size', new THREE.BufferAttribute(sparkSizes, 1));

    const sparkMaterial = new THREE.PointsMaterial({
      size: 0.2,
      vertexColors: true,
      transparent: true,
      opacity: 1,
      blending: THREE.AdditiveBlending
    });

    const sparks = new THREE.Points(sparkGeometry, sparkMaterial);
    group.add(sparks);

    group.userData = {
      type: 'swordSlash',
      startTime: Date.now(),
      duration: 500,
      mesh: mesh,
      sparks: sparks,
      initialPosition: position.clone()
    };

    this.scene.add(group);
    this.groups.push(group);
    return group;
  }

  createInnerEnergyAura(position: THREE.Vector3, _color: number = 0xffd700, intensity: number = 1): THREE.Group {
    const group = new THREE.Group();

    const auraCount = 3;
    for (let i = 0; i < auraCount; i++) {
      const geometry = new THREE.TorusGeometry(1.5 + i * 0.3, 0.05, 8, 64);
      const canvas = document.createElement('canvas');
      canvas.width = 256;
      canvas.height = 32;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        const gradient = ctx.createLinearGradient(0, 0, 256, 0);
        gradient.addColorStop(0, 'rgba(255, 215, 0, 0)');
        gradient.addColorStop(0.5, 'rgba(255, 215, 0, 0.8)');
        gradient.addColorStop(1, 'rgba(255, 215, 0, 0)');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 256, 32);
      }
      const texture = new THREE.CanvasTexture(canvas);
      const material = new THREE.MeshBasicMaterial({
        map: texture,
        transparent: true,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending
      });
      const torus = new THREE.Mesh(geometry, material);
      torus.rotation.x = Math.PI / 2;
      torus.position.copy(position);
      torus.position.y += i * 0.2;
      torus.userData.rotationSpeed = 0.02 + i * 0.01;
      torus.userData.rotationDirection = i % 2 === 0 ? 1 : -1;
      group.add(torus);
    }

    const particleCount = 100;
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.random() * 2;
      positions[i * 3] = position.x + Math.cos(angle) * radius;
      positions[i * 3 + 1] = position.y + Math.random() * 3;
      positions[i * 3 + 2] = position.z + Math.sin(angle) * radius;

      colors[i * 3] = 1;
      colors[i * 3 + 1] = 0.85;
      colors[i * 3 + 2] = 0;

      sizes[i] = Math.random() * 0.15 + 0.05;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    particleGeometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.15,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    group.add(particles);

    group.userData = {
      type: 'innerEnergy',
      startTime: Date.now(),
      intensity: intensity,
      particles: particles,
      particlePositions: positions.slice()
    };

    this.scene.add(group);
    this.groups.push(group);
    return group;
  }

  createMagicFormation(position: THREE.Vector3, size: number = 5, color: number = 0x8800ff): THREE.Group {
    const group = new THREE.Group();

    const circleGeometry = new THREE.RingGeometry(size * 0.8, size, 64);
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = 'rgba(136, 0, 255, 0)';
      ctx.fillRect(0, 0, 512, 512);
      ctx.strokeStyle = 'rgba(136, 0, 255, 0.9)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(256, 256, 200, 0, Math.PI * 2);
      ctx.stroke();
      
      for (let i = 0; i < 8; i++) {
        const angle = (i / 8) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(256, 256);
        ctx.lineTo(256 + Math.cos(angle) * 180, 256 + Math.sin(angle) * 180);
        ctx.stroke();
      }
    }
    const texture = new THREE.CanvasTexture(canvas);
    const circleMaterial = new THREE.MeshBasicMaterial({
      map: texture,
      transparent: true,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending
    });
    const circle = new THREE.Mesh(circleGeometry, circleMaterial);
    circle.rotation.x = -Math.PI / 2;
    circle.position.copy(position);
    circle.position.y = 0.05;
    group.add(circle);

    const innerCircleGeometry = new THREE.RingGeometry(size * 0.3, size * 0.5, 32);
    const innerCircleMaterial = new THREE.MeshBasicMaterial({
      color: color,
      transparent: true,
      opacity: 0.6,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending
    });
    const innerCircle = new THREE.Mesh(innerCircleGeometry, innerCircleMaterial);
    innerCircle.rotation.x = -Math.PI / 2;
    innerCircle.position.copy(position);
    innerCircle.position.y = 0.1;
    group.add(innerCircle);

    const pillarCount = 8;
    for (let i = 0; i < pillarCount; i++) {
      const angle = (i / pillarCount) * Math.PI * 2;
      const pillarGeometry = new THREE.CylinderGeometry(0.1, 0.15, 5, 8);
      const pillarMaterial = new THREE.MeshBasicMaterial({
        color: color,
        transparent: true,
        opacity: 0.7,
        blending: THREE.AdditiveBlending
      });
      const pillar = new THREE.Mesh(pillarGeometry, pillarMaterial);
      pillar.position.set(
        position.x + Math.cos(angle) * size * 0.6,
        2.5,
        position.z + Math.sin(angle) * size * 0.6
      );
      group.add(pillar);
    }

    group.userData = {
      type: 'magicFormation',
      startTime: Date.now(),
      circle: circle,
      innerCircle: innerCircle,
      pillars: group.children.filter(c => (c as THREE.Mesh).geometry instanceof THREE.CylinderGeometry)
    };

    this.scene.add(group);
    this.groups.push(group);
    return group;
  }

  createDragonSwordEnergy(position: THREE.Vector3, direction: THREE.Vector3, color: number = 0xff6600): THREE.Group {
    const group = new THREE.Group();

    const pathPoints = [];
    for (let i = 0; i < 20; i++) {
      const t = i / 20;
      const pathPoint = position.clone().add(direction.clone().multiplyScalar(t * 10));
      pathPoint.y += Math.sin(t * Math.PI * 3) * 1.5;
      pathPoint.x += Math.cos(t * Math.PI * 2) * 0.5;
      pathPoints.push(pathPoint);
    }

    const curve = new THREE.CatmullRomCurve3(pathPoints);
    const tubeGeometry = new THREE.TubeGeometry(curve, 64, 0.3, 8, false);
    const tubeMaterial = new THREE.MeshBasicMaterial({
      color: color,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending
    });
    const tube = new THREE.Mesh(tubeGeometry, tubeMaterial);
    group.add(tube);

    const particleCount = 200;
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      const t = Math.random();
      const point = curve.getPoint(t);
      const noise = (Math.random() - 0.5) * 2;
      positions[i * 3] = point.x + noise;
      positions[i * 3 + 1] = point.y + noise;
      positions[i * 3 + 2] = point.z + noise;

      colors[i * 3] = 1;
      colors[i * 3 + 1] = 0.4;
      colors[i * 3 + 2] = 0;

      sizes[i] = Math.random() * 0.2 + 0.1;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    particleGeometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.2,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    group.add(particles);

    group.userData = {
      type: 'dragonSword',
      startTime: Date.now(),
      duration: 1500,
      tube: tube,
      particles: particles,
      curve: curve
    };

    this.scene.add(group);
    this.groups.push(group);
    return group;
  }

  createFairyClouds(): THREE.Group {
    const group = new THREE.Group();

    for (let i = 0; i < 10; i++) {
      const cloudGeometry = new THREE.SphereGeometry(3 + Math.random() * 5, 16, 16);
      const cloudMaterial = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.4,
        roughness: 1,
        metalness: 0
      });
      const cloud = new THREE.Mesh(cloudGeometry, cloudMaterial);
      cloud.position.set(
        (Math.random() - 0.5) * 100,
        15 + Math.random() * 20,
        (Math.random() - 0.5) * 100
      );
      cloud.scale.set(1, 0.4, 1);
      cloud.userData.speed = 0.005 + Math.random() * 0.01;
      cloud.userData.baseX = cloud.position.x;
      cloud.userData.range = 20 + Math.random() * 30;
      group.add(cloud);
    }

    group.userData = {
      type: 'fairyClouds'
    };

    this.scene.add(group);
    this.groups.push(group);
    return group;
  }

  createCelestialLight(position: THREE.Vector3): THREE.Group {
    const group = new THREE.Group();

    const lightGeometry = new THREE.CylinderGeometry(0.5, 5, 30, 32, 1, true);
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const gradient = ctx.createLinearGradient(0, 0, 0, 512);
      gradient.addColorStop(0, 'rgba(255, 255, 200, 0.9)');
      gradient.addColorStop(0.3, 'rgba(255, 255, 200, 0.6)');
      gradient.addColorStop(0.7, 'rgba(255, 255, 200, 0.3)');
      gradient.addColorStop(1, 'rgba(255, 255, 200, 0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 256, 512);
    }
    const texture = new THREE.CanvasTexture(canvas);
    const lightMaterial = new THREE.MeshBasicMaterial({
      map: texture,
      transparent: true,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending
    });
    const light = new THREE.Mesh(lightGeometry, lightMaterial);
    light.position.copy(position);
    light.position.y = 15;
    group.add(light);

    const particleCount = 150;
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = position.x + (Math.random() - 0.5) * 4;
      positions[i * 3 + 1] = Math.random() * 25;
      positions[i * 3 + 2] = position.z + (Math.random() - 0.5) * 4;

      colors[i * 3] = 1;
      colors[i * 3 + 1] = 1;
      colors[i * 3 + 2] = 0.8;

      sizes[i] = Math.random() * 0.2 + 0.05;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    particleGeometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.15,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    group.add(particles);

    group.userData = {
      type: 'celestialLight',
      particles: particles,
      particlePositions: positions.slice()
    };

    this.scene.add(group);
    this.groups.push(group);
    return group;
  }

  createEquipmentGlow(mesh: THREE.Mesh, quality: 'common' | 'rare' | 'epic' | 'legendary'): THREE.Group {
    const group = new THREE.Group();
    
    const colors = {
      common: 0x888888,
      rare: 0x0088ff,
      epic: 0x8800ff,
      legendary: 0xffaa00
    };
    
    const glowIntensities = {
      common: 0.3,
      rare: 0.5,
      epic: 0.7,
      legendary: 1.0
    };

    const glowGeometry = new THREE.SphereGeometry(1.5, 16, 16);
    const glowMaterial = new THREE.MeshBasicMaterial({
      color: colors[quality],
      transparent: true,
      opacity: glowIntensities[quality] * 0.3,
      blending: THREE.AdditiveBlending
    });
    const glow = new THREE.Mesh(glowGeometry, glowMaterial);
    glow.position.copy(mesh.position);
    group.add(glow);

    const particleCount = quality === 'legendary' ? 50 : quality === 'epic' ? 30 : quality === 'rare' ? 20 : 10;
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colorsArr = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);

    const colorHex = colors[quality];
    const r = ((colorHex >> 16) & 255) / 255;
    const g = ((colorHex >> 8) & 255) / 255;
    const b = (colorHex & 255) / 255;

    for (let i = 0; i < particleCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 0.8 + Math.random() * 0.7;
      positions[i * 3] = mesh.position.x + Math.cos(angle) * radius;
      positions[i * 3 + 1] = mesh.position.y + Math.random() * 2;
      positions[i * 3 + 2] = mesh.position.z + Math.sin(angle) * radius;

      colorsArr[i * 3] = r;
      colorsArr[i * 3 + 1] = g;
      colorsArr[i * 3 + 2] = b;

      sizes[i] = Math.random() * 0.15 + 0.05;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(colorsArr, 3));
    particleGeometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.15,
      vertexColors: true,
      transparent: true,
      opacity: glowIntensities[quality] * 0.8,
      blending: THREE.AdditiveBlending
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    group.add(particles);

    group.userData = {
      type: 'equipmentGlow',
      quality: quality,
      glow: glow,
      particles: particles,
      particlePositions: positions.slice(),
      basePosition: mesh.position.clone()
    };

    this.scene.add(group);
    this.groups.push(group);
    return group;
  }

  createPet(position: THREE.Vector3, petType: 'phoenix' | 'dragon' | 'crane' | 'fox' = 'phoenix'): THREE.Group {
    const group = new THREE.Group();

    if (petType === 'phoenix') {
      const bodyGeometry = new THREE.ConeGeometry(0.3, 1.2, 8);
      const bodyMaterial = new THREE.MeshStandardMaterial({ 
        color: 0xff6600, 
        emissive: 0x331100,
        metalness: 0.2,
        roughness: 0.6
      });
      const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
      body.rotation.x = Math.PI;
      body.position.y = 1;
      group.add(body);

      const wingGeometry = new THREE.PlaneGeometry(1.5, 0.8);
      const wingMaterial = new THREE.MeshStandardMaterial({ 
        color: 0xff3300, 
        transparent: true,
        opacity: 0.8,
        side: THREE.DoubleSide,
        emissive: 0x221100
      });
      const leftWing = new THREE.Mesh(wingGeometry, wingMaterial);
      leftWing.position.set(-0.5, 1.2, 0);
      leftWing.rotation.z = Math.PI / 6;
      leftWing.userData.type = 'wing';
      leftWing.userData.side = 'left';
      group.add(leftWing);

      const rightWing = new THREE.Mesh(wingGeometry, wingMaterial);
      rightWing.position.set(0.5, 1.2, 0);
      rightWing.rotation.z = -Math.PI / 6;
      rightWing.userData.type = 'wing';
      rightWing.userData.side = 'right';
      group.add(rightWing);

      const tailGeometry = new THREE.ConeGeometry(0.15, 1.5, 6);
      const tailMaterial = new THREE.MeshStandardMaterial({ 
        color: 0xffaa00, 
        emissive: 0x221100
      });
      const tail = new THREE.Mesh(tailGeometry, tailMaterial);
      tail.position.set(0, 0.3, 0);
      group.add(tail);
    } else if (petType === 'dragon') {
      const bodyGeometry = new THREE.CapsuleGeometry(0.25, 1.0, 8, 16);
      const bodyMaterial = new THREE.MeshStandardMaterial({ 
        color: 0x0066ff, 
        metalness: 0.5,
        roughness: 0.3
      });
      const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
      body.position.y = 1;
      group.add(body);

      const headGeometry = new THREE.SphereGeometry(0.2, 16, 16);
      const head = new THREE.Mesh(headGeometry, bodyMaterial);
      head.position.set(0, 1.8, 0.3);
      group.add(head);
    } else if (petType === 'crane') {
      const bodyGeometry = new THREE.CapsuleGeometry(0.15, 0.6, 8, 16);
      const bodyMaterial = new THREE.MeshStandardMaterial({ 
        color: 0xffffff, 
        metalness: 0.1,
        roughness: 0.8
      });
      const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
      body.position.y = 0.8;
      group.add(body);
    } else if (petType === 'fox') {
      const bodyGeometry = new THREE.CapsuleGeometry(0.2, 0.5, 8, 16);
      const bodyMaterial = new THREE.MeshStandardMaterial({ 
        color: 0xff6600, 
        metalness: 0.1,
        roughness: 0.7
      });
      const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
      body.position.y = 0.5;
      group.add(body);
    }

    group.position.copy(position);
    
    group.userData = {
      type: 'pet',
      petType: petType,
      baseY: position.y
    };

    this.scene.add(group);
    this.groups.push(group);
    return group;
  }

  createNPC(position: THREE.Vector3, npcType: 'merchant' | 'elder' | 'warrior' | 'mage' = 'elder'): THREE.Group {
    const group = new THREE.Group();

    const bodyGeometry = new THREE.CapsuleGeometry(0.4, 1.2, 8, 16);
    
    let bodyColor = 0x4a4a4a;
    if (npcType === 'merchant') bodyColor = 0x8b4513;
    else if (npcType === 'elder') bodyColor = 0x4a0080;
    else if (npcType === 'warrior') bodyColor = 0x8b0000;
    else if (npcType === 'mage') bodyColor = 0x000080;

    const bodyMaterial = new THREE.MeshStandardMaterial({ 
      color: bodyColor,
      metalness: 0.1,
      roughness: 0.7
    });
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    body.position.y = 1.3;
    body.castShadow = true;
    group.add(body);

    const headGeometry = new THREE.SphereGeometry(0.3, 16, 16);
    const headCanvas = document.createElement('canvas');
    headCanvas.width = 128;
    headCanvas.height = 128;
    const hctx = headCanvas.getContext('2d');
    if (hctx) {
      const headGradient = hctx.createRadialGradient(64, 64, 10, 64, 64, 64);
      headGradient.addColorStop(0, '#ffe8d8');
      headGradient.addColorStop(0.7, '#f4c4b4');
      headGradient.addColorStop(1, '#d8a494');
      hctx.fillStyle = headGradient;
      hctx.fillRect(0, 0, 128, 128);
    }
    const headTexture = new THREE.CanvasTexture(headCanvas);
    const headMaterial = new THREE.MeshStandardMaterial({ 
      map: headTexture,
      metalness: 0.0,
      roughness: 0.8
    });
    const head = new THREE.Mesh(headGeometry, headMaterial);
    head.position.y = 2.2;
    head.castShadow = true;
    group.add(head);

    if (npcType === 'elder') {
      const beardGeometry = new THREE.ConeGeometry(0.15, 0.5, 8);
      const beardMaterial = new THREE.MeshStandardMaterial({ 
        color: 0xffffff,
        roughness: 0.9
      });
      const beard = new THREE.Mesh(beardGeometry, beardMaterial);
      beard.position.set(0, 1.95, 0.25);
      beard.rotation.x = Math.PI / 6;
      group.add(beard);

      const staffGeometry = new THREE.CylinderGeometry(0.05, 0.05, 3, 8);
      const staffMaterial = new THREE.MeshStandardMaterial({ 
        color: 0x8b4513,
        metalness: 0.3,
        roughness: 0.6
      });
      const staff = new THREE.Mesh(staffGeometry, staffMaterial);
      staff.position.set(0.7, 1.5, 0);
      staff.castShadow = true;
      group.add(staff);

      const gemGeometry = new THREE.SphereGeometry(0.15, 16, 16);
      const gemMaterial = new THREE.MeshStandardMaterial({ 
        color: 0x00ffff,
        emissive: 0x004444,
        metalness: 0.8,
        roughness: 0.1
      });
      const gem = new THREE.Mesh(gemGeometry, gemMaterial);
      gem.position.set(0.7, 3, 0);
      group.add(gem);
    }

    group.position.copy(position);

    group.userData = {
      type: 'npc',
      npcType: npcType,
      body: body,
      head: head
    };

    this.scene.add(group);
    this.groups.push(group);
    return group;
  }

  update(deltaTime: number) {
    const now = Date.now();
    
    this.groups = this.groups.filter(group => {
      const userData = group.userData;
      
      if (!userData) return true;

      switch (userData.type) {
        case 'rain':
          if (userData.rain) {
            const positions = userData.rain.geometry.attributes.position.array as Float32Array;
            const velocities = userData.velocities;
            for (let i = 0; i < positions.length; i += 3) {
              positions[i + 1] -= velocities[i / 3] * deltaTime;
              if (positions[i + 1] < 0) {
                positions[i + 1] = 50;
                positions[i] = (Math.random() - 0.5) * 100;
                positions[i + 2] = (Math.random() - 0.5) * 100;
              }
            }
            userData.rain.geometry.attributes.position.needsUpdate = true;
          }
          break;

        case 'snow':
          if (userData.snow) {
            const positions = userData.snow.geometry.attributes.position.array as Float32Array;
            const velocities = userData.velocities;
            for (let i = 0; i < positions.length; i += 3) {
              positions[i + 1] -= velocities[i / 1.5] * deltaTime;
              positions[i] += velocities[i / 1.5 + 1] * deltaTime;
              if (positions[i + 1] < 0) {
                positions[i + 1] = 50;
                positions[i] = (Math.random() - 0.5) * 100;
                positions[i + 2] = (Math.random() - 0.5) * 100;
              }
            }
            userData.snow.geometry.attributes.position.needsUpdate = true;
          }
          break;

        case 'fog':
          group.children.forEach(child => {
            if (child instanceof THREE.Mesh) {
              child.position.x = child.userData.baseX + Math.sin(now * child.userData.speed) * child.userData.range;
              child.position.z = child.userData.baseZ + Math.cos(now * child.userData.speed * 0.7) * child.userData.range * 0.5;
            }
          });
          break;

        case 'wind':
          if (userData.leaves) {
            const positions = userData.leaves.geometry.attributes.position.array as Float32Array;
            const velocities = userData.velocities;
            for (let i = 0; i < positions.length; i += 3) {
              positions[i] += velocities[i] * deltaTime;
              positions[i + 1] -= velocities[i + 1] * deltaTime;
              positions[i + 2] += velocities[i + 2] * deltaTime;
              if (positions[i + 1] < 0) {
                positions[i + 1] = 30;
                positions[i] = (Math.random() - 0.5) * 100;
                positions[i + 2] = (Math.random() - 0.5) * 100;
              }
            }
            userData.leaves.geometry.attributes.position.needsUpdate = true;
          }
          break;

        case 'swordSlash':
          const elapsed = now - userData.startTime;
          const progress = elapsed / userData.duration;
          
          if (progress >= 1) {
            this.scene.remove(group);
            return false;
          }

          if (userData.mesh) {
            userData.mesh.scale.setScalar(1 + progress * 2);
            userData.mesh.material.opacity = 1 - progress;
          }
          
          if (userData.sparks) {
            userData.sparks.material.opacity = 1 - progress;
          }
          break;

        case 'innerEnergy':
          group.children.forEach(child => {
            if (child instanceof THREE.Mesh && child.geometry instanceof THREE.TorusGeometry) {
              child.rotation.z += child.userData.rotationSpeed * child.userData.rotationDirection;
            }
          });
          
          if (userData.particles) {
            const positions = userData.particles.geometry.attributes.position.array as Float32Array;
            const basePositions = userData.particlePositions;
            for (let i = 0; i < positions.length; i += 3) {
              positions[i] = basePositions[i] + Math.sin(now * 0.001 + i) * 0.3;
              positions[i + 1] = basePositions[i + 1] + (now * 0.001 * 0.5) % 3;
              positions[i + 2] = basePositions[i + 2] + Math.cos(now * 0.001 + i) * 0.3;
            }
            userData.particles.geometry.attributes.position.needsUpdate = true;
          }
          break;

        case 'magicFormation':
          if (userData.circle) {
            userData.circle.rotation.z += 0.01;
          }
          if (userData.innerCircle) {
            userData.innerCircle.rotation.z -= 0.02;
          }
          break;

        case 'dragonSword':
          const dragonElapsed = now - userData.startTime;
          const dragonProgress = dragonElapsed / userData.duration;
          
          if (dragonProgress >= 1) {
            this.scene.remove(group);
            return false;
          }

          if (userData.tube) {
            userData.tube.material.opacity = 1 - dragonProgress;
          }
          if (userData.particles) {
            userData.particles.material.opacity = 1 - dragonProgress;
          }
          break;

        case 'fairyClouds':
          group.children.forEach(child => {
            if (child instanceof THREE.Mesh) {
              child.position.x = child.userData.baseX + Math.sin(now * child.userData.speed) * child.userData.range;
              child.position.y += Math.sin(now * 0.0005 + child.position.x) * 0.01;
            }
          });
          break;

        case 'celestialLight':
          if (userData.particles) {
            const positions = userData.particles.geometry.attributes.position.array as Float32Array;
            const basePositions = userData.particlePositions;
            for (let i = 0; i < positions.length; i += 3) {
              positions[i] = basePositions[i] + Math.sin(now * 0.002 + i * 0.1) * 0.5;
              positions[i + 1] = (basePositions[i + 1] + (now * 0.003)) % 25;
              positions[i + 2] = basePositions[i + 2] + Math.cos(now * 0.002 + i * 0.1) * 0.5;
            }
            userData.particles.geometry.attributes.position.needsUpdate = true;
          }
          break;

        case 'equipmentGlow':
          if (userData.glow) {
            userData.glow.scale.setScalar(1 + Math.sin(now * 0.003) * 0.1);
            userData.glow.material.opacity = 0.2 + Math.sin(now * 0.003) * 0.1;
          }
          if (userData.particles) {
            const positions = userData.particles.geometry.attributes.position.array as Float32Array;
            const basePositions = userData.particlePositions;
            for (let i = 0; i < positions.length; i += 3) {
              positions[i] = basePositions[i] + Math.sin(now * 0.002 + i) * 0.2;
              positions[i + 1] = basePositions[i + 1] + (now * 0.001 * 0.3) % 2;
              positions[i + 2] = basePositions[i + 2] + Math.cos(now * 0.002 + i) * 0.2;
            }
            userData.particles.geometry.attributes.position.needsUpdate = true;
          }
          break;

        case 'pet':
          const petTime = now * 0.001;
          group.position.y = userData.baseY + Math.sin(petTime * 3) * 0.3;
          
          group.children.forEach(child => {
            if (child.userData && child.userData.type === 'wing') {
              const wingFlap = Math.sin(petTime * 8) * 0.4;
              if (child.userData.side === 'left') {
                child.rotation.z = Math.PI / 6 + wingFlap;
              } else {
                child.rotation.z = -Math.PI / 6 - wingFlap;
              }
            }
          });
          break;

        case 'npc':
          const npcTime = now * 0.001;
          if (userData.head) {
            userData.head.rotation.y = Math.sin(npcTime * 0.5) * 0.1;
          }
          group.position.y = Math.sin(npcTime * 1.5) * 0.02;
          break;

        case 'lightning':
          const lightningElapsed = now - userData.startTime;
          const lightningProgress = lightningElapsed / userData.duration;
          if (lightningProgress >= 1) {
            this.scene.remove(group);
            return false;
          }
          if (userData.lightning) userData.lightning.material.opacity = 1 - lightningProgress;
          if (userData.glow) userData.glow.material.opacity = 0.5 * (1 - lightningProgress);
          if (userData.sparks) userData.sparks.material.opacity = 1 - lightningProgress;
          break;

        case 'fireball':
          const fireballElapsed = now - userData.startTime;
          const fireballProgress = fireballElapsed / userData.duration;
          if (fireballProgress >= 1) {
            this.scene.remove(group);
            return false;
          }
          if (userData.fireball) {
            userData.fireball.position.lerpVectors(userData.startPosition, userData.targetPosition, fireballProgress);
            userData.fireball.rotation.x += 0.2;
            userData.fireball.rotation.y += 0.3;
            userData.fireball.material.opacity = 1 - fireballProgress * 0.5;
          }
          break;

        case 'iceSpear':
          const iceElapsed = now - userData.startTime;
          const iceProgress = iceElapsed / userData.duration;
          if (iceProgress >= 1) {
            this.scene.remove(group);
            return false;
          }
          if (userData.iceSpear) {
            userData.iceSpear.position.lerpVectors(userData.startPosition, userData.targetPosition, iceProgress);
            userData.iceSpear.material.opacity = 1 - iceProgress * 0.3;
          }
          break;

        case 'healAura':
          const healElapsed = now - userData.startTime;
          const healProgress = healElapsed / userData.duration;
          if (healProgress >= 1) {
            this.scene.remove(group);
            return false;
          }
          group.children.forEach(child => {
            if (child instanceof THREE.Mesh && child.geometry instanceof THREE.TorusGeometry) {
              child.rotation.z += child.userData.rotationSpeed * child.userData.rotationDirection;
              child.material.opacity = 0.7 * (1 - healProgress);
            }
          });
          if (userData.particles) {
            const positions = userData.particles.geometry.attributes.position.array as Float32Array;
            const basePositions = userData.particlePositions;
            for (let i = 0; i < positions.length; i += 3) {
              positions[i] = basePositions[i] + Math.sin(now * 0.002 + i) * 0.3;
              positions[i + 1] = (basePositions[i + 1] + (now * 0.002 * 0.5)) % 4;
              positions[i + 2] = basePositions[i + 2] + Math.cos(now * 0.002 + i) * 0.3;
            }
            userData.particles.geometry.attributes.position.needsUpdate = true;
            userData.particles.material.opacity = 0.8 * (1 - healProgress);
          }
          break;

        case 'flyingSword':
          const swordElapsed = now - userData.startTime;
          const swordProgress = swordElapsed / userData.duration;
          if (swordProgress >= 1) {
            this.scene.remove(group);
            return false;
          }
          if (userData.sword) {
            userData.sword.position.lerpVectors(userData.startPosition, userData.targetPosition, swordProgress);
            userData.sword.rotation.z += 0.3;
            userData.sword.material.opacity = 1 - swordProgress * 0.3;
          }
          break;

        case 'shield':
          const shieldElapsed = now - userData.startTime;
          const shieldProgress = shieldElapsed / userData.duration;
          if (shieldProgress >= 1) {
            this.scene.remove(group);
            return false;
          }
          if (userData.shield) {
            userData.shield.scale.setScalar(1 + Math.sin(now * 0.005) * 0.05);
            userData.shield.material.opacity = 0.3 * (1 - shieldProgress * 0.5);
          }
          if (userData.particles) {
            const positions = userData.particles.geometry.attributes.position.array as Float32Array;
            const basePositions = userData.particlePositions;
            for (let i = 0; i < positions.length; i += 3) {
              positions[i] = basePositions[i] + Math.sin(now * 0.003 + i) * 0.1;
              positions[i + 1] = basePositions[i + 1] + Math.cos(now * 0.003 + i) * 0.1;
              positions[i + 2] = basePositions[i + 2] + Math.sin(now * 0.003 + i + 2) * 0.1;
            }
            userData.particles.geometry.attributes.position.needsUpdate = true;
            userData.particles.material.opacity = 0.8 * (1 - shieldProgress);
          }
          break;
      }
      
      return true;
    });
  }

  createLightningBolt(position: THREE.Vector3, targetPosition: THREE.Vector3): THREE.Group {
    const group = new THREE.Group();
    
    const points = [];
    const segments = 8;
    let currentPos = position.clone();
    points.push(currentPos.clone());
    
    for (let i = 1; i < segments; i++) {
      const t = i / segments;
      const nextPos = position.clone().lerp(targetPosition, t);
      nextPos.x += (Math.random() - 0.5) * 2;
      nextPos.y += (Math.random() - 0.5) * 2;
      nextPos.z += (Math.random() - 0.5) * 2;
      points.push(nextPos.clone());
    }
    points.push(targetPosition.clone());
    
    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    const material = new THREE.LineBasicMaterial({ 
      color: 0xffff00, linewidth: 3 });
    const lightning = new THREE.Line(geometry, material);
    group.add(lightning);
    
    const glowGeometry = new THREE.BufferGeometry().setFromPoints(points);
    const glowMaterial = new THREE.LineBasicMaterial({ 
      color: 0x888800, linewidth: 8, transparent: true, opacity: 0.5 });
    const glow = new THREE.Line(glowGeometry, glowMaterial);
    group.add(glow);
    
    const sparkCount = 30;
    const sparkGeometry = new THREE.BufferGeometry();
    const sparkPositions = new Float32Array(sparkCount * 3);
    const sparkColors = new Float32Array(sparkCount * 3);
    const sparkSizes = new Float32Array(sparkCount);
    
    for (let i = 0; i < sparkCount; i++) {
      const randomPoint = points[Math.floor(Math.random() * points.length)];
      sparkPositions[i * 3] = randomPoint.x + (Math.random() - 0.5) * 1;
      sparkPositions[i * 3 + 1] = randomPoint.y + (Math.random() - 0.5) * 1;
      sparkPositions[i * 3 + 2] = randomPoint.z + (Math.random() - 0.5) * 1;
      sparkColors[i * 3] = 1;
      sparkColors[i * 3 + 1] = 1;
      sparkColors[i * 3 + 2] = 0;
      sparkSizes[i] = Math.random() * 0.2 + 0.1;
    }
    
    sparkGeometry.setAttribute('position', new THREE.BufferAttribute(sparkPositions, 3));
    sparkGeometry.setAttribute('color', new THREE.BufferAttribute(sparkColors, 3));
    sparkGeometry.setAttribute('size', new THREE.BufferAttribute(sparkSizes, 1));
    
    const sparkMaterial = new THREE.PointsMaterial({
      size: 0.2, vertexColors: true, transparent: true, opacity: 1, blending: THREE.AdditiveBlending
    });
    const sparks = new THREE.Points(sparkGeometry, sparkMaterial);
    group.add(sparks);
    
    group.userData = {
      type: 'lightning', startTime: Date.now(), duration: 300, lightning: lightning, glow: glow, sparks: sparks
    };
    
    this.scene.add(group);
    this.groups.push(group);
    return group;
  }

  createFireball(position: THREE.Vector3, direction: THREE.Vector3): THREE.Group {
    const group = new THREE.Group();
    
    const fireballGeometry = new THREE.SphereGeometry(0.5, 16, 16);
    const fireballMaterial = new THREE.MeshBasicMaterial({
      color: 0xff4400, transparent: true, opacity: 0.9
    });
    const fireball = new THREE.Mesh(fireballGeometry, fireballMaterial);
    fireball.position.copy(position);
    group.add(fireball);
    
    const trailCount = 50;
    const trailGeometry = new THREE.BufferGeometry();
    const trailPositions = new Float32Array(trailCount * 3);
    const trailColors = new Float32Array(trailCount * 3);
    const trailSizes = new Float32Array(trailCount);
    
    for (let i = 0; i < trailCount; i++) {
      trailPositions[i * 3] = position.x;
      trailPositions[i * 3 + 1] = position.y;
      trailPositions[i * 3 + 2] = position.z;
      trailColors[i * 3] = 1;
      trailColors[i * 3 + 1] = 0.3 + Math.random() * 0.3;
      trailColors[i * 3 + 2] = 0;
      trailSizes[i] = Math.random() * 0.3 + 0.1;
    }
    
    trailGeometry.setAttribute('position', new THREE.BufferAttribute(trailPositions, 3));
    trailGeometry.setAttribute('color', new THREE.BufferAttribute(trailColors, 3));
    trailGeometry.setAttribute('size', new THREE.BufferAttribute(trailSizes, 1));
    
    const trailMaterial = new THREE.PointsMaterial({
      size: 0.3, vertexColors: true, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending
    });
    const trail = new THREE.Points(trailGeometry, trailMaterial);
    group.add(trail);
    
    group.userData = {
      type: 'fireball', startTime: Date.now(), duration: 1500, fireball: fireball, trail: trail,
      startPosition: position.clone(),
      targetPosition: position.clone().add(direction.clone().multiplyScalar(15)),
      trailPositions: trailPositions.slice()
    };
    
    this.scene.add(group);
    this.groups.push(group);
    return group;
  }

  createIceSpear(position: THREE.Vector3, direction: THREE.Vector3): THREE.Group {
    const group = new THREE.Group();
    
    const iceSpearGeometry = new THREE.ConeGeometry(0.3, 2, 8);
    const iceSpearMaterial = new THREE.MeshBasicMaterial({
      color: 0x88ccff, transparent: true, opacity: 0.9
    });
    const iceSpear = new THREE.Mesh(iceSpearGeometry, iceSpearMaterial);
    iceSpear.position.copy(position);
    iceSpear.lookAt(position.clone().add(direction));
    iceSpear.rotation.x = iceSpear.rotation.x + Math.PI / 2;
    group.add(iceSpear);
    
    const iceCount = 20;
    const iceGeometry = new THREE.BufferGeometry();
    const icePositions = new Float32Array(iceCount * 3);
    const iceColors = new Float32Array(iceCount * 3);
    const iceSizes = new Float32Array(iceCount);
    
    for (let i = 0; i < iceCount; i++) {
      icePositions[i * 3] = position.x + (Math.random() - 0.5) * 3;
      icePositions[i * 3 + 1] = position.y + (Math.random() - 0.5) * 3;
      icePositions[i * 3 + 2] = position.z + (Math.random() - 0.5) * 3;
      iceColors[i * 3] = 0.5 + Math.random() * 0.5;
      iceColors[i * 3 + 1] = 0.8 + Math.random() * 0.2;
      iceColors[i * 3 + 2] = 1;
      iceSizes[i] = Math.random() * 0.15 + 0.05;
    }
    
    iceGeometry.setAttribute('position', new THREE.BufferAttribute(icePositions, 3));
    iceGeometry.setAttribute('color', new THREE.BufferAttribute(iceColors, 3));
    iceGeometry.setAttribute('size', new THREE.BufferAttribute(iceSizes, 1));
    
    const iceMaterial = new THREE.PointsMaterial({
      size: 0.15, vertexColors: true, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending
    });
    const iceParticles = new THREE.Points(iceGeometry, iceMaterial);
    group.add(iceParticles);
    
    group.userData = {
      type: 'iceSpear', startTime: Date.now(), duration: 1200,
      iceSpear: iceSpear,
      startPosition: position.clone(),
      targetPosition: position.clone().add(direction.clone().multiplyScalar(12)),
      iceParticles: iceParticles,
      icePositions: icePositions.slice()
    };
    
    this.scene.add(group);
    this.groups.push(group);
    return group;
  }

  createHealAura(position: THREE.Vector3): THREE.Group {
    const group = new THREE.Group();
    
    for (let i = 0; i < 3; i++) {
      const ringGeometry = new THREE.TorusGeometry(1.0 + i * 0.4, 0.08, 8, 32);
      const ringMaterial = new THREE.MeshBasicMaterial({
        color: 0x00ff00, transparent: true, opacity: 0.7, side: THREE.DoubleSide, blending: THREE.AdditiveBlending
      });
      const ring = new THREE.Mesh(ringGeometry, ringMaterial);
      ring.rotation.x = -Math.PI / 2;
      ring.position.copy(position);
      ring.position.y = ring.position.y + i * 0.3;
      ring.userData.rotationSpeed = 0.03 + i * 0.01;
      ring.userData.rotationDirection = i % 2 === 0 ? 1 : -1;
      group.add(ring);
    }
    
    const particleCount = 80;
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);
    
    for (let i = 0; i < particleCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.random() * 2;
      positions[i * 3] = position.x + Math.cos(angle) * radius;
      positions[i * 3 + 1] = position.y + Math.random() * 4;
      positions[i * 3 + 2] = position.z + Math.sin(angle) * radius;
      colors[i * 3] = 0;
      colors[i * 3 + 1] = 1;
      colors[i * 3 + 2] = 0.3;
      sizes[i] = Math.random() * 0.15 + 0.05;
    }
    
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    particleGeometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    
    const particleMaterial = new THREE.PointsMaterial({
      size: 0.15, vertexColors: true, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending
    });
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    group.add(particles);
    
    group.userData = {
      type: 'healAura', startTime: Date.now(), duration: 3000, particles: particles,
      particlePositions: positions.slice(),
    };
    
    this.scene.add(group);
    this.groups.push(group);
    return group;
  }

  createFlyingSword(position: THREE.Vector3, direction: THREE.Vector3): THREE.Group {
    const group = new THREE.Group();
    
    const swordGeometry = new THREE.BoxGeometry(0.1, 1.5, 0.1);
    const swordMaterial = new THREE.MeshStandardMaterial({
      color: 0x00ffff, metalness: 0.9, roughness: 0.1, emissive: 0x004444, emissiveIntensity: 0.5
    });
    const sword = new THREE.Mesh(swordGeometry, swordMaterial);
    sword.position.copy(position);
    sword.lookAt(position.clone().add(direction));
    group.add(sword);
    
    const trailCount = 40;
    const trailGeometry = new THREE.BufferGeometry();
    const trailPositions = new Float32Array(trailCount * 3);
    const trailColors = new Float32Array(trailCount * 3);
    const trailSizes = new Float32Array(trailCount);
    
    for (let i = 0; i < trailCount; i++) {
      trailPositions[i * 3] = position.x;
      trailPositions[i * 3 + 1] = position.y;
      trailPositions[i * 3 + 2] = position.z;
      trailColors[i * 3] = 0;
      trailColors[i * 3 + 1] = 1;
      trailColors[i * 3 + 2] = 1;
      trailSizes[i] = Math.random() * 0.2 + 0.1;
    }
    
    trailGeometry.setAttribute('position', new THREE.BufferAttribute(trailPositions, 3));
    trailGeometry.setAttribute('color', new THREE.BufferAttribute(trailColors, 3));
    trailGeometry.setAttribute('size', new THREE.BufferAttribute(trailSizes, 1));
    
    const trailMaterial = new THREE.PointsMaterial({
      size: 0.2, vertexColors: true, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending
    });
    const trail = new THREE.Points(trailGeometry, trailMaterial);
    group.add(trail);
    
    group.userData = {
      type: 'flyingSword', startTime: Date.now(), duration: 1800, sword: sword, trail: trail,
      startPosition: position.clone(),
      targetPosition: position.clone().add(direction.clone().multiplyScalar(20)),
      trailPositions: trailPositions.slice()
    };
    
    this.scene.add(group);
    this.groups.push(group);
    return group;
  }

  createShield(position: THREE.Vector3): THREE.Group {
    const group = new THREE.Group();
    
    const shieldGeometry = new THREE.SphereGeometry(2, 32, 32);
    const shieldMaterial = new THREE.MeshBasicMaterial({
      color: 0x0088ff, transparent: true, opacity: 0.3, side: THREE.DoubleSide,
    });
    const shield = new THREE.Mesh(shieldGeometry, shieldMaterial);
    shield.position.copy(position);
    group.add(shield);
    
    const particleCount = 60;
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);
    
    for (let i = 0; i < particleCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI;
      const radius = 2;
      positions[i * 3] = position.x + Math.sin(phi) * Math.cos(angle) * radius;
      positions[i * 3 + 1] = position.y + Math.cos(phi) * radius;
      positions[i * 3 + 2] = position.z + Math.sin(phi) * Math.sin(angle) * radius;
      colors[i * 3] = 0;
      colors[i * 3 + 1] = 0.5;
      colors[i * 3 + 2] = 1;
      sizes[i] = Math.random() * 0.15 + 0.05;
    }
    
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    particleGeometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    
    const particleMaterial = new THREE.PointsMaterial({
      size: 0.15, vertexColors: true, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending
    });
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    group.add(particles);
    
    group.userData = {
      type: 'shield', startTime: Date.now(), duration: 4000, shield: shield, particles: particles,
      particlePositions: positions.slice()
    };
    
    this.scene.add(group);
    this.groups.push(group);
    return group;
  }

  clear() {
    this.groups.forEach(group => {
      this.scene.remove(group);
    });
    this.groups = [];
  }
}

export class CharacterAnimator {
  private character: THREE.Group;
  private leftArm: THREE.Mesh;
  private rightArm: THREE.Mesh;
  private leftLeg: THREE.Mesh;
  private rightLeg: THREE.Mesh;
  private body: THREE.Mesh;
  private head: THREE.Mesh;
  private characterType: 'daoist' | 'swordsman' | 'mage' | 'warrior';

  private currentState: 'idle' | 'walking' | 'attacking' | 'flying' | 'jumping' = 'idle';
  private stateTime: number = 0;

  constructor(
    character: THREE.Group,
    leftArm: THREE.Mesh,
    rightArm: THREE.Mesh,
    leftLeg: THREE.Mesh,
    rightLeg: THREE.Mesh,
    body: THREE.Mesh,
    head: THREE.Mesh,
    characterType: 'daoist' | 'swordsman' | 'mage' | 'warrior' = 'daoist'
  ) {
    this.character = character;
    this.leftArm = leftArm;
    this.rightArm = rightArm;
    this.leftLeg = leftLeg;
    this.rightLeg = rightLeg;
    this.body = body;
    this.head = head;
    this.characterType = characterType;
  }

  setState(state: 'idle' | 'walking' | 'attacking' | 'flying' | 'jumping') {
    this.currentState = state;
    this.stateTime = 0;
  }

  setCharacterType(type: 'daoist' | 'swordsman' | 'mage' | 'warrior') {
    this.characterType = type;
  }

  update(deltaTime: number, time: number) {
    this.stateTime += deltaTime;

    switch (this.currentState) {
      case 'idle':
        this.updateIdle(time);
        break;
      case 'walking':
        this.updateWalking(time);
        break;
      case 'attacking':
        this.updateAttacking(time);
        break;
      case 'flying':
        this.updateFlying(time);
        break;
      case 'jumping':
        this.updateJumping(time);
        break;
    }
  }

  private updateIdle(time: number) {
    if (this.characterType === 'daoist') {
      this.character.position.y = 0.1 + Math.sin(time * 1.5) * 0.05;
      this.leftArm.rotation.x = Math.sin(time * 2) * 0.08;
      this.rightArm.rotation.x = -Math.sin(time * 2) * 0.08;
      this.head.rotation.y = Math.sin(time * 0.4) * 0.08;
    } else if (this.characterType === 'swordsman') {
      this.character.position.y = 0.1 + Math.sin(time * 2) * 0.03;
      this.leftArm.rotation.x = Math.sin(time * 2.5) * 0.05;
      this.rightArm.rotation.x = -Math.sin(time * 2.5) * 0.05;
    } else if (this.characterType === 'mage') {
      this.character.position.y = 0.15 + Math.sin(time * 1.2) * 0.08;
      this.leftArm.rotation.z = Math.sin(time * 1.8) * 0.1;
      this.rightArm.rotation.z = -Math.sin(time * 1.8) * 0.1;
    } else if (this.characterType === 'warrior') {
      this.character.position.y = 0.1 + Math.sin(time * 2.2) * 0.04;
      this.leftArm.rotation.x = Math.sin(time * 3) * 0.03;
      this.rightArm.rotation.x = -Math.sin(time * 3) * 0.03;
    }
  }

  private updateWalking(time: number) {
    if (this.characterType === 'daoist') {
      this.character.position.y = 0.1 + Math.abs(Math.sin(time * 6)) * 0.08;
      this.leftArm.rotation.x = Math.sin(time * 6) * 0.3;
      this.rightArm.rotation.x = -Math.sin(time * 6) * 0.3;
      this.leftLeg.rotation.x = -Math.sin(time * 6) * 0.4;
      this.rightLeg.rotation.x = Math.sin(time * 6) * 0.4;
    } else if (this.characterType === 'swordsman') {
      this.character.position.y = 0.1 + Math.abs(Math.sin(time * 8)) * 0.12;
      this.leftArm.rotation.x = Math.sin(time * 8) * 0.4;
      this.rightArm.rotation.x = -Math.sin(time * 8) * 0.4;
      this.leftLeg.rotation.x = -Math.sin(time * 8) * 0.5;
      this.rightLeg.rotation.x = Math.sin(time * 8) * 0.5;
    } else if (this.characterType === 'mage') {
      this.character.position.y = 0.15 + Math.abs(Math.sin(time * 5)) * 0.06;
      this.leftArm.rotation.x = Math.sin(time * 5) * 0.25;
      this.rightArm.rotation.x = -Math.sin(time * 5) * 0.25;
      this.leftLeg.rotation.x = -Math.sin(time * 5) * 0.3;
      this.rightLeg.rotation.x = Math.sin(time * 5) * 0.3;
    } else if (this.characterType === 'warrior') {
      this.character.position.y = 0.1 + Math.abs(Math.sin(time * 7)) * 0.1;
      this.leftArm.rotation.x = Math.sin(time * 7) * 0.35;
      this.rightArm.rotation.x = -Math.sin(time * 7) * 0.35;
      this.leftLeg.rotation.x = -Math.sin(time * 7) * 0.45;
      this.rightLeg.rotation.x = Math.sin(time * 7) * 0.45;
    }
  }

  private updateAttacking(_time: number) {
    const attackPhase = (this.stateTime % 0.6) / 0.6;
    
    if (this.characterType === 'swordsman') {
      if (attackPhase < 0.25) {
        this.rightArm.rotation.x = -Math.PI / 2 + (attackPhase / 0.25) * Math.PI;
        this.body.rotation.y = -0.3 + (attackPhase / 0.25) * 0.6;
      } else if (attackPhase < 0.5) {
        this.rightArm.rotation.x = Math.PI / 2 - ((attackPhase - 0.25) / 0.25) * Math.PI;
        this.body.rotation.y = 0.3 - ((attackPhase - 0.25) / 0.25) * 0.6;
      } else {
        this.rightArm.rotation.x = -Math.PI / 2 + ((attackPhase - 0.5) / 0.5) * Math.PI / 2;
        this.body.rotation.y = -0.3 + ((attackPhase - 0.5) / 0.5) * 0.3;
      }
      this.character.position.y = 0.1 + Math.sin(attackPhase * Math.PI) * 0.15;
    } else if (this.characterType === 'mage') {
      if (attackPhase < 0.4) {
        this.leftArm.rotation.z = -Math.PI / 3 + (attackPhase / 0.4) * (Math.PI / 3);
        this.rightArm.rotation.z = Math.PI / 3 - (attackPhase / 0.4) * (Math.PI / 3);
      } else {
        this.leftArm.rotation.z = 0 - ((attackPhase - 0.4) / 0.6) * (Math.PI / 4);
        this.rightArm.rotation.z = 0 + ((attackPhase - 0.4) / 0.6) * (Math.PI / 4);
      }
      this.character.position.y = 0.15 + Math.sin(attackPhase * Math.PI * 2) * 0.1;
    } else {
      if (attackPhase < 0.3) {
        this.rightArm.rotation.x = -Math.PI / 2 + (attackPhase / 0.3) * Math.PI;
        this.body.rotation.y = -0.2 + (attackPhase / 0.3) * 0.4;
      } else {
        this.rightArm.rotation.x = Math.PI / 2 - ((attackPhase - 0.3) / 0.7) * Math.PI;
        this.body.rotation.y = 0.2 - ((attackPhase - 0.3) / 0.7) * 0.4;
      }
      this.character.position.y = 0.1 + Math.sin(attackPhase * Math.PI) * 0.1;
    }
  }

  private updateFlying(time: number) {
    if (this.characterType === 'daoist') {
      this.character.position.y = 2.5 + Math.sin(time * 2) * 0.4;
      this.leftArm.rotation.z = -Math.PI / 3 + Math.sin(time * 3) * 0.25;
      this.rightArm.rotation.z = Math.PI / 3 - Math.sin(time * 3) * 0.25;
      this.body.rotation.x = 0.15;
      this.head.rotation.x = -0.1;
    } else if (this.characterType === 'swordsman') {
      this.character.position.y = 2 + Math.sin(time * 2.5) * 0.3;
      this.leftArm.rotation.z = -Math.PI / 4 + Math.sin(time * 3.5) * 0.2;
      this.rightArm.rotation.z = Math.PI / 4 - Math.sin(time * 3.5) * 0.2;
      this.body.rotation.x = 0.25;
    } else if (this.characterType === 'mage') {
      this.character.position.y = 3 + Math.sin(time * 1.8) * 0.5;
      this.leftArm.rotation.z = -Math.PI / 2 + Math.sin(time * 2.5) * 0.3;
      this.rightArm.rotation.z = Math.PI / 2 - Math.sin(time * 2.5) * 0.3;
      this.body.rotation.x = 0.1;
    } else if (this.characterType === 'warrior') {
      this.character.position.y = 1.8 + Math.sin(time * 2.8) * 0.25;
      this.leftArm.rotation.z = -Math.PI / 5 + Math.sin(time * 4) * 0.15;
      this.rightArm.rotation.z = Math.PI / 5 - Math.sin(time * 4) * 0.15;
      this.body.rotation.x = 0.3;
    }
  }

  private updateJumping(_time: number) {
    this.leftArm.rotation.x = -Math.PI / 4;
    this.rightArm.rotation.x = -Math.PI / 4;
    this.leftLeg.rotation.x = Math.PI / 6;
    this.rightLeg.rotation.x = -Math.PI / 6;
    this.body.rotation.x = 0.1;
    this.head.rotation.x = 0.1;
  }
}
