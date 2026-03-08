// GameEngine.ts - Main game loop, combat logic, and scene management
import * as THREE from 'three';
import { WorldBuilder } from './WorldBuilder';
import { CharacterController } from './CharacterController';
import { EnemyManager } from './EnemyManager';
import { NPCManager } from './NPCManager';
import { AudioManager } from './AudioManager';
import {
  GameState, Enemy, GameSettings,
  createInitialPlayerState, createDefaultEnemies, createDefaultNPCs,
  Race, CharClass, Faction,
  defaultSettings, defaultStarPower, FragmentTier, getFragmentName, getFragmentColor,
} from './gameStore';
export class GameEngine {
  // Three.js core
  renderer: THREE.WebGLRenderer;
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  
  // Game systems
  world: WorldBuilder;
  character: CharacterController;
  enemyManager: EnemyManager;
  npcManager: NPCManager;
  
  // Game state
  state: GameState;
  
  // Timing
  private clock = new THREE.Clock();
  private animationId: number = 0;
  private lastCombatTime = 0;
  private autoAttackTimer = 0;
  private enemyAITimer = 0;
  private regenTimer = 0;
  
  // Audio
  audio: AudioManager;
  private currentMusic: any = null;
  
  // State change callback
  private onStateChange: (state: GameState) => void;
  
  // Canvas
  private container: HTMLElement | null = null;
  
  // FPS limiter
  private fpsInterval = 1000 / 60;
  private lastFrameTime = 0;
  private footstepTimer = 0;
  constructor(onStateChange: (state: GameState) => void) {
    this.onStateChange = onStateChange;
    
    // Renderer
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.2;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    
    // Scene
    this.scene = new THREE.Scene();
    
    // Camera
    this.camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 1000);
    this.camera.position.set(0, 15, 20);
    
    // Build world
    this.world = new WorldBuilder(this.scene);
    this.world.buildWorld();
    
    // Character
    this.character = new CharacterController(this.scene, this.camera, this.world);
    
    // Enemy manager
    this.enemyManager = new EnemyManager(this.scene, this.camera, this.world);
    
    // NPC manager
    this.npcManager = new NPCManager(this.scene, this.camera, this.world);
    
    // Audio
    this.audio = new AudioManager();
    
    // Initialize state
    this.state = this.createDefaultState();
    
    // Spawn enemies and NPCs
    this.spawnEnemies();
    this.spawnNPCs();
    
    // Handle resize
    window.addEventListener('resize', this.onResize.bind(this));
    
