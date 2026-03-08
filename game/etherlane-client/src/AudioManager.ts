// AudioManager.ts - Comprehensive Audio system using Web Audio API
export type SoundCategory = 
  | 'ui' 
  | 'character' 
  | 'npc' 
  | 'monster' 
  | 'item' 
  | 'equipment' 
  | 'pet' 
  | 'dialogue' 
  | 'system' 
  | 'combat' 
  | 'magic' 
  | 'ambient' 
  | 'music';

export type SoundType = 
  // UI sounds
  | 'button_click' | 'menu_open' | 'menu_close' | 'tab_switch' | 'notification'
  // Character sounds
  | 'character_jump' | 'character_land' | 'character_dash' | 'character_breath' | 'character_grunt'
  | 'character_hurt' | 'character_dodge' | 'character_block' | 'character_victory'
  // NPC sounds
  | 'npc_greet' | 'npc_talk' | 'npc_laugh' | 'npc_sad' | 'npc_angry' | 'npc_surprised'
  // Monster sounds
  | 'monster_growl' | 'monster_roar' | 'monster_hiss' | 'monster_screech' | 'monster_hurt' | 'monster_death'
  | 'monster_attack' | 'monster_move'
  // Item sounds
  | 'item_pickup' | 'item_drop' | 'item_use' | 'item_consume' | 'item_stack'
  // Equipment sounds
  | 'equipment_equip' | 'equipment_unequip' | 'equipment_enhance' | 'equipment_repair' | 'equipment_break'
  // Pet sounds
  | 'pet_bark' | 'pet_meow' | 'pet_chirp' | 'pet_roar' | 'pet_happy' | 'pet_sad' | 'pet_attack' | 'pet_hurt' | 'pet_capture'
  // Dialogue sounds
  | 'dialogue_start' | 'dialogue_end' | 'dialogue_choice' | 'typing'
  // System sounds
  | 'success' | 'error' | 'warning' | 'info' | 'level_up' | 'achievement' | 'quest_complete' | 'quest_accept'
  // Combat sounds
  | 'sword_swing' | 'axe_chop' | 'bow_shoot' | 'arrow_hit' | 'punch' | 'kick'
  | 'hit_physical' | 'hit_magic' | 'block_impact' | 'parry' | 'critical_hit'
  | 'death' | 'defeat' | 'boss_battle'
  // Magic sounds
  | 'magic_fire' | 'magic_water' | 'magic_earth' | 'magic_wind' | 'magic_light' | 'magic_shadow'
  | 'magic_cast' | 'magic_charge' | 'magic_explosion' | 'magic_heal' | 'magic_buff'
  // Ambient
  | 'ambient_wind' | 'ambient_rain' | 'ambient_thunder' | 'ambient_birds' | 'ambient_crickets' | 'ambient_water'
  // Music
  | 'music_village' | 'music_combat' | 'music_boss' | 'music_exploration' | 'music_triumph' | 'music_sad';

export class AudioManager {
  private audioContext: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private ambientGain: GainNode | null = null;
  private voiceGain: GainNode | null = null;
  private isInitialized = false;
  private musicSource: AudioBufferSourceNode | null = null;
  private ambientSources: (AudioBufferSourceNode | OscillatorNode)[] = [];
  private currentMusic: SoundType | null = null;
  
  // Volume settings per category
  private categoryVolumes: Record<SoundCategory, number> = {
    ui: 0.8,
    character: 0.7,
    npc: 0.8,
    monster: 0.7,
    item: 0.7,
    equipment: 0.7,
    pet: 0.7,
    dialogue: 0.9,
    system: 0.8,
    combat: 0.7,
    magic: 0.7,
    ambient: 0.5,
    music: 0.5
  };

  init() {
    if (this.isInitialized) return;
    
    try {
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      
      // Create gain nodes
      this.masterGain = this.audioContext.createGain();
      this.musicGain = this.audioContext.createGain();
      this.sfxGain = this.audioContext.createGain();
      this.ambientGain = this.audioContext.createGain();
      this.voiceGain = this.audioContext.createGain();
      
      // Connect nodes
      this.musicGain.connect(this.masterGain!);
      this.sfxGain.connect(this.masterGain!);
      this.ambientGain.connect(this.masterGain!);
      this.voiceGain.connect(this.masterGain!);
      this.masterGain.connect(this.audioContext.destination);
      
      // Set default volumes
      this.setMasterVolume(0.7);
      this.setMusicVolume(this.categoryVolumes.music);
      this.setSfxVolume(0.7);
      this.setAmbientVolume(this.categoryVolumes.ambient);
      
      this.isInitialized = true;
    } catch (error) {
      console.warn('Audio initialization failed:', error);
    }
  }

  resume() {
    if (this.audioContext?.state === 'suspended') {
      this.audioContext.resume();
    }
  }

  setMasterVolume(volume: number) {
    if (this.masterGain) {
      this.masterGain.gain.value = Math.max(0, Math.min(1, volume));
    }
  }

  setMusicVolume(volume: number) {
    this.categoryVolumes.music = volume;
    if (this.musicGain) {
      this.musicGain.gain.value = Math.max(0, Math.min(1, volume));
    }
  }

  setSfxVolume(volume: number) {
    if (this.sfxGain) {
      this.sfxGain.gain.value = Math.max(0, Math.min(1, volume));
    }
  }

  setAmbientVolume(volume: number) {
    this.categoryVolumes.ambient = volume;
    if (this.ambientGain) {
      this.ambientGain.gain.value = Math.max(0, Math.min(1, volume));
    }
  }

  setCategoryVolume(category: SoundCategory, volume: number) {
    this.categoryVolumes[category] = Math.max(0, Math.min(1, volume));
  }

  // ==========================================
  // UI SOUNDS
  // ==========================================
  playButtonClick() {
    this.playTone(800, 0.08, 'square', 0.15 * this.categoryVolumes.ui);
  }

  playMenuOpen() {
    this.playTone(600, 0.15, 'sine', 0.2 * this.categoryVolumes.ui);
    setTimeout(() => this.playTone(800, 0.15, 'sine', 0.18 * this.categoryVolumes.ui), 50);
  }

  playMenuClose() {
    this.playTone(800, 0.15, 'sine', 0.2 * this.categoryVolumes.ui);
    setTimeout(() => this.playTone(600, 0.15, 'sine', 0.18 * this.categoryVolumes.ui), 50);
  }

  playTabSwitch() {
    this.playTone(700, 0.05, 'triangle', 0.12 * this.categoryVolumes.ui);
  }

  playNotification() {
    this.playTone(880, 0.1, 'sine', 0.2 * this.categoryVolumes.ui);
    setTimeout(() => this.playTone(1100, 0.1, 'sine', 0.18 * this.categoryVolumes.ui), 100);
  }

