// CharacterController.ts - Character movement, animation, and input handling
import * as THREE from 'three';
import { WorldBuilder } from './WorldBuilder';

export class CharacterController {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  world: WorldBuilder;
  position: THREE.Vector3;
  rotation: number;
  velocity: THREE.Vector3;
  _isMoving: boolean;
  moveSpeed: number;
  runSpeed: number;
  jumpForce: number;
  gravity: number;
  isJumping: boolean;
  jumpHeight: number;
  currentJumpHeight: number;
  playerMesh: THREE.Group | null;
  isAttacking: boolean;
  attackTimer: number;
  keys: Record<string, boolean>;
  mouse: {
    x: number;
    y: number;
    down: boolean;
  };
  cameraAngleX: number;
  cameraAngleY: number;
  cameraDistance: number;

  constructor(scene: THREE.Scene, camera: THREE.PerspectiveCamera, world: WorldBuilder) {
    this.scene = scene;
    this.camera = camera;
    this.world = world;
    this.position = new THREE.Vector3(0, 0, 0);
    this.rotation = 0;
    this.velocity = new THREE.Vector3(0, 0, 0);
    this._isMoving = false;
    this.moveSpeed = 5;
    this.runSpeed = 8;
    this.jumpForce = 8;
    this.gravity = 20;
    this.isJumping = false;
    this.jumpHeight = 2;
    this.currentJumpHeight = 0;
    this.playerMesh = null;
    this.isAttacking = false;
    this.attackTimer = 0;
    this.keys = {
      ArrowUp: false,
      ArrowDown: false,
      ArrowLeft: false,
      ArrowRight: false,
      KeyW: false,
      KeyA: false,
      KeyS: false,
      KeyD: false,
      ShiftLeft: false,
      Space: false,
    };
    this.mouse = {
      x: 0,
      y: 0,
      down: false,
    };
    this.cameraAngleX = 0;
    this.cameraAngleY = Math.PI / 4;
    this.cameraDistance = 15;

    this.setupEventListeners();
    this.createPlayerMesh();
    this.updateCameraPosition();
  }

  isMoving(): boolean {
    return this._isMoving;
  }

  private setupEventListeners() {
    window.addEventListener('keydown', (e) => {
      if (this.keys.hasOwnProperty(e.code)) {
        this.keys[e.code] = true;
      }
    });

    window.addEventListener('keyup', (e) => {
      if (this.keys.hasOwnProperty(e.code)) {
        this.keys[e.code] = false;
      }
    });

    let lastMouseX = 0;
    let lastMouseY = 0;
    
    window.addEventListener('mousemove', (e) => {
      if (this.mouse.down && e.buttons === 2) { // Right mouse button
        const deltaX = e.clientX - lastMouseX;
        const deltaY = e.clientY - lastMouseY;
        
        this.cameraAngleX -= deltaX * 0.01;
        this.cameraAngleY = Math.max(0.1, Math.min(Math.PI / 2 - 0.1, this.cameraAngleY + deltaY * 0.01));
        
        this.updateCameraPosition();
      }
      
      lastMouseX = e.clientX;
      lastMouseY = e.clientY;
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
    });

    window.addEventListener('mousedown', (e) => {
      if (e.button === 2) {
        this.mouse.down = true;
      }
    });

    window.addEventListener('mouseup', (e) => {
      if (e.button === 2) {
        this.mouse.down = false;
      }
    });
    
    window.addEventListener('contextmenu', (e) => {
      e.preventDefault();
    });
    
    window.addEventListener('wheel', (e) => {
      this.cameraDistance = Math.max(5, Math.min(50, this.cameraDistance + e.deltaY * 0.05));
      this.updateCameraPosition();
    });
  }

  private updateCameraPosition() {
    const offsetX = Math.sin(this.cameraAngleX) * Math.sin(this.cameraAngleY) * this.cameraDistance;
    const offsetY = Math.cos(this.cameraAngleY) * this.cameraDistance;
    const offsetZ = Math.cos(this.cameraAngleX) * Math.sin(this.cameraAngleY) * this.cameraDistance;
    
    this.camera.position.set(
      this.position.x + offsetX,
      this.position.y + offsetY + 5,
      this.position.z + offsetZ
    );
    this.camera.lookAt(this.position.x, this.position.y + 2, this.position.z);
  }

