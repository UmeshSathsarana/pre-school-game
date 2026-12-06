/* ==========================================================================
   HAPPY LITTLE ROOM — Bilingual Internationalization (English / සිංහල)
   Complete, natural preschool-friendly translations for every screen, button,
   good-habit lesson, feedback message, praise phrase, medal, and voice tag.
   ========================================================================== */

(function (global) {
  'use strict';

  const DICT = {
    en: {
      gameTitle: 'Happy Little Room',
      gameSubtitle: 'Drag each toy, book & everyday item to its cozy home to build tidy habits and unlock the magic door!',
      playNow: 'Play Now',
      playLevel: 'Play Level {n}',
      levels: 'Levels',
      progress: 'Progress',
      starsLabel: 'Stars',
      roomsLabel: 'Rooms',
      habitsLabel: 'Habits',
      chooseRoom: 'Choose a Room',
      chooseRoomSub: 'Clean each room to learn a good habit and unlock the next adventure!',
      modeFree: 'Free Tidy',
      modeFreeDesc: 'Tidy items in any order (Ages 3–4)',
      modeRoutine: 'Step-by-Step Routine',
      modeRoutineDesc: 'Follow tidy steps in order (Ages 4–6)',
      levelPrefix: 'Level {n}',
      itemsCount: '{n} Items',
      spotsCount: '{n} Spots',
      finishPrev: 'Finish Level {n}',
      organizedHud: '{done} / {total} Items Organized',
      remainingLeft: '{n} left',
      allTidy: 'All Tidy!',
      doorLocked: 'Locked',
      doorOpen: 'Open!',
      habitPrefix: 'Good Habit:',
      stepPrefix: 'Step {step}/{total}:',
      stepGoal: 'Put away {zone} first!',
      stepWrongOrder: 'Let’s finish {zone} first! Put the {item} away next.',
      stepComplete: 'Step complete! Next up: {zone}!',
      zoneTidyBadge: '{zone} Tidy!',
      streakBadge: 'Neat Streak x{n}!',
      hintPrompt: 'Hint: Drag the {item} to the {zone}!',
      wrongDrop: 'Almost! Try putting the {item} in the {zone}!',
      correctDrop: '{praise} {item} is in the {zone}!',
      allDoneBanner: 'All items organized! Watch the magic door unlock!',
      doorUnlockedBanner: 'Amazing! You did it! The door is open!',
      lockedDoorSingle: 'Door is locked! Organize 1 more item to unlock it!',
      lockedDoorMulti: 'Door is locked! Organize {n} more items to unlock it!',
      lockedDoorSpeechSingle: 'Let us tidy 1 more item first!',
      lockedDoorSpeechMulti: 'Let us tidy {n} more items first!',
      doorUnlockedRibbon: '🎉 Door Unlocked! 🎉',
      amazingTitle: 'Amazing! You did it!',
      completeSubtitle: 'You organized all {n} items in {title}!',
      completeFinalSubtitle: 'You mastered all 15 tidy rooms! You are a Super Tidy Hero!',
      stickerEarned: 'Sticker Earned!',
      habitLearned: 'Good Habit Practiced:',
      nextLevelBtn: 'Next: Level {n}',
      seeProgressBtn: 'See My Progress',
      playAgain: 'Play Again',
      allRooms: 'All Rooms',
      progressTitle: 'My Progress & Good Habits',
      progressSub: 'Look how neat, tidy, and responsible you are becoming!',
      starsCollected: 'Stars Collected',
      roomsCleaned: 'Rooms Cleaned',
      itemsOrganized: 'Items Organized',
      neatnessRank: 'Tidy Hero Rank',
      journeyTitle: 'Super Tidy Journey (15 Rooms)',
      stickersTitle: 'My Room Stickers & Good Habits',
      continuePlaying: 'Continue Playing',
      resetProgress: 'Reset Progress',
      resetConfirm: 'Tap again to reset?',
      lockedUnknown: '???',
      lookLeftTitle: 'Peek Left',
      lookCenterTitle: 'Center View',
      lookRightTitle: 'Peek Right',
      ranks: [
        { min: 0, icon: '🌱', name: 'Little Helper' },
        { min: 3, icon: '⭐', name: 'Tidy Buddy' },
        { min: 7, icon: '🏅', name: 'Neat Explorer' },
        { min: 11, icon: '🎖️', name: 'Habit Star' },
        { min: 15, icon: '👑', name: 'Super Tidy Hero' }
      ],
      praises: [
        'Great job!',
        'Awesome!',
        'So tidy!',
        'Wonderful!',
        'Yay! Nice work!',
        'Super helper!',
        'So neat!'
      ]
    },

    si: {
      gameTitle: 'සතුටු පුංචි කාමරය',
      gameSubtitle: 'හැම සෙල්ලම් බඩුවක්ම, පොතක්ම සහ බඩු භාණ්ඩයක්ම නියමිත තැනින් තියලා පිළිවෙල පුරුදු වී මැජික් දොර අරිමු!',
      playNow: 'සෙල්ලම් කරන්න',
      playLevel: 'මට්ටම {n} සෙල්ලම් කරන්න',
      levels: 'මට්ටම්',
      progress: 'ප්‍රගතිය',
      starsLabel: 'තරු',
      roomsLabel: 'කාමර',
      habitsLabel: 'හොඳ පුරුදු',
      chooseRoom: 'කාමරයක් තෝරන්න',
      chooseRoomSub: 'හැම කාමරයක්ම පිළිවෙල කරලා හොඳ පුරුද්දක් ඉගෙනගෙන ඊළඟ කාමරය අරිමු!',
      modeFree: 'නිදහස් පිළිවෙල',
      modeFreeDesc: 'ඕනෑම පිළිවෙලකට අස් කරන්න (වයස 3–4)',
      modeRoutine: 'පියවරෙන් පියවර',
      modeRoutineDesc: 'නියමිත පියවර අනුව පිළිවෙල කරන්න (වයස 4–6)',
      levelPrefix: 'මට්ටම {n}',
      itemsCount: 'අයිතම {n}',
      spotsCount: 'තැන් {n}',
      finishPrev: 'මට්ටම {n} අවසන් කරන්න',
      organizedHud: 'අයිතම {total} න් {done} ක් පිළිවෙලයි',
      remainingLeft: 'තව {n} ක්',
      allTidy: 'හරිම පිළිවෙලයි!',
      doorLocked: 'අගුළු දමා ඇත',
      doorOpen: 'විවෘතයි!',
      habitPrefix: 'හොඳ පුරුද්ද:',
      stepPrefix: 'පියවර {step}/{total}:',
      stepGoal: 'මුලින්ම {zone} පිළිවෙල කරමු!',
      stepWrongOrder: 'මුලින්ම {zone} අවසන් කරමු! ඊළඟට {item} තියමු.',
      stepComplete: 'පියවර සම්පූර්ණයි! ඊළඟට: {zone}!',
      zoneTidyBadge: '{zone} පිළිවෙලයි!',
      streakBadge: 'පිට පිට හරි x{n}!',
      hintPrompt: 'උදව්වක්: {item} අරගෙන {zone} වෙත දමන්න!',
      wrongDrop: 'තව ටිකයි! {item} තියන්නේ {zone} තුළයි!',
      correctDrop: '{praise} {item} නියමිත තැන වන {zone} තුළ තැබුවා!',
      allDoneBanner: 'සියල්ල පිළිවෙලයි! දැන් මැජික් දොර ඇරෙන හැටි බලන්න!',
      doorUnlockedBanner: 'අපූරුයි! ඔබ එය කළා! දොර විවෘත වුණා!',
      lockedDoorSingle: 'දොර අගුළු දමා ඇත! දොර අරින්න තව අයිතම 1 ක් පිළිවෙල කරන්න!',
      lockedDoorMulti: 'දොර අගුළු දමා ඇත! දොර අරින්න තව අයිතම {n} ක් පිළිවෙල කරන්න!',
      lockedDoorSpeechSingle: 'මුලින්ම තව අයිතම එකක් පිළිවෙල කරමු!',
      lockedDoorSpeechMulti: 'මුලින්ම තව අයිතම {n} ක් පිළිවෙල කරමු!',
      doorUnlockedRibbon: '🎉 දොර විවෘත වුණා! 🎉',
      amazingTitle: 'අපූරුයි! ඔබ එය කළා!',
      completeSubtitle: '{title} හි අයිතම {n} ම හරිම ලස්සනට පිළිවෙල කළා!',
      completeFinalSubtitle: 'කාමර 15 ම සාර්ථකව පිළිවෙල කළා! ඔබ සුපිරි පිළිවෙල වීරයෙක්!',
      stickerEarned: 'ලැබුණු ස්ටිකරය!',
      habitLearned: 'පුරුදු වූ හොඳ පුරුද්ද:',
      nextLevelBtn: 'ඊළඟට: මට්ටම {n}',
      seeProgressBtn: 'මගේ ප්‍රගතිය බලන්න',
      playAgain: 'නැවත සෙල්ලම් කරන්න',
      allRooms: 'සියලු කාමර',
      progressTitle: 'මගේ ප්‍රගතිය සහ හොඳ පුරුදු',
      progressSub: 'බලන්න ඔබ කොච්චර පිළිවෙල සහ දක්ෂ ළමයෙක් වෙලාද කියලා!',
      starsCollected: 'එකතු කළ තරු',
      roomsCleaned: 'පිරිසිදු කළ කාමර',
      itemsOrganized: 'පිළිවෙල කළ බඩු',
      neatnessRank: 'පිළිවෙල පදක්කම',
      journeyTitle: 'සුපිරි පිළිවෙල ගමන (කාමර 15)',
      stickersTitle: 'මගේ කාමර ස්ටිකර් සහ හොඳ පුරුදු',
      continuePlaying: 'දිගටම සෙල්ලම් කරන්න',
      resetProgress: 'ප්‍රගතිය මකන්න',
      resetConfirm: 'ඇත්තටම මකන්නද? නැවත ඔබන්න',
      lockedUnknown: '???',
      lookLeftTitle: 'වම බලන්න',
      lookCenterTitle: 'මැද බලන්න',
      lookRightTitle: 'දකුණ බලන්න',
      ranks: [
        { min: 0, icon: '🌱', name: 'පුංචි උදව්කරු' },
        { min: 3, icon: '⭐', name: 'පිළිවෙල මිතුරා' },
        { min: 7, icon: '🏅', name: 'දක්ෂ පිරිසිදු කරන්නා' },
        { min: 11, icon: '🎖️', name: 'හොඳ පුරුදු තරුව' },
        { min: 15, icon: '👑', name: 'සුපිරි පිළිවෙල වීරයා' }
      ],
      praises: [
        'හරිම ලස්සනයි!',
        'අපූරුයි!',
        'ගොඩක් පිළිවෙලයි!',
        'නියමයි!',
        'ශා! දක්ෂ ළමයා!',
        'හරිම හොඳයි!',
        'සුපිරි උදව්කරු!'
      ]
    }
  };

  class I18nManager {
    constructor() {
      this.lang = 'en';
    }

    setLang(lang) {
      this.lang = lang === 'si' ? 'si' : 'en';
      if (typeof document !== 'undefined' && document.documentElement) {
        document.documentElement.lang = this.lang === 'si' ? 'si' : 'en';
        document.documentElement.classList.toggle('lang-si', this.lang === 'si');
      }
    }

    getLang() {
      return this.lang;
    }

    t(key, params) {
      const table = DICT[this.lang] || DICT.en;
      let str = table[key] !== undefined ? table[key] : DICT.en[key] || key;
      if (params && typeof str === 'string') {
        Object.keys(params).forEach((k) => {
          str = str.replace(new RegExp(`\\{${k}\\}`, 'g'), String(params[k]));
        });
      }
      return str;
    }

    // Pick localized value from either a { en, si } object or plain string
    pick(val) {
      if (val && typeof val === 'object') {
        return val[this.lang] || val.en || '';
      }
      return val || '';
    }

    getPraise(index) {
      const list = (DICT[this.lang] || DICT.en).praises;
      return list[Math.abs(index || 0) % list.length];
    }

    getRank(completedCount) {
      const ranks = (DICT[this.lang] || DICT.en).ranks;
      let best = ranks[0];
      for (let i = 0; i < ranks.length; i++) {
        if (completedCount >= ranks[i].min) {
          best = ranks[i];
        }
      }
      return best;
    }
  }

  global.HLR = global.HLR || {};
  global.HLR.I18n = new I18nManager();
})(window);
