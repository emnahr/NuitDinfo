import type { SoundProfile } from './timelineMath';

/**
 * 100% procedural Web Audio API soundscape generator.
 * Never autoplays before explicit user interaction / unmute permission.
 */
class TemporalAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private droneOscA: OscillatorNode | null = null;
  private droneOscB: OscillatorNode | null = null;
  private filterNode: BiquadFilterNode | null = null;
  private lfoOsc: OscillatorNode | null = null;
  private lfoGain: GainNode | null = null;
  private isMuted = true;
  private currentProfile: SoundProfile = 'retro-crt';

  private ensureContext(): void {
    if (this.ctx) return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const masterGain = ctx.createGain();
    masterGain.gain.value = 0;

    const filterNode = ctx.createBiquadFilter();
    filterNode.type = 'lowpass';
    filterNode.frequency.value = 420;
    filterNode.Q.value = 1.4;

    const oscA = ctx.createOscillator();
    oscA.type = 'sine';
    oscA.frequency.value = 110;

    const oscB = ctx.createOscillator();
    oscB.type = 'triangle';
    oscB.frequency.value = 164.81;

    const oscBGain = ctx.createGain();
    oscBGain.gain.value = 0.25;

    const lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = 0.18;

    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 80;

    lfo.connect(lfoGain);
    lfoGain.connect(filterNode.frequency);

    oscA.connect(filterNode);
    oscB.connect(oscBGain);
    oscBGain.connect(filterNode);
    filterNode.connect(masterGain);
    masterGain.connect(ctx.destination);

    oscA.start();
    oscB.start();
    lfo.start();

    this.ctx = ctx;
    this.masterGain = masterGain;
    this.droneOscA = oscA;
    this.droneOscB = oscB;
    this.filterNode = filterNode;
    this.lfoOsc = lfo;
    this.lfoGain = lfoGain;
  }

  public setMuted(muted: boolean): boolean {
    this.isMuted = muted;
    if (!muted) {
      this.ensureContext();
      if (this.ctx && this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      this.applyProfile(this.currentProfile);
      if (this.ctx && this.masterGain) {
        this.masterGain.gain.setTargetAtTime(0.065, this.ctx.currentTime, 0.35);
      }
    } else if (this.ctx && this.masterGain) {
      this.masterGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.2);
    }
    return this.isMuted;
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  public setEraProfile(profile: SoundProfile): void {
    if (this.currentProfile === profile) return;
    this.currentProfile = profile;
    if (!this.isMuted && this.ctx) {
      this.applyProfile(profile);
    }
  }

  private applyProfile(profile: SoundProfile): void {
    if (!this.ctx || !this.droneOscA || !this.droneOscB || !this.filterNode || !this.lfoOsc || !this.lfoGain) {
      return;
    }
    const now = this.ctx.currentTime;

    const settings: Record<
      SoundProfile,
      { fA: number; fB: number; typeA: OscillatorType; typeB: OscillatorType; cutoff: number; lfoRate: number }
    > = {
      'retro-crt': { fA: 110, fB: 165, typeA: 'triangle', typeB: 'sine', cutoff: 340, lfoRate: 0.14 },
      'analog-social': { fA: 130.81, fB: 196.0, typeA: 'sine', typeB: 'triangle', cutoff: 480, lfoRate: 0.22 },
      'viral-synth': { fA: 98.0, fB: 146.83, typeA: 'sawtooth', typeB: 'triangle', cutoff: 620, lfoRate: 1.6 },
      'neural-ambient': { fA: 82.41, fB: 123.47, typeA: 'sine', typeB: 'sine', cutoff: 320, lfoRate: 0.09 },
      'near-future': { fA: 146.83, fB: 220.0, typeA: 'sine', typeB: 'sine', cutoff: 540, lfoRate: 0.16 },
      'celestial-horizon': { fA: 73.42, fB: 110.0, typeA: 'sine', typeB: 'triangle', cutoff: 410, lfoRate: 0.07 },
    };

    const s = settings[profile];
    this.droneOscA.type = s.typeA;
    this.droneOscB.type = s.typeB;
    this.droneOscA.frequency.setTargetAtTime(s.fA, now, 0.8);
    this.droneOscB.frequency.setTargetAtTime(s.fB, now, 0.8);
    this.filterNode.frequency.setTargetAtTime(s.cutoff, now, 0.8);
    this.lfoOsc.frequency.setTargetAtTime(s.lfoRate, now, 0.8);
    this.lfoGain.gain.setTargetAtTime(profile === 'viral-synth' ? 160 : 75, now, 0.6);
  }

  public playWarpPulse(): void {
    if (this.isMuted || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(520, now + 0.38);
    osc.frequency.exponentialRampToValueAtTime(110, now + 0.85);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.09, now + 0.18);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.95);
  }

  public playArtifactChime(pitchMultiplier = 1): void {
    if (this.isMuted || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(440 * pitchMultiplier, now);
    osc.frequency.exponentialRampToValueAtTime(660 * pitchMultiplier, now + 0.14);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.05, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.4);
  }
}

export const audioEngine = new TemporalAudioEngine();
