/* ==========================================================================
   HAPPY LITTLE ROOM — Bilingual UI, Tidy Routine & Habits Controller
   Manages English / සිංහල switching across all 5 screens & 3D plaques,
   Free Tidy vs Step-by-Step Routine mode, good-habit lessons, neat streaks,
   zone-tidy popups, gentle 3D camera peek controls, and localStorage sync.
   ========================================================================== */

(function (global) {
  'use strict';

  const I18n = global.HLR.I18n;
  const Storage = global.HLR.Storage;
  const Audio = global.HLR.Audio;
  const Levels = global.HLR.Levels;
  const getLevelById = global.HLR.getLevelById;
  const Engine = global.HLR.Engine;

  class HappyLittleRoomApp {
    constructor() {
      this.currentScreen = 'welcome';
      this.currentLevelId = Storage.state.lastPlayedLevel || 1;
      this.lastCompleteResult = null;
      this.feedbackTimeout = null;
      this.resetConfirmArmed = false;
      this.resetConfirmTimer = null;

      // Sync persisted language & tidy mode before initializing engine
      const savedLang = Storage.getLanguage();
      I18n.setLang(savedLang);
      Audio.setLanguage(savedLang);

      this._cacheElements();
      this._initSoundState();
      this._initEngine();
      this._bindUI();
      this._syncLanguageButtons();
      this._syncModeButtons();
      this._applyStaticTranslations();
      this._showScreen('welcome');
    }

    _cacheElements() {
      this.el = {
        canvas: document.getElementById('game-canvas'),
        fxLayer: document.getElementById('fx-layer'),

        screens: {
          welcome: document.getElementById('screen-welcome'),
          levels: document.getElementById('screen-levels'),
          gameplay: document.getElementById('screen-gameplay'),
          complete: document.getElementById('screen-complete'),
          progress: document.getElementById('screen-progress')
        },

        // Welcome
        welcomeTitle: document.getElementById('welcome-title'),
        welcomeSubtitle: document.getElementById('welcome-subtitle'),
        btnWelcomePlay: document.getElementById('btn-welcome-play'),
        welcomePlayLabel: document.getElementById('welcome-play-label'),
        btnWelcomeLevels: document.getElementById('btn-welcome-levels'),
        btnWelcomeProgress: document.getElementById('btn-welcome-progress'),
        welcomeStars: document.getElementById('welcome-stars'),
        welcomeRooms: document.getElementById('welcome-rooms'),
        welcomeRankPill: document.getElementById('welcome-rank-pill'),

        // Levels
        btnLevelsHome: document.getElementById('btn-levels-home'),
        btnLevelsProgress: document.getElementById('btn-levels-progress'),
        levelsGrid: document.getElementById('levels-grid'),

        // Gameplay HUD
        btnHudHome: document.getElementById('btn-hud-home'),
        btnHudLevels: document.getElementById('btn-hud-levels'),
        btnHudHint: document.getElementById('btn-hud-hint'),
        btnHudRestart: document.getElementById('btn-hud-restart'),
        hudLevelBadge: document.getElementById('hud-level-badge'),
        hudLevelNum: document.getElementById('hud-level-num'),
        hudLevelName: document.getElementById('hud-level-name'),
        hudOrganizedText: document.getElementById('hud-organized-text'),
        hudRemainingPill: document.getElementById('hud-remaining-pill'),
        hudProgressTrack: document.getElementById('hud-progress-track'),
        hudProgressFill: document.getElementById('hud-progress-fill'),
        hudDoorPill: document.getElementById('hud-door-pill'),
        hudDoorIcon: document.getElementById('hud-door-icon'),
        hudDoorLabel: document.getElementById('hud-door-label'),

        // Routine Step & Streak Pills
        hudRoutinePill: document.getElementById('hud-routine-pill'),
        hudRoutineStep: document.getElementById('hud-routine-step'),
        hudRoutineGoal: document.getElementById('hud-routine-goal'),
        hudStreakPill: document.getElementById('hud-streak-pill'),
        hudStreakText: document.getElementById('hud-streak-text'),

        // Camera Peek Controls
        btnPeekLeft: document.getElementById('btn-peek-left'),
        btnPeekCenter: document.getElementById('btn-peek-center'),
        btnPeekRight: document.getElementById('btn-peek-right'),

        // Object Name Pill & Feedback Banner
        objectNamePill: document.getElementById('object-name-pill'),
        objectColorDot: document.getElementById('object-color-dot'),
        objectNameText: document.getElementById('object-name-text'),
        feedbackBanner: document.getElementById('feedback-banner'),
        feedbackEmoji: document.getElementById('feedback-emoji'),
        feedbackText: document.getElementById('feedback-text'),

        // Level Complete
        completeRibbon: document.getElementById('complete-ribbon'),
        completeHeadline: document.getElementById('complete-headline'),
        completeSubtitle: document.getElementById('complete-subtitle'),
        completeStars: document.getElementById('complete-stars'),
        completeStickerIcon: document.getElementById('complete-sticker-icon'),
        completeStickerName: document.getElementById('complete-sticker-name'),
        completeHabitText: document.getElementById('complete-habit-text'),
        btnCompleteNext: document.getElementById('btn-complete-next'),
        completeNextLabel: document.getElementById('complete-next-label'),
        btnCompleteReplay: document.getElementById('btn-complete-replay'),
        btnCompleteLevels: document.getElementById('btn-complete-levels'),

        // Progress Screen
        btnProgressHome: document.getElementById('btn-progress-home'),
        btnProgressLevels: document.getElementById('btn-progress-levels'),
        btnProgressContinue: document.getElementById('btn-progress-continue'),
        btnProgressReset: document.getElementById('btn-progress-reset'),
        progTotalStars: document.getElementById('prog-total-stars'),
        progRoomsDone: document.getElementById('prog-rooms-done'),
        progItemsDone: document.getElementById('prog-items-done'),
        progRankIcon: document.getElementById('prog-rank-icon'),
        progRankName: document.getElementById('prog-rank-name'),
        progPercent: document.getElementById('prog-percent'),
        progJourneyFill: document.getElementById('prog-journey-fill'),
        stickersGrid: document.getElementById('stickers-grid'),

        soundButtons: Array.from(document.querySelectorAll('[data-sound-btn]')),
        langButtons: Array.from(document.querySelectorAll('[data-set-lang]')),
        modeButtons: Array.from(document.querySelectorAll('[data-set-mode]'))
      };
    }

    _initSoundState() {
      const enabled = Storage.getSoundEnabled();
      Audio.setEnabled(enabled);
      this._syncSoundButtons();
    }

    _syncSoundButtons() {
      const on = Audio.isEnabled();
      this.el.soundButtons.forEach((btn) => {
        btn.classList.toggle('is-muted', !on);
        const span = btn.querySelector('.sound-icon');
        if (span) span.textContent = on ? '🔊' : '🔇';
        btn.setAttribute('aria-pressed', String(on));
      });
    }

    _syncLanguageButtons() {
      const lang = I18n.getLang();
      this.el.langButtons.forEach((btn) => {
        const active = btn.getAttribute('data-set-lang') === lang;
        btn.classList.toggle('is-selected', active);
        btn.setAttribute('aria-pressed', String(active));
      });
    }

    _syncModeButtons() {
      const mode = Storage.getTidyMode();
      this.el.modeButtons.forEach((btn) => {
        const active = btn.getAttribute('data-set-mode') === mode;
        btn.classList.toggle('is-selected', active);
        btn.setAttribute('aria-pressed', String(active));
      });
    }

    setLanguage(lang) {
      const normalized = lang === 'si' ? 'si' : 'en';
      if (normalized === I18n.getLang()) return;

      I18n.setLang(normalized);
      Storage.setLanguage(normalized);
      Audio.setLanguage(normalized);
      Audio.playClick();

      this._syncLanguageButtons();
      this._applyStaticTranslations();

      // Update live 3D furniture plaques & active screen contents immediately!
      if (this.engine) {
        this.engine.refreshLanguage();
      }

      if (this.currentScreen === 'welcome') {
        this._renderWelcomeStats();
      } else if (this.currentScreen === 'levels') {
        this._renderLevelsGrid();
      } else if (this.currentScreen === 'progress') {
        this._renderProgressScreen();
      } else if (this.currentScreen === 'gameplay') {
        this._refreshGameplayLabels();
      } else if (this.currentScreen === 'complete' && this.lastCompleteResult) {
        this._renderCompleteScreen(this.lastCompleteResult, false);
      }
    }

    setTidyMode(mode) {
      const normalized = mode === 'routine' ? 'routine' : 'free';
      Storage.setTidyMode(normalized);
      Audio.playClick();
      this._syncModeButtons();
      if (this.engine) {
        this.engine.setTidyMode(normalized);
      }
    }

    _applyStaticTranslations() {
      this.el.welcomeTitle.textContent = I18n.t('gameTitle');
      this.el.welcomeSubtitle.textContent = I18n.t('gameSubtitle');
      this.el.completeRibbon.textContent = I18n.t('doorUnlockedRibbon');

      document.querySelectorAll('[data-i18n]').forEach((node) => {
        const key = node.getAttribute('data-i18n');
        if (key) node.textContent = I18n.t(key);
      });

      this.el.btnPeekLeft.title = I18n.t('lookLeftTitle');
      this.el.btnPeekCenter.title = I18n.t('lookCenterTitle');
      this.el.btnPeekRight.title = I18n.t('lookRightTitle');
    }

    _initEngine() {
      this.engine = new Engine(this.el.canvas, {
        onItemSelect: (item) => {
          this.el.objectColorDot.style.backgroundColor = item.colorTag || '#ff9f1c';
          this.el.objectNameText.textContent = I18n.pick(item.name);
          this.el.objectNamePill.classList.add('is-visible');
        },

        onItemDeselect: () => {
          this.el.objectNamePill.classList.remove('is-visible');
        },

        onCorrectPlacement: (item, zone, screenPos, organized, total, streak) => {
          Storage.recordItemOrganized(streak);
          const praise = I18n.getPraise(organized - 1);
          this._spawnCheckBadge(screenPos.x, screenPos.y, praise);
          this._updateStreakPill(streak);

          if (organized < total) {
            this._setFeedback(
              '🌟',
              I18n.t('correctDrop', {
                praise: praise,
                item: I18n.pick(item.name),
                zone: I18n.pick(zone.name)
              }),
              'success',
              2800
            );
          } else {
            this._setFeedback('🎉', I18n.t('allDoneBanner'), 'success', 4000);
          }
        },

        onZoneComplete: (zone, screenPos) => {
          const msg = `✨ ${I18n.t('zoneTidyBadge', { zone: I18n.pick(zone.name) })}`;
          this._spawnZoneTidyBadge(screenPos.x, screenPos.y - 26, msg);
        },

        onWrongPlacement: (item, wrongZone, correctZone) => {
          this._updateStreakPill(0);
          const destName = correctZone ? I18n.pick(correctZone.name) : '';
          const msg = I18n.t('wrongDrop', { item: I18n.pick(item.name), zone: destName });
          this._setFeedback('💡', msg, 'hint', 4200);
          Audio.speak(msg);
        },

        onWrongRoutineOrder: (item, activeZone) => {
          const msg = I18n.t('stepWrongOrder', {
            zone: I18n.pick(activeZone.name),
            item: I18n.pick(item.name)
          });
          this._setFeedback('📋', msg, 'hint', 4200);
          Audio.speak(msg);
        },

        onRoutineStepChange: (info) => {
          this._renderRoutineStepPill(info);
        },

        onRoutineStepAdvance: (info) => {
          if (info && info.zone) {
            const msg = I18n.t('stepComplete', { zone: I18n.pick(info.zone.name) });
            this._setFeedback('📋', msg, 'success', 3200);
          }
        },

        onLockedDoorTap: (remaining) => {
          const msg = remaining === 1
            ? I18n.t('lockedDoorSingle')
            : I18n.t('lockedDoorMulti', { n: remaining });
          this._setFeedback('🔒', msg, 'door', 3200);
          const speech = remaining === 1
            ? I18n.t('lockedDoorSpeechSingle')
            : I18n.t('lockedDoorSpeechMulti', { n: remaining });
          Audio.speak(speech);
        },

        onProgressUpdate: (organized, total, allDone) => {
          this._updateProgressHUD(organized, total, allDone);
        },

        onDoorUnlocked: () => {
          this._updateDoorHUD(true);
          this.el.hudRoutinePill.classList.add('is-hidden');
          this._setFeedback('🔓', I18n.t('doorUnlockedBanner'), 'success', 4000);
        },

        onLevelComplete: (result) => {
          this._handleLevelCompleted(result);
        }
      });

      this.engine.setTidyMode(Storage.getTidyMode());
      const previewLevel = getLevelById(Math.min(Storage.state.unlockedLevel, Levels.length));
      this.engine.loadLevel(previewLevel, 'menu');
    }

    _bindUI() {
      // Language Switcher Buttons across all screens
      this.el.langButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
          Audio.unlock();
          this.setLanguage(btn.getAttribute('data-set-lang'));
        });
      });

      // Tidy Mode Selector Buttons (Free Tidy vs Step-by-Step Routine)
      this.el.modeButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
          Audio.unlock();
          this.setTidyMode(btn.getAttribute('data-set-mode'));
        });
      });

      // Sound toggle buttons across all screens
      this.el.soundButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
          const next = !Audio.isEnabled();
          Audio.setEnabled(next);
          Storage.setSoundEnabled(next);
          this._syncSoundButtons();
          if (next) Audio.playClick();
        });
      });

      // Welcome Screen
      this.el.btnWelcomePlay.addEventListener('click', () => {
        Audio.unlock();
        Audio.playClick();
        const targetLvl = Math.min(Storage.state.unlockedLevel, Levels.length);
        this.startLevel(targetLvl);
      });

      this.el.btnWelcomeLevels.addEventListener('click', () => {
        Audio.unlock();
        Audio.playClick();
        this._showScreen('levels');
      });

      this.el.btnWelcomeProgress.addEventListener('click', () => {
        Audio.unlock();
        Audio.playClick();
        this._showScreen('progress');
      });

      // Level Selection Screen
      this.el.btnLevelsHome.addEventListener('click', () => {
        Audio.playClick();
        this._showScreen('welcome');
      });

      this.el.btnLevelsProgress.addEventListener('click', () => {
        Audio.playClick();
        this._showScreen('progress');
      });

      // Gameplay HUD Buttons
      this.el.btnHudHome.addEventListener('click', () => {
        Audio.playClick();
        this.engine.setMode('menu');
        this._showScreen('welcome');
      });

      this.el.btnHudLevels.addEventListener('click', () => {
        Audio.playClick();
        this.engine.setMode('menu');
        this._showScreen('levels');
      });

      this.el.btnHudRestart.addEventListener('click', () => {
        Audio.playClick();
        this.startLevel(this.currentLevelId);
      });

      this.el.btnHudHint.addEventListener('click', () => {
        const res = this.engine.triggerHint();
        if (res) {
          const msg = I18n.t('hintPrompt', {
            item: I18n.pick(res.item.name),
            zone: I18n.pick(res.zone.name)
          });
          this._setFeedback('💡', msg, 'hint', 4500);
          Audio.speak(msg);
        }
      });

      // Gentle 3D Room Peek Buttons
      const setPeek = (dir) => {
        Audio.playClick();
        this.engine.setCameraPeek(dir);
        this.el.btnPeekLeft.classList.toggle('is-active', dir === -1);
        this.el.btnPeekCenter.classList.toggle('is-active', dir === 0);
        this.el.btnPeekRight.classList.toggle('is-active', dir === 1);
      };
      this.el.btnPeekLeft.addEventListener('click', () => setPeek(-1));
      this.el.btnPeekCenter.addEventListener('click', () => setPeek(0));
      this.el.btnPeekRight.addEventListener('click', () => setPeek(1));

      // Level Completed Screen
      this.el.btnCompleteNext.addEventListener('click', () => {
        Audio.playClick();
        if (this.currentLevelId < Levels.length) {
          this.startLevel(this.currentLevelId + 1);
        } else {
          this._showScreen('progress');
        }
      });

      this.el.btnCompleteReplay.addEventListener('click', () => {
        Audio.playClick();
        this.startLevel(this.currentLevelId);
      });

      this.el.btnCompleteLevels.addEventListener('click', () => {
        Audio.playClick();
        this.engine.setMode('menu');
        this._showScreen('levels');
      });

      // Game Progress Screen
      this.el.btnProgressHome.addEventListener('click', () => {
        Audio.playClick();
        this._showScreen('welcome');
      });

      this.el.btnProgressLevels.addEventListener('click', () => {
        Audio.playClick();
        this._showScreen('levels');
      });

      this.el.btnProgressContinue.addEventListener('click', () => {
        Audio.playClick();
        const targetLvl = Math.min(Storage.state.unlockedLevel, Levels.length);
        this.startLevel(targetLvl);
      });

      // Two-tap child-safe progress reset
      this.el.btnProgressReset.addEventListener('click', () => {
        if (!this.resetConfirmArmed) {
          this.resetConfirmArmed = true;
          this.el.btnProgressReset.classList.add('is-confirming');
          this.el.btnProgressReset.textContent = I18n.t('resetConfirm');
          Audio.playClick();
          clearTimeout(this.resetConfirmTimer);
          this.resetConfirmTimer = setTimeout(() => {
            this._disarmResetButton();
          }, 3500);
        } else {
          Storage.resetAll();
          Audio.playSoftReturn();
          this._disarmResetButton();
          this.currentLevelId = 1;
          this._renderProgressScreen();
          this._renderWelcomeStats();
          this.engine.loadLevel(getLevelById(1), 'menu');
        }
      });
    }

    _disarmResetButton() {
      this.resetConfirmArmed = false;
      this.el.btnProgressReset.classList.remove('is-confirming');
      this.el.btnProgressReset.textContent = I18n.t('resetProgress');
    }

    _showScreen(name) {
      this.currentScreen = name;
      Object.keys(this.el.screens).forEach((key) => {
        this.el.screens[key].classList.toggle('is-active', key === name);
      });

      if (name !== 'gameplay') {
        this.el.objectNamePill.classList.remove('is-visible');
      }

      if (name === 'welcome') {
        this._renderWelcomeStats();
        this.engine.setMode('menu');
      } else if (name === 'levels') {
        this._renderLevelsGrid();
        this.engine.setMode('menu');
      } else if (name === 'progress') {
        this._disarmResetButton();
        this._renderProgressScreen();
        this.engine.setMode('menu');
      }
    }

    startLevel(levelId) {
      const lvl = getLevelById(levelId);
      this.currentLevelId = lvl.id;
      Storage.setLastPlayedLevel(lvl.id);

      // Reset camera peek indicator
      this.el.btnPeekLeft.classList.remove('is-active');
      this.el.btnPeekCenter.classList.add('is-active');
      this.el.btnPeekRight.classList.remove('is-active');
      this._updateStreakPill(0);

      // Clear stray floating FX
      this.el.fxLayer.innerHTML = '';

      this.engine.setTidyMode(Storage.getTidyMode());
      this.engine.loadLevel(lvl, 'playing');

      this._refreshGameplayLabels();
      this._showScreen('gameplay');
    }

    _refreshGameplayLabels() {
      const lvl = getLevelById(this.currentLevelId);
      if (!lvl) return;

      this.el.hudLevelBadge.textContent = lvl.badge;
      this.el.hudLevelNum.textContent = I18n.t('levelPrefix', { n: lvl.id });
      this.el.hudLevelName.textContent = I18n.pick(lvl.title);

      this._updateProgressHUD(this.engine.organizedCount, this.engine.totalCount, this.engine.isCompleted);
      this._updateDoorHUD(this.engine.door ? this.engine.door.unlocked : false);
      this._renderRoutineStepPill(this.engine.getRoutineInfo());
      this._updateStreakPill(this.engine.streak);

      if (!this.engine.isCompleted) {
        this._setFeedback('🌱', `${I18n.t('habitPrefix')} ${I18n.pick(lvl.habit)}`, 'default', 0);
      }
    }

    _renderRoutineStepPill(info) {
      if (!info || info.allStepsDone || !info.zone || this.engine.isCompleted) {
        this.el.hudRoutinePill.classList.add('is-hidden');
        return;
      }
      this.el.hudRoutinePill.classList.remove('is-hidden');
      this.el.hudRoutineStep.textContent = I18n.t('stepPrefix', {
        step: info.step,
        total: info.totalSteps
      });
      this.el.hudRoutineGoal.textContent = I18n.t('stepGoal', {
        zone: I18n.pick(info.zone.name)
      });
    }

    _updateStreakPill(streak) {
      if (streak >= 2) {
        this.el.hudStreakPill.classList.remove('is-hidden');
        this.el.hudStreakText.textContent = I18n.t('streakBadge', { n: streak });
      } else {
        this.el.hudStreakPill.classList.add('is-hidden');
      }
    }

    _updateProgressHUD(organized, total, allDone) {
      const remaining = Math.max(0, total - organized);
      const pct = total > 0 ? Math.round((organized / total) * 100) : 0;

      this.el.hudOrganizedText.textContent = I18n.t('organizedHud', { done: organized, total: total });
      this.el.hudRemainingPill.textContent = remaining === 0 ? I18n.t('allTidy') : I18n.t('remainingLeft', { n: remaining });
      this.el.hudRemainingPill.classList.toggle('is-done', remaining === 0);
      this.el.hudProgressFill.style.width = `${pct}%`;
      this.el.hudProgressTrack.setAttribute('aria-valuenow', String(pct));

      if (!allDone) {
        this._updateDoorHUD(false);
      }
    }

    _updateDoorHUD(unlocked) {
      this.el.hudDoorPill.classList.toggle('door-status-pill--locked', !unlocked);
      this.el.hudDoorPill.classList.toggle('door-status-pill--unlocked', unlocked);
      this.el.hudDoorIcon.textContent = unlocked ? '🔓' : '🔒';
      this.el.hudDoorLabel.textContent = unlocked ? I18n.t('doorOpen') : I18n.t('doorLocked');
    }

    _setFeedback(emoji, text, tone, durationMs) {
      clearTimeout(this.feedbackTimeout);
      const b = this.el.feedbackBanner;
      b.classList.remove('feedback-banner--success', 'feedback-banner--hint', 'feedback-banner--door');
      if (tone === 'success') b.classList.add('feedback-banner--success');
      if (tone === 'hint') b.classList.add('feedback-banner--hint');
      if (tone === 'door') b.classList.add('feedback-banner--door');

      this.el.feedbackEmoji.textContent = emoji || '✨';
      this.el.feedbackText.textContent = text;

      if (durationMs && durationMs > 0) {
        this.feedbackTimeout = setTimeout(() => {
          const lvl = getLevelById(this.currentLevelId);
          if (this.currentScreen === 'gameplay' && !this.engine.isCompleted && lvl) {
            this._setFeedback('🌱', `${I18n.t('habitPrefix')} ${I18n.pick(lvl.habit)}`, 'default', 0);
          }
        }, durationMs);
      }
    }

    _spawnCheckBadge(x, y, text) {
      const el = document.createElement('div');
      el.className = 'fx-check-badge';
      el.style.left = `${Math.max(85, Math.min(global.innerWidth - 85, x))}px`;
      el.style.top = `${Math.max(95, Math.min(global.innerHeight - 95, y))}px`;
      el.innerHTML = `<span class="fx-check-circle">✓</span><span>${text}</span>`;
      this.el.fxLayer.appendChild(el);
      setTimeout(() => {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, 1200);
    }

    _spawnZoneTidyBadge(x, y, text) {
      const el = document.createElement('div');
      el.className = 'fx-zone-badge';
      el.style.left = `${Math.max(105, Math.min(global.innerWidth - 105, x))}px`;
      el.style.top = `${Math.max(95, Math.min(global.innerHeight - 95, y))}px`;
      el.textContent = text;
      this.el.fxLayer.appendChild(el);
      setTimeout(() => {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, 1580);
    }

    _handleLevelCompleted(result) {
      this.lastCompleteResult = result;
      Storage.completeLevel(result.level.id, result.stars, result.mistakes, Levels.length);
      this._renderCompleteScreen(result, true);
      this._showScreen('complete');
    }

    _renderCompleteScreen(result, replayStarsAnim) {
      const lvl = result.level;
      const isFinal = lvl.id >= Levels.length;

      this.el.completeRibbon.textContent = I18n.t('doorUnlockedRibbon');
      this.el.completeHeadline.textContent = I18n.t('amazingTitle');
      this.el.completeSubtitle.textContent = isFinal
        ? I18n.t('completeFinalSubtitle')
        : I18n.t('completeSubtitle', { n: result.organizedCount, title: I18n.pick(lvl.title) });

      this.el.completeStickerIcon.textContent = lvl.badge;
      this.el.completeStickerName.textContent = I18n.pick(lvl.stickerName);
      this.el.completeHabitText.textContent = I18n.pick(lvl.habit);

      const starEls = Array.from(this.el.completeStars.querySelectorAll('.big-star'));
      starEls.forEach((s, idx) => {
        if (replayStarsAnim) {
          s.classList.remove('is-earned');
          void s.offsetWidth;
        }
        s.classList.toggle('is-earned', idx < result.stars);
      });

      this.el.completeNextLabel.textContent = isFinal
        ? I18n.t('seeProgressBtn')
        : I18n.t('nextLevelBtn', { n: lvl.id + 1 });
    }

    _renderWelcomeStats() {
      const sum = Storage.getSummary(Levels.length);
      const rank = I18n.getRank(sum.completedCount);
      this.el.welcomeStars.textContent = `${sum.totalStars} / ${sum.maxStars}`;
      this.el.welcomeRooms.textContent = `${sum.completedCount} / ${sum.totalLevels}`;
      this.el.welcomeRankPill.textContent = `${rank.icon} ${rank.name}`;
      this.el.welcomePlayLabel.textContent = I18n.t('playLevel', {
        n: Math.min(sum.unlockedLevel, Levels.length)
      });
    }

    _renderLevelsGrid() {
      const unlockedMax = Storage.state.unlockedLevel;
      const grid = this.el.levelsGrid;
      grid.innerHTML = '';

      Levels.forEach((lvl) => {
        const unlocked = Storage.isLevelUnlocked(lvl.id);
        const stars = Storage.getLevelStars(lvl.id);
        const isCurrent = lvl.id === unlockedMax && stars === 0;

        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'level-card';
        card.style.setProperty('--card-bg', lvl.cardColor);
        if (!unlocked) card.classList.add('is-locked');
        if (isCurrent) card.classList.add('is-current');
        card.setAttribute('role', 'listitem');
        card.disabled = !unlocked;

        const starsHtml = [1, 2, 3]
          .map((n) => `<span class="${n <= stars ? 'star-on' : 'star-off'}">⭐</span>`)
          .join('');

        const metaText = `${I18n.t('itemsCount', { n: lvl.items.length })} • ${I18n.t('spotsCount', { n: lvl.zones.length })}`;
        card.innerHTML = `
          <span class="level-card-num">${I18n.t('levelPrefix', { n: lvl.id })}</span>
          <div class="level-card-badge">${unlocked ? lvl.badge : '🔒'}</div>
          <div class="level-card-title">${I18n.pick(lvl.title)}</div>
          <div class="level-card-meta">${metaText}</div>
          ${
            unlocked
              ? `<div class="level-card-stars" aria-label="${stars} of 3 stars">${starsHtml}</div>`
              : `<div class="level-lock-pill">${I18n.t('finishPrev', { n: lvl.id - 1 })}</div>`
          }
        `;

        if (unlocked) {
          card.addEventListener('click', () => {
            Audio.unlock();
            Audio.playClick();
            this.startLevel(lvl.id);
          });
        }

        grid.appendChild(card);
      });
    }

    _renderProgressScreen() {
      const sum = Storage.getSummary(Levels.length);
      const pct = Math.round((sum.completedCount / sum.totalLevels) * 100);
      const rank = I18n.getRank(sum.completedCount);

      this.el.progTotalStars.textContent = `${sum.totalStars} / ${sum.maxStars}`;
      this.el.progRoomsDone.textContent = `${sum.completedCount} / ${sum.totalLevels}`;
      this.el.progItemsDone.textContent = String(sum.totalItemsOrganized);
      this.el.progRankIcon.textContent = rank.icon;
      this.el.progRankName.textContent = rank.name;
      this.el.progPercent.textContent = `${pct}%`;
      this.el.progJourneyFill.style.width = `${pct}%`;

      const grid = this.el.stickersGrid;
      grid.innerHTML = '';

      Levels.forEach((lvl) => {
        const rec = Storage.getLevelRecord(lvl.id);
        const earned = Boolean(rec);
        const stars = rec ? rec.stars : 0;

        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'sticker-card' + (earned ? '' : ' is-unearned');
        card.disabled = !Storage.isLevelUnlocked(lvl.id);

        const starsMini = earned ? '⭐'.repeat(stars) : '🔒';
        card.innerHTML = `
          <span class="sticker-card-icon">${lvl.badge}</span>
          <span class="sticker-card-name">${earned ? I18n.pick(lvl.stickerName) : I18n.t('lockedUnknown')}</span>
          <span class="sticker-card-room">${I18n.t('levelPrefix', { n: lvl.id })}: ${I18n.pick(lvl.shortTitle)}</span>
          ${earned ? `<span class="sticker-habit-text">🌱 ${I18n.pick(lvl.habit)}</span>` : ''}
          <span style="font-size:0.86rem;">${starsMini}</span>
        `;

        if (Storage.isLevelUnlocked(lvl.id)) {
          card.addEventListener('click', () => {
            Audio.unlock();
            Audio.playClick();
            this.startLevel(lvl.id);
          });
        }
        grid.appendChild(card);
      });
    }
  }

  global.addEventListener('DOMContentLoaded', () => {
    global.HLR.App = new HappyLittleRoomApp();
  });
})(window);
