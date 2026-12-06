/* ==========================================================================
   HAPPY LITTLE ROOM — 15 Bilingual Preschool Levels (English / සිංහල)
   Every room teaches a real-life child tidiness & daily responsibility habit
   with reusable 3D room themes, drop zones, routine step order, and objects.
   ========================================================================== */

(function (global) {
  'use strict';

  function bi(en, si) {
    return { en, si };
  }

  const LEVELS = [
    // ======================================================================
    // LEVEL 1: CLEAN MY BEDROOM (5 items, 3 zones)
    // ======================================================================
    {
      id: 1,
      title: bi('Clean My Bedroom', 'මගේ නිදන කාමරය පිරිසිදු කරමු'),
      shortTitle: bi('Bedroom', 'නිදන කාමරය'),
      badge: '🛏️',
      stickerName: bi('Tidy Bear', 'පිළිවෙල වලසා'),
      habit: bi(
        'Put toys, books, and shoes in their own places after playing!',
        'සෙල්ලම් කළ පසු සෙල්ලම් බඩු, පොත් සහ සපත්තු නියමිත තැන්වලින් තියමු!'
      ),
      instruction: bi(
        'Put each toy, book, and shoe in its right home to unlock the door!',
        'මැජික් දොර අරින්න හැම සෙල්ලම් බඩුවක්ම, පොතක්ම සහ සපත්තු නියමිත තැනට දමන්න!'
      ),
      cardColor: '#ffe8d6',
      accentHex: '#ff9f1c',
      environment: 'room',
      skyBgColor: '#dfeffa',
      wallColor: '#fff8ec',
      wallAccent: '#e2f1ff',
      wallPattern: 'stripes',
      sideWallColor: '#fff5e4',
      floorStyle: 'wood',
      floorColorA: '#e8c596',
      curtainColor: '#9ad4f5',
      doorColor: '#f2a463',
      doorPanelColor: '#ffc98b',
      windowX: -0.35,
      rug: { primary: '#fff4dc', secondary: '#a9d7f5', style: 'striped', w: 5.2, d: 3.6, x: 0.0, z: 0.85 },
      wallArt: [
        { kind: 'rainbow', pos: [-3.2, 3.05, -4.16], size: 1.05 },
        { kind: 'sun', pos: [-5.14, 3.0, -0.3], rotY: Math.PI / 2, size: 1.0 }
      ],
      decor: [
        { type: 'bed', position: [-3.95, 0, -2.55], rotationY: 0, color: 0x8ecae6 },
        { type: 'potted_plant', position: [1.55, 0, -3.55] }
      ],
      routineOrder: ['toy_basket', 'bookshelf', 'shoe_rack'],
      zones: [
        { id: 'bookshelf', name: bi('Bookshelf', 'පොත් රාක්කය'), shortLabel: bi('Books', 'පොත්'), furniture: 'bookshelf', position: [-4.15, 0, 1.35], rotationY: Math.PI / 2.3, accentColor: '#3a86ff' },
        { id: 'toy_basket', name: bi('Toy Basket', 'සෙල්ලම් කූඩය'), shortLabel: bi('Toys', 'සෙල්ලම් බඩු'), furniture: 'toy_basket', position: [-0.45, 0, -3.15], rotationY: 0, accentColor: '#ff9f1c' },
        { id: 'shoe_rack', name: bi('Shoe Rack', 'සපත්තු රාක්කය'), shortLabel: bi('Shoes', 'සපත්තු'), furniture: 'shoe_rack', position: [4.05, 0, 1.15], rotationY: -Math.PI / 2.3, accentColor: '#4cc9f0' }
      ],
      items: [
        { id: 'l1_teddy', name: bi('Teddy Bear', 'ටෙඩී වලසා'), colorTag: '#b57a4a', model: 'teddy_bear', targetZone: 'toy_basket', startPos: [-1.45, 0, 0.35], startRotY: 0.3 },
        { id: 'l1_ball', name: bi('Red Ball', 'රතු බෝලය'), colorTag: '#ef476f', model: 'red_ball', targetZone: 'toy_basket', startPos: [0.95, 0, 1.95], startRotY: 0.1 },
        { id: 'l1_book1', name: bi('Story Book', 'කතන්දර පොත'), colorTag: '#ef476f', model: 'story_book', modelOpts: { colorHex: '#ef476f', label: '★' }, targetZone: 'bookshelf', startPos: [-1.75, 0, 2.05], startRotY: 0.45 },
        { id: 'l1_book2', name: bi('Blue Book', 'නිල් පොත'), colorTag: '#3a86ff', model: 'story_book', modelOpts: { colorHex: '#3a86ff', label: '♥' }, targetZone: 'bookshelf', startPos: [0.15, 0, -0.55], startRotY: -0.35 },
        { id: 'l1_shoes', name: bi('Blue Shoes', 'නිල් සපත්තු'), colorTag: '#3a86ff', model: 'blue_shoes', targetZone: 'shoe_rack', startPos: [1.95, 0, 0.55], startRotY: -0.25 }
      ]
    },

    // ======================================================================
    // LEVEL 2: ORGANIZE MY TOYS (6 items, 3 zones)
    // ======================================================================
    {
      id: 2,
      title: bi('Organize My Toys', 'සෙල්ලම් බඩු පිළිවෙල කරමු'),
      shortTitle: bi('My Toys', 'සෙල්ලම් බඩු'),
      badge: '🧸',
      stickerName: bi('Toy Hero', 'සෙල්ලම් වීරයා'),
      habit: bi(
        'Sort similar toys together so you can easily find them tomorrow!',
        'එකම වර්ගයේ සෙල්ලම් බඩු එකට තියලා හෙටත් ලේසියෙන් හොයාගමු!'
      ),
      instruction: bi(
        'Sort plush friends, blocks, and fun vehicles into their own spots!',
        'මෘදු සෙල්ලම් බඩු, කුට්ටි සහ වාහන ඒවාට නියමිත තැන්වලට වෙන් කරන්න!'
      ),
      cardColor: '#fff3c4',
      accentHex: '#ffbe0b',
      environment: 'room',
      skyBgColor: '#e2f3ff',
      wallColor: '#fffbe6',
      wallAccent: '#dcf3ff',
      wallPattern: 'clouds',
      sideWallColor: '#fff7d9',
      floorStyle: 'wood',
      floorColorA: '#eccb9d',
      curtainColor: '#ffb703',
      doorColor: '#52b788',
      doorPanelColor: '#74c69d',
      windowX: -0.45,
      rug: { primary: '#fff5dc', secondary: '#ff9aa2', style: 'rainbow', round: true, radius: 2.65, x: -0.1, z: 0.85 },
      wallArt: [{ kind: 'bear', pos: [-3.35, 3.05, -4.16], size: 1.05 }],
      decor: [
        { type: 'teepee', position: [-4.05, 0, -2.95], rotationY: 0.5 },
        { type: 'bunting', position: [-0.45, 4.45, -4.12] },
        { type: 'potted_plant', position: [1.55, 0, -3.55] }
      ],
      routineOrder: ['toy_basket', 'storage_box', 'toy_shelf'],
      zones: [
        { id: 'toy_basket', name: bi('Plush Basket', 'මෘදු සෙල්ලම් කූඩය'), shortLabel: bi('Plush', 'මෘදු බඩු'), furniture: 'toy_basket', position: [-4.05, 0, 1.05], rotationY: Math.PI / 2.6, accentColor: '#ff758f' },
        { id: 'storage_box', name: bi('Block Box', 'කුට්ටි පෙට්ටිය'), shortLabel: bi('Blocks', 'කුට්ටි'), furniture: 'storage_box', position: [-0.45, 0, -3.15], rotationY: 0, accentColor: '#ffbe0b' },
        { id: 'toy_shelf', name: bi('Vehicle Shelf', 'වාහන රාක්කය'), shortLabel: bi('Vehicles', 'වාහන'), furniture: 'low_shelf', position: [4.0, 0, 1.05], rotationY: -Math.PI / 2.4, accentColor: '#3a86ff' }
      ],
      items: [
        { id: 'l2_teddy', name: bi('Teddy Bear', 'ටෙඩී වලසා'), colorTag: '#b57a4a', model: 'teddy_bear', targetZone: 'toy_basket', startPos: [-1.75, 0, 1.85], startRotY: 0.25 },
        { id: 'l2_bunny', name: bi('Plush Bunny', 'හාවා පැටියා'), colorTag: '#ff9ebb', model: 'plush_bunny', targetZone: 'toy_basket', startPos: [1.45, 0, -0.55], startRotY: -0.3 },
        { id: 'l2_blocks', name: bi('Alphabet Blocks', 'අකුරු කුට්ටි'), colorTag: '#ef476f', model: 'wooden_blocks', targetZone: 'storage_box', startPos: [-0.15, 0, 2.25], startRotY: 0.4 },
        { id: 'l2_rings', name: bi('Rainbow Rings', 'දේදුනු වළලු'), colorTag: '#ff9f1c', model: 'rainbow_rings', targetZone: 'storage_box', startPos: [-1.55, 0, -0.45], startRotY: 0.1 },
        { id: 'l2_car', name: bi('Blue Toy Car', 'නිල් සෙල්ලම් කාර්'), colorTag: '#3a86ff', model: 'blue_car', targetZone: 'toy_shelf', startPos: [1.65, 0, 1.75], startRotY: -0.5 },
        { id: 'l2_robot', name: bi('Toy Robot', 'රොබෝ සෙල්ලම් බඩුව'), colorTag: '#56cfe1', model: 'toy_robot', targetZone: 'toy_shelf', startPos: [0.15, 0, 0.55], startRotY: 0.15 }
      ]
    },

    // ======================================================================
    // LEVEL 3: CLEAN MY CLASSROOM (7 items, 4 zones)
    // ======================================================================
    {
      id: 3,
      title: bi('Clean My Classroom', 'පන්ති කාමරය පිරිසිදු කරමු'),
      shortTitle: bi('Classroom', 'පන්ති කාමරය'),
      badge: '📚',
      stickerName: bi('Smart Owl', 'දක්ෂ බකමූණා'),
      habit: bi(
        'Keep your study desk, pencils, and classroom books neat and ready!',
        'පාඩම් මේසය, පැන්සල් සහ පොත් හැමදාම පිළිවෙලට තබා ගනිමු!'
      ),
      instruction: bi(
        'Put books, pencils, crayons, and blocks away for a tidy classroom!',
        'පොත්, පැන්සල්, පාට කූරු සහ කුට්ටි නියමිත තැන්වලින් තියලා පන්තිය පිරිසිදු කරමු!'
      ),
      cardColor: '#d8f3dc',
      accentHex: '#40916c',
      environment: 'room',
      skyBgColor: '#e4f6ff',
      wallColor: '#f8fbf2',
      wallAccent: '#e2f4d8',
      wallPattern: 'dots',
      sideWallColor: '#f3f9ec',
      floorStyle: 'wood',
      floorColorA: '#e4be8b',
      doorColor: '#4ea8de',
      doorPanelColor: '#8ecae6',
      showWindow: false,
      rug: { primary: '#fffdf2', secondary: '#a0c4ff', style: 'alphabet', w: 5.2, d: 3.4, x: -0.1, z: 0.95 },
      wallArt: [{ kind: 'sun', pos: [-5.14, 3.1, 0.3], rotY: Math.PI / 2, size: 1.05 }],
      decor: [
        { type: 'chalkboard', position: [-0.55, 3.05, -4.14] },
        { type: 'potted_plant', position: [1.75, 0, -3.55] }
      ],
      routineOrder: ['bookshelf', 'pencil_holder', 'storage_box', 'art_basket'],
      zones: [
        { id: 'bookshelf', name: bi('Bookshelf', 'පොත් රාක්කය'), shortLabel: bi('Books', 'පොත්'), furniture: 'bookshelf', position: [-4.15, 0, -1.65], rotationY: Math.PI / 2.2, accentColor: '#ef476f' },
        { id: 'pencil_holder', name: bi('Pencil Holder', 'පැන්සල් කෝප්පය'), shortLabel: bi('Pencils', 'පැන්සල්'), furniture: 'pencil_holder', position: [-1.15, 0, -3.15], rotationY: 0, accentColor: '#4cc9f0' },
        { id: 'storage_box', name: bi('Block Box', 'කුට්ටි පෙට්ටිය'), shortLabel: bi('Blocks', 'කුට්ටි'), furniture: 'storage_box', position: [-3.95, 0, 1.85], rotationY: Math.PI / 2.6, accentColor: '#ffd166' },
        { id: 'art_basket', name: bi('Craft Basket', 'අත්කම් කූඩය'), shortLabel: bi('Crafts', 'අත්කම්'), furniture: 'toy_basket', position: [4.05, 0, 1.15], rotationY: -Math.PI / 2.4, accentColor: '#52b788' }
      ],
      items: [
        { id: 'l3_abc', name: bi('ABC Book', 'ABC පොත'), colorTag: '#06d6a0', model: 'story_book', modelOpts: { colorHex: '#06d6a0', label: 'ABC' }, targetZone: 'bookshelf', startPos: [-1.65, 0, -0.35], startRotY: 0.3 },
        { id: 'l3_story', name: bi('Story Book', 'කතන්දර පොත'), colorTag: '#ef476f', model: 'story_book', modelOpts: { colorHex: '#ef476f', label: '★' }, targetZone: 'bookshelf', startPos: [0.35, 0, 2.25], startRotY: -0.4 },
        { id: 'l3_pencil', name: bi('Yellow Pencil', 'කහ පැන්සල'), colorTag: '#ffd166', model: 'pencil', modelOpts: { color: 0xffd166 }, targetZone: 'pencil_holder', startPos: [-0.25, 0, 0.45], startRotY: 0.4 },
        { id: 'l3_red_cr', name: bi('Red Crayon', 'රතු පාට කූර'), colorTag: '#ef476f', model: 'crayon', modelOpts: { color: 0xef476f }, targetZone: 'pencil_holder', startPos: [1.55, 0, -0.65], startRotY: -0.5 },
        { id: 'l3_blue_cr', name: bi('Blue Crayon', 'නිල් පාට කූර'), colorTag: '#3a86ff', model: 'crayon', modelOpts: { color: 0x3a86ff }, targetZone: 'pencil_holder', startPos: [-1.75, 0, 1.65], startRotY: 0.25 },
        { id: 'l3_blocks', name: bi('Wooden Blocks', 'ලී කුට්ටි'), colorTag: '#ff9f1c', model: 'wooden_blocks', targetZone: 'storage_box', startPos: [1.85, 0, 1.85], startRotY: 0.2 },
        { id: 'l3_scissors', name: bi('Safety Scissors', 'පුංචි කතුර'), colorTag: '#ff9f1c', model: 'scissors', targetZone: 'art_basket', startPos: [1.15, 0, 0.75], startRotY: 0.6 }
      ]
    },

    // ======================================================================
    // LEVEL 4: LITTLE KITCHEN HELPER (7 items, 4 zones)
    // ======================================================================
    {
      id: 4,
      title: bi('Little Kitchen Helper', 'පුංචි මුළුතැන්ගෙයි උදව්කරු'),
      shortTitle: bi('Kitchen', 'මුළුතැන්ගෙය'),
      badge: '🍎',
      stickerName: bi('Little Chef', 'පුංචි කෝකියා'),
      habit: bi(
        'Help your family keep fruits, plates, and cups clean and organized!',
        'පලතුරු, පිඟන් සහ කෝප්ප පිළිවෙලට තියලා අම්මාට තාත්තාට උදව් කරමු!'
      ),
      instruction: bi(
        'Sort fresh fruits, clean dishes, spoon, and milk in the kitchen!',
        'පලතුරු, පිඟන් කෝප්ප, හැඳි සහ කිරි පැකට්ටුව නියමිත තැන්වලින් තියමු!'
      ),
      cardColor: '#ffecd1',
      accentHex: '#f77f00',
      environment: 'room',
      skyBgColor: '#e5f5ff',
      wallColor: '#fff9ed',
      wallAccent: '#ffe5b4',
      wallPattern: 'gingham',
      sideWallColor: '#fff6e3',
      floorStyle: 'tile',
      floorColorA: '#fffdf7',
      floorColorB: '#d8f3dc',
      curtainColor: '#ff9f1c',
      doorColor: '#f4a261',
      doorPanelColor: '#ffd6a5',
      windowX: -0.45,
      rug: { primary: '#fff4e0', secondary: '#f4a261', style: 'oval_soft', w: 4.8, d: 3.2, x: -0.05, z: 0.95 },
      wallArt: [{ kind: 'flower', pos: [-3.35, 3.05, -4.16], size: 1.0 }],
      decor: [{ type: 'potted_plant', position: [1.55, 0, -3.55] }],
      routineOrder: ['fruit_basket', 'dish_rack', 'utensil_jar', 'pantry_shelf'],
      zones: [
        { id: 'fruit_basket', name: bi('Fruit Basket', 'පලතුරු කූඩය'), shortLabel: bi('Fruits', 'පලතුරු'), furniture: 'fruit_basket', position: [-3.95, 0, -1.65], rotationY: 0.4, accentColor: '#ff7b00' },
        { id: 'dish_rack', name: bi('Dish Rack', 'පිඟන් රාක්කය'), shortLabel: bi('Dishes', 'පිඟන්'), furniture: 'dish_rack', position: [-0.45, 0, -3.20], rotationY: 0, accentColor: '#4ea8de' },
        { id: 'pantry_shelf', name: bi('Pantry Shelf', 'පැන්ට්‍රි රාක්කය'), shortLabel: bi('Pantry', 'පැන්ට්‍රිය'), furniture: 'low_shelf', position: [-4.05, 0, 1.55], rotationY: Math.PI / 2.3, accentColor: '#52b788' },
        { id: 'utensil_jar', name: bi('Utensil Holder', 'හැඳි භාජනය'), shortLabel: bi('Utensils', 'හැඳි'), furniture: 'pencil_holder', position: [4.0, 0, 1.15], rotationY: -Math.PI / 2.4, accentColor: '#ff9f1c' }
      ],
      items: [
        { id: 'l4_apple', name: bi('Red Apple', 'රතු ඇපල් ගෙඩිය'), colorTag: '#e63946', model: 'red_apple', targetZone: 'fruit_basket', startPos: [-1.45, 0, 0.25], startRotY: 0.2 },
        { id: 'l4_banana', name: bi('Yellow Banana', 'කහ කෙසෙල් ගෙඩිය'), colorTag: '#ffe135', model: 'yellow_banana', targetZone: 'fruit_basket', startPos: [1.35, 0, 1.95], startRotY: -0.4 },
        { id: 'l4_orange', name: bi('Juicy Orange', 'දොඩම් ගෙඩිය'), colorTag: '#ff8c00', model: 'orange_fruit', targetZone: 'fruit_basket', startPos: [-0.25, 0, 2.25], startRotY: 0.1 },
        { id: 'l4_mug', name: bi('Blue Mug', 'නිල් කෝප්පය'), colorTag: '#4ea8de', model: 'blue_mug', targetZone: 'dish_rack', startPos: [1.65, 0, -0.45], startRotY: 0.4 },
        { id: 'l4_plate', name: bi('Yellow Plate', 'කහ පිඟාන'), colorTag: '#ffd166', model: 'yellow_plate', targetZone: 'dish_rack', startPos: [-1.75, 0, 1.95], startRotY: 0.0 },
        { id: 'l4_spoon', name: bi('Wooden Spoon', 'ලී හැන්ද'), colorTag: '#d49b5a', model: 'wooden_spoon', targetZone: 'utensil_jar', startPos: [0.35, 0, 0.65], startRotY: 0.5 },
        { id: 'l4_milk', name: bi('Milk Carton', 'කිරි පැකට්ටුව'), colorTag: '#4cc9f0', model: 'milk_carton', targetZone: 'pantry_shelf', startPos: [1.75, 0, 0.75], startRotY: -0.3 }
      ]
    },

    // ======================================================================
    // LEVEL 5: ORGANIZE MY BOOKSHELF (8 items, 4 Color-Coded Shelves!)
    // ======================================================================
    {
      id: 5,
      title: bi('Organize My Bookshelf', 'පොත් රාක්කය පාටින් පිළිවෙල කරමු'),
      shortTitle: bi('Bookshelf', 'පොත් රාක්කය'),
      badge: '🌈',
      stickerName: bi('Rainbow Reader', 'දේදුනු පාඨකයා'),
      habit: bi(
        'Sort books neatly by color so your reading corner looks bright and joyful!',
        'පොත් පාට අනුව පිළිවෙලට තියලා පොත් කියවන තැන ලස්සන කරමු!'
      ),
      instruction: bi(
        'Match each colorful book to the shelf with the SAME color!',
        'හැම පොතක්ම ඒ පාටටම සමාන පොත් රාක්කයේ තියන්න!'
      ),
      cardColor: '#e0fbfc',
      accentHex: '#118ab2',
      environment: 'room',
      skyBgColor: '#e4f3ff',
      wallColor: '#f6f9ff',
      wallAccent: '#e2ecff',
      wallPattern: 'stars',
      sideWallColor: '#eef4ff',
      floorStyle: 'wood',
      floorColorA: '#e5c191',
      curtainColor: '#c77dff',
      doorColor: '#9b5de5',
      doorPanelColor: '#c77dff',
      windowX: -0.45,
      rug: { primary: '#fff4dc', secondary: '#ffd166', style: 'starry', round: true, radius: 2.55, x: 0.0, z: 1.05 },
      decor: [
        { type: 'beanbag', position: [3.85, 0, 2.35], color: 0xffafcc },
        { type: 'bunting', position: [-0.45, 4.45, -4.12] },
        { type: 'potted_plant', position: [1.65, 0, -3.55] }
      ],
      routineOrder: ['red_shelf', 'blue_shelf', 'yellow_shelf', 'green_shelf'],
      zones: [
        { id: 'red_shelf', name: bi('Red Shelf', 'රතු රාක්කය'), shortLabel: bi('Red', 'රතු'), furniture: 'color_shelf', position: [-4.15, 0, -1.35], rotationY: Math.PI / 2.3, accentColor: '#ef476f' },
        { id: 'blue_shelf', name: bi('Blue Shelf', 'නිල් රාක්කය'), shortLabel: bi('Blue', 'නිල්'), furniture: 'color_shelf', position: [-1.75, 0, -3.25], rotationY: 0, accentColor: '#3a86ff' },
        { id: 'yellow_shelf', name: bi('Yellow Shelf', 'කහ රාක්කය'), shortLabel: bi('Yellow', 'කහ'), furniture: 'color_shelf', position: [0.35, 0, -3.25], rotationY: 0, accentColor: '#ffb703' },
        { id: 'green_shelf', name: bi('Green Shelf', 'කොළ රාක්කය'), shortLabel: bi('Green', 'කොළ'), furniture: 'color_shelf', position: [4.15, 0, 0.65], rotationY: -Math.PI / 2.3, accentColor: '#06d6a0' }
      ],
      items: [
        { id: 'l5_r1', name: bi('Red Story Book', 'රතු කතන්දර පොත'), colorTag: '#ef476f', model: 'story_book', modelOpts: { colorHex: '#ef476f', label: '★' }, targetZone: 'red_shelf', startPos: [1.75, 0, 1.95], startRotY: 0.35 },
        { id: 'l5_r2', name: bi('Red Picture Book', 'රතු චිත්‍ර පොත'), colorTag: '#ef476f', model: 'story_book', modelOpts: { colorHex: '#e63946', label: '♥', wide: true }, targetZone: 'red_shelf', startPos: [-0.35, 0, 0.35], startRotY: -0.2 },
        { id: 'l5_b1', name: bi('Blue Story Book', 'නිල් කතන්දර පොත'), colorTag: '#3a86ff', model: 'story_book', modelOpts: { colorHex: '#3a86ff', label: '★' }, targetZone: 'blue_shelf', startPos: [-2.15, 0, 1.85], startRotY: 0.2 },
        { id: 'l5_b2', name: bi('Blue ABC Book', 'නිල් ABC පොත'), colorTag: '#3a86ff', model: 'story_book', modelOpts: { colorHex: '#1982c4', label: 'ABC' }, targetZone: 'blue_shelf', startPos: [1.55, 0, -0.45], startRotY: -0.45 },
        { id: 'l5_y1', name: bi('Yellow Story Book', 'කහ කතන්දර පොත'), colorTag: '#ffb703', model: 'story_book', modelOpts: { colorHex: '#ffb703', label: '☀' }, targetZone: 'yellow_shelf', startPos: [-1.85, 0, 0.45], startRotY: 0.5 },
        { id: 'l5_y2', name: bi('Yellow Picture Book', 'කහ චිත්‍ර පොත'), colorTag: '#ffb703', model: 'story_book', modelOpts: { colorHex: '#ffca3a', label: '123', wide: true }, targetZone: 'yellow_shelf', startPos: [0.45, 0, 2.35], startRotY: -0.3 },
        { id: 'l5_g1', name: bi('Green Story Book', 'කොළ කතන්දර පොත'), colorTag: '#06d6a0', model: 'story_book', modelOpts: { colorHex: '#06d6a0', label: '✿' }, targetZone: 'green_shelf', startPos: [-0.85, 0, 1.85], startRotY: 0.15 },
        { id: 'l5_g2', name: bi('Green Nature Book', 'කොළ පරිසර පොත'), colorTag: '#06d6a0', model: 'story_book', modelOpts: { colorHex: '#2ec4b6', label: '♣' }, targetZone: 'green_shelf', startPos: [0.85, 0, 0.75], startRotY: -0.25 }
      ]
    },

    // ======================================================================
    // LEVEL 6: CLEAN MY PLAYROOM (8 items, 4 zones)
    // ======================================================================
    {
      id: 6,
      title: bi('Clean My Playroom', 'සෙල්ලම් කාමරය පිළිවෙල කරමු'),
      shortTitle: bi('Playroom', 'සෙල්ලම් කාමරය'),
      badge: '🚂',
      stickerName: bi('Play Star', 'සෙල්ලම් තරුව'),
      habit: bi(
        'A tidy playroom keeps the floor safe so nobody trips on toys!',
        'බිම ඇති සෙල්ලම් බඩු අස් කරලා වැටෙන්නේ නැතුව ආරක්ෂිතව සෙල්ලම් කරමු!'
      ),
      instruction: bi(
        'Tidy up plush toys, blocks, vehicles, and musical instruments!',
        'මෘදු බඩු, කුට්ටි, වාහන සහ සංගීත භාණ්ඩ ඒවායේ තැන්වලින් තියමු!'
      ),
      cardColor: '#ffd6e0',
      accentHex: '#ff5d8f',
      environment: 'room',
      skyBgColor: '#e2f4ff',
      wallColor: '#fff5f2',
      wallAccent: '#ffe2d9',
      wallPattern: 'rainbow',
      sideWallColor: '#fff0eb',
      floorStyle: 'wood',
      floorColorA: '#e8c495',
      curtainColor: '#ff758f',
      doorColor: '#ff8fab',
      doorPanelColor: '#ffc2d1',
      windowX: -0.45,
      rug: { primary: '#fff5dc', secondary: '#ff9aa2', style: 'rainbow', round: true, radius: 2.7, x: -0.05, z: 0.9 },
      wallArt: [{ kind: 'bear', pos: [-3.35, 3.05, -4.16], size: 1.05 }],
      decor: [
        { type: 'teepee', position: [-4.15, 0, -3.05], rotationY: 0.55, color: 0xffe5ec },
        { type: 'potted_plant', position: [1.65, 0, -3.55] }
      ],
      routineOrder: ['toy_basket', 'storage_box', 'vehicle_shelf', 'music_stand'],
      zones: [
        { id: 'toy_basket', name: bi('Plush Basket', 'මෘදු සෙල්ලම් කූඩය'), shortLabel: bi('Plush', 'මෘදු බඩු'), furniture: 'toy_basket', position: [-4.05, 0, -0.35], rotationY: Math.PI / 2.5, accentColor: '#ff758f' },
        { id: 'storage_box', name: bi('Block Box', 'කුට්ටි පෙට්ටිය'), shortLabel: bi('Blocks', 'කුට්ටි'), furniture: 'storage_box', position: [-0.45, 0, -3.15], rotationY: 0, accentColor: '#ffd166' },
        { id: 'vehicle_shelf', name: bi('Vehicle Garage', 'වාහන රාක්කය'), shortLabel: bi('Cars', 'වාහන'), furniture: 'low_shelf', position: [-3.95, 0, 2.05], rotationY: Math.PI / 2.8, accentColor: '#3a86ff' },
        { id: 'music_stand', name: bi('Music Shelf', 'සංගීත රාක්කය'), shortLabel: bi('Music', 'සංගීත'), furniture: 'low_shelf', position: [4.05, 0, 1.15], rotationY: -Math.PI / 2.3, accentColor: '#9b5de5' }
      ],
      items: [
        { id: 'l6_teddy', name: bi('Teddy Bear', 'ටෙඩී වලසා'), colorTag: '#b57a4a', model: 'teddy_bear', targetZone: 'toy_basket', startPos: [1.65, 0, 1.95], startRotY: -0.2 },
        { id: 'l6_duck', name: bi('Yellow Duck', 'කහ තාරාවා'), colorTag: '#ffd43b', model: 'yellow_duck', targetZone: 'toy_basket', startPos: [0.25, 0, -0.65], startRotY: 0.4 },
        { id: 'l6_blocks', name: bi('Alphabet Blocks', 'අකුරු කුට්ටි'), colorTag: '#ef476f', model: 'wooden_blocks', targetZone: 'storage_box', startPos: [-1.55, 0, 1.85], startRotY: 0.3 },
        { id: 'l6_bricks', name: bi('Color Bricks', 'පාට ගඩොල්'), colorTag: '#8ac926', model: 'brick_stack', targetZone: 'storage_box', startPos: [1.75, 0, -0.55], startRotY: -0.3 },
        { id: 'l6_car', name: bi('Blue Toy Car', 'නිල් සෙල්ලම් කාර්'), colorTag: '#3a86ff', model: 'blue_car', targetZone: 'vehicle_shelf', startPos: [0.45, 0, 2.15], startRotY: 0.4 },
        { id: 'l6_train', name: bi('Red Toy Train', 'රතු කෝච්චිය'), colorTag: '#e63946', model: 'red_train', targetZone: 'vehicle_shelf', startPos: [-1.55, 0, -0.45], startRotY: -0.2 },
        { id: 'l6_xylo', name: bi('Rainbow Xylophone', 'දේදුනු සයිලෆෝනය'), colorTag: '#ff9f1c', model: 'xylophone', targetZone: 'music_stand', startPos: [-0.35, 0, 0.75], startRotY: 0.25 },
        { id: 'l6_drum', name: bi('Toy Drum', 'සෙල්ලම් බෙරය'), colorTag: '#ff6b6b', model: 'toy_drum', targetZone: 'music_stand', startPos: [1.25, 0, 0.75], startRotY: 0.0 }
      ]
    },

    // ======================================================================
    // LEVEL 7: ORGANIZE MY CLOTHES (9 items, 4 zones)
    // ======================================================================
    {
      id: 7,
      title: bi('Organize My Clothes', 'මගේ ඇඳුම් පිළිවෙල කරමු'),
      shortTitle: bi('My Clothes', 'මගේ ඇඳුම්'),
      badge: '👕',
      stickerName: bi('Dressing Star', 'පිළිවෙල ඇඳුම් තරුව'),
      habit: bi(
        'Fold clean clothes neatly and pair your shoes nicely every day!',
        'පිරිසිදු ඇඳුම් පිළිවෙලට අල්මාරියේ තියා, සපත්තු රාක්කයේ තබමු!'
      ),
      instruction: bi(
        'Put shirts in the wardrobe, jeans in the box, hats on the shelf, and shoes on the rack!',
        'කමිස අල්මාරියට, කලිසම් පෙට්ටියට, තොප්පි රාක්කයට සහ සපත්තු රාක්කයට තියන්න!'
      ),
      cardColor: '#ede0ff',
      accentHex: '#9b5de5',
      environment: 'room',
      skyBgColor: '#ebe8ff',
      wallColor: '#faf5ff',
      wallAccent: '#ede0ff',
      wallPattern: 'stripes',
      sideWallColor: '#f5edff',
      floorStyle: 'wood',
      floorColorA: '#e8caa4',
      curtainColor: '#c77dff',
      doorColor: '#c77dff',
      doorPanelColor: '#e0aaff',
      windowX: -0.35,
      rug: { primary: '#fff5fa', secondary: '#e2c2ff', style: 'oval_soft', w: 5.2, d: 3.6, x: 0.0, z: 0.9 },
      wallArt: [{ kind: 'flower', pos: [-3.35, 3.05, -4.16], size: 1.0 }],
      decor: [{ type: 'mirror', position: [1.55, 0, -3.85], rotationY: -0.18 }],
      routineOrder: ['wardrobe', 'dresser_box', 'hat_shelf', 'shoe_rack'],
      zones: [
        { id: 'wardrobe', name: bi('Wardrobe', 'ඇඳුම් අල්මාරිය'), shortLabel: bi('Tops', 'කමිස'), furniture: 'wardrobe', position: [-4.05, 0, -1.55], rotationY: Math.PI / 2.3, bodyColor: '#ffdfec', accentColor: '#ff758f' },
        { id: 'dresser_box', name: bi('Clothes Box', 'ඇඳුම් පෙට්ටිය'), shortLabel: bi('Pants', 'කලිසම්'), furniture: 'storage_box', position: [-0.45, 0, -3.15], rotationY: 0, accentColor: '#4ea8de' },
        { id: 'hat_shelf', name: bi('Hat Shelf', 'තොප්පි රාක්කය'), shortLabel: bi('Hats', 'තොප්පි'), furniture: 'low_shelf', position: [-3.95, 0, 1.85], rotationY: Math.PI / 2.6, accentColor: '#ffb703' },
        { id: 'shoe_rack', name: bi('Shoe Rack', 'සපත්තු රාක්කය'), shortLabel: bi('Shoes', 'සපත්තු'), furniture: 'shoe_rack', position: [4.05, 0, 1.15], rotationY: -Math.PI / 2.3, accentColor: '#9b5de5' }
      ],
      items: [
        { id: 'l7_tshirt', name: bi('Pink T-Shirt', 'රෝස ටී-ෂර්ට් එක'), colorTag: '#ff758f', model: 'tshirt', modelOpts: { color: 0xff758f }, targetZone: 'wardrobe', startPos: [-1.55, 0, 0.15], startRotY: 0.25 },
        { id: 'l7_jacket', name: bi('Red Jacket', 'රතු ජැකට් එක'), colorTag: '#e63946', model: 'jacket', modelOpts: { color: 0xe63946 }, targetZone: 'wardrobe', startPos: [1.65, 0, 1.85], startRotY: -0.3 },
        { id: 'l7_sweater', name: bi('Green Sweater', 'කොළ ස්වෙටරය'), colorTag: '#52b788', model: 'tshirt', modelOpts: { color: 0x52b788 }, targetZone: 'wardrobe', startPos: [0.15, 0, 2.35], startRotY: 0.15 },
        { id: 'l7_jeans', name: bi('Blue Jeans', 'නිල් කලිසම'), colorTag: '#457b9d', model: 'jeans', targetZone: 'dresser_box', startPos: [-1.65, 0, 1.95], startRotY: -0.25 },
        { id: 'l7_socks', name: bi('Cozy Socks', 'මේස් කුට්ටම'), colorTag: '#9b5de5', model: 'cozy_socks', targetZone: 'dresser_box', startPos: [1.45, 0, -0.55], startRotY: 0.4 },
        { id: 'l7_hat', name: bi('Yellow Sun Hat', 'කහ තොප්පිය'), colorTag: '#ffd166', model: 'sun_hat', targetZone: 'hat_shelf', startPos: [0.05, 0, -0.65], startRotY: 0.1 },
        { id: 'l7_scarf', name: bi('Striped Scarf', 'ඉරි ස්කාෆ් එක'), colorTag: '#06d6a0', model: 'striped_scarf', targetZone: 'hat_shelf', startPos: [1.35, 0, 0.75], startRotY: -0.4 },
        { id: 'l7_shoes', name: bi('Blue Shoes', 'නිල් සපත්තු'), colorTag: '#3a86ff', model: 'blue_shoes', targetZone: 'shoe_rack', startPos: [-0.35, 0, 0.95], startRotY: 0.2 },
        { id: 'l7_boots', name: bi('Red Boots', 'රතු බූට් සපත්තු'), colorTag: '#e63946', model: 'red_boots', targetZone: 'shoe_rack', startPos: [-1.75, 0, -1.05], startRotY: -0.15 }
      ]
    },

    // ======================================================================
    // LEVEL 8: CLEAN MY GARDEN (9 items, 4 zones — SUNNY OUTDOOR GARDEN!)
    // ======================================================================
    {
      id: 8,
      title: bi('Clean My Garden', 'මගේ වත්ත පිරිසිදු කරමු'),
      shortTitle: bi('Garden', 'මගේ වත්ත'),
      badge: '🌻',
      stickerName: bi('Garden Sun', 'වත්තේ හිරු'),
      habit: bi(
        'Care for plants and always put garden tools back safely after use!',
        'මල් පැළ රැකබලාගෙන, වත්තේ ආයුධ වැඩ කළ පසු නියමිත තැනින් තියමු!'
      ),
      instruction: bi(
        'Tidy the sunny garden! Place flowers, harvest, and tools to open the garden gate!',
        'මල් පෝච්චි, අස්වැන්න සහ වත්තේ උපකරණ පිළිවෙලට තියලා වත්තේ ගේට්ටුව අරිමු!'
      ),
      cardColor: '#d8f8d8',
      accentHex: '#2d9d5c',
      environment: 'garden',
      skyBgColor: '#a6e1ff',
      doorColor: '#d9985a',
      doorFrameColor: '#ffffff',
      decor: [
        { type: 'garden_tree', position: [-6.1, 0, -5.2], scale: 1.1 },
        { type: 'garden_tree', position: [5.8, 0, -5.4], scale: 1.0 },
        { type: 'garden_tree', position: [-1.8, 0, -5.8], scale: 0.9 }
      ],
      routineOrder: ['flower_bed', 'harvest_basket', 'tool_bench', 'watering_shelf'],
      zones: [
        { id: 'flower_bed', name: bi('Flower Bed', 'මල් පාත්තිය'), shortLabel: bi('Flowers', 'මල් පැළ'), furniture: 'flower_bed', position: [-3.95, 0, -1.75], rotationY: Math.PI / 2.6, accentColor: '#52b788' },
        { id: 'harvest_basket', name: bi('Harvest Basket', 'අස්වනු කූඩය'), shortLabel: bi('Harvest', 'අස්වැන්න'), furniture: 'toy_basket', position: [-0.75, 0, -3.05], rotationY: 0, accentColor: '#ff7b00' },
        { id: 'tool_bench', name: bi('Tool Bench', 'ආයුධ මේසය'), shortLabel: bi('Tools', 'ආයුධ'), furniture: 'garden_bench', position: [-3.95, 0, 1.55], rotationY: Math.PI / 2.4, accentColor: '#2a9d8f' },
        { id: 'watering_shelf', name: bi('Garden Shelf', 'වත්තේ රාක්කය'), shortLabel: bi('Watering', 'වතුර මල්'), furniture: 'low_shelf', position: [4.0, 0, 1.05], rotationY: -Math.PI / 2.4, accentColor: '#4cc9f0' }
      ],
      items: [
        { id: 'l8_daisy', name: bi('Pink Flower Pot', 'රෝස මල් පෝච්චිය'), colorTag: '#ff758f', model: 'flower_pot', modelOpts: { petalColor: 0xff758f }, targetZone: 'flower_bed', startPos: [1.55, 0, 1.85], startRotY: 0.2 },
        { id: 'l8_tulip', name: bi('Purple Flower Pot', 'දම් මල් පෝච්චිය'), colorTag: '#9b5de5', model: 'flower_pot', modelOpts: { petalColor: 0x9b5de5 }, targetZone: 'flower_bed', startPos: [-0.25, 0, 0.45], startRotY: -0.3 },
        { id: 'l8_apple', name: bi('Red Apple', 'රතු ඇපල් ගෙඩිය'), colorTag: '#e63946', model: 'red_apple', targetZone: 'harvest_basket', startPos: [-1.75, 0, 1.95], startRotY: 0.1 },
        { id: 'l8_carrot', name: bi('Orange Carrot', 'කැරට් අලය'), colorTag: '#ff7b00', model: 'orange_carrot', targetZone: 'harvest_basket', startPos: [1.45, 0, -0.55], startRotY: 0.45 },
        { id: 'l8_berries', name: bi('Strawberry Basket', 'ස්ට්‍රෝබෙරි කූඩය'), colorTag: '#e63946', model: 'strawberry_basket', targetZone: 'harvest_basket', startPos: [0.25, 0, 2.35], startRotY: -0.2 },
        { id: 'l8_shovel', name: bi('Garden Shovel', 'පුංචි සවල'), colorTag: '#ff9f1c', model: 'mini_shovel', targetZone: 'tool_bench', startPos: [1.25, 0, 0.75], startRotY: 0.55 },
        { id: 'l8_gloves', name: bi('Garden Gloves', 'අත්වැසුම්'), colorTag: '#72efdd', model: 'garden_gloves', targetZone: 'tool_bench', startPos: [-1.55, 0, -0.35], startRotY: -0.3 },
        { id: 'l8_can', name: bi('Watering Can', 'මල් වතුර දමන කෑන්'), colorTag: '#52b788', model: 'watering_can', targetZone: 'watering_shelf', startPos: [-1.55, 0, 0.75], startRotY: 0.35 },
        { id: 'l8_hat', name: bi('Garden Sun Hat', 'වත්තේ තොප්පිය'), colorTag: '#ffd166', model: 'sun_hat', targetZone: 'watering_shelf', startPos: [0.35, 0, -0.85], startRotY: -0.1 }
      ]
    },

    // ======================================================================
    // LEVEL 9: ORGANIZE MY ART ROOM (10 items, 4 zones)
    // ======================================================================
    {
      id: 9,
      title: bi('Organize My Art Room', 'චිත්‍ර කාමරය පිළිවෙල කරමු'),
      shortTitle: bi('Art Room', 'චිත්‍ර කාමරය'),
      badge: '🎨',
      stickerName: bi('Little Artist', 'පුංචි චිත්‍ර ශිල්පියා'),
      habit: bi(
        'Clean up crayons, brushes, and glue after drawing so colors stay fresh!',
        'චිත්‍ර ඇඳලා ඉවර වුණාම පින්සල්, පාට කූරු සහ ගම් පිළිවෙලට අස් කරමු!'
      ),
      instruction: bi(
        'Organize brushes, crayons, paints, art books, and craft supplies!',
        'පින්සල්, පාට කූරු, තීන්ත, චිත්‍ර පොත් සහ අත්කම් බඩු පිළිවෙලට තියමු!'
      ),
      cardColor: '#ffe3f1',
      accentHex: '#f15bb5',
      environment: 'room',
      skyBgColor: '#e6f5ff',
      wallColor: '#fffcf7',
      wallAccent: '#ffe6f2',
      wallPattern: 'dots',
      sideWallColor: '#fff9f2',
      floorStyle: 'tile',
      floorColorA: '#fffdf9',
      floorColorB: '#f2e8ff',
      curtainColor: '#ffbe0b',
      doorColor: '#f15bb5',
      doorPanelColor: '#ff99c8',
      windowX: -0.45,
      rug: { primary: '#fffaf2', secondary: '#ff6b6b', style: 'splatter', w: 5.4, d: 3.6, x: 0.0, z: 0.9 },
      wallArt: [{ kind: 'rainbow', pos: [-3.35, 3.05, -4.16], size: 1.05 }],
      decor: [
        { type: 'easel', position: [1.45, 0, -3.25], rotationY: -0.32 },
        { type: 'bunting', position: [-0.45, 4.45, -4.12] }
      ],
      routineOrder: ['brush_jar', 'paint_shelf', 'book_rack', 'craft_box'],
      zones: [
        { id: 'brush_jar', name: bi('Brush & Crayon Cup', 'පින්සල් කෝප්පය'), shortLabel: bi('Brushes', 'පින්සල්'), furniture: 'pencil_holder', position: [-0.95, 0, -3.15], rotationY: 0, accentColor: '#f15bb5' },
        { id: 'paint_shelf', name: bi('Paint Shelf', 'තීන්ත රාක්කය'), shortLabel: bi('Paints', 'තීන්ත'), furniture: 'low_shelf', position: [-4.05, 0, -1.45], rotationY: Math.PI / 2.3, accentColor: '#ff9f1c' },
        { id: 'book_rack', name: bi('Art Bookshelf', 'චිත්‍ර පොත් රාක්කය'), shortLabel: bi('Books', 'පොත්'), furniture: 'bookshelf', position: [-4.05, 0, 1.75], rotationY: Math.PI / 2.5, accentColor: '#3a86ff' },
        { id: 'craft_box', name: bi('Craft Box', 'අත්කම් පෙට්ටිය'), shortLabel: bi('Crafts', 'අත්කම්'), furniture: 'storage_box', position: [4.05, 0, 1.15], rotationY: -Math.PI / 2.3, accentColor: '#06d6a0' }
      ],
      items: [
        { id: 'l9_brush', name: bi('Green Paintbrush', 'කොළ පින්සල'), colorTag: '#2ec4b6', model: 'paintbrush', modelOpts: { color: 0x2ec4b6 }, targetZone: 'brush_jar', startPos: [-1.75, 0, 0.35], startRotY: 0.3 },
        { id: 'l9_pencil', name: bi('Yellow Pencil', 'කහ පැන්සල'), colorTag: '#ffd166', model: 'pencil', modelOpts: { color: 0xffd166 }, targetZone: 'brush_jar', startPos: [1.55, 0, 1.95], startRotY: -0.4 },
        { id: 'l9_red_cr', name: bi('Red Crayon', 'රතු පාට කූර'), colorTag: '#ef476f', model: 'crayon', modelOpts: { color: 0xef476f }, targetZone: 'brush_jar', startPos: [-0.45, 0, 2.35], startRotY: 0.25 },
        { id: 'l9_blue_cr', name: bi('Blue Crayon', 'නිල් පාට කූර'), colorTag: '#3a86ff', model: 'crayon', modelOpts: { color: 0x3a86ff }, targetZone: 'brush_jar', startPos: [1.55, 0, -0.55], startRotY: -0.2 },
        { id: 'l9_palette', name: bi('Paint Palette', 'පාට පුවරුව'), colorTag: '#e6be8a', model: 'paint_palette', targetZone: 'paint_shelf', startPos: [0.35, 0, 0.45], startRotY: 0.2 },
        { id: 'l9_water', name: bi('Watercolor Box', 'දියසායම් පෙට්ටිය'), colorTag: '#9b5de5', model: 'watercolor_box', targetZone: 'paint_shelf', startPos: [-1.55, 0, -0.85], startRotY: -0.35 },
        { id: 'l9_sketch', name: bi('Sketchbook', 'චිත්‍ර පොත'), colorTag: '#ffbe0b', model: 'story_book', modelOpts: { colorHex: '#ffbe0b', label: '✎', wide: true }, targetZone: 'book_rack', startPos: [1.25, 0, 0.85], startRotY: 0.45 },
        { id: 'l9_artbook', name: bi('Rainbow Book', 'දේදුනු පොත'), colorTag: '#9b5de5', model: 'story_book', modelOpts: { colorHex: '#9b5de5', label: '★' }, targetZone: 'book_rack', startPos: [-1.85, 0, 1.85], startRotY: -0.15 },
        { id: 'l9_glue', name: bi('Glue Stick', 'ගම් කූර'), colorTag: '#9b5de5', model: 'glue_stick', targetZone: 'craft_box', startPos: [0.15, 0, -0.85], startRotY: 0.1 },
        { id: 'l9_sciss', name: bi('Safety Scissors', 'පුංචි කතුර'), colorTag: '#ff9f1c', model: 'scissors', targetZone: 'craft_box', startPos: [-0.55, 0, 1.25], startRotY: 0.6 }
      ]
    },

    // ======================================================================
    // LEVEL 10: MY BEAUTIFUL DREAM HOUSE (10 items, 5 zones)
    // ======================================================================
    {
      id: 10,
      title: bi('My Beautiful Dream House', 'මගේ ලස්සන සිහින නිවස'),
      shortTitle: bi('Dream House', 'සිහින නිවස'),
      badge: '🏰',
      stickerName: bi('Dream Crown', 'සිහින ඔටුන්න'),
      habit: bi(
        'Every item in our home has a special place—keeping it neat makes everyone happy!',
        'ගෙදර හැම දේකටම නියමිත තැනක් තියෙනවා — ඒවා පිළිවෙලට තියා ගෙදර ලස්සන කරමු!'
      ),
      instruction: bi(
        'Organize toys, books, clothes, shoes, and art tools across your Dream House!',
        'ඔබේ සිහින නිවසේ සෙල්ලම් බඩු, පොත්, ඇඳුම්, සපත්තු සහ පැන්සල් පිළිවෙලට තියමු!'
      ),
      cardColor: '#fff0c2',
      accentHex: '#ff9f1c',
      environment: 'room',
      skyBgColor: '#dff2ff',
      wallColor: '#fffaf0',
      wallAccent: '#ffeadb',
      wallPattern: 'rainbow',
      sideWallColor: '#fff6eb',
      floorStyle: 'wood',
      floorColorA: '#e8c493',
      curtainColor: '#ffd166',
      doorColor: '#ffb703',
      doorPanelColor: '#ffe082',
      windowX: -0.45,
      rug: { primary: '#fff6e0', secondary: '#ff9aa2', style: 'rainbow', round: true, radius: 2.75, x: 0.0, z: 0.95 },
      wallArt: [
        { kind: 'rainbow', pos: [-3.45, 3.15, -4.16], size: 1.05 },
        { kind: 'sun', pos: [5.14, 3.15, -1.2], rotY: -Math.PI / 2, size: 1.0 }
      ],
      decor: [
        { type: 'bunting', position: [-0.45, 4.45, -4.12] },
        { type: 'potted_plant', position: [1.75, 0, -3.55] }
      ],
      routineOrder: ['toy_basket', 'bookshelf', 'wardrobe', 'shoe_rack', 'pencil_holder'],
      zones: [
        { id: 'wardrobe', name: bi('Wardrobe', 'ඇඳුම් අල්මාරිය'), shortLabel: bi('Clothes', 'ඇඳුම්'), furniture: 'wardrobe', position: [-4.15, 0, -1.85], rotationY: Math.PI / 2.2, bodyColor: '#ffe3f1', accentColor: '#ff758f' },
        { id: 'bookshelf', name: bi('Bookshelf', 'පොත් රාක්කය'), shortLabel: bi('Books', 'පොත්'), furniture: 'bookshelf', position: [-4.15, 0, 1.55], rotationY: Math.PI / 2.4, accentColor: '#3a86ff' },
        { id: 'toy_basket', name: bi('Toy Basket', 'සෙල්ලම් කූඩය'), shortLabel: bi('Toys', 'සෙල්ලම් බඩු'), furniture: 'toy_basket', position: [-1.55, 0, -3.15], rotationY: 0, accentColor: '#ff9f1c' },
        { id: 'pencil_holder', name: bi('Art Desk', 'චිත්‍ර මේසය'), shortLabel: bi('Art Desk', 'පැන්සල්'), furniture: 'pencil_holder', position: [0.45, 0, -3.15], rotationY: 0, accentColor: '#06d6a0' },
        { id: 'shoe_rack', name: bi('Shoe Rack', 'සපත්තු රාක්කය'), shortLabel: bi('Shoes', 'සපත්තු'), furniture: 'shoe_rack', position: [4.05, 0, 1.25], rotationY: -Math.PI / 2.3, accentColor: '#9b5de5' }
      ],
      items: [
        { id: 'l10_teddy', name: bi('Teddy Bear', 'ටෙඩී වලසා'), colorTag: '#b57a4a', model: 'teddy_bear', targetZone: 'toy_basket', startPos: [-2.05, 0, 0.25], startRotY: 0.3 },
        { id: 'l10_ball', name: bi('Red Ball', 'රතු බෝලය'), colorTag: '#ef476f', model: 'red_ball', targetZone: 'toy_basket', startPos: [1.95, 0, 2.25], startRotY: 0.0 },
        { id: 'l10_story', name: bi('Story Book', 'කතන්දර පොත'), colorTag: '#ef476f', model: 'story_book', modelOpts: { colorHex: '#ef476f', label: '★' }, targetZone: 'bookshelf', startPos: [-1.95, 0, 2.25], startRotY: 0.4 },
        { id: 'l10_abc', name: bi('ABC Book', 'ABC පොත'), colorTag: '#3a86ff', model: 'story_book', modelOpts: { colorHex: '#3a86ff', label: 'ABC' }, targetZone: 'bookshelf', startPos: [1.85, 0, -0.55], startRotY: -0.35 },
        { id: 'l10_shirt', name: bi('Pink T-Shirt', 'රෝස ටී-ෂර්ට් එක'), colorTag: '#ff758f', model: 'tshirt', modelOpts: { color: 0xff758f }, targetZone: 'wardrobe', startPos: [-0.85, 0, -0.95], startRotY: 0.2 },
        { id: 'l10_jacket', name: bi('Red Jacket', 'රතු ජැකට් එක'), colorTag: '#e63946', model: 'jacket', modelOpts: { color: 0xe63946 }, targetZone: 'wardrobe', startPos: [0.75, 0, 2.45], startRotY: -0.2 },
        { id: 'l10_shoes', name: bi('Blue Shoes', 'නිල් සපත්තු'), colorTag: '#3a86ff', model: 'blue_shoes', targetZone: 'shoe_rack', startPos: [1.85, 0, 0.95], startRotY: -0.3 },
        { id: 'l10_boots', name: bi('Red Boots', 'රතු බූට් සපත්තු'), colorTag: '#e63946', model: 'red_boots', targetZone: 'shoe_rack', startPos: [-1.95, 0, -0.95], startRotY: 0.25 },
        { id: 'l10_pencil', name: bi('Yellow Pencil', 'කහ පැන්සල'), colorTag: '#ffd166', model: 'pencil', modelOpts: { color: 0xffd166 }, targetZone: 'pencil_holder', startPos: [-0.15, 0, 0.15], startRotY: 0.5 },
        { id: 'l10_brush', name: bi('Green Paintbrush', 'කොළ පින්සල'), colorTag: '#2ec4b6', model: 'paintbrush', modelOpts: { color: 0x2ec4b6 }, targetZone: 'pencil_holder', startPos: [0.85, 0, -0.75], startRotY: -0.45 }
      ]
    },

    // ======================================================================
    // LEVEL 11: PACK MY SCHOOL BAG (9 items, 4 zones — MORNING ROUTINE!)
    // ======================================================================
    {
      id: 11,
      title: bi('Pack My School Bag', 'පාසල් බෑගය ලෑස්ති කරමු'),
      shortTitle: bi('School Bag', 'පාසල් බෑගය'),
      badge: '🎒',
      stickerName: bi('Ready Scholar', 'පාසල් තරුව'),
      habit: bi(
        'Pack your school bag neatly before school—and leave home toys in the toy box!',
        'පාසල් යන්න කලින් පොත්, කෑම පෙට්ටිය සහ වතුර බෝතලය පිළිවෙලට බෑගයට දාගමු!'
      ),
      instruction: bi(
        'Pack school supplies in your School Bag, line up shoes, hang gear, and leave toys at home!',
        'පාසල් බඩු බෑගයට, සපත්තු රාක්කයට, කුඩය-තොප්පිය රාක්කයට සහ සෙල්ලම් බඩු කූඩයට දමන්න!'
      ),
      cardColor: '#d9edff',
      accentHex: '#2b7fff',
      environment: 'room',
      skyBgColor: '#dff2ff',
      wallColor: '#f5faff',
      wallAccent: '#dbeeff',
      wallPattern: 'clouds',
      sideWallColor: '#eef6ff',
      floorStyle: 'wood',
      floorColorA: '#e4be8b',
      curtainColor: '#3a86ff',
      doorColor: '#3a86ff',
      doorPanelColor: '#8ecae6',
      windowX: -0.45,
      rug: { primary: '#fffdf2', secondary: '#a0c4ff', style: 'alphabet', w: 5.2, d: 3.4, x: 0.0, z: 0.9 },
      wallArt: [{ kind: 'sun', pos: [-3.35, 3.05, -4.16], size: 1.05 }],
      decor: [
        { type: 'potted_plant', position: [1.65, 0, -3.55] },
        { type: 'bunting', position: [-0.45, 4.45, -4.12] }
      ],
      routineOrder: ['school_bag', 'shoe_rack', 'gear_shelf', 'home_toys'],
      zones: [
        { id: 'school_bag', name: bi('School Bag', 'පාසල් බෑගය'), shortLabel: bi('School Bag', 'පාසල් බෑගය'), furniture: 'school_bag_station', position: [-0.65, 0, -3.10], rotationY: 0, accentColor: '#3a86ff' },
        { id: 'gear_shelf', name: bi('Rain & Sun Shelf', 'කුඩ සහ තොප්පි රාක්කය'), shortLabel: bi('Sun & Rain', 'කුඩ-තොප්පි'), furniture: 'low_shelf', position: [-4.05, 0, -1.35], rotationY: Math.PI / 2.3, accentColor: '#ff9f1c' },
        { id: 'home_toys', name: bi('Home Toy Basket', 'ගෙදර සෙල්ලම් කූඩය'), shortLabel: bi('Home Toys', 'ගෙදර බඩු'), furniture: 'toy_basket', position: [-4.0, 0, 1.75], rotationY: Math.PI / 2.5, accentColor: '#ff758f' },
        { id: 'shoe_rack', name: bi('School Shoe Rack', 'පාසල් සපත්තු රාක්කය'), shortLabel: bi('Shoes', 'සපත්තු'), furniture: 'shoe_rack', position: [4.05, 0, 1.15], rotationY: -Math.PI / 2.3, accentColor: '#06d6a0' }
      ],
      items: [
        { id: 'l11_lunch', name: bi('Lunch Box', 'කෑම පෙට්ටිය'), colorTag: '#ff9f1c', model: 'lunch_box', targetZone: 'school_bag', startPos: [-1.45, 0, 0.35], startRotY: 0.25 },
        { id: 'l11_water', name: bi('Water Bottle', 'වතුර බෝතලය'), colorTag: '#4cc9f0', model: 'water_bottle', targetZone: 'school_bag', startPos: [1.55, 0, -0.55], startRotY: 0.1 },
        { id: 'l11_case', name: bi('Pencil Case', 'පැන්සල් පෙට්ටිය'), colorTag: '#9b5de5', model: 'pencil_case', targetZone: 'school_bag', startPos: [0.25, 0, 1.95], startRotY: -0.3 },
        { id: 'l11_book', name: bi('School Book', 'පාසල් පොත'), colorTag: '#3a86ff', model: 'story_book', modelOpts: { colorHex: '#3a86ff', label: 'ABC' }, targetZone: 'school_bag', startPos: [-1.75, 0, 1.85], startRotY: 0.4 },
        { id: 'l11_shoes', name: bi('School Shoes', 'පාසල් සපත්තු'), colorTag: '#3a86ff', model: 'blue_shoes', targetZone: 'shoe_rack', startPos: [1.55, 0, 1.75], startRotY: -0.2 },
        { id: 'l11_boots', name: bi('Rain Boots', 'වැහි බූට් සපත්තු'), colorTag: '#e63946', model: 'red_boots', targetZone: 'shoe_rack', startPos: [0.05, 0, -0.75], startRotY: 0.15 },
        { id: 'l11_hat', name: bi('School Sun Hat', 'පාසල් තොප්පිය'), colorTag: '#ffd166', model: 'sun_hat', targetZone: 'gear_shelf', startPos: [1.35, 0, 0.55], startRotY: 0.0 },
        { id: 'l11_umb', name: bi('Pink Umbrella', 'රෝස කුඩය'), colorTag: '#ff5d8f', model: 'umbrella', targetZone: 'gear_shelf', startPos: [-0.25, 0, 0.65], startRotY: 0.45 },
        { id: 'l11_teddy', name: bi('Teddy Bear (Stays Home!)', 'ටෙඩී වලසා (ගෙදර තියමු!)'), colorTag: '#b57a4a', model: 'teddy_bear', targetZone: 'home_toys', startPos: [-1.65, 0, -0.85], startRotY: 0.2 }
      ]
    },

    // ======================================================================
    // LEVEL 12: CLEAN MY BATHROOM (9 items, 4 zones — HYGIENE HABITS!)
    // ======================================================================
    {
      id: 12,
      title: bi('Clean My Bathroom', 'නාන කාමරය පිරිසිදු කරමු'),
      shortTitle: bi('Bathroom', 'නාන කාමරය'),
      badge: '🧼',
      stickerName: bi('Sparkle Bubble', 'පිරිසිදු බුබුළ'),
      habit: bi(
        'Put your toothbrush, soap, and towel back—and drop dirty clothes in the laundry!',
        'දත් බුරුසුව, සබන් සහ තුවාය නියමිත තැනින් තියා, කිළිටි ඇඳුම් ලොන්ඩ්‍රි කූඩයට දමමු!'
      ),
      instruction: bi(
        'Organize toothbrush & soap at the sink, towels on the rack, bath toys, and laundry!',
        'සින්ක් එකට දත් බුරුසු-සබන්, තුවා රාක්කයට, නාන සෙල්ලම් බඩු සහ කිළිටි ඇඳුම් වෙන් කරන්න!'
      ),
      cardColor: '#d4f7ff',
      accentHex: '#00a8e8',
      environment: 'room',
      skyBgColor: '#dff8ff',
      wallColor: '#f2fcff',
      wallAccent: '#d6f2ff',
      wallPattern: 'dots',
      sideWallColor: '#eaf9ff',
      floorStyle: 'tile',
      floorColorA: '#ffffff',
      floorColorB: '#c8eefc',
      curtainColor: '#4cc9f0',
      doorColor: '#48cae4',
      doorPanelColor: '#90e0ef',
      windowX: -0.45,
      rug: { primary: '#fff5fa', secondary: '#72efdd', style: 'oval_soft', w: 4.8, d: 3.1, x: 0.0, z: 0.9 },
      wallArt: [{ kind: 'flower', pos: [-3.35, 3.05, -4.16], size: 1.0 }],
      decor: [{ type: 'potted_plant', position: [1.65, 0, -3.55] }],
      routineOrder: ['sink_vanity', 'towel_rack', 'bath_toys', 'laundry_hamper'],
      zones: [
        { id: 'sink_vanity', name: bi('Bathroom Sink', 'සින්ක් මේසය'), shortLabel: bi('Sink', 'සින්ක් එක'), furniture: 'sink_vanity', position: [-0.65, 0, -3.15], rotationY: 0, accentColor: '#00b4d8' },
        { id: 'towel_rack', name: bi('Towel Rack', 'තුවා රාක්කය'), shortLabel: bi('Towels', 'තුවා'), furniture: 'towel_rack', position: [-4.05, 0, -1.45], rotationY: Math.PI / 2.3, accentColor: '#ff758f' },
        { id: 'bath_toys', name: bi('Bath Toy Basket', 'නාන සෙල්ලම් කූඩය'), shortLabel: bi('Bath Toys', 'නාන බඩු'), furniture: 'toy_basket', position: [-4.0, 0, 1.75], rotationY: Math.PI / 2.5, accentColor: '#ffd166' },
        { id: 'laundry_hamper', name: bi('Laundry Basket', 'කිළිටි ඇඳුම් කූඩය'), shortLabel: bi('Laundry', 'කිළිටි ඇඳුම්'), furniture: 'laundry_hamper', position: [4.0, 0, 1.15], rotationY: -Math.PI / 2.4, accentColor: '#9b5de5' }
      ],
      items: [
        { id: 'l12_brush', name: bi('Blue Toothbrush', 'නිල් දත් බුරුසුව'), colorTag: '#4cc9f0', model: 'toothbrush', targetZone: 'sink_vanity', startPos: [-1.45, 0, 0.25], startRotY: 0.35 },
        { id: 'l12_paste', name: bi('Toothpaste', 'දත් බෙහෙත්'), colorTag: '#3a86ff', model: 'toothpaste', targetZone: 'sink_vanity', startPos: [1.55, 0, -0.55], startRotY: -0.25 },
        { id: 'l12_soap', name: bi('Pink Soap Bar', 'රෝස සබන් කැටය'), colorTag: '#ffafcc', model: 'soap_bar', targetZone: 'sink_vanity', startPos: [0.15, 0, 1.95], startRotY: 0.2 },
        { id: 'l12_towel1', name: bi('Blue Towel', 'නිල් තුවාය'), colorTag: '#4ea8de', model: 'folded_towel', modelOpts: { color: 0x4ea8de }, targetZone: 'towel_rack', startPos: [1.65, 0, 1.85], startRotY: -0.3 },
        { id: 'l12_towel2', name: bi('Pink Towel', 'රෝස තුවාය'), colorTag: '#ff758f', model: 'folded_towel', modelOpts: { color: 0xff758f }, targetZone: 'towel_rack', startPos: [-1.65, 0, -0.85], startRotY: 0.15 },
        { id: 'l12_duck', name: bi('Yellow Duck', 'කහ තාරාවා'), colorTag: '#ffd43b', model: 'yellow_duck', targetZone: 'bath_toys', startPos: [1.25, 0, 0.65], startRotY: 0.4 },
        { id: 'l12_boat', name: bi('Toy Boat', 'සෙල්ලම් බෝට්ටුව'), colorTag: '#ef476f', model: 'toy_boat', targetZone: 'bath_toys', startPos: [-0.25, 0, 0.65], startRotY: -0.35 },
        { id: 'l12_shirt', name: bi('Dirty T-Shirt', 'කිළිටි ටී-ෂර්ට් එක'), colorTag: '#ff9f1c', model: 'tshirt', modelOpts: { color: 0xff9f1c }, targetZone: 'laundry_hamper', startPos: [-1.75, 0, 1.85], startRotY: 0.25 },
        { id: 'l12_socks', name: bi('Dirty Socks', 'කිළිටි මේස් කුට්ටම'), colorTag: '#9b5de5', model: 'cozy_socks', targetZone: 'laundry_hamper', startPos: [0.15, 0, -0.75], startRotY: -0.2 }
      ]
    },

    // ======================================================================
    // LEVEL 13: ECO RECYCLING HELPER (10 items, 4 zones — WASTE SORTING!)
    // ======================================================================
    {
      id: 13,
      title: bi('Eco Recycling Helper', 'කසළ වෙන් කර පරිසරය රකිමු'),
      shortTitle: bi('Recycling', 'කසළ වෙන් කිරීම'),
      badge: '♻️',
      stickerName: bi('Earth Protector', 'පරිසර මිතුරා'),
      habit: bi(
        'Sort paper, plastic, and fruit peels into the right bins—and save good toys!',
        'කඩදාසි, ප්ලාස්ටික් සහ පලතුරු ලෙලි වෙන වෙනම බඳුන්වලට දමා පරිසරය පිරිසිදුව තබමු!'
      ),
      instruction: bi(
        'Sort paper (Blue), plastic (Yellow), food waste (Green), and save good toys in the Toy Box!',
        'කඩදාසි නිල් බඳුනට, ප්ලාස්ටික් කහ බඳුනට, පලතුරු ලෙලි කොළ බඳුනට සහ හොඳ සෙල්ලම් බඩු කූඩයට දමන්න!'
      ),
      cardColor: '#d5f7df',
      accentHex: '#1b9e56',
      environment: 'room',
      skyBgColor: '#e2f9ee',
      wallColor: '#f5fff7',
      wallAccent: '#daf5e0',
      wallPattern: 'leaves',
      sideWallColor: '#effcf2',
      floorStyle: 'wood',
      floorColorA: '#e4c295',
      curtainColor: '#52b788',
      doorColor: '#2d9d5c',
      doorPanelColor: '#74c69d',
      windowX: -0.45,
      rug: { primary: '#f6fff0', secondary: '#74c69d', style: 'striped', w: 5.2, d: 3.4, x: 0.0, z: 0.9 },
      wallArt: [{ kind: 'sun', pos: [-3.35, 3.05, -4.16], size: 1.05 }],
      decor: [{ type: 'potted_plant', position: [1.65, 0, -3.55] }],
      routineOrder: ['paper_bin', 'plastic_bin', 'compost_bin', 'save_toys'],
      zones: [
        { id: 'paper_bin', name: bi('Blue Paper Bin', 'නිල් කඩදාසි බඳුන'), shortLabel: bi('Paper', 'කඩදාසි'), furniture: 'recycle_bin', position: [-4.05, 0, -1.45], rotationY: Math.PI / 2.3, accentColor: '#3a86ff' },
        { id: 'plastic_bin', name: bi('Yellow Plastic Bin', 'කහ ප්ලාස්ටික් බඳුන'), shortLabel: bi('Plastic', 'ප්ලාස්ටික්'), furniture: 'recycle_bin', position: [-1.45, 0, -3.15], rotationY: 0, accentColor: '#ffb703' },
        { id: 'compost_bin', name: bi('Green Compost Bin', 'කොළ කොම්පෝස්ට් බඳුන'), shortLabel: bi('Compost', 'කොම්පෝස්ට්'), furniture: 'recycle_bin', position: [0.45, 0, -3.15], rotationY: 0, accentColor: '#2d9d5c' },
        { id: 'save_toys', name: bi('Keep Good Toys!', 'හොඳ සෙල්ලම් බඩු'), shortLabel: bi('Keep Toys', 'සෙල්ලම් බඩු'), furniture: 'toy_basket', position: [4.05, 0, 1.15], rotationY: -Math.PI / 2.3, accentColor: '#ff758f' }
      ],
      items: [
        { id: 'l13_paper1', name: bi('Waste Paper', 'කඩදාසි ගුලිය'), colorTag: '#dce6f2', model: 'paper_ball', targetZone: 'paper_bin', startPos: [1.55, 0, 1.95], startRotY: 0.3 },
        { id: 'l13_paper2', name: bi('Old Paper', 'පරණ කඩදාසි'), colorTag: '#dce6f2', model: 'paper_ball', targetZone: 'paper_bin', startPos: [-0.25, 0, 0.45], startRotY: -0.2 },
        { id: 'l13_box', name: bi('Cardboard Box', 'කාඩ්බෝඩ් පෙට්ටිය'), colorTag: '#cfa06d', model: 'cardboard_box', targetZone: 'paper_bin', startPos: [-1.75, 0, 1.85], startRotY: 0.25 },
        { id: 'l13_bot1', name: bi('Plastic Bottle', 'ප්ලාස්ටික් බෝතලය'), colorTag: '#00b4d8', model: 'plastic_bottle', targetZone: 'plastic_bin', startPos: [1.65, 0, -0.55], startRotY: 0.1 },
        { id: 'l13_bot2', name: bi('Empty Bottle', 'හිස් ප්ලාස්ටික් බෝතලය'), colorTag: '#00b4d8', model: 'plastic_bottle', targetZone: 'plastic_bin', startPos: [-1.75, 0, -0.35], startRotY: -0.3 },
        { id: 'l13_peel1', name: bi('Banana Peel', 'කෙසෙල් ලෙල්ල'), colorTag: '#ffd43b', model: 'banana_peel', targetZone: 'compost_bin', startPos: [0.35, 0, 2.25], startRotY: 0.4 },
        { id: 'l13_core', name: bi('Apple Core', 'ඇපල් ඇටය'), colorTag: '#e63946', model: 'apple_core', targetZone: 'compost_bin', startPos: [-0.85, 0, 1.35], startRotY: 0.15 },
        { id: 'l13_peel2', name: bi('Fruit Peel', 'පලතුරු ලෙල්ල'), colorTag: '#ffd43b', model: 'banana_peel', targetZone: 'compost_bin', startPos: [1.25, 0, 0.65], startRotY: -0.45 },
        { id: 'l13_ball', name: bi('Red Ball (Keep!)', 'රතු බෝලය (රැකගමු!)'), colorTag: '#ef476f', model: 'red_ball', targetZone: 'save_toys', startPos: [-1.55, 0, 0.75], startRotY: 0.0 },
        { id: 'l13_car', name: bi('Blue Toy Car (Keep!)', 'නිල් කාර් එක (රැකගමු!)'), colorTag: '#3a86ff', model: 'blue_car', targetZone: 'save_toys', startPos: [0.25, 0, -0.85], startRotY: 0.35 }
      ]
    },

    // ======================================================================
    // LEVEL 14: AFTER-DINNER TIDY UP (11 items, 4 zones — MEALTIME HABITS!)
    // ======================================================================
    {
      id: 14,
      title: bi('After-Dinner Tidy Up', 'කෑමෙන් පසු මේසය අස් කරමු'),
      shortTitle: bi('Dining Room', 'කෑම කාමරය'),
      badge: '🍽️',
      stickerName: bi('Dinner Helper', 'කෑම මේස උදව්කරු'),
      habit: bi(
        'Always carry your plate and cup to the sink and toss scraps after eating!',
        'කෑම කාලා ඉවර වුණාම පිඟාන කෝප්පය සින්ක් එකට ගිහින් තියා, ඉතිරි ලෙලි කසළ බඳුනට දමමු!'
      ),
      instruction: bi(
        'Put dishes in the dish rack, food in the pantry, scraps in the compost bin, and toys in the basket!',
        'පිඟන්-කෝප්ප රාක්කයට, කෑම-පලතුරු පැන්ට්‍රියට, ලෙලි-කඩදාසි කසළ බඳුනට සහ සෙල්ලම් බඩු කූඩයට දමන්න!'
      ),
      cardColor: '#ffe7cc',
      accentHex: '#f48c06',
      environment: 'room',
      skyBgColor: '#fff1df',
      wallColor: '#fff8ef',
      wallAccent: '#ffe5c4',
      wallPattern: 'gingham',
      sideWallColor: '#fff4e6',
      floorStyle: 'tile',
      floorColorA: '#fffdf8',
      floorColorB: '#ffe8d6',
      curtainColor: '#f4a261',
      doorColor: '#e76f51',
      doorPanelColor: '#f4a261',
      windowX: -0.45,
      skyTheme: 'sunset',
      rug: { primary: '#fff5e4', secondary: '#e76f51', style: 'oval_soft', w: 5.2, d: 3.5, x: 0.0, z: 0.9 },
      wallArt: [{ kind: 'flower', pos: [-3.35, 3.05, -4.16], size: 1.05 }],
      decor: [{ type: 'potted_plant', position: [1.65, 0, -3.55] }],
      routineOrder: ['dish_rack', 'pantry_shelf', 'waste_bin', 'toy_basket'],
      zones: [
        { id: 'dish_rack', name: bi('Dish Rack', 'පිඟන් රාක්කය'), shortLabel: bi('Dishes', 'පිඟන්'), furniture: 'dish_rack', position: [-0.65, 0, -3.15], rotationY: 0, accentColor: '#4ea8de' },
        { id: 'pantry_shelf', name: bi('Food & Fruit Pantry', 'ආහාර රාක්කය'), shortLabel: bi('Food', 'ආහාර'), furniture: 'low_shelf', position: [-4.05, 0, -1.45], rotationY: Math.PI / 2.3, accentColor: '#ff9f1c' },
        { id: 'waste_bin', name: bi('Food Waste Bin', 'කසළ බඳුන'), shortLabel: bi('Trash', 'කසළ'), furniture: 'recycle_bin', position: [-4.0, 0, 1.85], rotationY: Math.PI / 2.5, accentColor: '#2d9d5c' },
        { id: 'toy_basket', name: bi('Play Basket', 'සෙල්ලම් කූඩය'), shortLabel: bi('Toys', 'සෙල්ලම් බඩු'), furniture: 'toy_basket', position: [4.05, 0, 1.15], rotationY: -Math.PI / 2.3, accentColor: '#ff758f' }
      ],
      items: [
        { id: 'l14_plate', name: bi('Yellow Plate', 'කහ පිඟාන'), colorTag: '#ffd166', model: 'yellow_plate', targetZone: 'dish_rack', startPos: [-1.45, 0, 0.25], startRotY: 0.0 },
        { id: 'l14_mug', name: bi('Blue Mug', 'නිල් කෝප්පය'), colorTag: '#4ea8de', model: 'blue_mug', targetZone: 'dish_rack', startPos: [1.55, 0, -0.55], startRotY: 0.3 },
        { id: 'l14_bowl', name: bi('Pink Soup Bowl', 'රෝස සුප් බඳුන'), colorTag: '#ff758f', model: 'soup_bowl', targetZone: 'dish_rack', startPos: [0.05, 0, 1.85], startRotY: 0.1 },
        { id: 'l14_spoon', name: bi('Wooden Spoon', 'ලී හැන්ද'), colorTag: '#d49b5a', model: 'wooden_spoon', targetZone: 'dish_rack', startPos: [-1.65, 0, -0.85], startRotY: 0.5 },
        { id: 'l14_milk', name: bi('Milk Carton', 'කිරි පැකට්ටුව'), colorTag: '#4cc9f0', model: 'milk_carton', targetZone: 'pantry_shelf', startPos: [1.75, 0, 1.95], startRotY: -0.2 },
        { id: 'l14_apple', name: bi('Red Apple', 'රතු ඇපල් ගෙඩිය'), colorTag: '#e63946', model: 'red_apple', targetZone: 'pantry_shelf', startPos: [1.35, 0, 0.75], startRotY: 0.15 },
        { id: 'l14_orange', name: bi('Juicy Orange', 'දොඩම් ගෙඩිය'), colorTag: '#ff8c00', model: 'orange_fruit', targetZone: 'pantry_shelf', startPos: [-0.25, 0, -0.75], startRotY: 0.0 },
        { id: 'l14_peel', name: bi('Banana Peel', 'කෙසෙල් ලෙල්ල'), colorTag: '#ffd43b', model: 'banana_peel', targetZone: 'waste_bin', startPos: [0.35, 0, 0.55], startRotY: 0.4 },
        { id: 'l14_napkin', name: bi('Used Paper Napkin', 'පාවිච්චි කළ කඩදාසි'), colorTag: '#dce6f2', model: 'paper_ball', targetZone: 'waste_bin', startPos: [-1.75, 0, 1.75], startRotY: -0.3 },
        { id: 'l14_teddy', name: bi('Teddy Bear', 'ටෙඩී වලසා'), colorTag: '#b57a4a', model: 'teddy_bear', targetZone: 'toy_basket', startPos: [-0.85, 0, 1.25], startRotY: 0.25 },
        { id: 'l14_car', name: bi('Blue Toy Car', 'නිල් සෙල්ලම් කාර්'), colorTag: '#3a86ff', model: 'blue_car', targetZone: 'toy_basket', startPos: [0.95, 0, 2.35], startRotY: -0.35 }
      ]
    },

    // ======================================================================
    // LEVEL 15: SUPER TIDY HERO CHALLENGE (12 items, 5 zones — GRAND MASTERY!)
    // ======================================================================
    {
      id: 15,
      title: bi('Super Tidy Hero Challenge', 'සුපිරි පිළිවෙල වීරයා!'),
      shortTitle: bi('Tidy Hero', 'පිළිවෙල වීරයා'),
      badge: '👑',
      stickerName: bi('Super Tidy Hero', 'සුපිරි පිළිවෙල වීරයා'),
      habit: bi(
        'You can keep toys, books, clothes, school gear, and recycling neat every single day!',
        'සෙල්ලම් බඩු, පොත්, ඇඳුම්, සපත්තු සහ කසළ හැමදාම පිළිවෙලට තියන සුපිරි දරුවෙක් වෙමු!'
      ),
      instruction: bi(
        'Final Challenge! Organize clean clothes, books, toys, shoes, and waste to become a Super Tidy Hero!',
        'අවසාන අභියෝගය! ඇඳුම්, පොත්, සෙල්ලම් බඩු, සපත්තු සහ කසළ පිළිවෙල කර සුපිරි පිළිවෙල වීරයා වන්න!'
      ),
      cardColor: '#fff2b2',
      accentHex: '#ff9500',
      environment: 'room',
      skyBgColor: '#dff2ff',
      wallColor: '#fffbf0',
      wallAccent: '#ffebcc',
      wallPattern: 'rainbow',
      sideWallColor: '#fff7e8',
      floorStyle: 'wood',
      floorColorA: '#e8c493',
      curtainColor: '#ffd166',
      doorColor: '#ffb703',
      doorPanelColor: '#ffe082',
      windowX: -0.45,
      rug: { primary: '#fff6e0', secondary: '#ff9aa2', style: 'rainbow', round: true, radius: 2.8, x: 0.0, z: 0.95 },
      wallArt: [
        { kind: 'rainbow', pos: [-3.45, 3.15, -4.16], size: 1.05 },
        { kind: 'sun', pos: [5.14, 3.15, -1.2], rotY: -Math.PI / 2, size: 1.0 }
      ],
      decor: [
        { type: 'bunting', position: [-0.45, 4.45, -4.12] },
        { type: 'potted_plant', position: [1.75, 0, -3.55] }
      ],
      routineOrder: ['recycle_bin', 'toy_basket', 'bookshelf', 'wardrobe', 'shoe_rack'],
      zones: [
        { id: 'wardrobe', name: bi('Wardrobe', 'ඇඳුම් අල්මාරිය'), shortLabel: bi('Clothes', 'ඇඳුම්'), furniture: 'wardrobe', position: [-4.15, 0, -1.85], rotationY: Math.PI / 2.2, bodyColor: '#ffe3f1', accentColor: '#ff758f' },
        { id: 'bookshelf', name: bi('Bookshelf', 'පොත් රාක්කය'), shortLabel: bi('Books', 'පොත්'), furniture: 'bookshelf', position: [-4.15, 0, 1.55], rotationY: Math.PI / 2.4, accentColor: '#3a86ff' },
        { id: 'toy_basket', name: bi('Toy Basket', 'සෙල්ලම් කූඩය'), shortLabel: bi('Toys', 'සෙල්ලම් බඩු'), furniture: 'toy_basket', position: [-1.55, 0, -3.15], rotationY: 0, accentColor: '#ff9f1c' },
        { id: 'recycle_bin', name: bi('Eco Recycle Bin', 'ප්‍රතිචක්‍රීකරණ බඳුන'), shortLabel: bi('Recycle', 'කසළ බඳුන'), furniture: 'recycle_bin', position: [0.45, 0, -3.15], rotationY: 0, accentColor: '#2d9d5c' },
        { id: 'shoe_rack', name: bi('Shoe Rack', 'සපත්තු රාක්කය'), shortLabel: bi('Shoes', 'සපත්තු'), furniture: 'shoe_rack', position: [4.05, 0, 1.25], rotationY: -Math.PI / 2.3, accentColor: '#9b5de5' }
      ],
      items: [
        { id: 'l15_paper', name: bi('Waste Paper', 'කඩදාසි ගුලිය'), colorTag: '#dce6f2', model: 'paper_ball', targetZone: 'recycle_bin', startPos: [0.05, 0, 0.15], startRotY: 0.3 },
        { id: 'l15_bottle', name: bi('Plastic Bottle', 'ප්ලාස්ටික් බෝතලය'), colorTag: '#00b4d8', model: 'plastic_bottle', targetZone: 'recycle_bin', startPos: [1.05, 0, -0.75], startRotY: 0.0 },
        { id: 'l15_peel', name: bi('Banana Peel', 'කෙසෙල් ලෙල්ල'), colorTag: '#ffd43b', model: 'banana_peel', targetZone: 'recycle_bin', startPos: [-0.85, 0, -0.95], startRotY: 0.4 },
        { id: 'l15_teddy', name: bi('Teddy Bear', 'ටෙඩී වලසා'), colorTag: '#b57a4a', model: 'teddy_bear', targetZone: 'toy_basket', startPos: [-2.05, 0, 0.25], startRotY: 0.3 },
        { id: 'l15_ball', name: bi('Red Ball', 'රතු බෝලය'), colorTag: '#ef476f', model: 'red_ball', targetZone: 'toy_basket', startPos: [1.95, 0, 2.25], startRotY: 0.0 },
        { id: 'l15_robot', name: bi('Toy Robot', 'රොබෝ සෙල්ලම් බඩුව'), colorTag: '#56cfe1', model: 'toy_robot', targetZone: 'toy_basket', startPos: [0.55, 0, 1.15], startRotY: -0.2 },
        { id: 'l15_story', name: bi('Story Book', 'කතන්දර පොත'), colorTag: '#ef476f', model: 'story_book', modelOpts: { colorHex: '#ef476f', label: '★' }, targetZone: 'bookshelf', startPos: [-1.95, 0, 2.25], startRotY: 0.4 },
        { id: 'l15_abc', name: bi('ABC Book', 'ABC පොත'), colorTag: '#3a86ff', model: 'story_book', modelOpts: { colorHex: '#3a86ff', label: 'ABC' }, targetZone: 'bookshelf', startPos: [1.85, 0, -0.55], startRotY: -0.35 },
        { id: 'l15_shirt', name: bi('Pink T-Shirt', 'රෝස ටී-ෂර්ට් එක'), colorTag: '#ff758f', model: 'tshirt', modelOpts: { color: 0xff758f }, targetZone: 'wardrobe', startPos: [-0.85, 0, 1.55], startRotY: 0.2 },
        { id: 'l15_jacket', name: bi('Red Jacket', 'රතු ජැකට් එක'), colorTag: '#e63946', model: 'jacket', modelOpts: { color: 0xe63946 }, targetZone: 'wardrobe', startPos: [0.75, 0, 2.45], startRotY: -0.2 },
        { id: 'l15_shoes', name: bi('Blue Shoes', 'නිල් සපත්තු'), colorTag: '#3a86ff', model: 'blue_shoes', targetZone: 'shoe_rack', startPos: [1.85, 0, 0.95], startRotY: -0.3 },
        { id: 'l15_boots', name: bi('Red Boots', 'රතු බූට් සපත්තු'), colorTag: '#e63946', model: 'red_boots', targetZone: 'shoe_rack', startPos: [-1.95, 0, -0.95], startRotY: 0.25 }
      ]
    }
  ];

  global.HLR = global.HLR || {};
  global.HLR.Levels = LEVELS;
  global.HLR.getLevelById = function (id) {
    return LEVELS.find((lvl) => lvl.id === id) || LEVELS[0];
  };
})(window);