  // ==========================================
  // CHARACTER SOUNDS
  // ==========================================
  playCharacterJump() {
    this.playTone(200, 0.15, 'sine', 0.2 * this.categoryVolumes.character);
    this.playTone(400, 0.1, 'sine', 0.15 * this.categoryVolumes.character);
  }

  playCharacterLand() {
    this.playNoise(0.15, 'lowpass', 150, 0.25 * this.categoryVolumes.character);
  }

  playCharacterDash() {
    this.playNoise(0.2, 'bandpass', 800, 0.2 * this.categoryVolumes.character);
  }

  playCharacterHurt() {
    this.playTone(150, 0.2, 'sawtooth', 0.3 * this.categoryVolumes.character);
    setTimeout(() => this.playTone(100, 0.25, 'sawtooth', 0.25 * this.categoryVolumes.character), 50);
  }

  playCharacterDodge() {
    this.playNoise(0.1, 'highpass', 1000, 0.15 * this.categoryVolumes.character);
  }

  playCharacterBlock() {
    this.playTone(300, 0.1, 'square', 0.2 * this.categoryVolumes.character);
  }

  playCharacterVictory() {
    const notes = [523, 659, 784, 1047];
    notes.forEach((freq, i) => {
      setTimeout(() => this.playTone(freq, 0.2, 'triangle', 0.25 * this.categoryVolumes.character), i * 100);
    });
  }

  playFootstep() {
    this.playNoise(0.1, 'lowpass', 400, 0.15 * this.categoryVolumes.character);
  }

  playCharacterBreath() {
    this.playNoise(0.3, 'lowpass', 200, 0.08 * this.categoryVolumes.character);
    this.playTone(80, 0.25, 'sine', 0.05 * this.categoryVolumes.character);
  }

  playCharacterGrunt() {
    this.playTone(120, 0.15, 'sawtooth', 0.2 * this.categoryVolumes.character);
    setTimeout(() => this.playTone(100, 0.1, 'sawtooth', 0.15 * this.categoryVolumes.character), 50);
  }

  playCharacterIdle() {
    this.playNoise(0.2, 'lowpass', 150, 0.05 * this.categoryVolumes.character);
  }

  playCharacterRun() {
    this.playNoise(0.08, 'bandpass', 600, 0.12 * this.categoryVolumes.character);
  }

  playCharacterWalk() {
    this.playNoise(0.1, 'lowpass', 300, 0.1 * this.categoryVolumes.character);
  }

  // ==========================================
  // NPC SOUNDS
  // ==========================================
  playNPCGreet() {
    this.playTone(440, 0.15, 'sine', 0.2 * this.categoryVolumes.npc);
    setTimeout(() => this.playTone(550, 0.15, 'sine', 0.18 * this.categoryVolumes.npc), 100);
  }

  playNPCTalk() {
    this.playTone(350 + Math.random() * 200, 0.08, 'sine', 0.1 * this.categoryVolumes.npc);
  }

  playNPCLaugh() {
    for (let i = 0; i < 3; i++) {
      setTimeout(() => this.playTone(500 + i * 100, 0.1, 'sine', 0.15 * this.categoryVolumes.npc), i * 100);
    }
  }

  playNPCSad() {
    this.playTone(200, 0.3, 'sine', 0.15 * this.categoryVolumes.npc);
    setTimeout(() => this.playTone(180, 0.3, 'sine', 0.12 * this.categoryVolumes.npc), 200);
  }

  playNPCAngry() {
    this.playTone(150, 0.2, 'sawtooth', 0.25 * this.categoryVolumes.npc);
    this.playTone(200, 0.15, 'sawtooth', 0.2 * this.categoryVolumes.npc);
  }

  playNPCSurprised() {
    this.playTone(600, 0.1, 'sine', 0.25 * this.categoryVolumes.npc);
    setTimeout(() => this.playTone(800, 0.15, 'sine', 0.22 * this.categoryVolumes.npc), 50);
    setTimeout(() => this.playTone(1000, 0.1, 'sine', 0.18 * this.categoryVolumes.npc), 100);
  }

  // ==========================================
  // MONSTER SOUNDS
  // ==========================================
  playMonsterGrowl() {
    this.playTone(80, 0.3, 'sawtooth', 0.3 * this.categoryVolumes.monster);
    this.playTone(60, 0.35, 'sawtooth', 0.25 * this.categoryVolumes.monster);
  }

  playMonsterRoar() {
    this.playTone(100, 0.4, 'sawtooth', 0.4 * this.categoryVolumes.monster);
    this.playNoise(0.4, 'bandpass', 500, 0.3 * this.categoryVolumes.monster);
  }

  playMonsterHiss() {
    this.playNoise(0.3, 'highpass', 2000, 0.25 * this.categoryVolumes.monster);
  }

  playMonsterScreech() {
    this.playTone(2000, 0.2, 'sawtooth', 0.3 * this.categoryVolumes.monster);
    setTimeout(() => this.playTone(1500, 0.15, 'sawtooth', 0.25 * this.categoryVolumes.monster), 50);
  }

  playMonsterHurt() {
    this.playTone(120, 0.2, 'sawtooth', 0.3 * this.categoryVolumes.monster);
    this.playNoise(0.15, 'lowpass', 200, 0.2 * this.categoryVolumes.monster);
  }

  playMonsterDeath() {
    this.playTone(200, 0.1, 'sawtooth', 0.35 * this.categoryVolumes.monster);
    setTimeout(() => this.playTone(150, 0.15, 'sawtooth', 0.3 * this.categoryVolumes.monster), 100);
    setTimeout(() => this.playTone(100, 0.2, 'sawtooth', 0.25 * this.categoryVolumes.monster), 200);
    setTimeout(() => this.playTone(60, 0.3, 'sawtooth', 0.2 * this.categoryVolumes.monster), 300);
  }

  playMonsterAttack() {
    this.playNoise(0.15, 'bandpass', 800, 0.25 * this.categoryVolumes.monster);
    this.playTone(100, 0.1, 'sawtooth', 0.2 * this.categoryVolumes.monster);
  }

  playMonsterMove() {
    this.playNoise(0.08, 'lowpass', 300, 0.12 * this.categoryVolumes.monster);
  }

  playMonsterIdle() {
    this.playTone(60 + Math.random() * 20, 0.2, 'sawtooth', 0.08 * this.categoryVolumes.monster);
  }

  playMonsterAlert() {
    this.playTone(200, 0.1, 'sawtooth', 0.25 * this.categoryVolumes.monster);
    setTimeout(() => this.playTone(300, 0.15, 'sawtooth', 0.22 * this.categoryVolumes.monster), 80);
  }

