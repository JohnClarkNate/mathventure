import type { TextKey } from './en'

// Draft Filipino text. To be checked by a native speaker (IMPLEMENTATION_PLAN.md, Phase 5).
export const fil: Record<TextKey, string> = {
  'app.title': 'Mathventure',

  'home.tagline': 'Maglaro at matuto ng mga numero, pagbilang, hugis at pagdaragdag.',
  'home.start': 'Simulan ang Pag-aaral',

  'nav.home': 'Simula',
  'nav.map': 'Mapa',
  'nav.settings': 'Mga Setting',
  'nav.mainMenu': 'Pangunahing menu',
  'nav.switchLearner': 'Palitan ang mag-aaral. Naglalaro ngayon: {name}',

  'xp.amount': '{xp} XP',

  'profiles.title': 'Pumili ng manlalaro',
  'profiles.intro': 'Ang iyong mga bituin at XP ay mase-save sa manlalarong pipiliin mo.',
  'profiles.choose': 'Maglaro bilang si {name}',
  'profiles.current': 'Naglalaro ngayon',

  'map.title': 'Hi, {name}!',
  'map.intro': 'Pumili ng lugar na tutuklasin.',
  'map.places': 'Mga lugar na tutuklasin',
  'map.stars': '{stars} sa {max} bituin',

  'stars.label': '{stars} sa {max} bituin',

  'subjectPage.back': 'Bumalik sa mapa',
  'subjectPage.levels': 'Mga Antas',

  'level.beginner': 'Baguhan',
  'level.intermediate': 'Katamtaman',
  'level.advanced': 'Abante',
  'level.play': 'Maglaro',
  'level.playAgain': 'Maglaro ulit',
  'level.locked': 'Nakakandado',
  'level.unlockHint': 'Ipasa ang {level} para mabuksan.',
  'level.best': 'Pinakamahusay: {correct} sa {total}',
  'level.passed': 'Pasado',
  'level.playLabel': 'Laruin ang {level}',
  'level.playAgainLabel': 'Laruin ulit ang {level}',

  'levelDesc.numbers.beginner': 'Itugma ang mga numero 1 hanggang 5',
  'levelDesc.numbers.intermediate': 'Mga numero 1 hanggang 10',
  'levelDesc.numbers.advanced': 'Mga numero 1 hanggang 20',
  'levelDesc.counting.beginner': 'Magbilang ng 1 hanggang 5',
  'levelDesc.counting.intermediate': 'Magbilang ng 1 hanggang 10',
  'levelDesc.counting.advanced': 'Magbilang ng 11 hanggang 20',
  'levelDesc.shapes.beginner': 'Bilog, parisukat, tatsulok',
  'levelDesc.shapes.intermediate': 'Dagdag ang parihaba at hugis-itlog',
  'levelDesc.shapes.advanced': 'Bituin, diyamante at mga gilid',
  'levelDesc.addition.beginner': 'Magdagdag hanggang 5',
  'levelDesc.addition.intermediate': 'Magdagdag hanggang 10',
  'levelDesc.addition.advanced': 'Magdagdag hanggang 20',

  'subject.numbers': 'Mga Numero',
  'subject.counting': 'Pagbilang',
  'subject.shapes': 'Mga Hugis',
  'subject.addition': 'Pagdaragdag',

  'place.numbers': 'Burol ng mga Numero',
  'place.counting': 'Taniman ng Pagbilang',
  'place.shapes': 'Hardin ng mga Hugis',
  'place.addition': 'Tulay ng Pagdaragdag',

  'settings.title': 'Mga Setting',
  'settings.language': 'Wika',
  'settings.language.en': 'English',
  'settings.language.fil': 'Filipino',
  'settings.options': 'Mga Opsyon',
  'settings.largeText': 'Mas malaking teksto',
  'settings.largeText.desc': 'Palakihin ang mga salita at pindutan.',
  'settings.highContrast': 'Mataas na contrast',
  'settings.highContrast.desc': 'Gumamit ng mas matitingkad na kulay at gilid.',
  'settings.sound': 'Tunog',
  'settings.sound.desc': 'Magpatugtog ng tunog para sa tama at maling sagot.',
  'settings.reducedMotion': 'Bawasan ang galaw',
  'settings.reducedMotion.desc': 'Patayin ang mga gumagalaw na epekto.',
  'settings.simplified': 'Simpleng screen',
  'settings.simplified.desc': 'Itago ang mga dagdag na larawan at ipakita ang mas kaunting pindutan.',

  'common.on': 'Bukas',
  'common.off': 'Sarado',

  'storage.warning': 'Hindi mai-save ang progreso sa device na ito. Mawawala ito kapag isinara ang pahina.',

  'notFound.title': 'Hindi makita ang pahina',
  'notFound.body': 'Hindi namin makita ang pahinang iyon.',
  'notFound.home': 'Bumalik sa simula',
}
