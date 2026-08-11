// 自然拼读数据 - 按常规学习顺序排列

export interface LetterCard {
  letter: string
  sound: string
  exampleWord: string
  sound2?: string
  exampleWord2?: string
}

export interface RuleCard {
  ruleName: string
  pattern: string
  sound: string
  examples: string[]
}

export interface RuleSection {
  title: string
  nav?: string
  rules: RuleCard[]
}

// 26个字母卡片
export const letters: LetterCard[] = [
  { letter: 'Aa', sound: '/æ/', exampleWord: 'apple' },
  { letter: 'Bb', sound: '/b/', exampleWord: 'ball' },
  { letter: 'Cc', sound: '/k/', exampleWord: 'cat', sound2: '/s/', exampleWord2: 'cent' },
  { letter: 'Dd', sound: '/d/', exampleWord: 'dog' },
  { letter: 'Ee', sound: '/ɛ/', exampleWord: 'egg' },
  { letter: 'Ff', sound: '/f/', exampleWord: 'fish' },
  { letter: 'Gg', sound: '/ɡ/', exampleWord: 'goat', sound2: '/dʒ/', exampleWord2: 'gem' },
  { letter: 'Hh', sound: '/h/', exampleWord: 'hat' },
  { letter: 'Ii', sound: '/ɪ/', exampleWord: 'igloo' },
  { letter: 'Jj', sound: '/dʒ/', exampleWord: 'jump' },
  { letter: 'Kk', sound: '/k/', exampleWord: 'kite' },
  { letter: 'Ll', sound: '/l/', exampleWord: 'lion' },
  { letter: 'Mm', sound: '/m/', exampleWord: 'moon' },
  { letter: 'Nn', sound: '/n/', exampleWord: 'nest' },
  { letter: 'Oo', sound: '/ɒ/', exampleWord: 'orange' },
  { letter: 'Pp', sound: '/p/', exampleWord: 'pen' },
  { letter: 'Qq', sound: '/kw/', exampleWord: 'queen' },
  { letter: 'Rr', sound: '/r/', exampleWord: 'rabbit' },
  { letter: 'Ss', sound: '/s/', exampleWord: 'sun', sound2: '/z/', exampleWord2: 'is' },
  { letter: 'Tt', sound: '/t/', exampleWord: 'tree' },
  { letter: 'Uu', sound: '/ʌ/', exampleWord: 'umbrella' },
  { letter: 'Vv', sound: '/v/', exampleWord: 'van' },
  { letter: 'Ww', sound: '/w/', exampleWord: 'water' },
  { letter: 'Xx', sound: '/ks/', exampleWord: 'box', sound2: '/ɡz/', exampleWord2: 'exam' },
  { letter: 'Yy', sound: '/j/', exampleWord: 'yellow' },
  { letter: 'Zz', sound: '/z/', exampleWord: 'zebra' },
]