  playMonsterBossIntro() {
    for (let i = 0; i < 5; i++) {
      setTimeout(() => {
        this.playTone(80 + i * 20, 0.3, 'sawtooth', 0.35 * this.categoryVolumes.monster);
        this.playNoise(0.2, 'bandpass', 400 + i * 100, 0.25 * this.categoryVolumes.monster);
      }, i * 200);
    }
  }

  playMonsterDragon() {
    this.playTone(50, 0.5, 'sawtooth', 0.4 * this.categoryVolumes.monster);
    this.playNoise(0.4, 'bandpass', 300, 0.3 * this.categoryVolumes.monster);
    setTimeout(() => this.playTone(70, 0.3, 'sawtooth', 0.35 * this.categoryVolumes.monster), 200);
  }

  playMonsterUndead() {
    this.playNoise(0.3, 'highpass', 800, 0.25 * this.categoryVolumes.monster);
    this.playTone(100, 0.2, 'sine', 0.2 * this.categoryVolumes.monster);
  }

  playMonsterDemon() {
    this.playTone(40, 0.4, 'sawtooth', 0.35 * this.categoryVolumes.monster);
    this.playNoise(0.3, 'lowpass', 200, 0.3 * this.categoryVolumes.monster);
    for (let i = 0; i < 3; i++) {
      setTimeout(() => this.playTone(60 + i * 30, 0.15, 'sawtooth', 0.2 * this.categoryVolumes.monster), i * 100);
    }
  }

  playMonsterBeast() {
    this.playTone(150, 0.15, 'sawtooth', 0.25 * this.categoryVolumes.monster);
    setTimeout(() => this.playTone(200, 0.1, 'sawtooth', 0.2 * this.categoryVolumes.monster), 100);
  }

  playMonsterElemental() {
    this.playNoise(0.25, 'highpass', 1500, 0.25 * this.categoryVolumes.monster);
    this.playTone(400, 0.15, 'sine', 0.2 * this.categoryVolumes.monster);
  }

  // ==========================================
  // ITEM SOUNDS
  // ==========================================
  playItemPickup() {
    this.playTone(880, 0.1, 'sine', 0.2 * this.categoryVolumes.item);
    setTimeout(() => this.playTone(1320, 0.15, 'sine', 0.18 * this.categoryVolumes.item), 80);
  }

  playItemDrop() {
    this.playTone(400, 0.1, 'triangle', 0.15 * this.categoryVolumes.item);
    this.playNoise(0.1, 'lowpass', 300, 0.1 * this.categoryVolumes.item);
  }

  playItemUse() {
    this.playTone(660, 0.1, 'sine', 0.2 * this.categoryVolumes.item);
    this.playTone(880, 0.1, 'sine', 0.18 * this.categoryVolumes.item);
  }

  playItemConsume() {
    this.playTone(440, 0.15, 'sine', 0.18 * this.categoryVolumes.item);
    this.playNoise(0.1, 'lowpass', 500, 0.12 * this.categoryVolumes.item);
  }

  playItemStack() {
    this.playTone(1000, 0.05, 'sine', 0.15 * this.categoryVolumes.item);
  }

  // ==========================================
  // EQUIPMENT SOUNDS
  // ==========================================
  playEquipmentEquip() {
    this.playTone(300, 0.1, 'square', 0.2 * this.categoryVolumes.equipment);
    setTimeout(() => this.playTone(400, 0.08, 'square', 0.18 * this.categoryVolumes.equipment), 50);
  }

  playEquipmentUnequip() {
    this.playTone(400, 0.1, 'square', 0.2 * this.categoryVolumes.equipment);
    setTimeout(() => this.playTone(300, 0.08, 'square', 0.15 * this.categoryVolumes.equipment), 50);
  }

  playEquipmentEnhance() {
    this.playTone(523, 0.15, 'triangle', 0.25 * this.categoryVolumes.equipment);
    setTimeout(() => this.playTone(659, 0.15, 'triangle', 0.22 * this.categoryVolumes.equipment), 100);
    setTimeout(() => this.playTone(784, 0.2, 'triangle', 0.2 * this.categoryVolumes.equipment), 200);
  }

  playEquipmentRepair() {
    this.playNoise(0.3, 'lowpass', 600, 0.15 * this.categoryVolumes.equipment);
    this.playTone(440, 0.2, 'sine', 0.15 * this.categoryVolumes.equipment);
  }

  playEquipmentBreak() {
    this.playNoise(0.3, 'bandpass', 400, 0.3 * this.categoryVolumes.equipment);
    this.playTone(150, 0.2, 'sawtooth', 0.25 * this.categoryVolumes.equipment);
  }

  // ==========================================
  // PET SOUNDS
  // ==========================================
  playPetBark() {
    this.playTone(400, 0.1, 'square', 0.25 * this.categoryVolumes.pet);
    setTimeout(() => this.playTone(350, 0.1, 'square', 0.2 * this.categoryVolumes.pet), 80);
  }

  playPetMeow() {
    this.playTone(800, 0.2, 'sine', 0.2 * this.categoryVolumes.pet);
    this.playTone(1000, 0.15, 'sine', 0.15 * this.categoryVolumes.pet);
  }

  playPetChirp() {
    for (let i = 0; i < 3; i++) {
      setTimeout(() => this.playTone(2000 + Math.random() * 500, 0.08, 'sine', 0.15 * this.categoryVolumes.pet), i * 60);
    }
  }

  playPetHappy() {
    const notes = [523, 659, 784, 659, 523];
    notes.forEach((freq, i) => {
      setTimeout(() => this.playTone(freq, 0.1, 'triangle', 0.2 * this.categoryVolumes.pet), i * 80);
    });
  }

  playPetSad() {
    this.playTone(300, 0.3, 'sine', 0.15 * this.categoryVolumes.pet);
    setTimeout(() => this.playTone(250, 0.3, 'sine', 0.12 * this.categoryVolumes.pet), 200);
  }

  playPetAttack() {
    this.playTone(500, 0.1, 'sawtooth', 0.25 * this.categoryVolumes.pet);
    this.playNoise(0.1, 'bandpass', 1000, 0.2 * this.categoryVolumes.pet);
  }

  playPetHurt() {
    this.playTone(600, 0.15, 'sine', 0.25 * this.categoryVolumes.pet);
    setTimeout(() => this.playTone(400, 0.15, 'sine', 0.2 * this.categoryVolumes.pet), 50);
  }

  playPetRoar() {
    this.playTone(200, 0.25, 'sawtooth', 0.3 * this.categoryVolumes.pet);
    this.playNoise(0.2, 'bandpass', 600, 0.25 * this.categoryVolumes.pet);
    setTimeout(() => this.playTone(150, 0.2, 'sawtooth', 0.25 * this.categoryVolumes.pet), 100);
  }

