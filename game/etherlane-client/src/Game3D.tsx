import { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { useAudioManager } from './lib/audio';
import { WuxiaEffects, CharacterAnimator } from './lib/effects';

type TimeOfDay = 'dawn' | 'day' | 'dusk' | 'night';
type PetType = 'phoenix' | 'dragon' | 'crane' | 'fox';

export function Game3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const audioManager = useAudioManager();
  const ambientStartedRef = useRef(false);
  const [animationState, setAnimationState] = useState<'idle' | 'walking' | 'attacking' | 'flying' | 'jumping'>('idle');
  const [characterType, setCharacterType] = useState<'daoist' | 'swordsman' | 'mage' | 'warrior'>('daoist');
  const [weather, setWeather] = useState<'clear' | 'rain' | 'snow' | 'fog' | 'wind'>('clear');
  const [showControls, setShowControls] = useState(true);
  const [timeOfDay, setTimeOfDay] = useState<TimeOfDay>('night');
  const [petType, setPetType] = useState<PetType>('phoenix');
  const [showPet, setShowPet] = useState(true);
  const effectsRef = useRef<WuxiaEffects | null>(null);
  const animatorRef = useRef<CharacterAnimator | null>(null);
  const currentWeatherGroupRef = useRef<THREE.Group | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const characterGroupRef = useRef<THREE.Group | null>(null);
  const keysPressed = useRef<Set<string>>(new Set());
  const isAttackingRef = useRef(false);
  const isFlyingRef = useRef(false);
  const isJumpingRef = useRef(false);
  const jumpVelocityRef = useRef(0);
  const petGroupRef = useRef<THREE.Group | null>(null);
  const directionalLightRef = useRef<THREE.DirectionalLight | null>(null);
  const ambientLightRef = useRef<THREE.AmbientLight | null>(null);
  const sceneBackgroundRef = useRef<THREE.Color | null>(null);

  const timeOfDayColors = {
    dawn: { background: 0x2a1a3a, ambient: 0x8866aa, directional: 0xffaa88, intensity: 0.7 },
    day: { background: 0x87ceeb, ambient: 0xffffff, directional: 0xffffee, intensity: 1.2 },
    dusk: { background: 0x4a2a3a, ambient: 0xaa6688, directional: 0xff6644, intensity: 0.8 },
    night: { background: 0x1a0a2e, ambient: 0x6060aa, directional: 0xffe0b0, intensity: 0.5 }
  };

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    const target = e.target as HTMLElement | null;
    if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
    
    const key = e.key.toLowerCase();
    keysPressed.current.add(key);
    
    if (key === 'w' || key === 'a' || key === 's' || key === 'd') {
      if (!isFlyingRef.current && !isAttackingRef.current && !isJumpingRef.current) {
        setAnimationState('walking');
      }
    }
    if (e.key === ' ' && !isAttackingRef.current && !isJumpingRef.current) {
      e.preventDefault();
      isFlyingRef.current = true;
      setAnimationState('flying');
    }
    if (key === 'j' && !isFlyingRef.current && !isJumpingRef.current) {
      isAttackingRef.current = true;
      setAnimationState('attacking');
      setTimeout(() => {
        isAttackingRef.current = false;
        if (keysPressed.current.size === 0) {
          setAnimationState('idle');
        } else if (keysPressed.current.has('w') || keysPressed.current.has('a') || 
                   keysPressed.current.has('s') || keysPressed.current.has('d')) {
          setAnimationState('walking');
        }
      }, 600);
    }
    if (key === 'k' && !isFlyingRef.current && !isAttackingRef.current && !isJumpingRef.current) {
      isJumpingRef.current = true;
      jumpVelocityRef.current = 0.25;
      setAnimationState('jumping');
    }
    if (key === 'h') {
      setShowControls(prev => !prev);
    }
    if (key === 'p') {
      setShowPet(prev => !prev);
    }
  }, []);

  const handleKeyUp = useCallback((e: KeyboardEvent) => {
    const key = e.key.toLowerCase();
    keysPressed.current.delete(key);
    
    if (key === ' ') {
      isFlyingRef.current = false;
    }
    
    if (keysPressed.current.size === 0 && !isAttackingRef.current && !isFlyingRef.current && !isJumpingRef.current) {
      setAnimationState('idle');
    } else if ((key === 'w' || key === 'a' || key === 's' || key === 'd') && 
             !isAttackingRef.current && !isFlyingRef.current && !isJumpingRef.current) {
      if (keysPressed.current.has('w') || keysPressed.current.has('a') || 
          keysPressed.current.has('s') || keysPressed.current.has('d')) {
        setAnimationState('walking');
      } else {
        setAnimationState('idle');
      }
    }
  }, []);

  useEffect(() => {
    if (!containerRef.current) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x1a0a2e);
    scene.fog = new THREE.FogExp2(0x1a0a2e, 0.015);
    sceneBackgroundRef.current = scene.background as THREE.Color;

    const camera = new THREE.PerspectiveCamera(75, containerRef.current.clientWidth / containerRef.current.clientHeight, 0.1, 1000);
    camera.position.set(0, 8, 15);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.3;
    containerRef.current.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.maxPolarAngle = Math.PI / 2.1;
    controls.minDistance = 5;
    controls.maxDistance = 40;

    const ambientLight = new THREE.AmbientLight(0x6060aa, 0.5);
    scene.add(ambientLight);
    ambientLightRef.current = ambientLight;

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
    directionalLightRef.current = directionalLight;

    const moonLight = new THREE.DirectionalLight(0xaaaaff, 0.4);
    moonLight.position.set(-15, 20, -15);
    scene.add(moonLight);

    sceneRef.current = scene;
    const effects = new WuxiaEffects(scene);
    effectsRef.current = effects;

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

    const leftArm = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.16, 0.75, 8, 16),
      bodyMaterial
    );
    leftArm.position.set(-0.65, 1.5, 0);
    leftArm.rotation.z = Math.PI / 6;
    leftArm.castShadow = true;
    characterGroup.add(leftArm);

    const rightArm = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.16, 0.75, 8, 16),
      bodyMaterial
    );
    rightArm.position.set(0.65, 1.5, 0);
    rightArm.rotation.z = -Math.PI / 6;
    rightArm.castShadow = true;
    characterGroup.add(rightArm);

    const leftLeg = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.2, 0.85, 8, 16),
      new THREE.MeshStandardMaterial({ color: 0x2a1a3a, metalness: 0.0, roughness: 0.8 })
    );
    leftLeg.position.set(-0.22, 0.3, 0);
    leftLeg.castShadow = true;
    characterGroup.add(leftLeg);

    const rightLeg = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.2, 0.85, 8, 16),
      new THREE.MeshStandardMaterial({ color: 0x2a1a3a, metalness: 0.0, roughness: 0.8 })
    );
    rightLeg.position.set(0.22, 0.3, 0);
    rightLeg.castShadow = true;
    characterGroup.add(rightLeg);

    const sword = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 2.5, 0.08),
      new THREE.MeshStandardMaterial({
        color: 0x00ffff,
        metalness: 0.9,
        roughness: 0.1,
        emissive: 0x004444,
        emissiveIntensity: 0.5
      })
    );
    sword.position.set(0.8, 1.8, 0.3);
    sword.rotation.z = -Math.PI / 4;
    sword.castShadow = true;
    characterGroup.add(sword);

    scene.add(characterGroup);
    characterGroupRef.current = characterGroup;

    const petGroup = effects.createPet(new THREE.Vector3(2, 1.5, 0), petType);
    petGroupRef.current = petGroup;

    const animator = new CharacterAnimator(
      characterGroup,
      leftArm,
      rightArm,
      leftLeg,
      rightLeg,
      body,
      head,
      characterType
    );
    animatorRef.current = animator;

    for (let i = 0; i < 20; i++) {
      const angle = (i / 20) * Math.PI * 2;
      const radius = 10 + Math.random() * 20;
      const treeGroup = new THREE.Group();
      
      const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.2, 0.35, 3, 8),
        new THREE.MeshStandardMaterial({ color: 0x4a2f15, roughness: 0.95 })
      );
      trunk.position.y = 1.5;
      trunk.castShadow = true;
      treeGroup.add(trunk);

      const foliage = new THREE.Mesh(
        new THREE.ConeGeometry(1.0, 1.5, 8),
        new THREE.MeshStandardMaterial({ color: 0x1a5a1a, roughness: 0.85 })
      );
      foliage.position.y = 3.0;
      foliage.castShadow = true;
      treeGroup.add(foliage);
      
      treeGroup.position.set(
        Math.cos(angle) * radius,
        0,
        Math.sin(angle) * radius
      );
      scene.add(treeGroup);
    }

    effects.createFairyClouds();
    effects.createCelestialLight(new THREE.Vector3(0, 0, 0));

    const starGeometry = new THREE.BufferGeometry();
    const starCount = 1000;
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);

    for (let i = 0; i < starCount * 3; i += 3) {
      const radius = 60 + Math.random() * 100;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI * 0.5;
      starPositions[i] = radius * Math.sin(phi) * Math.cos(theta);
      starPositions[i + 1] = radius * Math.cos(phi) + 30;
      starPositions[i + 2] = radius * Math.sin(phi) * Math.sin(theta);
      starColors[i] = 1;
      starColors[i + 1] = 1;
      starColors[i + 2] = 1;
    }
    starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    starGeometry.setAttribute('color', new THREE.BufferAttribute(starColors, 3));
    const stars = new THREE.Points(starGeometry, new THREE.PointsMaterial({
      size: 0.2,
      vertexColors: true,
      transparent: true,
      opacity: 0.8
    }));
    scene.add(stars);

    if (!ambientStartedRef.current) {
      try {
        audioManager.playAmbient();
        ambientStartedRef.current = true;
      } catch (e) {
        console.log('Ambient audio will start on user interaction');
      }
    }

    function switchWeather(newWeather: 'clear' | 'rain' | 'snow' | 'fog' | 'wind') {
      if (currentWeatherGroupRef.current) {
        scene.remove(currentWeatherGroupRef.current);
      }
      
      if (newWeather === 'rain') {
        currentWeatherGroupRef.current = effects.createRain();
      } else if (newWeather === 'snow') {
        currentWeatherGroupRef.current = effects.createSnow();
      } else if (newWeather === 'fog') {
        currentWeatherGroupRef.current = effects.createFog();
      } else if (newWeather === 'wind') {
        currentWeatherGroupRef.current = effects.createWind();
      }
    }
    
    switchWeather(weather);

    let time = 0;
    let lastEffectTime = 0;
    let dayNightCycleTime = 0;
    
    function animate() {
      requestAnimationFrame(animate);
      controls.update();
      time += 0.016;
      dayNightCycleTime += 0.016;
      
      stars.rotation.y += 0.0001;

      const currentAnimationState = animationState;
      
      if (characterGroupRef.current) {
        if (currentAnimationState === 'walking' || currentAnimationState === 'flying') {
          const speed = currentAnimationState === 'flying' ? 0.15 : 0.08;
          const direction = new THREE.Vector3();
          
          if (keysPressed.current.has('w')) direction.z -= speed;
          if (keysPressed.current.has('s')) direction.z += speed;
          if (keysPressed.current.has('a')) direction.x -= speed;
          if (keysPressed.current.has('d')) direction.x += speed;
          
          if (direction.length() > 0) {
            characterGroupRef.current.position.add(direction);
            characterGroupRef.current.rotation.y = Math.atan2(direction.x, direction.z);
          }
        }

        if (isJumpingRef.current && characterGroupRef.current) {
          jumpVelocityRef.current -= 0.012;
          characterGroupRef.current.position.y += jumpVelocityRef.current;
          
          if (characterGroupRef.current.position.y <= 0) {
            characterGroupRef.current.position.y = 0;
            isJumpingRef.current = false;
            jumpVelocityRef.current = 0;
            
            if (keysPressed.current.size === 0) {
              setAnimationState('idle');
            } else if (keysPressed.current.has('w') || keysPressed.current.has('a') || 
                       keysPressed.current.has('s') || keysPressed.current.has('d')) {
              setAnimationState('walking');
            }
          }
        }
      }

      if (petGroupRef.current && characterGroupRef.current && showPet) {
        const petTargetPos = characterGroupRef.current.position.clone();
        petTargetPos.x += 2;
        petTargetPos.y += 1.5;
        petTargetPos.z += 1;
        
        petGroupRef.current.position.lerp(petTargetPos, 0.02);
        petGroupRef.current.visible = true;
      } else if (petGroupRef.current) {
        petGroupRef.current.visible = false;
      }
      
      animator.update(0.016, time);
      
      effects.update(0.016);
      
      if (time - lastEffectTime > 3) {
        const effectChoice = Math.random();
        if (effectChoice < 0.33) {
          effects.createSwordSlash(
            new THREE.Vector3(2, 1.5, 0),
            new THREE.Vector3(1, 0, 0),
            0x00ffff
          );
        } else if (effectChoice < 0.66) {
          effects.createDragonSwordEnergy(
            new THREE.Vector3(0, 2, 0),
            new THREE.Vector3(0, 0, -1),
            0xff6600
          );
        }
        lastEffectTime = time;
      }

      moonLight.intensity = 0.3 + Math.sin(time * 0.5) * 0.1;
      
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
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      effects.clear();
      containerRef.current?.removeChild(renderer.domElement);
      renderer.dispose();
    };
  }, [audioManager, weather, handleKeyDown, handleKeyUp, petType, showPet]);

  useEffect(() => {
    if (effectsRef.current) {
      if (currentWeatherGroupRef.current) {
        effectsRef.current.scene.remove(currentWeatherGroupRef.current);
      }
      
      if (weather === 'rain') {
        currentWeatherGroupRef.current = effectsRef.current.createRain();
      } else if (weather === 'snow') {
        currentWeatherGroupRef.current = effectsRef.current.createSnow();
      } else if (weather === 'fog') {
        currentWeatherGroupRef.current = effectsRef.current.createFog();
      } else if (weather === 'wind') {
        currentWeatherGroupRef.current = effectsRef.current.createWind();
      }
    }
  }, [weather]);

  useEffect(() => {
    if (animatorRef.current) {
      animatorRef.current.setState(animationState);
    }
  }, [animationState]);

  useEffect(() => {
    if (animatorRef.current) {
      animatorRef.current.setCharacterType(characterType);
    }
  }, [characterType]);

  useEffect(() => {
    if (sceneRef.current && ambientLightRef.current && directionalLightRef.current) {
      const colors = timeOfDayColors[timeOfDay];
      sceneRef.current.background = new THREE.Color(colors.background);
      sceneRef.current.fog = new THREE.FogExp2(colors.background, 0.015);
      ambientLightRef.current.color.setHex(colors.ambient);
      directionalLightRef.current.color.setHex(colors.directional);
      directionalLightRef.current.intensity = colors.intensity;
    }
  }, [timeOfDay]);

  const cycleTimeOfDay = () => {
    const order: TimeOfDay[] = ['dawn', 'day', 'dusk', 'night'];
    const currentIndex = order.indexOf(timeOfDay);
    const nextIndex = (currentIndex + 1) % order.length;
    setTimeOfDay(order[nextIndex]);
  };

  return (
    <div className="relative w-full h-full">
      <div
        ref={containerRef}
        className="w-full h-full"
        style={{ minHeight: '600px', borderRadius: '12px', overflow: 'hidden' }}
      />
      {showControls && (
        <div className="absolute bottom-4 left-4 flex flex-col gap-2 max-w-xs">
          <div className="bg-black/60 backdrop-blur-sm rounded-lg p-2 mb-2">
            <div className="text-white text-xs font-semibold mb-1">⌨️ 快捷键</div>
            <div className="text-gray-300 text-xs space-y-0.5">
              <div>WASD - 移动 | 空格 - 飞行</div>
              <div>J - 攻击 | K - 跳跃 | H - 显示/隐藏</div>
              <div>P - 显示/隐藏宠物</div>
            </div>
          </div>
          
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setAnimationState('idle')}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                animationState === 'idle' 
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/50' 
                  : 'bg-gray-800/80 text-gray-300 hover:bg-gray-700'
              }`}
            >
              待机
            </button>
            <button
              onClick={() => setAnimationState('walking')}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                animationState === 'walking' 
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/50' 
                  : 'bg-gray-800/80 text-gray-300 hover:bg-gray-700'
              }`}
            >
              行走
            </button>
            <button
              onClick={() => setAnimationState('attacking')}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                animationState === 'attacking' 
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/50' 
                  : 'bg-gray-800/80 text-gray-300 hover:bg-gray-700'
              }`}
            >
              攻击
            </button>
            <button
              onClick={() => setAnimationState('flying')}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                animationState === 'flying' 
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/50' 
                  : 'bg-gray-800/80 text-gray-300 hover:bg-gray-700'
              }`}
            >
              轻功
            </button>
          </div>
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setCharacterType('daoist')}
              className={`px-3 py-1 rounded-lg text-sm font-semibold transition-all ${
                characterType === 'daoist' 
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/50' 
                  : 'bg-gray-800/80 text-gray-300 hover:bg-gray-700'
              }`}
            >
              道士
            </button>
            <button
              onClick={() => setCharacterType('swordsman')}
              className={`px-3 py-1 rounded-lg text-sm font-semibold transition-all ${
                characterType === 'swordsman' 
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/50' 
                  : 'bg-gray-800/80 text-gray-300 hover:bg-gray-700'
              }`}
            >
              剑客
            </button>
            <button
              onClick={() => setCharacterType('mage')}
              className={`px-3 py-1 rounded-lg text-sm font-semibold transition-all ${
                characterType === 'mage' 
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/50' 
                  : 'bg-gray-800/80 text-gray-300 hover:bg-gray-700'
              }`}
            >
              法师
            </button>
            <button
              onClick={() => setCharacterType('warrior')}
              className={`px-3 py-1 rounded-lg text-sm font-semibold transition-all ${
                characterType === 'warrior' 
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/50' 
                  : 'bg-gray-800/80 text-gray-300 hover:bg-gray-700'
              }`}
            >
              战士
            </button>
          </div>
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setWeather('clear')}
              className={`px-3 py-1 rounded-lg text-sm font-semibold transition-all ${
                weather === 'clear' 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/50' 
                  : 'bg-gray-800/80 text-gray-300 hover:bg-gray-700'
              }`}
            >
              ☀️ 晴天
            </button>
            <button
              onClick={() => setWeather('rain')}
              className={`px-3 py-1 rounded-lg text-sm font-semibold transition-all ${
                weather === 'rain' 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/50' 
                  : 'bg-gray-800/80 text-gray-300 hover:bg-gray-700'
              }`}
            >
              🌧️ 雨天
            </button>
            <button
              onClick={() => setWeather('snow')}
              className={`px-3 py-1 rounded-lg text-sm font-semibold transition-all ${
                weather === 'snow' 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/50' 
                  : 'bg-gray-800/80 text-gray-300 hover:bg-gray-700'
              }`}
            >
              ❄️ 雪天
            </button>
            <button
              onClick={() => setWeather('fog')}
              className={`px-3 py-1 rounded-lg text-sm font-semibold transition-all ${
                weather === 'fog' 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/50' 
                  : 'bg-gray-800/80 text-gray-300 hover:bg-gray-700'
              }`}
            >
              🌫️ 雾天
            </button>
            <button
              onClick={() => setWeather('wind')}
              className={`px-3 py-1 rounded-lg text-sm font-semibold transition-all ${
                weather === 'wind' 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/50' 
                  : 'bg-gray-800/80 text-gray-300 hover:bg-gray-700'
              }`}
            >
              💨 风天
            </button>
          </div>
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={cycleTimeOfDay}
              className="px-3 py-1 rounded-lg text-sm font-semibold transition-all bg-indigo-600/80 text-white hover:bg-indigo-500 shadow-lg shadow-indigo-500/30"
            >
              🌙 {timeOfDay === 'dawn' ? '黎明' : timeOfDay === 'day' ? '白天' : timeOfDay === 'dusk' ? '黄昏' : '夜晚'}
            </button>
          </div>
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => { setPetType('phoenix'); setShowPet(true); }}
              className={`px-3 py-1 rounded-lg text-sm font-semibold transition-all ${
                petType === 'phoenix' && showPet
                  ? 'bg-orange-600 text-white shadow-lg shadow-orange-500/50' 
                  : 'bg-gray-800/80 text-gray-300 hover:bg-gray-700'
              }`}
            >
              🦅 凤凰
            </button>
            <button
              onClick={() => { setPetType('dragon'); setShowPet(true); }}
              className={`px-3 py-1 rounded-lg text-sm font-semibold transition-all ${
                petType === 'dragon' && showPet
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/50' 
                  : 'bg-gray-800/80 text-gray-300 hover:bg-gray-700'
              }`}
            >
              🐉 龙
            </button>
            <button
              onClick={() => { setPetType('crane'); setShowPet(true); }}
              className={`px-3 py-1 rounded-lg text-sm font-semibold transition-all ${
                petType === 'crane' && showPet
                  ? 'bg-white text-gray-800 shadow-lg shadow-white/50' 
                  : 'bg-gray-800/80 text-gray-300 hover:bg-gray-700'
              }`}
            >
              🦢 仙鹤
            </button>
            <button
              onClick={() => { setPetType('fox'); setShowPet(true); }}
              className={`px-3 py-1 rounded-lg text-sm font-semibold transition-all ${
                petType === 'fox' && showPet
                  ? 'bg-amber-600 text-white shadow-lg shadow-amber-500/50' 
                  : 'bg-gray-800/80 text-gray-300 hover:bg-gray-700'
              }`}
            >
              🦊 灵狐
            </button>
          </div>
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => {
                if (effectsRef.current) {
                  effectsRef.current.createLightningBolt(
                    new THREE.Vector3(0, 5, 0),
                    new THREE.Vector3(3, 0, -3)
                  );
                }
              }}
              className="px-3 py-1 rounded-lg text-sm font-semibold transition-all bg-yellow-600/80 text-white hover:bg-yellow-500 shadow-lg shadow-yellow-500/30"
            >
              ⚡ 雷法
            </button>
            <button
              onClick={() => {
                if (effectsRef.current) {
                  effectsRef.current.createFireball(
                    new THREE.Vector3(0, 1.5, 0),
                    new THREE.Vector3(0, 0, -1)
                  );
                }
              }}
              className="px-3 py-1 rounded-lg text-sm font-semibold transition-all bg-orange-600/80 text-white hover:bg-orange-500 shadow-lg shadow-orange-500/30"
            >
              🔥 火球
            </button>
            <button
              onClick={() => {
                if (effectsRef.current) {
                  effectsRef.current.createIceSpear(
                    new THREE.Vector3(0, 1.5, 0),
                    new THREE.Vector3(-1, 0, 0)
                  );
                }
              }}
              className="px-3 py-1 rounded-lg text-sm font-semibold transition-all bg-cyan-600/80 text-white hover:bg-cyan-500 shadow-lg shadow-cyan-500/30"
            >
              ❄️ 冰锥
            </button>
            <button
              onClick={() => {
                if (effectsRef.current) {
                  effectsRef.current.createHealAura(
                    new THREE.Vector3(0, 0, 0)
                  );
                }
              }}
              className="px-3 py-1 rounded-lg text-sm font-semibold transition-all bg-green-600/80 text-white hover:bg-green-500 shadow-lg shadow-green-500/30"
            >
              ✨ 治疗
            </button>
            <button
              onClick={() => {
                if (effectsRef.current) {
                  effectsRef.current.createFlyingSword(
                    new THREE.Vector3(0, 2, 0),
                    new THREE.Vector3(1, 0, 0)
                  );
                }
              }}
              className="px-3 py-1 rounded-lg text-sm font-semibold transition-all bg-teal-600/80 text-white hover:bg-teal-500 shadow-lg shadow-teal-500/30"
            >
              🗡️ 飞剑
            </button>
            <button
              onClick={() => {
                if (effectsRef.current) {
                  effectsRef.current.createShield(
                    new THREE.Vector3(0, 1, 0)
                  );
                }
              }}
              className="px-3 py-1 rounded-lg text-sm font-semibold transition-all bg-blue-600/80 text-white hover:bg-blue-500 shadow-lg shadow-blue-500/30"
            >
              🛡️ 护盾
            </button>
          </div>
        </div>
      )}
      
      <button
        onClick={() => setShowControls(prev => !prev)}
        className="absolute top-4 right-4 px-4 py-2 rounded-lg bg-black/60 backdrop-blur-sm text-white font-semibold hover:bg-black/80 transition-all"
      >
        {showControls ? '隐藏控制' : '显示控制'}
      </button>
    </div>
  );
}
