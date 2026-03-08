// EnemyManager.ts - Enemy spawning, AI, and rendering
import * as THREE from 'three';
import { Enemy } from './gameStore';
import { WorldBuilder } from './WorldBuilder';
interface EnemyMesh {
  group: THREE.Group;
  healthBar: THREE.Mesh;
  healthBarBg: THREE.Mesh;
  nameSprite: THREE.Sprite;
  body: THREE.Mesh;
}
export class EnemyManager {
  scene: THREE.Scene;
  world: WorldBuilder;
  camera: THREE.Camera;
  enemyMeshes: Map<string, EnemyMesh> = new Map();
  private hitEffects: { mesh: THREE.Mesh; timer: number }[] = [];
  constructor(scene: THREE.Scene, camera: THREE.Camera, world: WorldBuilder) {
    this.scene = scene;
    this.camera = camera;
    this.world = world;
  }
  createEnemyMesh(enemy: Enemy): EnemyMesh {
    const group = new THREE.Group();
    let bodyColor = 0x442266;
    let bodyScale = 1;
    let emissiveColor = 0x220033;
    let emissiveIntensity = 0.3;
    if (enemy.type === 'elite') {
      bodyColor = 0x663399;
      bodyScale = 1.3;
      emissiveIntensity = 0.5;
    } else if (enemy.type === 'boss') {
      bodyColor = 0x880000;
      bodyScale = 2.0;
      emissiveColor = 0x440000;
      emissiveIntensity = 0.6;
    }
    const isWolf = enemy.name.includes('Wolf');
    if (isWolf) {
      // Wolf-like body
      const bodyGeo = new THREE.BoxGeometry(1.2 * bodyScale, 0.7 * bodyScale, 2.0 * bodyScale);
      const bodyMat = new THREE.MeshStandardMaterial({
        color: 0x333344,
        emissive: emissiveColor,
        emissiveIntensity,
        roughness: 0.7,
      });
      const body = new THREE.Mesh(bodyGeo, bodyMat);
      body.position.y = 0.8 * bodyScale;
      body.castShadow = true;
      group.add(body);
      // Head
      const headGeo = new THREE.BoxGeometry(0.6 * bodyScale, 0.5 * bodyScale, 0.7 * bodyScale);
      const head = new THREE.Mesh(headGeo, bodyMat);
      head.position.set(0, 1.1 * bodyScale, 1.0 * bodyScale);
      group.add(head);
      // Eyes (glowing)
      const eyeGeo = new THREE.SphereGeometry(0.08 * bodyScale, 8, 8);
      const eyeMat = new THREE.MeshBasicMaterial({ color: 0xff0000 });
      [-0.15, 0.15].forEach(x => {
        const eye = new THREE.Mesh(eyeGeo, eyeMat);
        eye.position.set(x * bodyScale, 1.2 * bodyScale, 1.35 * bodyScale);
        group.add(eye);
      });
      // Legs
      const legGeo = new THREE.BoxGeometry(0.2 * bodyScale, 0.6 * bodyScale, 0.2 * bodyScale);
      [[-0.4, 0.6], [0.4, 0.6], [-0.4, -0.6], [0.4, -0.6]].forEach(([lx, lz]) => {
        const leg = new THREE.Mesh(legGeo, bodyMat);
        leg.position.set(lx * bodyScale, 0.3 * bodyScale, lz * bodyScale);
        group.add(leg);
      });
      // Tail
      const tailGeo = new THREE.BoxGeometry(0.15 * bodyScale, 0.15 * bodyScale, 0.8 * bodyScale);
      const tail = new THREE.Mesh(tailGeo, bodyMat);
      tail.position.set(0, 1.0 * bodyScale, -1.2 * bodyScale);
      tail.rotation.x = -0.5;
      group.add(tail);
      // Shadow aura for corrupted wolves
      const auraGeo = new THREE.SphereGeometry(1.5 * bodyScale, 16, 16);
      const auraMat = new THREE.MeshBasicMaterial({
        color: 0x440066,
        transparent: true,
        opacity: 0.08,
        side: THREE.BackSide,
      });
      const aura = new THREE.Mesh(auraGeo, auraMat);
      aura.position.y = 0.8 * bodyScale;
      group.add(aura);
      // Health bar
      const { healthBarBg, healthBar } = this.createHealthBar(bodyScale);
      healthBarBg.position.y = 1.8 * bodyScale;
      healthBar.position.y = 1.8 * bodyScale;
      group.add(healthBarBg);
      group.add(healthBar);
      // Name
      const nameSprite = this.createNameSprite(enemy.nameCn, enemy.type, enemy.level);
      nameSprite.position.y = 2.2 * bodyScale;
      group.add(nameSprite);
      const y = this.world.getTerrainHeight(enemy.position.x, enemy.position.z);
      group.position.set(enemy.position.x, y, enemy.position.z);
      group.rotation.y = enemy.rotation;
      this.scene.add(group);
      const meshData = { group, healthBar, healthBarBg, nameSprite, body };
      this.enemyMeshes.set(enemy.id, meshData);
      return meshData;
    }
    // Humanoid enemy (shadow puppets, sorcerers, guardians)
    // Body
    const bodyGeo = new THREE.BoxGeometry(0.8 * bodyScale, 1.2 * bodyScale, 0.5 * bodyScale);
    const bodyMat = new THREE.MeshStandardMaterial({
      color: bodyColor,
      emissive: emissiveColor,
      emissiveIntensity,
      roughness: 0.6,
    });
    const body = new THREE.Mesh(bodyGeo, bodyMat);
    body.position.y = 1.5 * bodyScale;
    body.castShadow = true;
    group.add(body);
    // Head
    const headGeo = new THREE.SphereGeometry(0.3 * bodyScale, 8, 8);
    const headMat = new THREE.MeshStandardMaterial({
      color: bodyColor,
      emissive: emissiveColor,
      emissiveIntensity: emissiveIntensity + 0.1,
    });
    const head = new THREE.Mesh(headGeo, headMat);
    head.position.y = 2.3 * bodyScale;
    group.add(head);
    // Eyes (glowing)
    const eyeGeo = new THREE.SphereGeometry(0.06 * bodyScale, 8, 8);
    const eyeColor = enemy.type === 'boss' ? 0xff4400 : 0xff0044;
    const eyeMat = new THREE.MeshBasicMaterial({ color: eyeColor });
    [-0.1, 0.1].forEach(x => {
      const eye = new THREE.Mesh(eyeGeo, eyeMat);
      eye.position.set(x * bodyScale, 2.35 * bodyScale, 0.25 * bodyScale);
      group.add(eye);
    });
    // Arms
    const armGeo = new THREE.BoxGeometry(0.25 * bodyScale, 0.8 * bodyScale, 0.25 * bodyScale);
    [-0.55, 0.55].forEach(x => {
      const arm = new THREE.Mesh(armGeo, bodyMat);
      arm.position.set(x * bodyScale, 1.3 * bodyScale, 0);
      group.add(arm);
    });
    // Legs
    const legGeo = new THREE.BoxGeometry(0.3 * bodyScale, 0.8 * bodyScale, 0.3 * bodyScale);
    [-0.2, 0.2].forEach(x => {
      const leg = new THREE.Mesh(legGeo, bodyMat);
      leg.position.set(x * bodyScale, 0.4 * bodyScale, 0);
      group.add(leg);
    });
    // Shadow aura
    const auraGeo = new THREE.SphereGeometry(1.2 * bodyScale, 16, 16);
    const auraMat = new THREE.MeshBasicMaterial({
      color: 0x440066,
      transparent: true,
      opacity: 0.08,
      side: THREE.BackSide,
    });
    const aura = new THREE.Mesh(auraGeo, auraMat);
    aura.position.y = 1.2 * bodyScale;
    aura.name = 'enemy_aura';
    group.add(aura);
    // Enemy glow
    const light = new THREE.PointLight(bodyColor, 0.8, 8);
    light.position.y = 1.5 * bodyScale;
    group.add(light);
    // Boss special effects
    if (enemy.type === 'boss') {
      // Crown/horns
      const hornGeo = new THREE.ConeGeometry(0.12, 0.6, 6);
      const hornMat = new THREE.MeshStandardMaterial({ color: 0x333333, metalness: 0.8 });
      [-0.2, 0.2].forEach(x => {
        const horn = new THREE.Mesh(hornGeo, hornMat);
        horn.position.set(x * bodyScale, 2.8 * bodyScale, 0);
        horn.rotation.z = x > 0 ? -0.3 : 0.3;
        group.add(horn);
      });
      // Boss aura ring
      const ringGeo = new THREE.RingGeometry(2.5, 3, 32);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0xff4400,
        transparent: true,
        opacity: 0.3,
        side: THREE.DoubleSide,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.05;
      ring.name = 'boss_ring';
      group.add(ring);
    }
    // Elite marker
    if (enemy.type === 'elite') {
      const markerGeo = new THREE.OctahedronGeometry(0.2, 0);
      const markerMat = new THREE.MeshBasicMaterial({ color: 0xffaa00 });
      const marker = new THREE.Mesh(markerGeo, markerMat);
      marker.position.y = 2.8 * bodyScale;
      marker.name = 'elite_marker';
      group.add(marker);
    }
    // Health bar
    const { healthBarBg, healthBar } = this.createHealthBar(bodyScale);
    healthBarBg.position.y = 2.8 * bodyScale;
    healthBar.position.y = 2.8 * bodyScale;
    group.add(healthBarBg);
    group.add(healthBar);
    // Name sprite
    const nameSprite = this.createNameSprite(enemy.nameCn, enemy.type, enemy.level);
    nameSprite.position.y = 3.2 * bodyScale;
    group.add(nameSprite);
    const y = this.world.getTerrainHeight(enemy.position.x, enemy.position.z);
    group.position.set(enemy.position.x, y, enemy.position.z);
    group.rotation.y = enemy.rotation;
    this.scene.add(group);
    const meshData = { group, healthBar, healthBarBg, nameSprite, body };
    this.enemyMeshes.set(enemy.id, meshData);
    return meshData;
  }
  private createHealthBar(scale: number): { healthBarBg: THREE.Mesh; healthBar: THREE.Mesh } {
    const bgGeo = new THREE.PlaneGeometry(1.5 * scale, 0.15);
    const bgMat = new THREE.MeshBasicMaterial({ color: 0x333333, side: THREE.DoubleSide });
    const healthBarBg = new THREE.Mesh(bgGeo, bgMat);
    const barGeo = new THREE.PlaneGeometry(1.5 * scale, 0.12);
    const barMat = new THREE.MeshBasicMaterial({ color: 0xcc2222, side: THREE.DoubleSide });
    const healthBar = new THREE.Mesh(barGeo, barMat);
    return { healthBarBg, healthBar };
  }
  private createNameSprite(name: string, type: string, level: number): THREE.Sprite {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 64;
    const ctx = canvas.getContext('2d')!;
    ctx.clearRect(0, 0, 256, 64);
    // Color based on type
    let textColor = '#cc4444';
    if (type === 'elite') textColor = '#ffaa00';
    if (type === 'boss') textColor = '#ff4400';
    ctx.font = 'bold 22px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#000000';
    ctx.fillText(`Lv.${level} ${name}`, 129, 33);
    ctx.fillStyle = textColor;
    ctx.fillText(`Lv.${level} ${name}`, 128, 32);
    const texture = new THREE.CanvasTexture(canvas);
    const spriteMat = new THREE.SpriteMaterial({ map: texture, transparent: true });
    const sprite = new THREE.Sprite(spriteMat);
    sprite.scale.set(3, 0.75, 1);
    return sprite;
  }
  updateEnemy(enemy: Enemy, time: number) {
    const meshData = this.enemyMeshes.get(enemy.id);
    if (!meshData) return;
    if (!enemy.isAlive) {
      meshData.group.visible = false;
      return;
    }
    meshData.group.visible = true;
    // Update position
    const y = this.world.getTerrainHeight(enemy.position.x, enemy.position.z);
    meshData.group.position.set(enemy.position.x, y, enemy.position.z);
    meshData.group.rotation.y = enemy.rotation;
    // Update health bar
    const hpPercent = enemy.hp / enemy.maxHp;
    meshData.healthBar.scale.x = Math.max(0, hpPercent);
    meshData.healthBar.position.x = -(1 - hpPercent) * 0.75;
    // Health bar color
    const barMat = meshData.healthBar.material as THREE.MeshBasicMaterial;
    if (hpPercent > 0.5) barMat.color.setHex(0x22cc22);
    else if (hpPercent > 0.25) barMat.color.setHex(0xccaa22);
    else barMat.color.setHex(0xcc2222);
    // Face health bar towards camera
    meshData.healthBar.lookAt(this.camera.position);
    meshData.healthBarBg.lookAt(this.camera.position);
    meshData.nameSprite.lookAt(this.camera.position);
    // Idle animation
    meshData.group.traverse(child => {
      if (child.name === 'enemy_aura') {
        const s = 1 + Math.sin(time * 2) * 0.1;
        child.scale.set(s, s, s);
      }
      if (child.name === 'boss_ring') {
        child.rotation.z = time;
        const mat = (child as THREE.Mesh).material as THREE.MeshBasicMaterial;
        mat.opacity = 0.2 + Math.sin(time * 3) * 0.1;
      }
      if (child.name === 'elite_marker') {
        child.rotation.y = time * 2;
        child.position.y += Math.sin(time * 3) * 0.001;
      }
    });
  }
  showHitEffect(position: THREE.Vector3) {
    // Impact flash
    const flashGeo = new THREE.SphereGeometry(0.5, 8, 8);
    const flashMat = new THREE.MeshBasicMaterial({
      color: 0xff4444,
      transparent: true,
      opacity: 1.0,
    });
    const flash = new THREE.Mesh(flashGeo, flashMat);
    flash.position.copy(position);
    flash.position.y += 1.5;
    this.scene.add(flash);
    this.hitEffects.push({ mesh: flash, timer: 0 });
    // Sparks
    for (let i = 0; i < 5; i++) {
      const sparkGeo = new THREE.SphereGeometry(0.1, 4, 4);
      const sparkMat = new THREE.MeshBasicMaterial({
        color: 0xff8844,
        transparent: true,
        opacity: 1.0,
      });
      const spark = new THREE.Mesh(sparkGeo, sparkMat);
      spark.position.copy(position);
      spark.position.y += 1.5;
      spark.position.x += (Math.random() - 0.5) * 1;
      spark.position.y += (Math.random() - 0.5) * 1;
      spark.position.z += (Math.random() - 0.5) * 1;
      this.scene.add(spark);
      this.hitEffects.push({ mesh: spark, timer: 0 });
    }
  }
  showSkillEffect(position: THREE.Vector3, element: string, type: string) {
    let color = 0xffffff;
    switch (element) {
      case 'fire': color = 0xff4400; break;
      case 'water': color = 0x4488ff; break;
      case 'light': color = 0xffdd44; break;
      case 'shadow': color = 0x6600cc; break;
      case 'wind': color = 0x44ff88; break;
      case 'earth': color = 0x886644; break;
      case 'physical': color = 0xffffff; break;
    }
    if (type === 'aoe') {
      // AOE ring effect
      const ringGeo = new THREE.RingGeometry(0.1, 3, 32);
      const ringMat = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.8,
        side: THREE.DoubleSide,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.copy(position);
      ring.position.y += 0.1;
      ring.rotation.x = -Math.PI / 2;
      this.scene.add(ring);
      this.hitEffects.push({ mesh: ring, timer: 0 });
    }
    // Central burst
    const burstGeo = new THREE.SphereGeometry(1, 16, 16);
    const burstMat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.6,
    });
    const burst = new THREE.Mesh(burstGeo, burstMat);
    burst.position.copy(position);
    burst.position.y += 1;
    this.scene.add(burst);
    this.hitEffects.push({ mesh: burst, timer: 0 });
  }
  updateEffects(delta: number) {
    this.hitEffects = this.hitEffects.filter(effect => {
      effect.timer += delta;
      const mat = effect.mesh.material as THREE.MeshBasicMaterial;
      mat.opacity = Math.max(0, 1 - effect.timer * 3);
      effect.mesh.scale.multiplyScalar(1 + delta * 5);
      
      if (effect.timer > 0.5) {
        this.scene.remove(effect.mesh);
        effect.mesh.geometry.dispose();
        mat.dispose();
        return false;
      }
      return true;
    });
  }
  removeEnemy(id: string) {
    const meshData = this.enemyMeshes.get(id);
    if (meshData) {
      this.scene.remove(meshData.group);
      this.enemyMeshes.delete(id);
    }
  }
  removeAll() {
    this.enemyMeshes.forEach((meshData) => {
      this.scene.remove(meshData.group);
    });
    this.enemyMeshes.clear();
  }
}