import { Injectable } from '@angular/core';

export interface ToneNote {
  name: string;
  frequency: number;
  octave: number;
}

@Injectable({
  providedIn: 'root'
})
export class AudioService {
  private audioContext: AudioContext | null = null;
  private currentOscillator: OscillatorNode | null = null;
  private currentGain: GainNode | null = null;

  // All playable notes (C3 to C6)
  readonly notes: ToneNote[] = [
    { name: 'C', frequency: 130.81, octave: 3 },
    { name: 'D', frequency: 146.83, octave: 3 },
    { name: 'E', frequency: 164.81, octave: 3 },
    { name: 'F', frequency: 174.61, octave: 3 },
    { name: 'G', frequency: 196.00, octave: 3 },
    { name: 'A', frequency: 220.00, octave: 3 },
    { name: 'B', frequency: 246.94, octave: 3 },
    { name: 'C', frequency: 261.63, octave: 4 },
    { name: 'D', frequency: 293.66, octave: 4 },
    { name: 'E', frequency: 329.63, octave: 4 },
    { name: 'F', frequency: 349.23, octave: 4 },
    { name: 'G', frequency: 392.00, octave: 4 },
    { name: 'A', frequency: 440.00, octave: 4 },
    { name: 'B', frequency: 493.88, octave: 4 },
    { name: 'C', frequency: 523.25, octave: 5 },
    { name: 'D', frequency: 587.33, octave: 5 },
    { name: 'E', frequency: 659.25, octave: 5 },
    { name: 'F', frequency: 698.46, octave: 5 },
    { name: 'G', frequency: 783.99, octave: 5 },
    { name: 'A', frequency: 880.00, octave: 5 },
    { name: 'B', frequency: 987.77, octave: 5 },
    { name: 'C', frequency: 1046.50, octave: 6 },
  ];

  constructor() {}

  private getContext(): AudioContext {
    if (!this.audioContext) {
      this.audioContext = new AudioContext();
    }
    return this.audioContext;
  }

  /**
   * Play a tone at a specific frequency
   */
  playTone(frequency: number, duration: number = 1.5, waveType: OscillatorType = 'sine'): void {
    this.stopCurrentTone();
    const ctx = this.getContext();

    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    // Add slight warmth with secondary oscillator
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(frequency * 2, ctx.currentTime);
    gain2.gain.setValueAtTime(0.08, ctx.currentTime);
    osc2.connect(gain2);
    gain2.connect(ctx.destination);

    oscillator.type = waveType;
    oscillator.frequency.setValueAtTime(frequency, ctx.currentTime);

    // Smooth envelope (ADSR-like)
    gainNode.gain.setValueAtTime(0, ctx.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.3, ctx.currentTime + 0.05); // Attack
    gainNode.gain.linearRampToValueAtTime(0.2, ctx.currentTime + 0.15); // Decay/Sustain
    gainNode.gain.linearRampToValueAtTime(0, ctx.currentTime + duration); // Release

    gain2.gain.linearRampToValueAtTime(0, ctx.currentTime + duration);

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + duration);
    osc2.start(ctx.currentTime);
    osc2.stop(ctx.currentTime + duration);

    this.currentOscillator = oscillator;
    this.currentGain = gainNode;
  }

  /**
   * Play a note by name and octave
   */
  playNote(noteName: string, octave: number, duration: number = 1.5): void {
    const note = this.notes.find(n => n.name === noteName && n.octave === octave);
    if (note) {
      this.playTone(note.frequency, duration);
    }
  }

  /**
   * Get a random note within a range
   */
  getRandomNote(minOctave: number = 3, maxOctave: number = 5): ToneNote {
    const filtered = this.notes.filter(n => n.octave >= minOctave && n.octave <= maxOctave);
    return filtered[Math.floor(Math.random() * filtered.length)];
  }

  /**
   * Get notes for a difficulty level
   */
  getNotesForDifficulty(difficulty: 'easy' | 'medium' | 'hard'): ToneNote[] {
    switch (difficulty) {
      case 'easy':
        return this.notes.filter(n => n.octave === 4); // 7 notes in octave 4
      case 'medium':
        return this.notes.filter(n => n.octave >= 3 && n.octave <= 5);
      case 'hard':
        return [...this.notes];
    }
  }

  /**
   * Play success sound effect
   */
  playSuccessSound(): void {
    const ctx = this.getContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.4);

    osc.connect(gain);
    gain.connect(ctx.destination);

    // Rising arpeggio
    osc.frequency.setValueAtTime(523.25, ctx.currentTime);
    osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.1);
    osc.frequency.setValueAtTime(783.99, ctx.currentTime + 0.2);

    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.4);
  }

  /**
   * Play error sound effect
   */
  playErrorSound(): void {
    const ctx = this.getContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sawtooth';
    gain.gain.setValueAtTime(0.1, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.3);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.frequency.setValueAtTime(200, ctx.currentTime);
    osc.frequency.linearRampToValueAtTime(100, ctx.currentTime + 0.3);

    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.3);
  }

  stopCurrentTone(): void {
    if (this.currentOscillator) {
      try {
        this.currentOscillator.stop();
      } catch (e) { /* already stopped */ }
      this.currentOscillator = null;
    }
  }

  /**
   * Calculate cents difference between two frequencies
   */
  getCentsDifference(freq1: number, freq2: number): number {
    return Math.round(1200 * Math.log2(freq2 / freq1));
  }
}