  playPetCapture() {
    const notes = [440, 550, 660, 880, 1100];
    notes.forEach((freq, i) => {
      setTimeout(() => {
        this.playTone(freq, 0.15, 'triangle', 0.25 * this.categoryVolumes.pet);
        this.playNoise(0.05, 'highpass', 2000, 0.1 * this.categoryVolumes.pet);
      }, i * 80);
    });
  }

  playPetLevelUp() {
    const notes = [523, 659, 784, 1047];
    notes.forEach((freq, i) => {
      setTimeout(() => this.playTone(freq, 0.2, 'triangle', 0.25 * this.categoryVolumes.pet), i * 100);
    });
  }

  playPetSummon() {
    this.playTone(300, 0.1, 'sine', 0.2 * this.categoryVolumes.pet);
    setTimeout(() => this.playTone(450, 0.1, 'sine', 0.22 * this.categoryVolumes.pet), 80);
    setTimeout(() => this.playTone(600, 0.15, 'sine', 0.25 * this.categoryVolumes.pet), 160);
  }

  playPetDismiss() {
    this.playTone(600, 0.1, 'sine', 0.2 * this.categoryVolumes.pet);
    setTimeout(() => this.playTone(450, 0.1, 'sine', 0.18 * this.categoryVolumes.pet), 80);
    setTimeout(() => this.playTone(300, 0.15, 'sine', 0.15 * this.categoryVolumes.pet), 160);
  }

  playPetFeed() {
    this.playTone(500, 0.08, 'sine', 0.15 * this.categoryVolumes.pet);
    this.playNoise(0.1, 'lowpass', 400, 0.1 * this.categoryVolumes.pet);
  }

  playPetPlay() {
    for (let i = 0; i < 4; i++) {
      setTimeout(() => this.playTone(600 + Math.random() * 400, 0.1, 'sine', 0.15 * this.categoryVolumes.pet), i * 80);
    }
  }

  // ==========================================
  // DIALOGUE SOUNDS
  // ==========================================
  playDialogueStart() {
    this.playTone(440, 0.2, 'sine', 0.2 * this.categoryVolumes.dialogue);
    setTimeout(() => this.playTone(550, 0.15, 'sine', 0.18 * this.categoryVolumes.dialogue), 100);
  }

  playDialogueEnd() {
    this.playTone(550, 0.15, 'sine', 0.2 * this.categoryVolumes.dialogue);
    setTimeout(() => this.playTone(440, 0.2, 'sine', 0.18 * this.categoryVolumes.dialogue), 100);
  }

  playDialogueChoice() {
    this.playTone(660, 0.1, 'sine', 0.18 * this.categoryVolumes.dialogue);
  }

  playTyping() {
    this.playTone(800 + Math.random() * 400, 0.03, 'square', 0.08 * this.categoryVolumes.dialogue);
  }

  // ==========================================
  // SYSTEM SOUNDS
  // ==========================================
  playSuccess() {
    this.playTone(523, 0.15, 'sine', 0.25 * this.categoryVolumes.system);
    setTimeout(() => this.playTone(659, 0.15, 'sine', 0.25 * this.categoryVolumes.system), 100);
    setTimeout(() => this.playTone(784, 0.25, 'sine', 0.25 * this.categoryVolumes.system), 200);
  }

  playError() {
    this.playTone(200, 0.3, 'sawtooth', 0.2 * this.categoryVolumes.system);
    setTimeout(() => this.playTone(150, 0.3, 'sawtooth', 0.2 * this.categoryVolumes.system), 150);
  }

  playWarning() {
    this.playTone(440, 0.2, 'square', 0.2 * this.categoryVolumes.system);
    setTimeout(() => this.playTone(330, 0.2, 'square', 0.18 * this.categoryVolumes.system), 150);
  }

  playInfo() {
    this.playTone(660, 0.1, 'sine', 0.18 * this.categoryVolumes.system);
  }

  playLevelUp() {
    const notes = [262, 330, 392, 523, 659, 784, 1047];
    notes.forEach((freq, i) => {
      setTimeout(() => this.playTone(freq, 0.3, 'triangle', 0.3 * this.categoryVolumes.system), i * 120);
    });
  }

  playAchievement() {
    const notes = [523, 659, 784, 1047, 784, 1047];
    notes.forEach((freq, i) => {
      setTimeout(() => this.playTone(freq, 0.2, 'sine', 0.25 * this.categoryVolumes.system), i * 100);
    });
  }

  playQuestComplete() {
    const notes = [523, 659, 784, 659, 784, 1047];
    notes.forEach((freq, i) => {
      setTimeout(() => this.playTone(freq, 0.2, 'triangle', 0.25 * this.categoryVolumes.system), i * 100);
    });
  }

  playQuestAccept() {
    this.playTone(440, 0.15, 'sine', 0.2 * this.categoryVolumes.system);
    setTimeout(() => this.playTone(550, 0.15, 'sine', 0.18 * this.categoryVolumes.system), 80);
  }

  playTeleport() {
    this.playTone(600, 0.1, 'sine', 0.2 * this.categoryVolumes.system);
    setTimeout(() => this.playTone(900, 0.1, 'sine', 0.22 * this.categoryVolumes.system), 80);
    setTimeout(() => this.playTone(1200, 0.15, 'sine', 0.18 * this.categoryVolumes.system), 160);
    this.playNoise(0.2, 'highpass', 1500, 0.15 * this.categoryVolumes.system);
  }

  playRevive() {
    const notes = [262, 330, 392, 523, 392, 330, 262];
    notes.forEach((freq, i) => {
      setTimeout(() => this.playTone(freq, 0.2, 'triangle', 0.25 * this.categoryVolumes.system), i * 120);
    });
  }

  playHeal() {
    this.playTone(523, 0.15, 'sine', 0.2 * this.categoryVolumes.system);
    setTimeout(() => this.playTone(659, 0.15, 'sine', 0.22 * this.categoryVolumes.system), 100);
    setTimeout(() => this.playTone(784, 0.2, 'sine', 0.2 * this.categoryVolumes.system), 200);
  }

  playGoldGain() {
    this.playTone(800, 0.05, 'triangle', 0.15 * this.categoryVolumes.system);
    setTimeout(() => this.playTone(1000, 0.05, 'triangle', 0.12 * this.categoryVolumes.system), 50);
  }

  playExpGain() {
    this.playTone(600, 0.08, 'sine', 0.12 * this.categoryVolumes.system);
  }

  playRareDrop() {
    const notes = [523, 659, 784, 1047, 1319];
    notes.forEach((freq, i) => {
      setTimeout(() => this.playTone(freq, 0.15, 'triangle', 0.25 * this.categoryVolumes.system), i * 80);
    });
  }

