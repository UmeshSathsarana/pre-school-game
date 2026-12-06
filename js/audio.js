/* ==========================================================================
   HAPPY LITTLE ROOM — Synthesized Web Audio & Bilingual Voice Helper
   Warm, playful, child-friendly sound effects + smart EN / SI speech voice.
   ========================================================================== */

(function (global) {
  'use strict';

  class SoundManager {
    constructor() {
      this.ctx = null;
      this.enabled = true;
      this.lang = 'en';
      this.speechAvailable = typeof global.speechSynthesis !== 'undefined';
      this.voicesByLang = { en: null, si: null };
      this._initVoices();
    }

    _initVoices() {
      if (!this.speechAvailable) return;
      const pick = () => {
        try {
          const voices = global.speechSynthesis.getVoices() || [];
          const enList = voices.filter((v) => v.lang && v.lang.toLowerCase().startsWith('en'));
          const siList = voices.filter((v) => v.lang && v.lang.toLowerCase().startsWith('si'));
          this.voicesByLang.en =
            enList.find((v) => /female|samantha|aria|zira|google us english|natural/i.test(v.name)) ||
            enList[0] ||
            null;
          this.voicesByLang.si = siList[0] || null;
        } catch (e) {
          this.voicesByLang = { en: null, si: null };
        }
      };
      pick();
      if (global.speechSynthesis.onvoiceschanged !== undefined) {
        global.speechSynthesis.onvoiceschanged = pick;
      }
    }

    setLanguage(lang) {
      this.lang = lang === 'si' ? 'si' : 'en';
      if (this.speechAvailable) {
        try {
          global.speechSynthesis.cancel();
        } catch (e) {}
      }
    }

    setEnabled(val) {
      this.enabled = Boolean(val);
      if (!this.enabled && this.speechAvailable) {
        try {
          global.speechSynthesis.cancel();
        } catch (e) {}
      }
    }

    isEnabled() {
      return this.enabled;
    }

    unlock() {
      if (!this.ctx) {
        const AudioCtx = global.AudioContext || global.webkitAudioContext;
        if (AudioCtx) {
          this.ctx = new AudioCtx();
        }
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
    }

    _playTone(freq, startOffset, duration, type, peakGain, endFreq) {
      if (!this.enabled) return;
      this.unlock();
      if (!this.ctx) return;

      const now = this.ctx.currentTime + (startOffset || 0);
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, now);
      if (endFreq && endFreq !== freq) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
      }

      const vol = peakGain || 0.14;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(vol, now + 0.014);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + duration + 0.02);
    }

    playClick() {
      this._playTone(540, 0, 0.075, 'sine', 0.12, 720);
      this._playTone(810, 0.01, 0.055, 'triangle', 0.05, 920);
    }

    playPickup() {
      this._playTone(392, 0, 0.09, 'sine', 0.14, 587.33);
      this._playTone(784, 0.02, 0.08, 'triangle', 0.06, 987.77);
    }

    playHoverZone() {
      this._playTone(660, 0, 0.05, 'sine', 0.045, 740);
    }

    playSuccess(streakIndex) {
      const shift = Math.min(streakIndex || 0, 6) * 18;
      this._playTone(523.25 + shift, 0.0, 0.22, 'sine', 0.15);
      this._playTone(659.25 + shift, 0.07, 0.24, 'sine', 0.15);
      this._playTone(783.99 + shift, 0.14, 0.34, 'triangle', 0.14);
      this._playTone(1046.5 + shift, 0.20, 0.42, 'sine', 0.10);
    }

    playZoneComplete() {
      // Extra sparkly bell arpeggio when an entire shelf/basket becomes 100% tidy!
      const notes = [659.25, 783.99, 987.77, 1318.51];
      notes.forEach((f, idx) => {
        this._playTone(f, idx * 0.055, 0.28, 'sine', 0.11);
      });
    }

    playGentleError() {
      this._playTone(349.23, 0.0, 0.14, 'sine', 0.11, 311.13);
      this._playTone(293.66, 0.13, 0.18, 'sine', 0.10, 261.63);
    }

    playSoftReturn() {
      this._playTone(420, 0.0, 0.11, 'sine', 0.07, 320);
    }

    playLockedDoor() {
      this._playTone(230, 0.0, 0.07, 'triangle', 0.12, 180);
      this._playTone(250, 0.11, 0.07, 'triangle', 0.12, 190);
    }

    playHint() {
      const notes = [587.33, 739.99, 880.0, 1174.66];
      notes.forEach((n, i) => {
        this._playTone(n, i * 0.065, 0.26, 'sine', 0.09);
      });
    }

    playDoorUnlock() {
      this._playTone(320, 0.0, 0.06, 'triangle', 0.14, 480);
      this._playTone(640, 0.06, 0.08, 'sine', 0.12, 920);
      const harp = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1318.5];
      harp.forEach((freq, idx) => {
        this._playTone(freq, 0.14 + idx * 0.06, 0.42, 'sine', 0.11);
        this._playTone(freq * 1.5, 0.16 + idx * 0.06, 0.25, 'triangle', 0.04);
      });
    }

    playVictory() {
      const melody = [
        { f: 523.25, t: 0.0, d: 0.18 },
        { f: 659.25, t: 0.14, d: 0.18 },
        { f: 783.99, t: 0.28, d: 0.18 },
        { f: 1046.5, t: 0.44, d: 0.48 },
        { f: 880.0, t: 0.72, d: 0.18 },
        { f: 1046.5, t: 0.90, d: 0.65 }
      ];
      melody.forEach((n) => {
        this._playTone(n.f, n.t, n.d, 'sine', 0.14);
        this._playTone(n.f * 0.5, n.t, n.d, 'triangle', 0.07);
      });
    }

    speak(text, options) {
      if (!this.enabled || !this.speechAvailable || !text) return;
      try {
        // In Sinhala mode, only speak if a Sinhala voice exists so English TTS never misreads Unicode Sinhala
        if (this.lang === 'si' && !this.voicesByLang.si) {
          return;
        }
        global.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(String(text));
        utter.lang = this.lang === 'si' ? 'si-LK' : 'en-US';
        utter.rate = (options && options.rate) || 0.94;
        utter.pitch = (options && options.pitch) || 1.12;
        utter.volume = 0.75;
        const voice = this.voicesByLang[this.lang];
        if (voice) {
          utter.voice = voice;
        }
        global.speechSynthesis.speak(utter);
      } catch (e) {
        // Safely ignore speech API errors
      }
    }
  }

  global.HLR = global.HLR || {};
  global.HLR.Audio = new SoundManager();
})(window);
