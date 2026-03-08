import { useRef, useEffect } from 'react';

export class AudioManager {
  private context: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private ambientNodes: (AudioNode | AudioBufferSourceNode)[] = [];

  constructor() {
    this.initAudioContext();
  }

  private initAudioContext() {
    if (typeof window !== 'undefined') {
      this.context = new (window.AudioContext || (window as any).webkitAudioContext)();
      this.masterGain = this.context.createGain();
      this.masterGain.connect(this.context.destination);
      this.masterGain.gain.value = 0.5;
    }
  }

  public resumeContext() {
    if (this.context && this.context.state === 'suspended') {
      this.context.resume();
    }
  }

  public playTone(frequency: number, duration: number, type: OscillatorType = 'sine', volume: number = 0.3, attack: number = 0.01, _decay: number = 0.1) {
    if (!this.context || !this.masterGain) return;

    const oscillator = this.context.createOscillator();
    const gainNode = this.context.createGain();

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, this.context.currentTime);

    gainNode.gain.setValueAtTime(0, this.context.currentTime);
    gainNode.gain.linearRampToValueAtTime(volume, this.context.currentTime + attack);
    gainNode.gain.exponentialRampToValueAtTime(0.001, this.context.currentTime + duration);

    oscillator.connect(gainNode);
    gainNode.connect(this.masterGain);

    oscillator.start(this.context.currentTime);
    oscillator.stop(this.context.currentTime + duration);
  }

  public playButtonClick() {
    this.playTone(800, 0.08, 'square', 0.15);
  }

  public playSuccess() {
    this.playTone(523, 0.15, 'sine', 0.25);
    setTimeout(() => this.playTone(659, 0.15, 'sine', 0.25), 100);
    setTimeout(() => this.playTone(784, 0.25, 'sine', 0.25), 200);
  }

  public playError() {
    this.playTone(200, 0.3, 'sawtooth', 0.2);
    setTimeout(() => this.playTone(150, 0.3, 'sawtooth', 0.2), 150);
  }

  public playFootstep() {
    if (!this.context || !this.masterGain) return;

    const bufferSize = this.context.sampleRate * 0.1;
    const buffer = this.context.createBuffer(1, bufferSize, this.context.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.3));
    }

    const source = this.context.createBufferSource();
    const filter = this.context.createBiquadFilter();
    const gain = this.context.createGain();

    source.buffer = buffer;
    filter.type = 'lowpass';
    filter.frequency.value = 400;
    gain.gain.value = 0.15;

    source.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    source.start();
  }

  public playMagic() {
    this.playTone(400, 0.1, 'sine', 0.2);
    setTimeout(() => this.playTone(600, 0.1, 'sine', 0.2), 50);
    setTimeout(() => this.playTone(800, 0.15, 'sine', 0.2), 100);
    setTimeout(() => this.playTone(1000, 0.2, 'sine', 0.15), 150);
  }

  public playAttack() {
    if (!this.context || !this.masterGain) return;

    const bufferSize = this.context.sampleRate * 0.15;
    const buffer = this.context.createBuffer(1, bufferSize, this.context.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.2));
    }

    const source = this.context.createBufferSource();
    const filter = this.context.createBiquadFilter();
    const gain = this.context.createGain();

    source.buffer = buffer;
    filter.type = 'bandpass';
    filter.frequency.value = 1000;
    filter.Q.value = 1;
    gain.gain.value = 0.3;

    source.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    source.start();
    this.playTone(150, 0.1, 'sawtooth', 0.15);
  }

  public playLevelUp() {
    const notes = [523, 659, 784, 1047];
    notes.forEach((freq, i) => {
      setTimeout(() => this.playTone(freq, 0.3, 'triangle', 0.25), i * 150);
    });
  }

  public playCoin() {
    this.playTone(1000, 0.1, 'sine', 0.2);
    setTimeout(() => this.playTone(1500, 0.15, 'sine', 0.15), 80);
  }

  public playAmbient() {
    if (!this.context || !this.masterGain) return;
    
    this.stopAmbient();

    const windBufferSize = this.context.sampleRate * 2;
    const windBuffer = this.context.createBuffer(1, windBufferSize, this.context.sampleRate);
    const windData = windBuffer.getChannelData(0);

    for (let i = 0; i < windBufferSize; i++) {
      windData[i] = (Math.random() - 0.5) * 0.5;
    }

    const windNoise = this.context.createBufferSource();
    const windFilter = this.context.createBiquadFilter();
    const windGain = this.context.createGain();
    const windLfo = this.context.createOscillator();
    const windLfoGain = this.context.createGain();

    windNoise.buffer = windBuffer;
    windNoise.loop = true;

    windFilter.type = 'lowpass';
    windFilter.frequency.value = 300;

    windGain.gain.value = 0.03;

    windLfo.type = 'sine';
    windLfo.frequency.value = 0.1;
    windLfoGain.gain.value = 100;

    windLfo.connect(windLfoGain);
    windLfoGain.connect(windFilter.frequency);

    windNoise.connect(windFilter);
    windFilter.connect(windGain);
    windGain.connect(this.masterGain);

    windNoise.start();
    windLfo.start();

    this.ambientNodes.push(windNoise, windFilter, windGain, windLfo, windLfoGain);

    const drone1 = this.context.createOscillator();
    const drone2 = this.context.createOscillator();
    const droneGain = this.context.createGain();

    drone1.type = 'sine';
    drone1.frequency.value = 60;
    drone2.type = 'sine';
    drone2.frequency.value = 90;
    droneGain.gain.value = 0.02;

    drone1.connect(droneGain);
    drone2.connect(droneGain);
    droneGain.connect(this.masterGain);

    drone1.start();
    drone2.start();

    this.ambientNodes.push(drone1, drone2, droneGain);
  }

  public stopAmbient() {
    this.ambientNodes.forEach(node => {
      if (node instanceof AudioBufferSourceNode) {
        node.stop();
      } else if (node instanceof OscillatorNode) {
        node.stop();
      }
    });
    this.ambientNodes = [];
  }

  public setMasterVolume(volume: number) {
    if (this.masterGain) {
      this.masterGain.gain.value = Math.max(0, Math.min(1, volume));
    }
  }
}

let audioManager: AudioManager | null = null;

export function useAudioManager() {
  if (!audioManager) {
    audioManager = new AudioManager();
  }
  return audioManager;
}

export function useSound() {
  const audioRef = useRef<AudioManager | null>(null);

  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new AudioManager();
    }
    return () => {
    };
  }, []);

  return audioRef.current;
}