  playLegendaryDrop() {
    const notes = [523, 659, 784, 1047, 1319, 1568, 2093];
    notes.forEach((freq, i) => {
      setTimeout(() => {
        this.playTone(freq, 0.2, 'triangle', 0.3 * this.categoryVolumes.system);
        this.playNoise(0.05, 'highpass', 2000, 0.1 * this.categoryVolumes.system);
      }, i * 100);
    });
  }

  playTradeComplete() {
    this.playTone(440, 0.1, 'sine', 0.2 * this.categoryVolumes.system);
    setTimeout(() => this.playTone(550, 0.1, 'sine', 0.18 * this.categoryVolumes.system), 80);
    setTimeout(() => this.playTone(660, 0.15, 'sine', 0.2 * this.categoryVolumes.system), 160);
  }

  playFriendOnline() {
    this.playTone(880, 0.1, 'sine', 0.2 * this.categoryVolumes.system);
    setTimeout(() => this.playTone(1100, 0.15, 'sine', 0.18 * this.categoryVolumes.system), 100);
  }

  playFriendOffline() {
    this.playTone(660, 0.15, 'sine', 0.18 * this.categoryVolumes.system);
    setTimeout(() => this.playTone(440, 0.2, 'sine', 0.15 * this.categoryVolumes.system), 100);
  }

  playGuildInvite() {
    this.playTone(523, 0.1, 'sine', 0.2 * this.categoryVolumes.system);
    setTimeout(() => this.playTone(659, 0.1, 'sine', 0.22 * this.categoryVolumes.system), 80);
    setTimeout(() => this.playTone(784, 0.15, 'sine', 0.2 * this.categoryVolumes.system), 160);
  }

  playNewMessage() {
    this.playTone(1000, 0.08, 'sine', 0.18 * this.categoryVolumes.system);
  }

  // ==========================================
  // COMBAT SOUNDS
  // ==========================================
  playSwordSwing() {
    this.playNoise(0.15, 'highpass', 1500, 0.2 * this.categoryVolumes.combat);
    this.playTone(200, 0.1, 'sawtooth', 0.15 * this.categoryVolumes.combat);
  }

  playAxeChop() {
    this.playNoise(0.2, 'lowpass', 800, 0.25 * this.categoryVolumes.combat);
    this.playTone(100, 0.15, 'sawtooth', 0.2 * this.categoryVolumes.combat);
  }

  playBowShoot() {
    this.playTone(300, 0.05, 'sine', 0.15 * this.categoryVolumes.combat);
    this.playNoise(0.1, 'highpass', 2000, 0.12 * this.categoryVolumes.combat);
  }

  playArrowHit() {
    this.playNoise(0.1, 'bandpass', 600, 0.2 * this.categoryVolumes.combat);
    this.playTone(150, 0.1, 'sine', 0.15 * this.categoryVolumes.combat);
  }

  playPunch() {
    this.playNoise(0.1, 'lowpass', 400, 0.25 * this.categoryVolumes.combat);
    this.playTone(120, 0.08, 'sine', 0.2 * this.categoryVolumes.combat);
  }

  playKick() {
    this.playNoise(0.12, 'lowpass', 300, 0.28 * this.categoryVolumes.combat);
    this.playTone(100, 0.1, 'sine', 0.22 * this.categoryVolumes.combat);
  }

  playHitPhysical() {
    this.playNoise(0.15, 'bandpass', 500, 0.25 * this.categoryVolumes.combat);
    this.playTone(150, 0.1, 'sawtooth', 0.2 * this.categoryVolumes.combat);
  }

  playHitMagic() {
    this.playTone(400, 0.1, 'sine', 0.2 * this.categoryVolumes.combat);
    this.playTone(600, 0.1, 'sine', 0.18 * this.categoryVolumes.combat);
    this.playNoise(0.1, 'highpass', 1000, 0.15 * this.categoryVolumes.combat);
  }

  playBlockImpact() {
    this.playTone(300, 0.1, 'square', 0.25 * this.categoryVolumes.combat);
    this.playNoise(0.1, 'lowpass', 600, 0.2 * this.categoryVolumes.combat);
  }

  playParry() {
    this.playTone(600, 0.08, 'sine', 0.2 * this.categoryVolumes.combat);
    this.playTone(800, 0.08, 'sine', 0.18 * this.categoryVolumes.combat);
  }

  playCriticalHit() {
    this.playTone(200, 0.1, 'sawtooth', 0.3 * this.categoryVolumes.combat);
    this.playNoise(0.15, 'bandpass', 800, 0.25 * this.categoryVolumes.combat);
    setTimeout(() => {
      this.playTone(400, 0.15, 'sine', 0.25 * this.categoryVolumes.combat);
      this.playTone(600, 0.15, 'sine', 0.22 * this.categoryVolumes.combat);
    }, 50);
  }

  playDeath() {
    this.playTone(200, 0.2, 'sawtooth', 0.3 * this.categoryVolumes.combat);
    setTimeout(() => this.playTone(150, 0.25, 'sawtooth', 0.25 * this.categoryVolumes.combat), 100);
    setTimeout(() => this.playTone(100, 0.3, 'sawtooth', 0.2 * this.categoryVolumes.combat), 200);
    setTimeout(() => this.playTone(60, 0.4, 'sawtooth', 0.15 * this.categoryVolumes.combat), 300);
  }

  playDefeat() {
    const notes = [392, 349, 330, 262];
    notes.forEach((freq, i) => {
      setTimeout(() => this.playTone(freq, 0.4, 'sine', 0.25 * this.categoryVolumes.combat), i * 200);
    });
  }

  playBossBattle() {
    for (let i = 0; i < 6; i++) {
      setTimeout(() => {
        this.playTone(100 + i * 30, 0.2, 'sawtooth', 0.3 * this.categoryVolumes.combat);
        this.playNoise(0.15, 'bandpass', 500 + i * 100, 0.2 * this.categoryVolumes.combat);
      }, i * 150);
    }
  }

  playBossDeath() {
    for (let i = 0; i < 8; i++) {
      setTimeout(() => {
        this.playTone(200 - i * 20, 0.2, 'sawtooth', 0.3 * this.categoryVolumes.combat);
        this.playNoise(0.2, 'bandpass', 800 - i * 50, 0.25 * this.categoryVolumes.combat);
      }, i * 200);
    }
    setTimeout(() => {
      this.playTone(523, 0.3, 'triangle', 0.3 * this.categoryVolumes.combat);
      this.playTone(659, 0.3, 'triangle', 0.28 * this.categoryVolumes.combat);
      this.playTone(784, 0.4, 'triangle', 0.25 * this.categoryVolumes.combat);
    }, 1600);
  }

