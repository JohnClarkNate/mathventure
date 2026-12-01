export const en = {
  'app.title': 'Mathventure',

  'home.tagline': 'Play and learn numbers, counting, shapes and adding.',
  'home.start': 'Start Learning',

  'nav.home': 'Home',
  'nav.map': 'Map',
  'nav.settings': 'Settings',
  'nav.mainMenu': 'Main menu',
  'nav.switchLearner': 'Switch learner. Now playing: {name}',

  'xp.amount': '{xp} XP',

  'profiles.title': 'Choose your player',
  'profiles.intro': 'Your stars and XP are saved to the player you choose.',
  'profiles.choose': 'Play as {name}',
  'profiles.current': 'Playing now',

  'map.title': 'Hi, {name}!',
  'map.intro': 'Here are the four places on your adventure.',

  'subject.numbers': 'Numbers',
  'subject.counting': 'Counting',
  'subject.shapes': 'Shapes',
  'subject.addition': 'Addition',

  'place.numbers': 'Number Hill',
  'place.counting': 'Counting Orchard',
  'place.shapes': 'Shape Garden',
  'place.addition': 'Addition Bridge',

  'settings.title': 'Settings',
  'settings.language': 'Language',
  'settings.language.en': 'English',
  'settings.language.fil': 'Filipino',
  'settings.options': 'Options',
  'settings.largeText': 'Larger text',
  'settings.largeText.desc': 'Make words and buttons bigger.',
  'settings.highContrast': 'High contrast',
  'settings.highContrast.desc': 'Use stronger colors and borders.',
  'settings.sound': 'Sound',
  'settings.sound.desc': 'Play sounds for right and wrong answers.',
  'settings.reducedMotion': 'Less motion',
  'settings.reducedMotion.desc': 'Turn off moving effects.',
  'settings.simplified': 'Simple screen',
  'settings.simplified.desc': 'Hide extra pictures and show fewer buttons.',

  'common.on': 'On',
  'common.off': 'Off',

  'storage.warning': "Progress can't be saved on this device. It will be lost when this page closes.",

  'notFound.title': 'Page not found',
  'notFound.body': "We couldn't find that page.",
  'notFound.home': 'Go home',
} as const

export type TextKey = keyof typeof en