    // Listen for game events
    this.setupEventListeners();
  }
  private createDefaultState(): GameState {
    const player = createInitialPlayerState('星穹继承者', 'human', 'warrior', 'holy_alliance');
    return {
      player,
      enemies: createDefaultEnemies(),
      npcs: createDefaultNPCs(),
      damageNumbers: [],
      chatMessages: [
        { id: 'sys1', sender: '系统', content: '欢迎来到艾瑟兰：星穹纪元！', channel: 'system', timestamp: Date.now() },
        { id: 'sys2', sender: '系统', content: '使用 WASD 移动，右键拖拽旋转视角，滚轮缩放', channel: 'system', timestamp: Date.now() },
        { id: 'sys3', sender: '系统', content: '按 Tab 选择目标，按 1-5 释放技能', channel: 'system', timestamp: Date.now() },
        { id: 'sys4', sender: '系统', content: '靠近NPC按 F 交谈，按 Esc 打开设置', channel: 'system', timestamp: Date.now() },
      ],
      targetId: null,
      isInCombat: false,
      showInventory: false,
      showQuests: false,
      showMap: false,
      showSettings: false,
      showCharacterSelect: true,
      showDialogue: false,
      currentDialogue: null,
      gameTime: 0,
      dayNightCycle: 0,
      currentZone: 'Star Dome Village',
      currentZoneCn: '星穹村',
      notifications: [],
      settings: { ...defaultSettings },
      starPower: { ...defaultStarPower },
      respawnPoint: { x: 0, y: 0, z: 0, zoneName: '星穹村' },
      showSocial: false,
      messages: [],
      conversations: [],
      onlinePlayers: ['player-1', 'player-2', 'player-3'],
      talentTrees: [],
      currentTalentTree: '',
      buffs: [],
      elements: [],
      elementAdvantages: [],
      combatState: { isInCombat: false, isAutoBattle: false, isAfkMode: false, comboCount: 0, comboTimer: 0 },
      arenaSeasons: [],
      currentArenaSeason: null,
      arenaRanks: [],
      dailyTasks: [],
      weeklyTasks: [],
      achievements: [],
      worldBosses: [],
      party: null,
      showTalentTree: false,
      showAchievements: false,
      showArena: false,
      showParty: false,
      showWorldBoss: false,
    };
  }
  private setupEventListeners() {
    document.addEventListener('keydown', (e) => {
      if ((e.target as HTMLElement)?.tagName === 'INPUT' || (e.target as HTMLElement)?.tagName === 'TEXTAREA') return;
      if (this.state.showCharacterSelect) return;
      
      switch (e.code) {
        case 'Tab':
          e.preventDefault();
          this.selectNearestTarget();
          break;
        case 'Digit1': this.useSkill(0); break;
        case 'Digit2': this.useSkill(1); break;
        case 'Digit3': this.useSkill(2); break;
        case 'Digit4': this.useSkill(3); break;
        case 'Digit5': this.useSkill(4); break;
        case 'KeyF': this.interactWithNPC(); break;
        case 'KeyI':
          this.state.showInventory = !this.state.showInventory;
          this.notifyStateChange();
          break;
        case 'KeyL':
          this.state.showQuests = !this.state.showQuests;
          this.notifyStateChange();
          break;
        case 'KeyM':
          this.state.showMap = !this.state.showMap;
          this.notifyStateChange();
          break;
        case 'Escape':
          this.state.showInventory = false;
          this.state.showQuests = false;
          this.state.showMap = false;
          this.state.showSettings = false;
          this.state.showDialogue = false;
          this.state.currentDialogue = null;
          this.state.targetId = null;
          this.notifyStateChange();
          break;
      }
    });
  }
  initCharacter(name: string, race: Race, charClass: CharClass, faction: Faction) {
    this.state.player = createInitialPlayerState(name, race, charClass, faction);
    this.state.showCharacterSelect = false;
    this.addChatMessage('系统', `欢迎，${name}！你的冒险开始了。`, 'system');
    this.addChatMessage('系统', `前往长老 奥尔德里克 处了解你的使命。`, 'system');
    this.addNotification(`角色创建成功！欢迎来到艾瑟兰`, 'success');
    this.notifyStateChange();
  }
  mount(container: HTMLElement) {
    this.container = container;
    this.renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(this.renderer.domElement);
    this.camera.aspect = container.clientWidth / container.clientHeight;
    this.camera.updateProjectionMatrix();
    this.start();
  }
  unmount() {
    this.stop();
    if (this.container && this.renderer.domElement.parentNode) {
      this.container.removeChild(this.renderer.domElement);
    }
  }
  private onResize() {
    if (!this.container) return;
    const w = this.container.clientWidth;
    const h = this.container.clientHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  }
  private spawnEnemies() {
    this.state.enemies.forEach(enemy => {
      this.enemyManager.createEnemyMesh(enemy);
    });
  }
  private spawnNPCs() {
    this.state.npcs.forEach(npc => {
      this.npcManager.createNPCMesh(npc);
    });
  }
  start() {
    this.clock.start();
    this.gameLoop();
  }
  stop() {
    cancelAnimationFrame(this.animationId);
  }
  private gameLoop = () => {
    this.animationId = requestAnimationFrame(this.gameLoop);
    
    // FPS limiter
    const now = performance.now();
    const elapsed = now - this.lastFrameTime;
    if (elapsed < this.fpsInterval) return;
    this.lastFrameTime = now - (elapsed % this.fpsInterval);
    
    const delta = Math.min(this.clock.getDelta(), 0.05);
    const time = this.clock.getElapsedTime();
    
    this.state.gameTime = time;
    this.state.dayNightCycle = (time % 600) / 600; // 10 min cycle
    // Update character
    if (!this.state.showCharacterSelect) {
      this.character.update(delta, time);
      this.state.player.position = {
        x: this.character.position.x,
        y: this.character.position.y,
        z: this.character.position.z,
      };
      this.state.player.rotation = this.character.rotation;
    }
    // Update world
    this.world.update(time);
    // Update enemies
    this.updateEnemyAI(delta, time);
    this.state.enemies.forEach(enemy => {
      this.enemyManager.updateEnemy(enemy, time);
    });
    this.enemyManager.updateEffects(delta);
    // Update NPCs
    this.npcManager.update(time);
    // Auto-attack
    this.updateAutoAttack(delta);
    // Regen
    this.updateRegen(delta);
    // Respawn dead enemies
    this.updateRespawns(delta);
    // Update damage numbers
    this.updateDamageNumbers(delta);
    // Update zone
    this.updateZone();
    // Footstep sounds
    if (!this.state.showCharacterSelect && this.character.isMoving()) {
      this.footstepTimer += delta;
      if (this.footstepTimer > 0.4) {
        this.footstepTimer = 0;
        this.audio.playFootstep();
      }
    }
    // Render
    this.renderer.render(this.scene, this.camera);
    // Notify state changes periodically (every 100ms to reduce React rerenders)
    if (Math.floor(time * 10) !== Math.floor((time - delta) * 10)) {
      this.notifyStateChange();
    }
  };
  private updateEnemyAI(delta: number, _time: number) {
    const playerPos = this.character.getPosition();
    this.state.enemies.forEach(enemy => {
      if (!enemy.isAlive) return;
      const dx = playerPos.x - enemy.position.x;
      const dz = playerPos.z - enemy.position.z;
      const dist = Math.sqrt(dx * dx + dz * dz);
      // Aggro
      if (dist < enemy.aggroRange) {
        // Face player
        enemy.rotation = Math.atan2(dx, dz);
        // Move toward player if out of attack range
        if (dist > enemy.attackRange) {
          const speed = 5 * delta;
          const moveX = (dx / dist) * speed;
          const moveZ = (dz / dist) * speed;
          enemy.position.x += moveX;
          enemy.position.z += moveZ;
        }
        // Attack player
        if (dist <= enemy.attackRange + 1) {
          this.enemyAITimer += delta;
          if (this.enemyAITimer > 2.0) {
            this.enemyAITimer = 0;
            this.enemyAttackPlayer(enemy);
          }
        }
      }
    });
  }
  private enemyAttackPlayer(enemy: Enemy) {
    if (!enemy.isAlive) return;
    const damage = Math.max(1, enemy.attack - this.state.player.defense * 0.5 + Math.floor(Math.random() * 5));
    this.state.player.hp = Math.max(0, this.state.player.hp - damage);
    this.state.isInCombat = true;
    this.lastCombatTime = this.state.gameTime;
    
    // Play monster attack sounds
    if (enemy.type === 'boss') {
      this.audio.play('monster_roar');
      this.audio.startMusic('music_boss');
      this.currentMusic = 'music_boss';
    } else if (enemy.type === 'elite') {
      this.audio.play('monster_growl');
      if (this.currentMusic !== 'music_boss') {
        this.audio.startMusic('music_combat');
        this.currentMusic = 'music_combat';
      }
    } else {
      this.audio.play('monster_attack');
      if (!this.currentMusic || (this.currentMusic !== 'music_combat' && this.currentMusic !== 'music_boss')) {
        this.audio.startMusic('music_combat');
        this.currentMusic = 'music_combat';
      }
    }
    
    this.audio.play('character_hurt');
    
    // Show damage number
    this.addDamageNumber(damage, this.state.player.position.x, this.state.player.position.y + 3, this.state.player.position.z, 'damage');
    // Show hit effect on player
    this.enemyManager.showHitEffect(new THREE.Vector3(
      this.state.player.position.x,
      this.state.player.position.y,
      this.state.player.position.z
    ));
    if (this.state.player.hp <= 0) {
      this.playerDeath();
    }
  }
  private updateAutoAttack(delta: number) {
    if (!this.state.targetId || !this.state.isInCombat) return;
    this.autoAttackTimer += delta;
    if (this.autoAttackTimer > 2.0) {
      this.autoAttackTimer = 0;
      const target = this.state.enemies.find(e => e.id === this.state.targetId);
      if (target && target.isAlive) {
        const dist = this.getDistanceToEnemy(target);
        if (dist <= 5) {
          this.dealDamageToEnemy(target, this.state.player.attack);
          this.character.playAttackAnimation();
        }
      }
    }
  }
  private updateRegen(delta: number) {
    this.regenTimer += delta;
    if (this.regenTimer > 3.0) {
      this.regenTimer = 0;
      const outOfCombat = this.state.gameTime - this.lastCombatTime > 5;
      
      if (outOfCombat) {
        this.state.isInCombat = false;
        // Out of combat regen
        this.state.player.hp = Math.min(this.state.player.maxHp, this.state.player.hp + this.state.player.maxHp * 0.05);
        this.state.player.mp = Math.min(this.state.player.maxMp, this.state.player.mp + this.state.player.maxMp * 0.08);
      } else {
        // In combat regen (slower)
        this.state.player.mp = Math.min(this.state.player.maxMp, this.state.player.mp + this.state.player.maxMp * 0.02);
      }
    }
  }
  private updateRespawns(delta: number) {
    this.state.enemies.forEach(enemy => {
      if (!enemy.isAlive) {
        enemy.respawnTime -= delta;
        if (enemy.respawnTime <= 0) {
          enemy.isAlive = true;
          enemy.hp = enemy.maxHp;
          enemy.respawnTime = 30;
        }
      }
    });
  }
  private updateDamageNumbers(_delta: number) {
    const now = Date.now();
    this.state.damageNumbers = this.state.damageNumbers.filter(dn => now - dn.timestamp < 1500);
  }
  private updateZone() {
    const pos = this.character.getPosition();
    const dist = Math.sqrt(pos.x * pos.x + pos.z * pos.z);
    if (dist < 30) {
      this.state.currentZone = 'Star Dome Village';
      this.state.currentZoneCn = '星穹村';
    } else if (pos.z < -60) {
      this.state.currentZone = 'Ancient Ruins';
      this.state.currentZoneCn = '远古遗迹';
    } else if (pos.x > 40) {
      this.state.currentZone = 'Shadow Canyon';
      this.state.currentZoneCn = '暗影峡谷';
    } else if (pos.x < -40) {
      this.state.currentZone = 'Silver Moon Forest';
      this.state.currentZoneCn = '银月森林';
    } else if (pos.z > 30) {
      this.state.currentZone = 'Holy Light Plains';
      this.state.currentZoneCn = '圣光平原';
    } else {
      this.state.currentZone = 'Star Dome Outskirts';
      this.state.currentZoneCn = '星穹村外围';
    }
  }
  // Combat methods
  selectNearestTarget() {
    let nearest: Enemy | null = null;
    let nearestDist = 50;
    this.state.enemies.forEach(enemy => {
      if (!enemy.isAlive) return;
      const dist = this.getDistanceToEnemy(enemy);
      if (dist < nearestDist) {
        nearestDist = dist;
        nearest = enemy;
      }
    });
    if (nearest) {
      this.state.targetId = (nearest as Enemy).id;
      this.addNotification(`目标: ${(nearest as Enemy).nameCn}`, 'info');
    } else {
      this.state.targetId = null;
    }
    this.notifyStateChange();
  }
  selectTarget(id: string) {
    const enemy = this.state.enemies.find(e => e.id === id);
    if (enemy && enemy.isAlive) {
      this.state.targetId = id;
      this.notifyStateChange();
    }
  }
  useSkill(index: number) {
    const skill = this.state.player.skills[index];
    if (!skill) return;
    // Check cooldown
    if (skill.currentCooldown > 0) {
      this.addNotification('技能冷却中！', 'warning');
      return;
    }
    // Check mana
    if (this.state.player.mp < skill.manaCost) {
      this.addNotification('法力不足！', 'warning');
      return;
    }
    // Consume mana
    this.state.player.mp -= skill.manaCost;
    // Set cooldown
    skill.currentCooldown = skill.cooldown;
    this.startCooldownTimer(index);
    // Play attack animation
    this.character.playAttackAnimation();
    // Play skill sound
    this.audio.playSkillSound(skill.element, skill.type);
    // Handle skill types
    if (skill.type === 'heal') {
      const healAmount = Math.abs(skill.damage);
      this.state.player.hp = Math.min(this.state.player.maxHp, this.state.player.hp + healAmount);
      this.addDamageNumber(healAmount, this.state.player.position.x, this.state.player.position.y + 3, this.state.player.position.z, 'heal');
      this.addNotification(`${skill.nameCn} 恢复了 ${healAmount} 生命值`, 'success');
      
      // Heal effect
      this.enemyManager.showSkillEffect(
        new THREE.Vector3(this.state.player.position.x, this.state.player.position.y, this.state.player.position.z),
        skill.element,
        skill.type
      );
    } else if (skill.type === 'buff') {
      // Buff effect (temporary attack boost)
      this.state.player.attack += 15;
      setTimeout(() => {
        this.state.player.attack -= 15;
        this.notifyStateChange();
      }, 10000);
      this.addNotification(`${skill.nameCn} 增强了你的力量！`, 'success');
      
      this.enemyManager.showSkillEffect(
        new THREE.Vector3(this.state.player.position.x, this.state.player.position.y, this.state.player.position.z),
        skill.element,
        skill.type
      );
    } else if (skill.type === 'aoe') {
      // AOE damage to all enemies in range
      const playerPos = this.character.getPosition();
      let hitCount = 0;
      this.state.enemies.forEach(enemy => {
        if (!enemy.isAlive) return;
        const dist = this.getDistanceToEnemy(enemy);
        if (dist <= skill.range) {
          this.dealDamageToEnemy(enemy, skill.damage);
          hitCount++;
        }
      });
      if (hitCount > 0) {
        this.state.isInCombat = true;
        this.lastCombatTime = this.state.gameTime;
        this.addNotification(`${skill.nameCn} 击中了 ${hitCount} 个敌人！`, 'success');
      } else {
        this.addNotification('范围内没有敌人', 'info');
      }
      
      this.enemyManager.showSkillEffect(playerPos, skill.element, 'aoe');
    } else {
      // Single target damage
      if (!this.state.targetId) {
        this.selectNearestTarget();
      }
      const target = this.state.enemies.find(e => e.id === this.state.targetId);
      if (target && target.isAlive) {
        const dist = this.getDistanceToEnemy(target);
        if (dist <= skill.range) {
          this.dealDamageToEnemy(target, skill.damage);
          this.state.isInCombat = true;
          this.lastCombatTime = this.state.gameTime;
          
          this.enemyManager.showSkillEffect(
            new THREE.Vector3(target.position.x, target.position.y, target.position.z),
            skill.element,
            skill.type
          );
        } else {
          this.addNotification('目标超出范围！', 'warning');
        }
      } else {
        this.addNotification('没有有效目标', 'warning');
      }
    }
    this.notifyStateChange();
  }
  private startCooldownTimer(index: number) {
    const skill = this.state.player.skills[index];
    if (skill.cooldown <= 0) return;
    const interval = setInterval(() => {
      skill.currentCooldown = Math.max(0, skill.currentCooldown - 0.1);
      if (skill.currentCooldown <= 0) {
        clearInterval(interval);
      }
    }, 100);
  }
  private dealDamageToEnemy(enemy: Enemy, baseDamage: number) {
    // Calculate damage
    const isCrit = Math.random() < this.state.player.critRate;
    let damage = Math.max(1, baseDamage - enemy.defense * 0.3 + Math.floor(Math.random() * 10));
    if (isCrit) damage = Math.floor(damage * 2);
    enemy.hp = Math.max(0, enemy.hp - damage);
    // Show damage number
    this.addDamageNumber(
      damage,
      enemy.position.x + (Math.random() - 0.5) * 1,
      enemy.position.y + 2.5,
      enemy.position.z + (Math.random() - 0.5) * 1,
      isCrit ? 'critical' : 'damage'
    );
    // Show hit effect
    if (isCrit) {
      this.audio.play('critical_hit');
    } else {
      this.audio.playHitSound();
    }
    this.enemyManager.showHitEffect(new THREE.Vector3(enemy.position.x, enemy.position.y, enemy.position.z));
    // Check if enemy dies
    if (enemy.hp <= 0) {
      this.enemyDeath(enemy);
    }
  }
  private enemyDeath(enemy: Enemy) {
    enemy.isAlive = false;
    enemy.respawnTime = enemy.type === 'boss' ? 120 : enemy.type === 'elite' ? 60 : 30;
    this.audio.play('monster_death');
    if (enemy.type === 'boss') {
      this.audio.startMusic('music_triumph');
      this.currentMusic = 'music_triumph';
      // Return to village music after triumph
      setTimeout(() => {
        if (this.currentMusic === 'music_triumph') {
          this.audio.startMusic('music_village');
          this.currentMusic = 'music_village';
        }
      }, 10000);
    }
    // EXP reward
    const expReward = enemy.level * 20 * (enemy.type === 'boss' ? 10 : enemy.type === 'elite' ? 3 : 1);
    this.state.player.exp += expReward;
    this.addNotification(`击杀 ${enemy.nameCn}！获得 ${expReward} 经验`, 'success');
    // Gold reward
    const goldReward = enemy.level * 5 * (enemy.type === 'boss' ? 20 : enemy.type === 'elite' ? 5 : 1);
    this.state.player.gold += goldReward;
    // Drop star core fragments
    this.dropFragment(enemy);
    // Level up check
    if (this.state.player.exp >= this.state.player.expToNext) {
      this.levelUp();
    }
    // Quest progress
    this.updateQuestProgress('kill', enemy.name);
    // Check if target is dead, clear target
    if (this.state.targetId === enemy.id) {
      this.state.targetId = null;
    }
    // Death animation effect
    this.enemyManager.showSkillEffect(
      new THREE.Vector3(enemy.position.x, enemy.position.y, enemy.position.z),
      'shadow',
      'aoe'
    );
    this.addChatMessage('系统', `你击杀了 ${enemy.nameCn}，获得 ${expReward} 经验和 ${goldReward} 金币`, 'system');
    
    // Check if all enemies are dead to restore village music
    const allDead = this.state.enemies.every(e => !e.isAlive);
    if (allDead && this.currentMusic !== 'music_village' && this.currentMusic !== 'music_triumph') {
      setTimeout(() => {
        this.audio.startMusic('music_village');
        this.currentMusic = 'music_village';
      }, 3000);
    }
  }
  private levelUp() {
    const p = this.state.player;
    p.level++;
    p.exp -= p.expToNext;
    p.expToNext = Math.floor(p.expToNext * 1.5);
    p.maxHp += 30;
    p.maxMp += 20;
    p.hp = p.maxHp;
    p.mp = p.maxMp;
    p.attack += 5;
    p.defense += 3;
    p.speed += 2;
    p.critRate = Math.min(0.5, p.critRate + 0.01);
    // Increase star power on level up
    this.state.starPower.basePower = Math.min(this.state.starPower.maxBasePower, this.state.starPower.basePower + 3);
    this.state.starPower.purity = Math.min(100, this.state.starPower.purity + 2);
    this.audio.play('level_up');
    this.addNotification(`升级了！当前等级: ${p.level}`, 'success');
    this.addChatMessage('系统', `恭喜！你升级到了 ${p.level} 级！所有属性提升！`, 'system');
    // Level up visual effect
    this.enemyManager.showSkillEffect(
      new THREE.Vector3(p.position.x, p.position.y, p.position.z),
      'light',
      'aoe'
    );
  }
  private playerDeath() {
    this.addNotification('你被击败了...将在3秒后复活', 'error');
    this.addChatMessage('系统', '你被击败了！正在复活...', 'system');
    this.state.isInCombat = false;
    this.state.targetId = null;
    const rp = this.state.respawnPoint;
    setTimeout(() => {
      this.state.player.hp = this.state.player.maxHp;
      this.state.player.mp = this.state.player.maxMp;
      this.character.position.set(rp.x, rp.y, rp.z);
      this.state.player.position = { x: rp.x, y: rp.y, z: rp.z };
      this.addNotification(`你已在 ${rp.zoneName} 复活！`, 'success');
      this.notifyStateChange();
    }, 3000);
  }
  // Drop star core fragment from enemy
  private dropFragment(enemy: Enemy) {
    const roll = Math.random();
    let tier: FragmentTier;
    if (enemy.type === 'boss') {
      tier = roll < 0.1 ? 'red' : roll < 0.3 ? 'orange' : roll < 0.6 ? 'purple' : 'blue';
    } else if (enemy.type === 'elite') {
      tier = roll < 0.05 ? 'purple' : roll < 0.25 ? 'blue' : roll < 0.6 ? 'green' : 'white';
    } else {
      if (roll > 0.5) return; // 50% drop rate for normal
      tier = roll < 0.05 ? 'blue' : roll < 0.2 ? 'green' : 'white';
    }
    const element = enemy.element as 'light' | 'shadow' | 'fire' | 'water' | 'wind' | 'earth' || 'shadow';
    const fragName = getFragmentName(tier);
    const fragColor = getFragmentColor(tier);
    // Add to inventory or stack
    const existingFrag = this.state.player.inventory.find(i => i.id === `frag_${tier}_${element}`);
    if (existingFrag) {
      existingFrag.quantity++;
      this.audio.play('item_stack');
    } else {
      this.state.player.inventory.push({
        id: `frag_${tier}_${element}`,
        name: `${tier}_fragment`,
        nameCn: fragName,
        type: 'fragment',
        rarity: tier === 'red' ? 'legendary' : tier === 'orange' ? 'epic' : tier === 'purple' ? 'rare' : tier === 'blue' ? 'rare' : tier === 'green' ? 'uncommon' : 'common',
        level: 1,
        icon: tier === 'red' ? '🔴' : tier === 'orange' ? '🟠' : tier === 'purple' ? '🟣' : tier === 'blue' ? '🔵' : tier === 'green' ? '🟢' : '⚪',
        description: `${fragName} - 蕴含${element === 'light' ? '光' : element === 'shadow' ? '暗' : element === 'fire' ? '火' : element === 'water' ? '水' : element === 'wind' ? '风' : '土'}属性能量`,
        quantity: 1,
        element,
      });
    }
    this.audio.play('item_pickup');
    this.addNotification(`获得 <span style="color:${fragColor}">${fragName}</span>！`, 'success');
  }
  // Settings management
  updateSettings(newSettings: Partial<GameSettings>) {
    Object.assign(this.state.settings, newSettings);
    // Apply FPS limit
    if (newSettings.fpsLimit !== undefined) {
      this.fpsInterval = 1000 / newSettings.fpsLimit;
    }
    // Apply resolution
    if (newSettings.resolution !== undefined) {
      const resMap: Record<string, number> = { '720p': 0.75, '1080p': 1, '2k': 1.5, '4k': 2 };
      const scale = resMap[newSettings.resolution] || 1;
      this.renderer.setPixelRatio(Math.min(scale, window.devicePixelRatio));
    }
    // Apply graphics quality
    if (newSettings.graphicsQuality !== undefined) {
      const q = newSettings.graphicsQuality;
      this.renderer.shadowMap.enabled = q !== 'low';
      if (q === 'low') {
        this.renderer.shadowMap.type = THREE.BasicShadowMap;
      } else if (q === 'medium') {
        this.renderer.shadowMap.type = THREE.PCFShadowMap;
      } else {
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      }
    }
    // Apply audio volumes
    if (newSettings.masterVolume !== undefined) this.audio.setMasterVolume(newSettings.masterVolume);
    if (newSettings.musicVolume !== undefined) this.audio.setMusicVolume(newSettings.musicVolume);
    if (newSettings.sfxVolume !== undefined) this.audio.setSfxVolume(newSettings.sfxVolume);
    if (newSettings.ambientVolume !== undefined) this.audio.setAmbientVolume(newSettings.ambientVolume);
    this.notifyStateChange();
  }
  // Set respawn point
  setRespawnPoint() {
    const pos = this.character.getPosition();
    this.state.respawnPoint = { x: pos.x, y: pos.y, z: pos.z, zoneName: this.state.currentZoneCn };
    this.addNotification(`复活点已设置: ${this.state.currentZoneCn}`, 'success');
    this.notifyStateChange();
  }
  // Start audio systems
  startAudio() {
    this.audio.init();
    this.audio.startMusic('music_village');
    this.currentMusic = 'music_village';
    this.audio.startAmbient();
  }
  // NPC interaction
  interactWithNPC() {
    const playerPos = this.character.getPosition();
    const nearestNPC = this.npcManager.getNearestNPC(playerPos, 5);
    if (nearestNPC) {
      const npc = this.state.npcs.find(n => n.id === nearestNPC);
      if (npc) {
        this.state.showDialogue = true;
        this.audio.play('npc_greet');
        this.audio.play('dialogue_start');
        const dialogueText = npc.dialogues[Math.floor(Math.random() * npc.dialogues.length)];
        this.state.currentDialogue = {
          npcName: npc.nameCn,
          text: dialogueText,
          options: [
            { text: '继续交谈', action: 'talk' },
            { text: '离开', action: 'leave' },
          ],
        };
        // Update quest progress for talking to NPC
        if (npc.type === 'quest') {
          this.updateQuestProgress('talk', npc.name);
        }
        this.notifyStateChange();
      }
    } else {
      this.addNotification('附近没有可以交谈的NPC', 'info');
      this.audio.play('info');
    }
  }
  handleDialogueOption(action: string) {
    this.audio.play('dialogue_choice');
    if (action === 'leave') {
      this.state.showDialogue = false;
      this.state.currentDialogue = null;
      this.audio.play('dialogue_end');
    } else if (action === 'talk') {
      // Show next dialogue
      this.audio.play('npc_talk');
      const currentNpcName = this.state.currentDialogue?.npcName;
      const npc = this.state.npcs.find(n => n.nameCn === currentNpcName);
      if (npc) {
        const dialogueText = npc.dialogues[Math.floor(Math.random() * npc.dialogues.length)];
        this.state.currentDialogue = {
          npcName: npc.nameCn,
          text: dialogueText,
          options: [
            { text: '继续交谈', action: 'talk' },
            { text: '接受任务', action: 'accept_quest' },
            { text: '离开', action: 'leave' },
          ],
        };
      }
    } else if (action === 'accept_quest') {
      // Activate next available quest
      const inactiveQuest = this.state.player.quests.find(q => !q.active && !q.completed);
      if (inactiveQuest) {
        inactiveQuest.active = true;
        this.audio.play('quest_accept');
        this.addNotification(`接受任务: ${inactiveQuest.nameCn}`, 'success');
        this.addChatMessage('系统', `新任务: ${inactiveQuest.nameCn} - ${inactiveQuest.description}`, 'system');
      } else {
        this.addNotification('暂时没有新任务', 'info');
        this.audio.play('info');
      }
      this.state.showDialogue = false;
      this.state.currentDialogue = null;
    }
    this.notifyStateChange();
  }
  private updateQuestProgress(type: string, targetName: string) {
    this.state.player.quests.forEach(quest => {
      if (!quest.active || quest.completed) return;
      quest.objectives.forEach(obj => {
        if (obj.completed) return;
        if (type === 'kill' && obj.description.includes('击杀') && obj.description.includes(targetName.includes('Shadow') ? '暗影' : targetName)) {
          obj.current = Math.min(obj.required, obj.current + 1);
          if (obj.current >= obj.required) {
            obj.completed = true;
          }
        }
        if (type === 'talk' && obj.description.includes('交谈')) {
          obj.current = Math.min(obj.required, obj.current + 1);
          if (obj.current >= obj.required) {
            obj.completed = true;
          }
        }
      });
      // Check if all objectives complete
      if (quest.objectives.every(o => o.completed)) {
        quest.completed = true;
        quest.active = false;
        this.state.player.exp += quest.rewards.exp;
        this.state.player.gold += quest.rewards.gold;
        this.audio.play('quest_complete');
        this.addNotification(`任务完成: ${quest.nameCn}！获得 ${quest.rewards.exp} 经验和 ${quest.rewards.gold} 金币`, 'success');
        this.addChatMessage('系统', `恭喜完成任务 "${quest.nameCn}"！`, 'system');
        if (this.state.player.exp >= this.state.player.expToNext) {
          this.levelUp();
        }
      }
    });
  }
  // UI helpers
  useItem(itemId: string) {
    const item = this.state.player.inventory.find(i => i.id === itemId);
    if (!item || item.quantity <= 0) return;
    if (item.type === 'consumable') {
      this.audio.play('item_consume');
      if (item.name === 'Health Potion') {
        const heal = 100;
        this.state.player.hp = Math.min(this.state.player.maxHp, this.state.player.hp + heal);
        item.quantity--;
        this.audio.play('magic_heal');
        this.addNotification(`使用 ${item.nameCn}，恢复 ${heal} 生命`, 'success');
        this.addDamageNumber(heal, this.state.player.position.x, this.state.player.position.y + 3, this.state.player.position.z, 'heal');
      } else if (item.name === 'Mana Potion') {
        const manaRestore = 80;
        this.state.player.mp = Math.min(this.state.player.maxMp, this.state.player.mp + manaRestore);
        item.quantity--;
        this.audio.play('magic_buff');
        this.addNotification(`使用 ${item.nameCn}，恢复 ${manaRestore} 法力`, 'success');
      }
      // Remove item if quantity is 0
      if (item.quantity <= 0) {
        this.state.player.inventory = this.state.player.inventory.filter(i => i.id !== itemId);
      }
    } else {
      this.audio.play('item_use');
    }
    this.notifyStateChange();
  }
  addChatMessage(sender: string, content: string, channel: 'world' | 'faction' | 'party' | 'system') {
    this.state.chatMessages.push({
      id: `msg_${Date.now()}_${Math.random()}`,
      sender,
      content,
      channel,
      timestamp: Date.now(),
    });
    // Keep last 50 messages
    if (this.state.chatMessages.length > 50) {
      this.state.chatMessages = this.state.chatMessages.slice(-50);
    }
  }
  
  sendChat(content: string) {
    this.addChatMessage(this.state.player.name, content, 'world');
    this.notifyStateChange();
  }
  addNotification(text: string, type: 'info' | 'warning' | 'success' | 'error') {
    const notification = {
      id: `notif_${Date.now()}_${Math.random()}`,
      text,
      type,
      timestamp: Date.now(),
    };
    this.state.notifications.push(notification);
    
    // Auto-remove after 3 seconds
    setTimeout(() => {
      this.state.notifications = this.state.notifications.filter(n => n.id !== notification.id);
      this.notifyStateChange();
    }, 3000);
  }
  private addDamageNumber(value: number, x: number, y: number, z: number, type: 'damage' | 'heal' | 'critical' | 'miss') {
    this.state.damageNumbers.push({
      id: `dmg_${Date.now()}_${Math.random()}`,
      value,
      x, y, z,
      type,
      timestamp: Date.now(),
    });
  }
  private getDistanceToEnemy(enemy: Enemy): number {
    const dx = this.character.position.x - enemy.position.x;
    const dz = this.character.position.z - enemy.position.z;
    return Math.sqrt(dx * dx + dz * dz);
  }
  private notifyStateChange() {
    this.onStateChange({ ...this.state });
  }
  getTargetEnemy(): Enemy | null {
    if (!this.state.targetId) return null;
    return this.state.enemies.find(e => e.id === this.state.targetId) || null;
  }
  destroy() {
    this.stop();
    this.audio.destroy();
    this.renderer.dispose();
    this.enemyManager.removeAll();
    this.npcManager.removeAll();
  }
}