  private createPlayerMesh() {
    const group = new THREE.Group();

    // Body
    const bodyGeometry = new THREE.CylinderGeometry(0.5, 0.3, 1.6, 8);
    const bodyMaterial = new THREE.MeshStandardMaterial({ color: 0x8B4513 });
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    body.position.y = 0.8;
    body.castShadow = true;
    group.add(body);

    // Head
    const headGeometry = new THREE.SphereGeometry(0.3, 16, 16);
    const headMaterial = new THREE.MeshStandardMaterial({ color: 0xDEB887 });
    const head = new THREE.Mesh(headGeometry, headMaterial);
    head.position.y = 1.8;
    head.castShadow = true;
    group.add(head);

    // Eyes
    const eyeGeometry = new THREE.SphereGeometry(0.05, 8, 8);
    const eyeMaterial = new THREE.MeshStandardMaterial({ color: 0x333333 });
    const leftEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
    leftEye.position.set(-0.1, 1.85, 0.3);
    group.add(leftEye);
    const rightEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
    rightEye.position.set(0.1, 1.85, 0.3);
    group.add(rightEye);

    // Arms
    const armGeometry = new THREE.CylinderGeometry(0.15, 0.1, 0.8, 6);
    const armMaterial = new THREE.MeshStandardMaterial({ color: 0xDEB887 });
    const leftArm = new THREE.Mesh(armGeometry, armMaterial);
    leftArm.position.set(-0.6, 1.2, 0);
    leftArm.rotation.z = Math.PI / 4;
    leftArm.castShadow = true;
    group.add(leftArm);
    const rightArm = new THREE.Mesh(armGeometry, armMaterial);
    rightArm.position.set(0.6, 1.2, 0);
    rightArm.rotation.z = -Math.PI / 4;
    rightArm.castShadow = true;
    group.add(rightArm);

    // Legs
    const legGeometry = new THREE.CylinderGeometry(0.15, 0.2, 0.8, 6);
    const legMaterial = new THREE.MeshStandardMaterial({ color: 0x2F4F4F });
    const leftLeg = new THREE.Mesh(legGeometry, legMaterial);
    leftLeg.position.set(-0.2, 0.4, 0);
    leftLeg.castShadow = true;
    group.add(leftLeg);
    const rightLeg = new THREE.Mesh(legGeometry, legMaterial);
    rightLeg.position.set(0.2, 0.4, 0);
    rightLeg.castShadow = true;
    group.add(rightLeg);

    // Sword
    const swordGeometry = new THREE.BoxGeometry(0.1, 0.1, 0.8);
    const swordMaterial = new THREE.MeshStandardMaterial({ color: 0xC0C0C0 });
    const sword = new THREE.Mesh(swordGeometry, swordMaterial);
    sword.position.set(0.8, 1.2, 0);
    sword.rotation.z = -Math.PI / 4;
    sword.castShadow = true;
    group.add(sword);

    // Shield
    const shieldGeometry = new THREE.CircleGeometry(0.3, 8);
    const shieldMaterial = new THREE.MeshStandardMaterial({ color: 0x4682B4 });
    const shield = new THREE.Mesh(shieldGeometry, shieldMaterial);
    shield.position.set(-0.7, 1.2, 0);
    shield.rotation.y = Math.PI / 2;
    shield.castShadow = true;
    group.add(shield);

    // Glow effect
    const glowGeometry = new THREE.SphereGeometry(1.5, 16, 16);
    const glowMaterial = new THREE.MeshBasicMaterial({
      color: 0x4488FF,
      transparent: true,
      opacity: 0.2,
      side: THREE.DoubleSide,
    });
    const glow = new THREE.Mesh(glowGeometry, glowMaterial);
    group.add(glow);

    group.position.copy(this.position);
    this.scene.add(group);
    this.playerMesh = group;
  }

  update(delta: number, _time: number) {
    this.updateMovement(delta);
    this.updateJump(delta);
    this.updateAttack(delta);
    this.updateRotation();
    this.updateMeshPosition();
    this.updateCameraPosition();
  }