// 拼读规则 - 按学习顺序分组（常用在前，不常见在后）
export const ruleSections: RuleSection[] = [
  {
    title: '1. Short Vowels（短元音）',
    nav: '短元音',
    rules: [
      { ruleName: 'Short A', pattern: 'a', sound: '/æ/', examples: ['cat', 'bat', 'hat', 'map'] },
      { ruleName: 'Short E', pattern: 'e', sound: '/ɛ/', examples: ['bed', 'red', 'hen', 'pen'] },
      { ruleName: 'Short I', pattern: 'i', sound: '/ɪ/', examples: ['pig', 'big', 'sit', 'fin'] },
      { ruleName: 'Short O', pattern: 'o', sound: '/ɒ/', examples: ['dog', 'hot', 'box', 'top'] },
      { ruleName: 'Short U', pattern: 'u', sound: '/ʌ/', examples: ['bug', 'cup', 'sun', 'run'] },
      { ruleName: 'Short AH', pattern: 'a/o', sound: '/ɑ/', examples: ['father', 'spa', 'calm', 'palm'] },
    ],
  },
  {
    title: '2. Floss Rule（双写规则）',
    nav: '双写规则',
    rules: [
      { ruleName: 'ff', pattern: 'ff', sound: '/f/', examples: ['off', 'staff', 'cliff', 'puff'] },
      { ruleName: 'll', pattern: 'll', sound: '/l/', examples: ['hill', 'bell', 'ball', 'tell'] },
      { ruleName: 'ss', pattern: 'ss', sound: '/s/', examples: ['miss', 'kiss', 'grass', 'class'] },
      { ruleName: 'zz', pattern: 'zz', sound: '/z/', examples: ['buzz', 'fizz', 'jazz', 'fuzzy'] },
    ],
  },
  {
    title: '3. Consonant Digraphs（辅音二合字母）',
    nav: '辅音二合',
    rules: [
      { ruleName: 'sh', pattern: 'sh', sound: '/ʃ/', examples: ['ship', 'fish', 'shop', 'sheep'] },
      { ruleName: 'ch', pattern: 'ch', sound: '/tʃ/', examples: ['chip', 'cheese', 'chair', 'church'] },
      { ruleName: 'th (voiceless)', pattern: 'th', sound: '/θ/', examples: ['think', 'three', 'thumb', 'bath'] },
      { ruleName: 'th (voiced)', pattern: 'th', sound: '/ð/', examples: ['this', 'that', 'the', 'mother'] },
      { ruleName: 'wh', pattern: 'wh', sound: '/w/', examples: ['white', 'whale', 'wheel', 'when'] },
      { ruleName: 'ph', pattern: 'ph', sound: '/f/', examples: ['phone', 'photo', 'elephant', 'dolphin'] },
      { ruleName: 'ck', pattern: 'ck', sound: '/k/', examples: ['duck', 'clock', 'sock', 'truck'] },
      { ruleName: 'ng', pattern: 'ng', sound: '/ŋ/', examples: ['ring', 'sing', 'king', 'song'] },
    ],
  },
  {
    title: '4. Consonant Blends（辅音组合）',
    nav: '辅音连缀',
    rules: [
      { ruleName: 'bl', pattern: 'bl', sound: '/bl/', examples: ['blue', 'black', 'block', 'blend'] },
      { ruleName: 'br', pattern: 'br', sound: '/br/', examples: ['brown', 'bread', 'brush', 'bridge'] },
      { ruleName: 'cl', pattern: 'cl', sound: '/kl/', examples: ['clap', 'clock', 'cloud', 'class'] },
      { ruleName: 'cr', pattern: 'cr', sound: '/kr/', examples: ['crab', 'cry', 'cream', 'crown'] },
      { ruleName: 'dr', pattern: 'dr', sound: '/dr/', examples: ['drum', 'draw', 'dress', 'drink'] },
      { ruleName: 'fl', pattern: 'fl', sound: '/fl/', examples: ['flag', 'fly', 'flower', 'floor'] },
      { ruleName: 'fr', pattern: 'fr', sound: '/fr/', examples: ['frog', 'friend', 'fruit', 'fry'] },
      { ruleName: 'gl', pattern: 'gl', sound: '/ɡl/', examples: ['glad', 'glass', 'glow', 'globe'] },
      { ruleName: 'gr', pattern: 'gr', sound: '/ɡr/', examples: ['green', 'grass', 'grape', 'grow'] },
      { ruleName: 'pl', pattern: 'pl', sound: '/pl/', examples: ['play', 'plane', 'plant', 'plate'] },
      { ruleName: 'pr', pattern: 'pr', sound: '/pr/', examples: ['prize', 'print', 'prince', 'press'] },
      { ruleName: 'sc', pattern: 'sc', sound: '/sk/', examples: ['scarf', 'scale', 'scan', 'scare'] },
      { ruleName: 'sk', pattern: 'sk', sound: '/sk/', examples: ['sky', 'skip', 'skill', 'skin'] },
      { ruleName: 'sl', pattern: 'sl', sound: '/sl/', examples: ['slow', 'sleep', 'slide', 'slip'] },
      { ruleName: 'sm', pattern: 'sm', sound: '/sm/', examples: ['smile', 'small', 'smell', 'smart'] },
      { ruleName: 'sn', pattern: 'sn', sound: '/sn/', examples: ['snow', 'snake', 'snack', 'snap'] },
      { ruleName: 'sp', pattern: 'sp', sound: '/sp/', examples: ['spin', 'spoon', 'space', 'spider'] },
      { ruleName: 'st', pattern: 'st', sound: '/st/', examples: ['star', 'stop', 'stone', 'stick'] },
      { ruleName: 'sw', pattern: 'sw', sound: '/sw/', examples: ['swim', 'sweet', 'swing', 'sweep'] },
      { ruleName: 'tr', pattern: 'tr', sound: '/tr/', examples: ['tree', 'train', 'truck', 'trip'] },
    ],
  },
  {
    title: '5. Magic E（魔法E）',
    nav: '魔法E',
    rules: [
      { ruleName: 'a_e', pattern: 'a_e', sound: '/eɪ/', examples: ['cake', 'late', 'make', 'name'] },
      { ruleName: 'i_e', pattern: 'i_e', sound: '/aɪ/', examples: ['bike', 'kite', 'time', 'five'] },
      { ruleName: 'o_e', pattern: 'o_e', sound: '/oʊ/', examples: ['home', 'nose', 'bone', 'rope'] },
      { ruleName: 'u_e', pattern: 'u_e', sound: '/juː/', examples: ['cute', 'huge', 'mule', 'tune'] },
      { ruleName: 'e_e', pattern: 'e_e', sound: '/iː/', examples: ['Pete', 'these', 'complete', 'extreme'] },
    ],
  },
  {
    title: '6. Vowel Teams（元音组合）',
    nav: '元音组合',
    rules: [
      { ruleName: 'ai', pattern: 'ai', sound: '/eɪ/', examples: ['rain', 'train', 'mail', 'snail'] },
      { ruleName: 'ay', pattern: 'ay', sound: '/eɪ/', examples: ['play', 'day', 'say', 'stay'] },
      { ruleName: 'au', pattern: 'au', sound: '/ɔː/', examples: ['sauce', 'haul', 'pause', 'fault'] },
      { ruleName: 'aw', pattern: 'aw', sound: '/ɔː/', examples: ['draw', 'paw', 'claw', 'straw'] },
      { ruleName: 'ea', pattern: 'ea', sound: '/iː/', examples: ['read', 'eat', 'beach', 'sea'] },
      { ruleName: 'ee', pattern: 'ee', sound: '/iː/', examples: ['tree', 'bee', 'feet', 'sleep'] },
      { ruleName: 'ei', pattern: 'ei', sound: '/eɪ/', examples: ['vein', 'rein', 'eight', 'neighbor'] },
      { ruleName: 'ey', pattern: 'ey', sound: '/eɪ/', examples: ['they', 'grey', 'key', 'monkey'] },
      { ruleName: 'ie', pattern: 'ie', sound: '/iː/', examples: ['piece', 'field', 'believe', 'chief'] },
      { ruleName: 'oa', pattern: 'oa', sound: '/oʊ/', examples: ['boat', 'coat', 'road', 'goat'] },
      { ruleName: 'ow (long o)', pattern: 'ow', sound: '/oʊ/', examples: ['snow', 'grow', 'show', 'flow'] },
      { ruleName: 'oo (long)', pattern: 'oo', sound: '/uː/', examples: ['moon', 'food', 'zoo', 'cool'] },
      { ruleName: 'oo (short)', pattern: 'oo', sound: '/ʊ/', examples: ['book', 'cook', 'look', 'foot'] },
      { ruleName: 'ue', pattern: 'ue', sound: '/uː/', examples: ['blue', 'true', 'glue', 'clue'] },
      { ruleName: 'ui', pattern: 'ui', sound: '/uː/', examples: ['fruit', 'juice', 'suit', 'bruise'] },
      { ruleName: 'ew', pattern: 'ew', sound: '/uː/', examples: ['new', 'few', 'chew', 'drew'] },
    ],
  },
  {
    title: '7. R-Controlled Vowels（R控制元音）',
    nav: 'R控制元音',
    rules: [
      { ruleName: 'ar', pattern: 'ar', sound: '/ɑːr/', examples: ['car', 'star', 'park', 'farm'] },
      { ruleName: 'er', pattern: 'er', sound: '/ɜːr/', examples: ['her', 'water', 'sister', 'flower'] },
      { ruleName: 'ir', pattern: 'ir', sound: '/ɜːr/', examples: ['bird', 'girl', 'shirt', 'third'] },
      { ruleName: 'or', pattern: 'or', sound: '/ɔːr/', examples: ['horse', 'fork', 'corn', 'storm'] },
      { ruleName: 'ur', pattern: 'ur', sound: '/ɜːr/', examples: ['burn', 'turn', 'nurse', 'turtle'] },
      { ruleName: 'ear/ere', pattern: 'ear/ere', sound: '/ɪr/', examples: ['here', 'near', 'ear', 'hear'] },
      { ruleName: 'air/are', pattern: 'air/are', sound: '/ɛr/', examples: ['hair', 'care', 'air', 'chair'] },
      { ruleName: 'our/ure', pattern: 'our/ure', sound: '/ʊr/', examples: ['tour', 'pure', 'cure', 'sure'] },
    ],
  },
  {
    title: '8. Diphthongs（双元音）',
    nav: '双元音',
    rules: [
      { ruleName: 'oi', pattern: 'oi', sound: '/ɔɪ/', examples: ['oil', 'coin', 'boil', 'point'] },
      { ruleName: 'oy', pattern: 'oy', sound: '/ɔɪ/', examples: ['toy', 'boy', 'joy', 'enjoy'] },
      { ruleName: 'ou', pattern: 'ou', sound: '/aʊ/', examples: ['house', 'mouse', 'out', 'loud'] },
      { ruleName: 'ow (diphthong)', pattern: 'ow', sound: '/aʊ/', examples: ['cow', 'how', 'now', 'brown'] },
    ],
  },
  {
    title: '9. Open Syllables & Y as Vowel（开音节与Y作元音）',
    nav: '开音节与Y',
    rules: [
      { ruleName: 'Open a', pattern: 'a-', sound: '/eɪ/', examples: ['baby', 'paper', 'table', 'lady'] },
      { ruleName: 'Open e', pattern: 'e-', sound: '/iː/', examples: ['he', 'me', 'even', 'secret'] },
      { ruleName: 'Open i', pattern: 'i-', sound: '/aɪ/', examples: ['hi', 'tiger', 'pilot', 'silent'] },
      { ruleName: 'Open o', pattern: 'o-', sound: '/oʊ/', examples: ['go', 'no', 'open', 'robot'] },
      { ruleName: 'Open u', pattern: 'u-', sound: '/juː/', examples: ['music', 'human', 'unit', 'student'] },
      { ruleName: 'y = /aɪ/', pattern: 'y (end)', sound: '/aɪ/', examples: ['cry', 'fly', 'my', 'sky'] },
      { ruleName: 'y = /iː/', pattern: 'y (end)', sound: '/iː/', examples: ['happy', 'baby', 'candy', 'sunny'] },
    ],
  },
  {
    title: '10. Common Suffixes（常见后缀）',
    nav: '常见后缀',
    rules: [
      { ruleName: '-s (plural)', pattern: '-s', sound: '/s/ /z/', examples: ['cats', 'dogs', 'books', 'pens'] },
      { ruleName: '-es', pattern: '-es', sound: '/ɪz/', examples: ['boxes', 'buses', 'watches', 'dishes'] },
      { ruleName: '-ed', pattern: '-ed', sound: '/t/ /d/ /ɪd/', examples: ['walked', 'played', 'wanted', 'jumped'] },
      { ruleName: '-ing', pattern: '-ing', sound: '/ɪŋ/', examples: ['running', 'singing', 'playing', 'reading'] },
      { ruleName: '-er', pattern: '-er', sound: '/ər/', examples: ['teacher', 'farmer', 'player', 'singer'] },
      { ruleName: '-est', pattern: '-est', sound: '/ɪst/', examples: ['biggest', 'fastest', 'tallest', 'smallest'] },
      { ruleName: '-ful', pattern: '-ful', sound: '/fəl/', examples: ['beautiful', 'helpful', 'careful', 'wonderful'] },
      { ruleName: '-less', pattern: '-less', sound: '/ləs/', examples: ['homeless', 'hopeless', 'careless', 'endless'] },
    ],
  },
  {
    title: '11. Special Rules（特殊规则）',
    nav: '特殊规则',
    rules: [
      { ruleName: 'Soft C', pattern: 'ce/ci/cy', sound: '/s/', examples: ['cent', 'city', 'cycle', 'circle'] },
      { ruleName: 'Soft G', pattern: 'ge/gi/gy', sound: '/dʒ/', examples: ['gem', 'giant', 'gym', 'page'] },
      { ruleName: 'k vs ck', pattern: 'k / ck', sound: '/k/', examples: ['kite', 'king', 'duck', 'clock'] },
      { ruleName: 'qu', pattern: 'qu', sound: '/kw/', examples: ['queen', 'quick', 'quiet', 'question'] },
      { ruleName: '-tch', pattern: 'tch', sound: '/tʃ/', examples: ['catch', 'watch', 'match', 'kitchen'] },
      { ruleName: '-dge', pattern: 'dge', sound: '/dʒ/', examples: ['bridge', 'judge', 'badge', 'fridge'] },
      { ruleName: '-tion', pattern: 'tion', sound: '/ʃən/', examples: ['nation', 'motion', 'station', 'action'] },
      { ruleName: '-sion', pattern: 'sion', sound: '/ʒən/', examples: ['vision', 'television', 'decision', 'occasion'] },
      { ruleName: 's = /ʒ/', pattern: 'si/su', sound: '/ʒ/', examples: ['vision', 'measure', 'pleasure', 'usual'] },
      { ruleName: '-le', pattern: '-le', sound: '/əl/', examples: ['table', 'apple', 'little', 'candle'] },
      { ruleName: 'Hard G', pattern: 'g', sound: '/ɡ/', examples: ['go', 'get', 'girl', 'game'] },
      { ruleName: 'Y as consonant', pattern: 'y (start)', sound: '/j/', examples: ['yes', 'yellow', 'yoga', 'yard'] },
      { ruleName: '-igh', pattern: 'igh', sound: '/aɪ/', examples: ['high', 'light', 'night', 'right'] },
      { ruleName: '-old', pattern: 'old', sound: '/oʊld/', examples: ['old', 'cold', 'gold', 'hold'] },
      { ruleName: '-ost', pattern: 'ost', sound: '/oʊst/', examples: ['most', 'post', 'host', 'ghost'] },
    ],
  },
  {
    title: '12. Silent Letters & Schwa（不发音字母与弱读音）',
    nav: '静音与弱读',
    rules: [
      { ruleName: 'kn', pattern: 'kn', sound: 'k silent', examples: ['knee', 'knife', 'know', 'knock'] },
      { ruleName: 'wr', pattern: 'wr', sound: 'w silent', examples: ['write', 'wrong', 'wrap', 'wrist'] },
      { ruleName: 'mb', pattern: 'mb', sound: 'b silent', examples: ['lamb', 'climb', 'thumb', 'comb'] },
      { ruleName: 'gn', pattern: 'gn', sound: 'g silent', examples: ['gnat', 'gnaw', 'sign', 'design'] },
      { ruleName: 'silent h', pattern: 'h', sound: 'h silent', examples: ['hour', 'honest', 'ghost', 'rhythm'] },
      { ruleName: 'silent w', pattern: 'w', sound: 'w silent', examples: ['sword', 'answer', 'two', 'who'] },
      { ruleName: 'Schwa', pattern: 'ə', sound: '/ə/', examples: ['about', 'banana', 'sofa', 'pencil'] },
      { ruleName: 'Schwa + R', pattern: 'er/or/ar', sound: '/ɚ/', examples: ['teacher', 'doctor', 'butter', 'sister'] },
    ],
  },
]
