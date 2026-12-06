/* ==========================================================================
   HAPPY LITTLE ROOM — LocalStorage Persistence Manager
   Stores unlocked levels (1–15), stars, stickers, language ('en' | 'si'),
   tidy routine mode ('free' | 'routine'), streaks, and sound preferences.
   ========================================================================== */

(function (global) {
  'use strict';

  const STORAGE_KEY = 'happy_little_room_save_v2';
  const LEGACY_KEY = 'happy_little_room_save_v1';
  const MAX_LEVELS = 15;

  const DEFAULT_STATE = {
    unlockedLevel: 1,
    completedLevels: {},
    totalItemsOrganized: 0,
    bestStreak: 0,
    soundEnabled: true,
    language: 'en', // 'en' | 'si'
    tidyMode: 'free', // 'free' | 'routine'
    lastPlayedLevel: 1
  };

  function cloneDefaults() {
    return {
      unlockedLevel: DEFAULT_STATE.unlockedLevel,
      completedLevels: {},
      totalItemsOrganized: DEFAULT_STATE.totalItemsOrganized,
      bestStreak: DEFAULT_STATE.bestStreak,
      soundEnabled: DEFAULT_STATE.soundEnabled,
      language: DEFAULT_STATE.language,
      tidyMode: DEFAULT_STATE.tidyMode,
      lastPlayedLevel: DEFAULT_STATE.lastPlayedLevel
    };
  }

  class StorageManager {
    constructor() {
      this.state = this.load();
    }

    load() {
      try {
        const raw = global.localStorage.getItem(STORAGE_KEY) || global.localStorage.getItem(LEGACY_KEY);
        if (!raw) return cloneDefaults();
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== 'object') return cloneDefaults();

        const merged = cloneDefaults();
        if (typeof parsed.unlockedLevel === 'number' && parsed.unlockedLevel >= 1) {
          merged.unlockedLevel = Math.min(MAX_LEVELS, Math.max(1, Math.floor(parsed.unlockedLevel)));
        }
        if (parsed.completedLevels && typeof parsed.completedLevels === 'object') {
          merged.completedLevels = parsed.completedLevels;
        }
        if (typeof parsed.totalItemsOrganized === 'number' && parsed.totalItemsOrganized >= 0) {
          merged.totalItemsOrganized = Math.floor(parsed.totalItemsOrganized);
        }
        if (typeof parsed.bestStreak === 'number' && parsed.bestStreak >= 0) {
          merged.bestStreak = Math.floor(parsed.bestStreak);
        }
        if (typeof parsed.soundEnabled === 'boolean') {
          merged.soundEnabled = parsed.soundEnabled;
        }
        if (parsed.language === 'si' || parsed.language === 'en') {
          merged.language = parsed.language;
        }
        if (parsed.tidyMode === 'free' || parsed.tidyMode === 'routine') {
          merged.tidyMode = parsed.tidyMode;
        }
        if (typeof parsed.lastPlayedLevel === 'number' && parsed.lastPlayedLevel >= 1) {
          merged.lastPlayedLevel = Math.min(MAX_LEVELS, Math.max(1, Math.floor(parsed.lastPlayedLevel)));
        }
        return merged;
      } catch (err) {
        return cloneDefaults();
      }
    }

    save() {
      try {
        global.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
      } catch (err) {
        // Ignore storage quota or private mode issues gracefully
      }
    }

    isLevelUnlocked(levelId) {
      return levelId <= this.state.unlockedLevel;
    }

    getLevelRecord(levelId) {
      return this.state.completedLevels[String(levelId)] || null;
    }

    getLevelStars(levelId) {
      const rec = this.getLevelRecord(levelId);
      return rec ? rec.stars : 0;
    }

    recordItemOrganized(currentStreak) {
      this.state.totalItemsOrganized += 1;
      if (typeof currentStreak === 'number' && currentStreak > this.state.bestStreak) {
        this.state.bestStreak = currentStreak;
      }
      this.save();
    }

    completeLevel(levelId, stars, mistakes, totalLevels) {
      const key = String(levelId);
      const prev = this.state.completedLevels[key];
      const clampedStars = Math.max(1, Math.min(3, stars));

      this.state.completedLevels[key] = {
        stars: prev ? Math.max(prev.stars, clampedStars) : clampedStars,
        bestMistakes: prev ? Math.min(prev.bestMistakes, mistakes) : mistakes,
        completedAt: Date.now()
      };

      const maxLevels = totalLevels || MAX_LEVELS;
      if (levelId >= this.state.unlockedLevel && levelId < maxLevels) {
        this.state.unlockedLevel = levelId + 1;
      }
      this.state.lastPlayedLevel = Math.min(maxLevels, levelId + 1);
      this.save();
      return this.state;
    }

    setLastPlayedLevel(levelId) {
      this.state.lastPlayedLevel = levelId;
      this.save();
    }

    getSoundEnabled() {
      return this.state.soundEnabled;
    }

    setSoundEnabled(enabled) {
      this.state.soundEnabled = Boolean(enabled);
      this.save();
    }

    getLanguage() {
      return this.state.language || 'en';
    }

    setLanguage(lang) {
      this.state.language = lang === 'si' ? 'si' : 'en';
      this.save();
    }

    getTidyMode() {
      return this.state.tidyMode || 'free';
    }

    setTidyMode(mode) {
      this.state.tidyMode = mode === 'routine' ? 'routine' : 'free';
      this.save();
    }

    getSummary(totalLevels) {
      const count = totalLevels || MAX_LEVELS;
      let totalStars = 0;
      let completedCount = 0;
      for (let i = 1; i <= count; i++) {
        const rec = this.getLevelRecord(i);
        if (rec) {
          completedCount += 1;
          totalStars += rec.stars || 0;
        }
      }
      return {
        completedCount,
        totalLevels: count,
        totalStars,
        maxStars: count * 3,
        totalItemsOrganized: this.state.totalItemsOrganized,
        bestStreak: this.state.bestStreak,
        unlockedLevel: this.state.unlockedLevel,
        lastPlayedLevel: this.state.lastPlayedLevel
      };
    }

    resetAll() {
      const soundPref = this.state.soundEnabled;
      const langPref = this.state.language;
      const modePref = this.state.tidyMode;
      this.state = cloneDefaults();
      this.state.soundEnabled = soundPref;
      this.state.language = langPref;
      this.state.tidyMode = modePref;
      this.save();
      return this.state;
    }
  }

  global.HLR = global.HLR || {};
  global.HLR.Storage = new StorageManager();
})(window);