  private updateMovement(delta: number) {
    let forward = 0;
    let sideways = 0;

    // Movement keys
    if (this.keys.KeyW || this.keys.ArrowUp) {
      forward = 1;
    } else if (this.keys.KeyS || this.keys.ArrowDown) {
      forward = -1;
    }

    if (this.keys.KeyA || this.keys.ArrowLeft) {
      sideways = -1;
    } else if (this.keys.KeyD || this.keys.ArrowRight) {
      sideways = 1;
    }

    // Calculate movement direction
    const speed = this.keys.ShiftLeft ? this.runSpeed : this.moveSpeed;
    const moveDirection = new THREE.Vector3();
    moveDirection.set(sideways, 0, forward);
    moveDirection.normalize();
    moveDirection.multiplyScalar(speed * delta);

    // Rotate movement direction to match camera
    const cameraDirection = new THREE.Vector3();
    this.camera.getWorldDirection(cameraDirection);
    cameraDirection.y = 0;
    cameraDirection.normalize();

    const cameraRight = new THREE.Vector3();
    cameraRight.crossVectors(cameraDirection, new THREE.Vector3(0, 1, 0));

    const moveVector = new THREE.Vector3();
    moveVector.addScaledVector(cameraDirection, moveDirection.z);
    moveVector.addScaledVector(cameraRight, moveDirection.x);

    // Update position
    this.position.add(moveVector);

    // Check terrain height
    const terrainHeight = this.world.getTerrainHeight(this.position.x, this.position.z);
    this.position.y = Math.max(terrainHeight + 1, this.position.y);

    // Update isMoving flag
    this._isMoving = moveVector.lengthSq() > 0.001;
  }

  private updateJump(delta: number) {
    if (this.keys.Space && !this.isJumping) {
      this.isJumping = true;
      this.currentJumpHeight = 0;
    }

    if (this.isJumping) {
      this.currentJumpHeight += this.jumpForce * delta;
      this.position.y += this.jumpForce * delta;

      if (this.currentJumpHeight >= this.jumpHeight) {
        this.isJumping = false;
      }
    } else if (!this.isJumping) {
      // Apply gravity
      const terrainHeight = this.world.getTerrainHeight(this.position.x, this.position.z);
      if (this.position.y > terrainHeight + 1) {
        this.position.y -= this.gravity * delta;
        if (this.position.y < terrainHeight + 1) {
          this.position.y = terrainHeight + 1;
        }
      }
    }
  }

  private updateAttack(delta: number) {
    if (this.isAttacking) {
      this.attackTimer += delta;
      if (this.attackTimer >= 0.5) {
        this.isAttacking = false;
        this.attackTimer = 0;
      }
    }
  }

  private updateRotation() {
    // Rotate character to face movement direction
    if (this._isMoving) {
      const cameraDirection = new THREE.Vector3();
      this.camera.getWorldDirection(cameraDirection);
      cameraDirection.y = 0;
      cameraDirection.normalize();

      if (cameraDirection.lengthSq() > 0) {
        this.rotation = Math.atan2(cameraDirection.x, cameraDirection.z);
      }
    }
  }

  private updateMeshPosition() {
    if (this.playerMesh) {
      this.playerMesh.position.copy(this.position);
      this.playerMesh.rotation.y = this.rotation;

      // Add idle animation
      if (!this.isMoving) {
        const time = Date.now() * 0.001;
        this.playerMesh.rotation.z = Math.sin(time * 2) * 0.05;
      } else {
        // Add walking animation
        const time = Date.now() * 0.01;
        const leg1 = this.playerMesh.children[6] as THREE.Mesh;
        const leg2 = this.playerMesh.children[7] as THREE.Mesh;
        const arm1 = this.playerMesh.children[4] as THREE.Mesh;
        const arm2 = this.playerMesh.children[5] as THREE.Mesh;

        if (leg1 && leg2) {
          leg1.rotation.x = Math.sin(time) * 0.3;
          leg2.rotation.x = Math.sin(time + Math.PI) * 0.3;
        }

        if (arm1 && arm2) {
          arm1.rotation.z = Math.sin(time + Math.PI) * 0.3 + Math.PI / 4;
          arm2.rotation.z = Math.sin(time) * 0.3 - Math.PI / 4;
        }
      }

      // Attack animation
      if (this.isAttacking) {
        const arm = this.playerMesh.children[5] as THREE.Mesh;
        if (arm) {
          arm.rotation.z = Math.sin(this.attackTimer * 10) * 1.5 - Math.PI / 4;
        }
      }
    }
  }

  playAttackAnimation() {
    this.isAttacking = true;
    this.attackTimer = 0;
  }

  getPosition(): THREE.Vector3 {
    return this.position;
  }

  initializePlayer(player: any) {
    // Set initial position
    this.position.set(player.position.x, player.position.y, player.position.z);
    this.rotation = player.rotation;
  }

  destroy() {
    if (this.playerMesh) {
      this.scene.remove(this.playerMesh);
    }
  }
}