  playComboHit() {
    this.playTone(300, 0.08, 'sawtooth', 0.2 * this.categoryVolumes.combat);
    setTimeout(() => this.playTone(400, 0.08, 'sawtooth', 0.22 * this.categoryVolumes.combat), 50);
  }

  playSkillReady() {
    this.playTone(880, 0.1, 'sine', 0.2 * this.categoryVolumes.combat);
    setTimeout(() => this.playTone(1100, 0.15, 'sine', 0.25 * this.categoryVolumes.combat), 80);
  }

  playSkillCooldown() {
    this.playTone(400, 0.1, 'sine', 0.15 * this.categoryVolumes.combat);
    setTimeout(() => this.playTone(300, 0.1, 'sine', 0.12 * this.categoryVolumes.combat), 80);
  }

  playDodgeSuccess() {
    this.playNoise(0.1, 'highpass', 2000, 0.15 * this.categoryVolumes.combat);
    this.playTone(600, 0.08, 'sine', 0.12 * this.categoryVolumes.combat);
  }

  playBlockSuccess() {
    this.playTone(250, 0.1, 'square', 0.2 * this.categoryVolumes.combat);
    this.playNoise(0.1, 'lowpass', 500, 0.15 * this.categoryVolumes.combat);
  }

  playCounterAttack() {
    this.playTone(400, 0.1, 'sawtooth', 0.25 * this.categoryVolumes.combat);
    this.playNoise(0.1, 'bandpass', 1000, 0.2 * this.categoryVolumes.combat);
  }

  // ==========================================
  // MAGIC SOUNDS
  // ==========================================
  playMagicFire() {
    this.playNoise(0.3, 'lowpass', 1000, 0.25 * this.categoryVolumes.magic);
    this.playTone(200, 0.2, 'sawtooth', 0.2 * this.categoryVolumes.magic);
  }

  playMagicWater() {
    this.playNoise(0.25, 'lowpass', 800, 0.2 * this.categoryVolumes.magic);
    this.playTone(400, 0.2, 'sine', 0.18 * this.categoryVolumes.magic);
  }

  playMagicEarth() {
    this.playNoise(0.3, 'lowpass', 300, 0.3 * this.categoryVolumes.magic);
    this.playTone(100, 0.2, 'sawtooth', 0.25 * this.categoryVolumes.magic);
  }

  playMagicWind() {
    this.playNoise(0.3, 'highpass', 1500, 0.25 * this.categoryVolumes.magic);
    this.playTone(800, 0.2, 'sine', 0.18 * this.categoryVolumes.magic);
  }

  playMagicLight() {
    this.playTone(800, 0.2, 'sine', 0.25 * this.categoryVolumes.magic);
    this.playTone(1000, 0.15, 'sine', 0.22 * this.categoryVolumes.magic);
    this.playTone(1200, 0.1, 'sine', 0.2 * this.categoryVolumes.magic);
  }

  playMagicShadow() {
    this.playNoise(0.3, 'lowpass', 200, 0.25 * this.categoryVolumes.magic);
    this.playTone(100, 0.3, 'sawtooth', 0.2 * this.categoryVolumes.magic);
  }

  playMagicCast() {
    this.playTone(300, 0.1, 'sine', 0.15 * this.categoryVolumes.magic);
    setTimeout(() => this.playTone(450, 0.1, 'sine', 0.18 * this.categoryVolumes.magic), 100);
    setTimeout(() => this.playTone(600, 0.15, 'sine', 0.2 * this.categoryVolumes.magic), 200);
  }

  playMagicCharge() {
    for (let i = 0; i < 10; i++) {
      setTimeout(() => {
        this.playTone(200 + i * 50, 0.1, 'sine', 0.1 * this.categoryVolumes.magic);
      }, i * 50);
    }
  }

  playMagicExplosion() {
    this.playNoise(0.3, 'bandpass', 500, 0.35 * this.categoryVolumes.magic);
    this.playTone(150, 0.2, 'sawtooth', 0.3 * this.categoryVolumes.magic);
  }

  playMagicHeal() {
    this.playTone(523, 0.2, 'sine', 0.2 * this.categoryVolumes.magic);
    setTimeout(() => this.playTone(659, 0.2, 'sine', 0.18 * this.categoryVolumes.magic), 100);
    setTimeout(() => this.playTone(784, 0.25, 'sine', 0.15 * this.categoryVolumes.magic), 200);
  }

  playMagicBuff() {
    this.playTone(440, 0.15, 'triangle', 0.2 * this.categoryVolumes.magic);
    setTimeout(() => this.playTone(550, 0.15, 'triangle', 0.18 * this.categoryVolumes.magic), 80);
    setTimeout(() => this.playTone(660, 0.2, 'triangle', 0.15 * this.categoryVolumes.magic), 160);
  }

  playSkillSound(element: string, type: string) {
    const elementMap: Record<string, () => void> = {
      fire: () => this.playMagicFire(),
      water: () => this.playMagicWater(),
      wind: () => this.playMagicWind(),
      earth: () => this.playMagicEarth(),
      light: () => this.playMagicLight(),
      shadow: () => this.playMagicShadow(),
      physical: () => this.playSwordSwing()
    };
    
    const typeMap: Record<string, () => void> = {
      aoe: () => this.playMagicExplosion(),
      heal: () => this.playMagicHeal(),
      buff: () => this.playMagicBuff()
    };
    
    (elementMap[element] || elementMap.physical)();
    if (typeMap[type]) {
      setTimeout(typeMap[type], 100);
    }
  }

  playHitSound() {
    this.playHitPhysical();
  }

  // ==========================================
  // AMBIENT SOUNDS
  // ==========================================
  startAmbient() {
    if (!this.isInitialized || !this.audioContext) return;
    
    this.stopAmbient();
    
    // Wind
    const windBuffer = this.createWindBuffer();
    if (windBuffer) {
      const windSource = this.audioContext.createBufferSource();
      const windFilter = this.audioContext.createBiquadFilter();
      const windGain = this.audioContext.createGain();
      const windLfo = this.audioContext.createOscillator();
      const windLfoGain = this.audioContext.createGain();
      
      windSource.buffer = windBuffer;
      windSource.loop = true;
      
      windFilter.type = 'lowpass';
      windFilter.frequency.value = 300;
      
      windGain.gain.value = 0.03 * this.categoryVolumes.ambient;
      
      windLfo.type = 'sine';
      windLfo.frequency.value = 0.1;
      windLfoGain.gain.value = 100;
      
      windLfo.connect(windLfoGain);
      windLfoGain.connect(windFilter.frequency);
      
      windSource.connect(windFilter);
      windFilter.connect(windGain);
      windGain.connect(this.ambientGain!);
      
      windSource.start();
      windLfo.start();
      
      this.ambientSources.push(windSource, windLfo);
    }
    
    // Low drone
    const drone1 = this.audioContext.createOscillator();
    const drone2 = this.audioContext.createOscillator();
    const droneGain = this.audioContext.createGain();
    
    drone1.type = 'sine';
    drone1.frequency.value = 60;
    drone2.type = 'sine';
    drone2.frequency.value = 90;
    droneGain.gain.value = 0.02 * this.categoryVolumes.ambient;
    
    drone1.connect(droneGain);
    drone2.connect(droneGain);
    droneGain.connect(this.ambientGain!);
    
    drone1.start();
    drone2.start();
    
    this.ambientSources.push(drone1, drone2);
  }

