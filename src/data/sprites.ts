export const spriteColors = {
  o: '#0b0b0d',
  w: '#ece6dc',
  W: '#c9c0b2',
  r: 'var(--accent)',
  R: 'oklch(from var(--accent) calc(l * 0.65) c h)',
  d: '#0d0e10',
  g: 'var(--window)',
  s: 'var(--window)',
  l: '#9aa1aa',
  T: '#2f7d3f',
  t: '#4caf50',
  b: '#6b4a2f',
  f: '#ff7eb6',
  c: '#ffe066',
  G: '#3f8f4a',
  S: '#7d838c',
  p: '#ff8fb3',
}

const roof = [
  '........oooo........',
  '.......orrrro.......',
  '......orrrrrro......',
  '.....orrrrrrrro.....',
  '....orrrrrrrrrro....',
  '...orrrrrrrrrrrro...',
  '..oRRRRRRRRRRRRRRo..',
  '..oooooooooooooooo..',
]

export const buildings = {
  house: {
    signTop: 22,
    signColor: 'var(--on-accent)',
    rows: [
      ...roof,
      '...owwwwwwwwwwwwo...',
      '...owoooowwoooowo...',
      '...owoggowwoggowo...',
      '...owoggowwoggowo...',
      '...owoooowwoooowo...',
      '...owwwwoooowwwwo...',
      '...owwwwoddowwwwo...',
      '...owwwwoddowwwwo...',
      '...oWWWWoddoWWWWo...',
      '...oooooooooooooo...',
    ],
  },
  workshop: {
    signTop: 39,
    signColor: '#111214',
    rows: [
      '...oooooooooooooo...',
      '..orrrrrrrrrrrrrro..',
      '..oRRRRRRRRRRRRRRo..',
      '..oooooooooooooooo..',
      '...owwwwwwwwwwwwo...',
      '...owwoooooooowwo...',
      '...owwossssssowwo...',
      '...owwossssssowwo...',
      '...owwossssssowwo...',
      '...owwoooooooowwo...',
      '...owoooooooooowo...',
      '...owoldldldldowo...',
      '...owodldldldlowo...',
      '...owoldldldldowo...',
      '...owodldldldlowo...',
      '...owoldldldldowo...',
      '...oWodldldldloWo...',
      '...oooooooooooooo...',
    ],
  },
  post: {
    signTop: 63,
    signColor: '#111214',
    rows: [
      ...roof,
      '...owwwwwwwwwwwwo...',
      '...owwoooooooowwo...',
      '...owwossssssowwo...',
      '...owwossssssowwo...',
      '...owwossssssowwo...',
      '...owwoooooooowwo...',
      '...owwwwoddowwwwoooo',
      '...owwwwoddowwwwooro',
      '...oWWWWoddoWWWWoooo',
      '...oooooooooooooo.l.',
    ],
  },
  shop: {
    signTop: 21,
    signColor: '#111214',
    rows: [
      '...oooooooooooooo...',
      '...owwwwwwwwwwwwo...',
      '...owwoooooooowwo...',
      '...owwossssssowwo...',
      '...owwossssssowwo...',
      '...owwossssssowwo...',
      '...owwoooooooowwo...',
      '..oooooooooooooooo..',
      '.orlrlrlrlrlrlrlrlo.',
      '.orlrlrlrlrlrlrlrlo.',
      '..oRoRoRoRoRoRoRo...',
      '...owoooooowoooooo..',
      '...owoggggowoddoo...',
      '...owoggggowoddoo...',
      '...owoggggowoddoo...',
      '...owoooooowoddoo...',
      '...oWWWWWWWWoddoo...',
      '...oooooooooooooo...',
    ],
  },
}

export type BuildingType = keyof typeof buildings

export const nature = {
  tree: [
    '...oooo...',
    '..oTTTTo..',
    '.oTTtTTTo.',
    'oTTTTTtTTo',
    'oTtTTTTTTo',
    'oTTTTtTTTo',
    '.oTTTTTTo.',
    '..oooooo..',
    '....bb....',
    '....bb....',
    '...bbbb...',
  ],
  bush: ['.oooooo.', 'oTTtTTTo', 'oTtTTtTo', '.oooooo.'],
  flower: ['.f.', 'fcf', '.f.', '.G.'],
  grass: ['G.G.G', '.GGG.'],
  rock: ['.oooo.', 'oSSlSo', 'oSSSSo', '.oooo.'],
}

export type NatureType = keyof typeof nature

export const marker = ['ooooooo', 'orrrrro', '.orrro.', '..oro..', '...o...']

export const mascot = [
  '..o......o..',
  '.oro....oro.',
  '.orroooorro.',
  'orrrrrrrrrro',
  'orrrrrrrrrro',
  'orrrrrrrrrro',
  'orrrrrrrrrro',
  'orrrrrrrrrro',
  'orprrrrrrpro',
  '.orrorrorro.',
  '..oo.oo.oo..',
]

export const pedestal = [
  '..oooooooooooo..',
  '.orrrrrrrrrrrro.',
  'oRRRRRRRRRRRRRRo',
  '.oWWWWWWWWWWWWo.',
  '..oooooooooooo..',
]

export const sun = [
  '...ooooo...',
  '.ooyyyyyoo.',
  '.oyyyyyyyo.',
  'oyyyyyyyyyo',
  'oyyyyyyyyyo',
  'oyyyyyyyyyo',
  'oyyyyyyyyyo',
  'oyyyyyyyyyo',
  '.oyyyyyyyo.',
  '.ooyyyyyoo.',
  '...ooooo...',
]

export const moon = [
  '....oooo...',
  '..oommmmo..',
  '.ommmmmo...',
  '.ommmmo....',
  'ommmmo.....',
  'ommmmo.....',
  'ommmmo.....',
  '.ommmmo....',
  '.ommmmmo...',
  '..oommmmo..',
  '....oooo...',
]

export const cloud = [
  '....oooo........',
  '..ooccccoo.ooo..',
  '.occcccccooccco.',
  'occcccccccccccco',
  '.oooooooooooooo.',
]

export const skyColors = {
  y: '#ffd23f',
  o: '#e8a317',
  m: '#e9e9eb',
  c: '#ffffff',
}
