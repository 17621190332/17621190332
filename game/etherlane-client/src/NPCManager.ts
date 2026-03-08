// NPCManager.ts - NPC spawning, interaction, and rendering
import * as THREE from 'three';
import { NPC } from './gameStore';
import { WorldBuilder } from './WorldBuilder';

interface NPCMesh {
  group: THREE.Group;
  nameSprite: THREE.Sprite;
}

export class NPCManager {
  scene: THREE.Scene;
  world: WorldBuilder;
  camera: THREE.Camera;
  npcMeshes: Map<string, NPCMesh> = new Map();

  constructor(scene: THREE.Scene, camera: THREE.Camera, world: WorldBuilder) {
    this.scene = scene;
    this.camera = camera;
    this.world = world;
  }

  createNPCMesh(npc: NPC): NPCMesh {
    const group = new THREE.Group();

    // Body
    const bodyGeometry = new THREE.CylinderGeometry(0.5, 0.4, 1.6, 8);
    const bodyMaterial = new THREE.MeshStandardMaterial({ 
      color: npc.type === 'merchant' ? 0x4a3c31 : 0x3d4c3d 
    });
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    body.position.y = 0.8;
    body.castShadow = true;
    group.add(body);

    // Head
    const headGeometry = new THREE.SphereGeometry(0.3, 16, 16);
    const headMaterial = new THREE.MeshStandardMaterial({ color: 0xdeba87 });
    const head = new THREE.Mesh(headGeometry, headMaterial);
    head.position.y = 1.8;
    head.castShadow = true;
    group.add(head);

    // Eyes
    const eyeGeometry = new THREE.SphereGeometry(0.05, 8, 8);
    const eyeMaterial = new THREE.MeshStandardMaterial({ color: 0x333333 });
    const leftEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
    leftEye.position.set(-0.1, 1.85, 0.25);
    group.add(leftEye);
    const rightEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
    rightEye.position.set(0.1, 1.85, 0.25);
    group.add(rightEye);

    // Clothing/accessories based on type
    if (npc.type === 'quest') {
      // Elder staff
      const staffGeometry = new THREE.CylinderGeometry(0.05, 0.05, 2.5, 8);
      const staffMaterial = new THREE.MeshStandardMaterial({ color: 0x8b4513 });
      const staff = new THREE.Mesh(staffGeometry, staffMaterial);
      staff.position.set(0.7, 1.2, 0);
      staff.castShadow = true;
      group.add(staff);

      // Staff orb
      const orbGeometry = new THREE.SphereGeometry(0.15, 16, 16);
      const orbMaterial = new THREE.MeshBasicMaterial({ 
        color: 0x4488ff,
        transparent: true,
        opacity: 0.8,
      });
      const orb = new THREE.Mesh(orbGeometry, orbMaterial);
      orb.position.set(0.7, 2.5, 0);
      group.add(orb);
    } else if (npc.type === 'merchant') {
      // Apron
      const apronGeometry = new THREE.BoxGeometry(0.7, 0.8, 0.1);
      const apronMaterial = new THREE.MeshStandardMaterial({ color: 0x8b4513 });
      const apron = new THREE.Mesh(apronGeometry, apronMaterial);
      apron.position.set(0, 1.2, 0.26);
      group.add(apron);
    } else if (npc.type === 'trainer') {
      // Sword on back
      const swordGeometry = new THREE.BoxGeometry(0.1, 0.1, 1.2);
      const swordMaterial = new THREE.MeshStandardMaterial({ color: 0xc0c0c0 });
      const sword = new THREE.Mesh(swordGeometry, swordMaterial);
      sword.position.set(-0.5, 1.5, 0);
      sword.rotation.z = Math.PI / 6;
      sword.castShadow = true;
      group.add(sword);
    }

    // Name sprite
    const nameSprite = this.createNameSprite(npc.nameCn, npc.type);
    nameSprite.position.y = 2.5;
    group.add(nameSprite);

    const y = this.world.getTerrainHeight(npc.position.x, npc.position.z);
    group.position.set(npc.position.x, y, npc.position.z);
    this.scene.add(group);

    const meshData = { group, nameSprite };
    this.npcMeshes.set(npc.id, meshData);
    return meshData;
  }

  private createNameSprite(name: string, type: string): THREE.Sprite {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 64;
    const ctx = canvas.getContext('2d')!;
    ctx.clearRect(0, 0, 256, 64);
    
    let textColor = '#44cc44';
    if (type === 'quest') textColor = '#4488ff';
    if (type === 'merchant') textColor = '#ffaa44';
    if (type === 'trainer') textColor = '#cc44cc';
    
    ctx.font = 'bold 24px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#000000';
    ctx.fillText(name, 129, 33);
    ctx.fillStyle = textColor;
    ctx.fillText(name, 128, 32);
    
    const texture = new THREE.CanvasTexture(canvas);
    const spriteMat = new THREE.SpriteMaterial({ map: texture, transparent: true });
    const sprite = new THREE.Sprite(spriteMat);
    sprite.scale.set(3, 0.75, 1);
    return sprite;
  }

  update(time: number) {
    this.npcMeshes.forEach((meshData) => {
      // Face name sprite towards camera
      meshData.nameSprite.lookAt(this.camera.position);
      
      // Idle animation - gentle bobbing
      meshData.group.position.y = 
        this.world.getTerrainHeight(meshData.group.position.x, meshData.group.position.z) + 
        Math.sin(time * 2) * 0.02;
    });
  }

  getNearestNPC(playerPos: THREE.Vector3, maxDistance: number): string | null {
    let nearest: string | null = null;
    let nearestDist = maxDistance;
    
    this.npcMeshes.forEach((meshData, npcId) => {
      const dx = playerPos.x - meshData.group.position.x;
      const dz = playerPos.z - meshData.group.position.z;
      const dist = Math.sqrt(dx * dx + dz * dz);
      if (dist < nearestDist) {
        nearestDist = dist;
        nearest = npcId;
      }
    });
    
    return nearest;
  }

  removeAll() {
    this.npcMeshes.forEach((meshData) => {
      this.scene.remove(meshData.group);
    });
    this.npcMeshes.clear();
  }
}