  stopAmbient() {
    this.ambientSources.forEach(node => {
      if (node instanceof AudioBufferSourceNode || node instanceof OscillatorNode) {
        node.stop();
      }
    });
    this.ambientSources = [];
  }

  // ==========================================
  // MUSIC
  // ==========================================
  startMusic(type: SoundType = 'music_village') {
    if (!this.isInitialized || !this.audioContext) return;
    
    if (this.currentMusic === type) return;
    
    this.stopMusic();
    this.currentMusic = type;
    
    const musicBuffer = this.createMusicBuffer(type);
    if (musicBuffer) {
      this.musicSource = this.audioContext.createBufferSource();
      this.musicSource.buffer = musicBuffer;
      this.musicSource.loop = true;
      this.musicSource.connect(this.musicGain!);
      this.musicSource.start();
    }
  }

  stopMusic() {
    if (this.musicSource) {
      this.musicSource.stop();
      this.musicSource = null;
    }
    this.currentMusic = null;
  }

  // ==========================================
  // GENERIC PLAY METHODS
  // ==========================================
  play(soundType: SoundType) {
    const soundMap: Record<SoundType, () => void> = {
      // UI
      button_click: () => this.playButtonClick(),
      menu_open: () => this.playMenuOpen(),
      menu_close: () => this.playMenuClose(),
      tab_switch: () => this.playTabSwitch(),
      notification: () => this.playNotification(),
      // Character
      character_jump: () => this.playCharacterJump(),
      character_land: () => this.playCharacterLand(),
      character_dash: () => this.playCharacterDash(),
      character_breath: () => {},
      character_grunt: () => {},
      character_hurt: () => this.playCharacterHurt(),
      character_dodge: () => this.playCharacterDodge(),
      character_block: () => this.playCharacterBlock(),
      character_victory: () => this.playCharacterVictory(),
      // NPC
      npc_greet: () => this.playNPCGreet(),
      npc_talk: () => this.playNPCTalk(),
      npc_laugh: () => this.playNPCLaugh(),
      npc_sad: () => this.playNPCSad(),
      npc_angry: () => this.playNPCAngry(),
      npc_surprised: () => this.playNPCSurprised(),
      // Monster
      monster_growl: () => this.playMonsterGrowl(),
      monster_roar: () => this.playMonsterRoar(),
      monster_hiss: () => this.playMonsterHiss(),
      monster_screech: () => this.playMonsterScreech(),
      monster_hurt: () => this.playMonsterHurt(),
      monster_death: () => this.playMonsterDeath(),
      monster_attack: () => this.playMonsterAttack(),
      monster_move: () => {},
      // Item
      item_pickup: () => this.playItemPickup(),
      item_drop: () => this.playItemDrop(),
      item_use: () => this.playItemUse(),
      item_consume: () => this.playItemConsume(),
      item_stack: () => this.playItemStack(),
      // Equipment
      equipment_equip: () => this.playEquipmentEquip(),
      equipment_unequip: () => this.playEquipmentUnequip(),
      equipment_enhance: () => this.playEquipmentEnhance(),
      equipment_repair: () => this.playEquipmentRepair(),
      equipment_break: () => this.playEquipmentBreak(),
      // Pet
      pet_bark: () => this.playPetBark(),
      pet_meow: () => this.playPetMeow(),
      pet_chirp: () => this.playPetChirp(),
      pet_happy: () => this.playPetHappy(),
      pet_sad: () => this.playPetSad(),
      pet_attack: () => this.playPetAttack(),
      pet_hurt: () => this.playPetHurt(),
      pet_roar: () => {},
      pet_capture: () => {},
      // Dialogue
      dialogue_start: () => this.playDialogueStart(),
      dialogue_end: () => this.playDialogueEnd(),
      dialogue_choice: () => this.playDialogueChoice(),
      typing: () => this.playTyping(),
      // System
      success: () => this.playSuccess(),
      error: () => this.playError(),
      warning: () => this.playWarning(),
      info: () => this.playInfo(),
      level_up: () => this.playLevelUp(),
      achievement: () => this.playAchievement(),
      quest_complete: () => this.playQuestComplete(),
      quest_accept: () => this.playQuestAccept(),
      // Combat
      sword_swing: () => this.playSwordSwing(),
      axe_chop: () => this.playAxeChop(),
      bow_shoot: () => this.playBowShoot(),
      arrow_hit: () => this.playArrowHit(),
      punch: () => this.playPunch(),
      kick: () => this.playKick(),
      hit_physical: () => this.playHitPhysical(),
      hit_magic: () => this.playHitMagic(),
      block_impact: () => this.playBlockImpact(),
      parry: () => this.playParry(),
      critical_hit: () => this.playCriticalHit(),
      death: () => this.playDeath(),
      defeat: () => this.playDefeat(),
      boss_battle: () => {},
      // Magic
      magic_fire: () => this.playMagicFire(),
      magic_water: () => this.playMagicWater(),
      magic_earth: () => this.playMagicEarth(),
      magic_wind: () => this.playMagicWind(),
      magic_light: () => this.playMagicLight(),
      magic_shadow: () => this.playMagicShadow(),
      magic_cast: () => this.playMagicCast(),
      magic_charge: () => this.playMagicCharge(),
      magic_explosion: () => this.playMagicExplosion(),
      magic_heal: () => this.playMagicHeal(),
      magic_buff: () => this.playMagicBuff(),
      // Ambient and Music (handled separately)
      ambient_wind: () => {},
      ambient_rain: () => {},
      ambient_thunder: () => {},
      ambient_birds: () => {},
      ambient_crickets: () => {},
      ambient_water: () => {},
      music_village: () => {},
      music_combat: () => {},
      music_boss: () => {},
      music_exploration: () => {},
      music_triumph: () => {},
      music_sad: () => {}
    };
    
    if (soundMap[soundType]) {
      soundMap[soundType]();
    }
  }

