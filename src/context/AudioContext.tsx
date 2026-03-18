import React, { createContext, useContext, useState, useRef, useCallback, useEffect } from 'react';

interface AudioContextType {
  isPlaying: boolean;
  volume: number;
  toggleAudio: () => void;
  setVolume: (volume: number) => void;
  audioInitialized: boolean;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

// Rain ambience using Web Audio API for procedural generation
function createRainSound(audioContext: AudioContext): AudioNode {
  const bufferSize = 2 * audioContext.sampleRate;
  const noiseBuffer = audioContext.createBuffer(1, bufferSize, audioContext.sampleRate);
  const output = noiseBuffer.getChannelData(0);
  
  for (let i = 0; i < bufferSize; i++) {
    output[i] = Math.random() * 2 - 1;
  }
  
  const whiteNoise = audioContext.createBufferSource();
  whiteNoise.buffer = noiseBuffer;
  whiteNoise.loop = true;
  
  const filter = audioContext.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 800;
  
  const gainNode = audioContext.createGain();
  gainNode.gain.value = 0.15;
  
  whiteNoise.connect(filter);
  filter.connect(gainNode);
  
  whiteNoise.start();
  
  return gainNode;
}

// Thunder sound using oscillators
function playThunder(audioContext: AudioContext, destination: AudioNode) {
  const now = audioContext.currentTime;
  
  // Create multiple oscillators for thunder rumble
  const oscillators: OscillatorNode[] = [];
  const gains: GainNode[] = [];
  
  for (let i = 0; i < 3; i++) {
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(40 + i * 10, now);
    osc.frequency.exponentialRampToValueAtTime(20, now + 2 + i * 0.5);
    
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.1 - i * 0.02, now + 0.1);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 3 + i * 0.5);
    
    osc.connect(gain);
    gain.connect(destination);
    
    osc.start(now);
    osc.stop(now + 4);
    
    oscillators.push(osc);
    gains.push(gain);
  }
  
  // Add noise burst
  const bufferSize = audioContext.sampleRate * 3;
  const noiseBuffer = audioContext.createBuffer(1, bufferSize, audioContext.sampleRate);
  const noiseData = noiseBuffer.getChannelData(0);
  
  for (let i = 0; i < bufferSize; i++) {
    noiseData[i] = Math.random() * 2 - 1;
  }
  
  const noise = audioContext.createBufferSource();
  noise.buffer = noiseBuffer;
  
  const noiseFilter = audioContext.createBiquadFilter();
  noiseFilter.type = 'lowpass';
  noiseFilter.frequency.value = 200;
  
  const noiseGain = audioContext.createGain();
  noiseGain.gain.setValueAtTime(0, now);
  noiseGain.gain.linearRampToValueAtTime(0.15, now + 0.05);
  noiseGain.gain.exponentialRampToValueAtTime(0.01, now + 2.5);
  
  noise.connect(noiseFilter);
  noiseFilter.connect(noiseGain);
  noiseGain.connect(destination);
  
  noise.start(now);
}

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolumeState] = useState(0.5);
  const [audioInitialized, setAudioInitialized] = useState(false);
  
  const audioContextRef = useRef<AudioContext | null>(null);
  const rainNodeRef = useRef<AudioNode | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const thunderIntervalRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const initAudio = useCallback(() => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      masterGainRef.current = audioContextRef.current.createGain();
      masterGainRef.current.gain.value = volume;
      masterGainRef.current.connect(audioContextRef.current.destination);
      setAudioInitialized(true);
    }
  }, [volume]);

  const startRain = useCallback(() => {
    if (audioContextRef.current && masterGainRef.current && !rainNodeRef.current) {
      rainNodeRef.current = createRainSound(audioContextRef.current);
      rainNodeRef.current.connect(masterGainRef.current);
    }
  }, []);

  const stopRain = useCallback(() => {
    if (rainNodeRef.current) {
      rainNodeRef.current.disconnect();
      rainNodeRef.current = null;
    }
  }, []);

  const scheduleThunder = useCallback(() => {
    if (audioContextRef.current && masterGainRef.current && isPlaying) {
      // Random thunder every 15-45 seconds
      const delay = 15000 + Math.random() * 30000;
      
      thunderIntervalRef.current = setTimeout(() => {
        if (isPlaying && audioContextRef.current && masterGainRef.current) {
          playThunder(audioContextRef.current, masterGainRef.current);
          scheduleThunder();
        }
      }, delay);
    }
  }, [isPlaying]);

  const toggleAudio = useCallback(() => {
    initAudio();
    
    setIsPlaying(prev => {
      const newState = !prev;
      
      if (newState) {
        if (audioContextRef.current?.state === 'suspended') {
          audioContextRef.current.resume();
        }
        startRain();
        scheduleThunder();
      } else {
        stopRain();
        if (thunderIntervalRef.current) {
          clearTimeout(thunderIntervalRef.current);
        }
      }
      
      return newState;
    });
  }, [initAudio, startRain, stopRain, scheduleThunder]);

  const setVolume = useCallback((newVolume: number) => {
    setVolumeState(newVolume);
    if (masterGainRef.current) {
      masterGainRef.current.gain.value = newVolume;
    }
  }, []);

  useEffect(() => {
    return () => {
      stopRain();
      if (thunderIntervalRef.current) {
        clearTimeout(thunderIntervalRef.current);
      }
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, [stopRain]);

  const value: AudioContextType = {
    isPlaying,
    volume,
    toggleAudio,
    setVolume,
    audioInitialized,
  };

  return (
    <AudioContext.Provider value={value}>
      {children}
    </AudioContext.Provider>
  );
}

export function useAudio() {
  const context = useContext(AudioContext);
  if (context === undefined) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return context;
}
