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
  'map.intro': 'Pick a place to explore.',
  'map.places': 'Places to explore',
  'map.stars': '{stars} of {max} stars',

  'stars.label': '{stars} of {max} stars',

  'subjectPage.back': 'Back to map',
  'subjectPage.levels': 'Levels',

  'level.beginner': 'Beginner',
  'level.intermediate': 'Intermediate',
  'level.advanced': 'Advanced',
  'level.play': 'Play',
  'level.playAgain': 'Play again',
  'level.locked': 'Locked',
  'level.unlockHint': 'Pass {level} to open.',
  'level.best': 'Best: {correct} out of {total}',
  'level.passed': 'Passed',
  'level.playLabel': 'Play {level}',
  'level.playAgainLabel': 'Play {level} again',

  'levelDesc.numbers.beginner': 'Match numbers 1 to 5',
  'levelDesc.numbers.intermediate': 'Numbers 1 to 10',
  'levelDesc.numbers.advanced': 'Numbers 1 to 20',
  'levelDesc.counting.beginner': 'Count 1 to 5',
  'levelDesc.counting.intermediate': 'Count 1 to 10',
  'levelDesc.counting.advanced': 'Count 11 to 20',
  'levelDesc.shapes.beginner': 'Circle, square, triangle',
  'levelDesc.shapes.intermediate': 'Add rectangle and oval',
  'levelDesc.shapes.advanced': 'Stars, diamonds and sides',
  'levelDesc.addition.beginner': 'Add up to 5',
  'levelDesc.addition.intermediate': 'Add up to 10',
  'levelDesc.addition.advanced': 'Add up to 20',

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