  // ==========================================
  // HELPER METHODS
  // ==========================================
  private playTone(frequency: number, duration: number, type: OscillatorType = 'sine', volume: number = 0.3) {
    if (!this.audioContext || !this.sfxGain) return;

    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, this.audioContext.currentTime);

    gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
    gainNode.gain.linearRampToValueAtTime(volume, this.audioContext.currentTime + 0.01);
    gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + duration);

    oscillator.connect(gainNode);
    gainNode.connect(this.sfxGain);

    oscillator.start(this.audioContext.currentTime);
    oscillator.stop(this.audioContext.currentTime + duration);
  }

  private playNoise(duration: number, filterType: BiquadFilterType, filterFreq: number, volume: number = 0.3) {
    if (!this.audioContext || !this.sfxGain) return;

    const bufferSize = this.audioContext.sampleRate * duration;
    const buffer = this.audioContext.createBuffer(1, bufferSize, this.audioContext.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.3));
    }

    const source = this.audioContext.createBufferSource();
    const filter = this.audioContext.createBiquadFilter();
    const gain = this.audioContext.createGain();

    source.buffer = buffer;
    filter.type = filterType;
    filter.frequency.value = filterFreq;
    gain.gain.value = volume;

    source.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);

    source.start();
  }

  private createWindBuffer(): AudioBuffer | null {
    if (!this.audioContext) return null;
    
    const sampleRate = this.audioContext.sampleRate;
    const duration = 2;
    const bufferSize = sampleRate * duration;
    const buffer = this.audioContext.createBuffer(1, bufferSize, sampleRate);
    const data = buffer.getChannelData(0);
    
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() - 0.5) * 0.5;
    }
    
    return buffer;
  }

  private createMusicBuffer(type: SoundType): AudioBuffer | null {
    if (!this.audioContext) return null;
    
    const sampleRate = this.audioContext.sampleRate;
    let duration = 10;
    let baseFreq = 220;
    let pattern = 'village';
    
    switch (type) {
      case 'music_combat':
        baseFreq = 180;
        pattern = 'combat';
        break;
      case 'music_boss':
        baseFreq = 150;
        pattern = 'boss';
        duration = 15;
        break;
      case 'music_exploration':
        baseFreq = 260;
        pattern = 'exploration';
        break;
      case 'music_triumph':
        baseFreq = 300;
        pattern = 'triumph';
        duration = 8;
        break;
      case 'music_sad':
        baseFreq = 170;
        pattern = 'sad';
        break;
      default:
        baseFreq = 220;
        pattern = 'village';
    }
    
    const frameCount = sampleRate * duration;
    const buffer = this.audioContext.createBuffer(2, frameCount, sampleRate);
    const leftChannel = buffer.getChannelData(0);
    const rightChannel = buffer.getChannelData(1);
    
    for (let i = 0; i < frameCount; i++) {
      const time = i / sampleRate;
      let sample = 0;
      
      switch (pattern) {
        case 'village':
          sample = this.generateVillageMusic(time, baseFreq);
          break;
        case 'combat':
          sample = this.generateCombatMusic(time, baseFreq);
          break;
        case 'boss':
          sample = this.generateBossMusic(time, baseFreq);
          break;
        case 'exploration':
          sample = this.generateExplorationMusic(time, baseFreq);
          break;
        case 'triumph':
          sample = this.generateTriumphMusic(time, baseFreq);
          break;
        case 'sad':
          sample = this.generateSadMusic(time, baseFreq);
          break;
      }
      
      leftChannel[i] = sample * 0.3;
      rightChannel[i] = sample * 0.3;
    }
    
    return buffer;
  }

  private generateVillageMusic(time: number, baseFreq: number): number {
    const melody = Math.sin(2 * Math.PI * baseFreq * Math.pow(2, Math.floor(time * 1.5) % 5 / 12) * time) * 0.3;
    const bass = Math.sin(2 * Math.PI * baseFreq * 0.5 * Math.pow(2, Math.floor(time * 0.75) % 3 / 12) * time) * 0.4;
    const arpeggio = Math.sin(2 * Math.PI * baseFreq * Math.pow(2, Math.floor(time * 3) % 3 / 12) * time) * 0.15;
    return melody + bass + arpeggio;
  }

  private generateCombatMusic(time: number, baseFreq: number): number {
    const drum = (Math.floor(time * 4) % 4 === 0) ? 0.3 : (Math.floor(time * 4) % 2 === 0) ? 0.15 : 0;
    const bass = Math.sin(2 * Math.PI * baseFreq * time) * 0.25 * (Math.floor(time * 2) % 2);
    const melody = Math.sin(2 * Math.PI * baseFreq * 1.5 * Math.pow(2, Math.floor(time * 2) % 4 / 12) * time) * 0.2;
    return drum + bass + melody;
  }

  private generateBossMusic(time: number, baseFreq: number): number {
    const drum = (Math.floor(time * 3) % 3 === 0) ? 0.35 : 0;
    const bass = Math.sin(2 * Math.PI * baseFreq * 0.666 * time) * 0.3;
    const tense = Math.sin(2 * Math.PI * baseFreq * 2 * (1 + 0.1 * Math.sin(time * 0.5)) * time) * 0.15;
    return drum + bass + tense;
  }

  private generateExplorationMusic(time: number, baseFreq: number): number {
    const melody = Math.sin(2 * Math.PI * baseFreq * Math.pow(2, Math.floor(time * 0.8) % 6 / 12) * time) * 0.25;
    const pad = Math.sin(2 * Math.PI * baseFreq * 0.5 * time) * 0.2;
    const sparkle = Math.sin(2 * Math.PI * baseFreq * 3 * time) * 0.05 * (Math.random() > 0.95 ? 1 : 0);
    return melody + pad + sparkle;
  }

  private generateTriumphMusic(time: number, baseFreq: number): number {
    const notes = [1, 1.25, 1.5, 2, 1.5, 1.25, 1, 1.5, 2, 2.5];
    const noteIndex = Math.floor(time * 1.5) % notes.length;
    const melody = Math.sin(2 * Math.PI * baseFreq * notes[noteIndex] * time) * 0.3;
    const fanfare = Math.sin(2 * Math.PI * baseFreq * notes[noteIndex] * 2 * time) * 0.2;
    return melody + fanfare;
  }

  private generateSadMusic(time: number, baseFreq: number): number {
    const melody = Math.sin(2 * Math.PI * baseFreq * Math.pow(2, -Math.floor(time * 0.6) % 4 / 12) * time) * 0.25;
    const slowBass = Math.sin(2 * Math.PI * baseFreq * 0.333 * time) * 0.3;
    return melody + slowBass;
  }

  destroy() {
    this.stopMusic();
    this.stopAmbient();
    if (this.audioContext) {
      this.audioContext.close();
    }
  }
}

export const audioManager = new AudioManager();
