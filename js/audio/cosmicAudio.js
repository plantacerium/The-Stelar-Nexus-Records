// ============================================================================
// Pure Web Audio API 5D Cosmic Consciousness Synthesizer
// Zero external sound files required.
// ============================================================================

export class CosmicAudioEngine {
    constructor() {
        this.ctx = null;
        this.enabled = false;
        this.masterGain = null;
        this.droneOsc1 = null;
        this.droneOsc2 = null;
        this.shimmerOsc = null;
        this.filter = null;
        this.shimmerGain = null;
    }

    init() {
        if (this.ctx) return;
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;

        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = 0.0;
        this.masterGain.connect(this.ctx.destination);

        this.filter = this.ctx.createBiquadFilter();
        this.filter.type = 'lowpass';
        this.filter.frequency.value = 260;
        this.filter.Q.value = 1.8;
        this.filter.connect(this.masterGain);

        // Deep cosmic foundation drone (A1 55Hz + E2 82.41Hz)
        this.droneOsc1 = this.ctx.createOscillator();
        this.droneOsc1.type = 'triangle';
        this.droneOsc1.frequency.value = 55;
        const g1 = this.ctx.createGain();
        g1.gain.value = 0.24;
        this.droneOsc1.connect(g1);
        g1.connect(this.filter);
        this.droneOsc1.start();

        this.droneOsc2 = this.ctx.createOscillator();
        this.droneOsc2.type = 'sine';
        this.droneOsc2.frequency.value = 82.41;
        const g2 = this.ctx.createGain();
        g2.gain.value = 0.18;
        this.droneOsc2.connect(g2);
        g2.connect(this.filter);
        this.droneOsc2.start();

        // 5D harmonic shimmer layer
        this.shimmerOsc = this.ctx.createOscillator();
        this.shimmerOsc.type = 'sine';
        this.shimmerOsc.frequency.value = 220;
        this.shimmerGain = this.ctx.createGain();
        this.shimmerGain.gain.value = 0.03;
        this.shimmerOsc.connect(this.shimmerGain);
        this.shimmerGain.connect(this.masterGain);
        this.shimmerOsc.start();
    }

    async toggle() {
        this.init();
        if (!this.ctx) return false;
        if (this.ctx.state === 'suspended') {
            await this.ctx.resume();
        }
        this.enabled = !this.enabled;
        const now = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setTargetAtTime(this.enabled ? 0.22 : 0.0, now, 0.28);
        return this.enabled;
    }

    updateTelemetry(cameraDistFromCore, fold5D, phaseW) {
        if (!this.enabled || !this.ctx) return;
        const now = this.ctx.currentTime;
        const closeness = Math.max(0, Math.min(1, 1 - cameraDistFromCore / 1100));
        const cutoff = 180 + closeness * 460 + fold5D * 420;
        this.filter.frequency.setTargetAtTime(cutoff, now, 0.12);

        const shimmerFreq = 220 + fold5D * 110 + Math.sin(phaseW) * 18;
        this.shimmerOsc.frequency.setTargetAtTime(shimmerFreq, now, 0.15);
        this.shimmerGain.gain.setTargetAtTime(0.02 + fold5D * 0.045, now, 0.15);
    }

    playWarpSound() {
        if (!this.enabled || !this.ctx) return;
        const now = this.ctx.currentTime;

        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(110, now);
        osc.frequency.exponentialRampToValueAtTime(520, now + 0.55);
        osc.frequency.exponentialRampToValueAtTime(160, now + 1.25);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.18, now + 0.25);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 1.3);

        osc.connect(gain);
        gain.connect(this.masterGain);
        osc.start(now);
        osc.stop(now + 1.35);
    }

    playZoneActivation(baseFreqHz = 432, zoneIndex = 0) {
        if (!this.enabled || !this.ctx) return;
        const now = this.ctx.currentTime;
        const ratios = [1.0, 1.125, 1.25, 1.5, 1.667];
        const freq = baseFreqHz * (ratios[zoneIndex % ratios.length] || 1.0);

        [freq, freq * 1.5].forEach((f, idx) => {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = idx === 0 ? 'sine' : 'triangle';
            osc.frequency.setValueAtTime(f, now);

            gain.gain.setValueAtTime(0.001, now);
            gain.gain.linearRampToValueAtTime(idx === 0 ? 0.16 : 0.06, now + 0.04);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 1.1);

            osc.connect(gain);
            gain.connect(this.masterGain);
            osc.start(now);
            osc.stop(now + 1.15);
        });
    }
}
