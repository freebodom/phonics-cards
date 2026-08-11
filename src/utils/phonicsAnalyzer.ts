import { ruleSections } from '../data/phonicsData'

export interface PhonicsSegment {
  letters: string
  rule: string
  sound: string
  isSilent?: boolean
  markedLetters?: string  // 带元音长度标记的字母
}

export interface WordAnalysis {
  word: string
  segments: PhonicsSegment[]
  isRegular: boolean
}

export interface SyllableInfo {
  segments: PhonicsSegment[]
  dominantRule: string
  syllableType: string
  displayText: string  // 该音节的带标记显示文本
}

export interface WordAnalysisEnhanced extends WordAnalysis {
  syllables: SyllableInfo[]
  syllableCount: number
  displayWord: string
}

// ==================== 词根验证词表 ====================
// 来源：public/audio 目录中的 mp3 文件名 + phonicsData examples
const audioWordList = [
  'about','action','air','answer','apple','baby','badge','ball','banana','bat',
  'bath','beach','beautiful','bed','bee','believe','bell','big','bike','bird',
  'black','blend','block','blue','boat','boil','bone','book','box','boy',
  'bread','bridge','brown','bruise','brush','bug','burn','butter','buzz',
  'cake','calm','candle','candy','car','care','careful','careless','cat',
  'catch','cent','chair','cheese','chew','chief','chin','chip','church',
  'circle','city','clap','class','claw','cliff','climb','clock','cloud','clue',
  'coat','coin','cold','comb','complete','cook','cool','corn','cow','crab',
  'cream','crown','cry','cup','cure','cute','cycle',
  'day','decision','design','doctor','dog','dolphin','draw','dress','drew',
  'drink','drum',
  'ear','earth','eat','eight','elephant','end','enjoy','even','exam','extreme',
  'face','fall','family','fan','far','farm','farmer','fast','fat','father',
  'fault','few','field','fin','find','five','flag','floor','flower','fly',
  'food','foot','for','fork','four','fox','friend','frog','from','fruit',
  'funny','furry',
  'game','garden','gate','gem','giant','girl','glass','globe','glow','glue',
  'go','goat','gold','good','grass','grape','gray','green','grey','grow',
  'hair','half','ham','hammer','hand','happy','hat','haul','have','he',
  'hear','heart','hen','her','here','hero','hi','hill','hippo','hold',
  'home','homework','hook','hope','horse','hot','house','how','huge','human',
  'ice','igloo','ill','impossible','is','it',
  'jam','jar','jeans','jet','jewel','job','join','joy','juice','jump',
  'kangaroo','keep','key','kick','kid','king','kite','knee','knife','knock',
  'know','knot',
  'lake','lamb','lamp','land','lady','late','laugh','law','leaf','learn',
  'leather','left','leg','lemon','letter','light','lion','lip','listen',
  'little','lock','look','love','luck',
  'mail','make','man','many','map','match','measure','meat','meet','melt',
  'merry','metal','mice','middle','might','milk','million','miss','mix',
  'moon','more','morning','most','mother','mouse','mouth','move','much',
  'mule','music','my',
  'nail','name','nap','nation','near','neck','need','neighbor','nest','new',
  'night','nine','no','nose','not','nothing','nurse',
  'ocean','occur','off','office','often','oil','old','on','one','open',
  'orange','other','our','out','oven','over',
  'page','paint','pair','palm','pan','paper','park','part','party','pause',
  'paw','pay','pen','pencil','people','pet','phone','photo','piano','piece',
  'pig','pilot','pine','pink','plane','plant','plate','play','player',
  'playing','pleasure','point','post','press','prince','print','prize','puff',
  'pure','puzzle',
  'queen','question','quick','quiet',
  'rabbit','rain','read','reading','red','rein','rhythm','right','ring',
  'road','robot','rope','run','running',
  'sauce','saw','say','scale','scan','scare','scarf','sea','secret','see',
  'sheep','ship','shirt','shop','show','sign','silent','sing','singer',
  'singing','sister','sit','skill','skin','skip','sky','sleep','slide',
  'slip','slow','small','smart','smell','smile','snack','snail','snake',
  'snap','snow','sock','sofa','song','spa','space','spider','spin','spoon',
  'staff','star','station','stay','stick','stone','stop','storm','straw',
  'student','suit','sun','sunny','sure','sweep','sweet','swim','swing','sword',
  'table','teacher','television','tell','that','the','these','they','think',
  'third','this','three','thumb','tiger','time','top','tour','toy','train',
  'tree','trip','truck','true','tune','turn','turtle','two',
  'umbrella','unit','usual',
  'van','vein','vision',
  'wanted','watch','water','wet','whale','wheel','when','white','who',
  'wonderful','wrap','wrist','write','wrong',
  'yellow','yes','you',
  'zebra','zoo',
]

// 从 phonicsData examples 提取的补充词表
function buildExampleWordSet(): Set<string> {
  const words = new Set<string>()
  for (const section of ruleSections) {
    for (const rule of section.rules) {
      for (const ex of rule.examples) {
        words.add(ex.toLowerCase())
      }
    }
  }
  return words
}

const validRootWords = new Set([
  ...audioWordList,
  ...buildExampleWordSet(),
])

// ==================== 浊音 th 例外词表 ====================
const voicedThWords = new Set([
  'the', 'this', 'that', 'there', 'they', 'their', 'them', 'then',
  'than', 'though', 'together', 'other', 'mother', 'father', 'brother',
  'another', 'weather', 'whether', 'feather', 'leather', 'smooth',
  'breathe', 'clothe', 'bathe', 'writhe', 'with',
  'these', 'those', 'them', 'then', 'thus',
  'grandmother', 'grandfather', 'further', 'rather',
])

// 构建规则匹配表
interface RuleEntry {
  pattern: string
  rule: string
  sound: string
  isMagicE: boolean
  rawLen: number
  sectionTitle: string  // 所属分组标题，用于判断规则类别
}

function buildRuleTable(): RuleEntry[] {
  const entries: RuleEntry[] = []

  for (const section of ruleSections) {
    // 跳过 Common Suffixes 部分：后缀由 stripSuffix 单独处理，
    // 避免 -s/-es 等规则与单辅音/短元音冲突
    if (section.title.includes('Common Suffixes')) continue
    for (const rule of section.rules) {
      // 跳过含 '/' 的模式（如 "si/su", "ce/ci/cy"）——这些是替代模式，拆分后会导致假匹配
      if (rule.pattern.includes('/')) continue
      const patterns = rule.pattern.split('/')
      for (const raw of patterns) {
        const p = raw.trim()
        if (!p || p.includes('(')) continue
        const isMagicE = p.includes('_')
        // 移除开头的 '-' 前缀（如 '-ing' → 'ing'），但保留模式本身
        const clean = p.replace(/^-/, '').replace(/_/g, '')
        if (clean.length === 0) continue
        entries.push({
          pattern: clean.toLowerCase(),
          rule: rule.ruleName,
          sound: rule.sound,
          isMagicE,
          rawLen: p.length,
          sectionTitle: section.title,
        })
      }
    }
  }

  entries.sort((a, b) => b.rawLen - a.rawLen)
  return entries
}

const ruleTable = buildRuleTable()

const singleConsonants: Record<string, PhonicsSegment> = {
  b: { letters: 'b', rule: 'Consonant', sound: '/b/' },
  c: { letters: 'c', rule: 'Consonant', sound: '/k/' },
  d: { letters: 'd', rule: 'Consonant', sound: '/d/' },
  f: { letters: 'f', rule: 'Consonant', sound: '/f/' },
  g: { letters: 'g', rule: 'Consonant', sound: '/ɡ/' },
  h: { letters: 'h', rule: 'Consonant', sound: '/h/' },
  j: { letters: 'j', rule: 'Consonant', sound: '/dʒ/' },
  k: { letters: 'k', rule: 'Consonant', sound: '/k/' },
  l: { letters: 'l', rule: 'Consonant', sound: '/l/' },
  m: { letters: 'm', rule: 'Consonant', sound: '/m/' },
  n: { letters: 'n', rule: 'Consonant', sound: '/n/' },
  p: { letters: 'p', rule: 'Consonant', sound: '/p/' },
  q: { letters: 'q', rule: 'Consonant', sound: '/kw/' },
  r: { letters: 'r', rule: 'Consonant', sound: '/r/' },
  s: { letters: 's', rule: 'Consonant', sound: '/s/' },
  t: { letters: 't', rule: 'Consonant', sound: '/t/' },
  v: { letters: 'v', rule: 'Consonant', sound: '/v/' },
  w: { letters: 'w', rule: 'Consonant', sound: '/w/' },
  x: { letters: 'x', rule: 'Consonant', sound: '/ks/' },
  y: { letters: 'y', rule: 'Consonant', sound: '/j/' },
  z: { letters: 'z', rule: 'Consonant', sound: '/z/' },
}

const vowels = new Set(['a', 'e', 'i', 'o', 'u'])

// ==================== 后缀分析函数 ====================
interface SuffixResult {
  root: string
  suffix: string
  sound: string
  ruleName: string
}

function getSuffixSegment(suffix: string): PhonicsSegment {
  const suffixMap: Record<string, { sound: string; ruleName: string }> = {
    '-ing': { sound: '/ɪŋ/', ruleName: '-ing' },
    '-ed': { sound: '/t/ /d/ /ɪd/', ruleName: '-ed' },
    '-er': { sound: '/ər/', ruleName: '-er' },
    '-est': { sound: '/ɪst/', ruleName: '-est' },
    '-es': { sound: '/ɪz/', ruleName: '-es' },
    '-s': { sound: '/s/ /z/', ruleName: '-s (plural)' },
    '-ful': { sound: '/fəl/', ruleName: '-ful' },
    '-less': { sound: '/ləs/', ruleName: '-less' },
  }
  const info = suffixMap[suffix]
  return {
    letters: suffix.slice(1), // remove leading '-'
    rule: info?.ruleName || suffix,
    sound: info?.sound || '',
  }
}

function unDoubleConsonant(root: string): string {
  if (root.length >= 3 && root[root.length - 1] === root[root.length - 2] &&
      !vowels.has(root[root.length - 1])) {
    return root.slice(0, -1)
  }
  return root
}

function stripSuffix(word: string): SuffixResult | null {
  const w = word.toLowerCase()

  // -ing (check before -es to avoid conflicts)
  if (w.endsWith('ing') && w.length > 4) {
    const root = w.slice(0, -3)
    if (root.length >= 2 && validRootWords.has(root)) {
      return { root, suffix: '-ing', sound: '/ɪŋ/', ruleName: '-ing' }
    }
    const undoubled = unDoubleConsonant(root)
    if (undoubled !== root && undoubled.length >= 2 && validRootWords.has(undoubled)) {
      return { root: undoubled, suffix: '-ing', sound: '/ɪŋ/', ruleName: '-ing' }
    }
    // Silent e 还原：making → mak → make
    if (root.length >= 2 && !vowels.has(root[root.length - 1])) {
      const withE = root + 'e'
      if (withE.length >= 2 && validRootWords.has(withE)) {
        return { root: withE, suffix: '-ing', sound: '/ɪŋ/', ruleName: '-ing' }
      }
    }
  }

  // -est (check before -es and -ed)
  if (w.endsWith('est') && w.length > 4) {
    const root = w.slice(0, -3)
    if (root.length >= 2 && validRootWords.has(root)) {
      return { root, suffix: '-est', sound: '/ɪst/', ruleName: '-est' }
    }
    const undoubled = unDoubleConsonant(root)
    if (undoubled !== root && undoubled.length >= 2 && validRootWords.has(undoubled)) {
      return { root: undoubled, suffix: '-est', sound: '/ɪst/', ruleName: '-est' }
    }
  }

  // -ed (with silent-e aware -d check first)
  if (w.endsWith('ed') && w.length > 3) {
    // Check -d first: root ends in silent e (baked → bake + d)
    const rootD = w.slice(0, -1)
    if (rootD.endsWith('e') && rootD.length >= 3 && validRootWords.has(rootD)) {
      return { root: rootD, suffix: '-ed', sound: '/t/ /d/ /ɪd/', ruleName: '-ed' }
    }
    // Then -ed: standard removal
    const rootEd = w.slice(0, -2)
    if (rootEd.length >= 2 && validRootWords.has(rootEd)) {
      return { root: rootEd, suffix: '-ed', sound: '/t/ /d/ /ɪd/', ruleName: '-ed' }
    }
    const undoubled = unDoubleConsonant(rootEd)
    if (undoubled !== rootEd && undoubled.length >= 2 && validRootWords.has(undoubled)) {
      return { root: undoubled, suffix: '-ed', sound: '/t/ /d/ /ɪd/', ruleName: '-ed' }
    }
  }

  // -er (with consonant un-doubling)
  if (w.endsWith('er') && w.length > 3) {
    const root = w.slice(0, -2)
    if (root.length >= 2 && validRootWords.has(root)) {
      return { root, suffix: '-er', sound: '/ər/', ruleName: '-er' }
    }
    const undoubled = unDoubleConsonant(root)
    if (undoubled !== root && undoubled.length >= 2 && validRootWords.has(undoubled)) {
      return { root: undoubled, suffix: '-er', sound: '/ər/', ruleName: '-er' }
    }
  }

  // -s (check BEFORE -es to handle makes → make+s correctly)
  if (w.endsWith('s') && !w.endsWith('ss') && w.length > 2) {
    const root = w.slice(0, -1)
    if (root.length >= 2 && validRootWords.has(root)) {
      return { root, suffix: '-s', sound: '/s/ /z/', ruleName: '-s (plural)' }
    }
  }

  // -es (after -s; handles boxes → box+es)
  if (w.endsWith('es') && w.length > 3) {
    const root = w.slice(0, -2)
    if (root.length >= 2 && validRootWords.has(root)) {
      return { root, suffix: '-es', sound: '/ɪz/', ruleName: '-es' }
    }
    // consonant + y → ies: babies → baby + es
    if (w.endsWith('ies') && w.length > 4) {
      const iRoot = w.slice(0, -3) + 'y'
      if (iRoot.length >= 3 && validRootWords.has(iRoot)) {
        return { root: iRoot, suffix: '-es', sound: '/ɪz/', ruleName: '-es' }
      }
    }
  }

  // -ful
  if (w.endsWith('ful') && w.length > 4) {
    const root = w.slice(0, -3)
    if (root.length >= 2 && validRootWords.has(root)) {
      return { root, suffix: '-ful', sound: '/fəl/', ruleName: '-ful' }
    }
  }

  // -less
  if (w.endsWith('less') && w.length > 5) {
    const root = w.slice(0, -4)
    if (root.length >= 2 && validRootWords.has(root)) {
      return { root, suffix: '-less', sound: '/ləs/', ruleName: '-less' }
    }
  }

  return null
}

// 长元音规则关键词
const longVowelRules = new Set([
  'Magic E', 'a_e', 'i_e', 'o_e', 'u_e', 'e_e',
  'Open a', 'Open e', 'Open i', 'Open o', 'Open u',
  'ai', 'ay', 'ea', 'ee', 'ei', 'ey', 'ie',
  'oa', 'ow (long o)', 'oo (long)', 'ue', 'ui', 'ew',
  'y = /aɪ/', 'y = /iː/',
  '-igh', '-old', '-ost',
])

// R 控制元音规则关键词
const rControlledRules = new Set([
  'ar', 'er', 'ir', 'or', 'ur',
  'ear/ere', 'air/are', 'our/ure',
  'Schwa + R',
])

// 判断 segment 是否为静音字母
export function isSilentLetter(seg: PhonicsSegment): boolean {
  // Magic E 模式中的静音 e（单独字母 e 且规则为 a_e/i_e/o_e/u_e/e_e/Magic E）
  if (seg.letters === 'e' &&
      (seg.rule === 'a_e' || seg.rule === 'i_e' ||
       seg.rule === 'o_e' || seg.rule === 'u_e' ||
       seg.rule === 'e_e' || seg.rule === 'Magic E')) {
    return true
  }
  // 静音字母分组
  if (seg.rule === 'kn' || seg.rule === 'wr' || seg.rule === 'mb' ||
      seg.rule === 'gn' || seg.rule === 'silent h' || seg.rule === 'silent w') {
    return true
  }
  return false
}

// 给元音添加长度标记
export function addVowelMarks(letters: string, rule: string): string {
  const isLong = longVowelRules.has(rule) || rule.includes('Magic E') ||
                 rule.includes('Open ') || rule.includes('y =') ||
                 rule.includes('-igh') || rule.includes('-old') ||
                 rule.includes('-ost')
  const isRControlled = rControlledRules.has(rule) || rule.includes('R-Controlled')
  // 元音组合（多字母模式且首字母是元音）：整体代表一个音，不加单个元音标记
  const isVowelTeam = letters.length >= 2 && vowels.has(letters[0]) && !rule.startsWith('Short')

  if (isVowelTeam || isRControlled) {
    // 元音组合/R 控制元音：整体代表一个音，不加单个元音标记
    return letters
  } else if (isLong) {
    // 长元音：给元音字母加 macron (¯)
    return letters.replace(/([aeiou])/g, '$1\u0304')
  } else if (rule.startsWith('Short ') || rule === 'Short Vowel') {
    // 短元音：给元音加 breve (˘)
    return letters.replace(/([aeiou])/g, '$1\u0306')
  }
  return letters
}

// 常见合法英语音节首辅音组合（onset clusters）
const validOnsets = new Set([
  'bl', 'br', 'cl', 'cr', 'dr', 'fl', 'fr', 'gl', 'gr', 'pl', 'pr', 'sc', 'sk', 'sl', 'sm', 'sn', 'sp', 'st', 'sw', 'tr', 'tw',
  'ch', 'sh', 'th', 'ph', 'wh', 'kn', 'gn', 'wr',
  'qu',
  'spr', 'str', 'scr', 'shr', 'sph', 'spl', 'squ', 'thr',
])

// 检测音节边界（返回每个音节起始 segment 的索引）
function detectSyllableBoundaries(segments: PhonicsSegment[]): number[] {
  const boundaries: number[] = []
  let vowelGroupCount = 0

  // 第一步：找出所有含元音的 segment 索引（潜在音节核心）
  const vowelIndices: number[] = []
  for (let idx = 0; idx < segments.length; idx++) {
    const seg = segments[idx]
    const hasVowel = seg.letters.split('').some(ch => vowels.has(ch))
    if (hasVowel) {
      // 检查是否为静音 e（Magic E 的最后一个 e）
      if (isSilentLetter(seg) && seg.letters === 'e' && vowelGroupCount > 0) {
        continue  // 静音 e 不开始新音节
      }
      vowelIndices.push(idx)
      vowelGroupCount++
    }
  }

  if (vowelIndices.length === 0 && segments.length > 0) {
    return [0]
  }

  // 第二步：分析相邻两个元音之间的辅音，确定音节边界
  boundaries.push(0)  // 第一个音节从 0 开始

  for (let vi = 1; vi < vowelIndices.length; vi++) {
    const prevVowelIdx = vowelIndices[vi - 1]
    const currVowelIdx = vowelIndices[vi]

    // 找到两个元音之间的辅音段
    const consonantStart = prevVowelIdx + 1
    const consonantEnd = currVowelIdx - 1

    if (consonantStart > consonantEnd) {
      // 两个元音相邻（如 "poet" 中的 o-e），边界就在当前元音处
      boundaries.push(currVowelIdx)
    } else {
      // 有辅音在两个元音之间，需要决定如何分配
      const numConsonants = consonantEnd - consonantStart + 1

      if (numConsonants === 1) {
        // VC·V 模式：单个辅音归入后一音节（open syllable）
        // 例如：ti-ger, ba-by
        boundaries.push(currVowelIdx - 1)
      } else if (numConsonants === 2) {
        // VCC·V 模式：检查后两个辅音是否构成合法 onset
        const c1 = segments[consonantStart].letters
        const c2 = segments[consonantStart + 1].letters
        const cluster = c1 + c2

        if (validOnsets.has(cluster)) {
          // 两个辅音构成合法 onset，都归入后一音节
          // 例如：a-pron (pr), ti-tle (tl 不是合法 onset，所以 tit-le)
          boundaries.push(currVowelIdx - 2)
        } else {
          // 不构成合法 onset，第一个辅音归前一音节，第二个归后一音节
          // 例如：win-ter (nt), bas-ket (sk)
          boundaries.push(currVowelIdx - 1)
        }
      } else if (numConsonants >= 3) {
        // VCCC+V 模式：尝试找最佳分割点
        // 优先检查最后两个辅音是否构成合法 onset
        const lastTwo = segments[consonantEnd - 1].letters + segments[consonantEnd].letters
        if (validOnsets.has(lastTwo)) {
          // 最后两个辅音构成合法 onset，前面所有辅音归前一音节
          // 例如：wrin-kle (kl), ham-ster (st)
          boundaries.push(consonantEnd - 1)
        } else {
          // 否则，第一个辅音归前一音节，其余归后一音节
          boundaries.push(consonantStart + 1)
        }
      }
    }
  }

  return boundaries
}

// 判断音节类型
function classifySyllable(segments: PhonicsSegment[]): string {
  if (segments.length === 0) return 'closed'

  const lastSeg = segments[segments.length - 1]
  const allLetters = segments.map(s => s.letters).join('')

  // 检查 C-le 结尾
  if (lastSeg.rule === '-le' || (allLetters.endsWith('le') && segments.length >= 2)) {
    return 'cLe'
  }

  // 检查 Magic E
  if (segments.some(s => s.rule.includes('_e') || s.rule.includes('Magic E'))) {
    return 'magicE'
  }

  // 检查 R 控制元音
  if (segments.some(s => rControlledRules.has(s.rule) || s.rule.includes('R-Controlled') ||
      s.rule.includes('R-Controlled') || s.rule.includes('Schwa + R'))) {
    return 'rControlled'
  }

  // 检查元音组合
  if (segments.some(s => s.letters.length >= 2 && vowels.has(s.letters[0]) &&
      !s.rule.startsWith('Short') && s.rule !== 'Consonant')) {
    return 'vowelTeam'
  }

  // 以元音结尾 → open
  const lastChar = lastSeg.letters[lastSeg.letters.length - 1]
  if (vowels.has(lastChar) && !isSilentLetter(lastSeg)) {
    return 'open'
  }

  // 默认 closed
  return 'closed'
}

// 获取音节核心规则
function getDominantRule(segments: PhonicsSegment[], syllableType: string): string {
  // 优先返回与音节类型直接相关的规则
  if (syllableType === 'magicE') return 'Silent E'
  if (syllableType === 'open') return 'Open Syllable'
  if (syllableType === 'rControlled') {
    const rSeg = segments.find(s => rControlledRules.has(s.rule) || s.rule.includes('Schwa + R'))
    if (rSeg) return rSeg.rule + ' Sound'
  }
  if (syllableType === 'vowelTeam') {
    const vtSeg = segments.find(s => s.letters.length >= 2 && vowels.has(s.letters[0]))
    if (vtSeg) return vtSeg.rule
  }
  if (syllableType === 'cLe') return 'Consonant-le'

  // 找第一个非 Consonant 的规则
  const nonConsonant = segments.find(s => s.rule !== 'Consonant' && !s.rule.startsWith('Short'))
  if (nonConsonant) return nonConsonant.rule

  // 找短元音
  const shortVowel = segments.find(s => s.rule.startsWith('Short'))
  if (shortVowel) return 'Short Vowel'

  // 找 Schwa
  const schwa = segments.find(s => s.rule.includes('Schwa'))
  if (schwa) return 'Schwa'

  return 'Short Vowel'
}

// 核心分段分析函数（分析词根 segments，不含后缀剥离）
function analyzeSegments(w: string): PhonicsSegment[] {
  // 常见短 oo 单词列表（避免与长 oo 冲突）
  const shortOoWords = new Set(['book', 'cook', 'look', 'foot', 'good', 'wood', 'wool', 'stood', 'hook', 'shook'])
  const isShortOoWord = shortOoWords.has(w)

  // 检查 cLe 结尾（辅音 + le，如 table, apple, little）
  const hasCleEnding = w.length >= 3 && w.endsWith('le') && !vowels.has(w[w.length - 3])

  const segments: PhonicsSegment[] = []
  let i = 0

  while (i < w.length) {
    let matched = false

    for (const entry of ruleTable) {
      const pat = entry.pattern
      const len = pat.length

      if (entry.isMagicE) {
        if (i + entry.rawLen <= w.length && w[i] === entry.pattern[0]) {
          const gap = entry.rawLen - entry.pattern.length
          const endIdx = i + 1 + gap + 1
          if (endIdx <= w.length && w[endIdx - 1] === entry.pattern[entry.pattern.length - 1]) {
            const middleLetters = w.slice(i + 1, endIdx - 1)
            if (middleLetters.split('').some(ch => vowels.has(ch))) continue
            if (endIdx < w.length) continue
            if (middleLetters.includes('r')) continue
            const vowelCh = w[i]
            const vowelSeg: PhonicsSegment = {
              letters: vowelCh,
              rule: entry.rule,
              sound: entry.sound,
            }
            segments.push(vowelSeg)
            for (const mc of middleLetters) {
              if (singleConsonants[mc]) {
                segments.push({ ...singleConsonants[mc] })
              } else if (vowels.has(mc)) {
                segments.push({ letters: mc, rule: 'Vowel', sound: mc })
              } else {
                segments.push({ letters: mc, rule: '?', sound: '' })
              }
            }
            const silentESeg: PhonicsSegment = {
              letters: 'e',
              rule: entry.rule,
              sound: '',
              isSilent: true,
            }
            segments.push(silentESeg)
            i = endIdx
            matched = true
            break
          }
        }
      } else {
        if (i + len <= w.length && w.slice(i, i + len) === pat) {
          // 浊音 th 例外：对于 voicedThWords 中的词，跳过 voiceless th
          if (pat === 'th' && entry.rule === 'th (voiceless)' && voicedThWords.has(w)) continue
          // 短 oo 单词跳过 "oo (long)" 规则
          if (isShortOoWord && entry.rule === 'oo (long)') continue
          // cLe 结尾位置跳过所有非单字母模式
          if (hasCleEnding && i === w.length - 3 && len > 1) continue
          const seg: PhonicsSegment = { letters: pat, rule: entry.rule, sound: entry.sound }
          if (isSilentLetter(seg)) {
            seg.isSilent = true
          }
          segments.push(seg)
          i += len
          matched = true
          break
        }
      }
    }

    // 检查 cLe 结尾（在常规匹配失败后）
    if (!matched && hasCleEnding && i === w.length - 3) {
      const cleLetters = w.slice(i)
      segments.push({ letters: cleLetters, rule: '-le', sound: '/əl/' })
      i = w.length
      matched = true
    }

    if (!matched) {
      const ch = w[i]
      if (vowels.has(ch)) {
        const shortVowels: Record<string, PhonicsSegment> = {
          a: { letters: 'a', rule: 'Short A', sound: '/æ/' },
          e: { letters: 'e', rule: 'Short E', sound: '/ɛ/' },
          i: { letters: 'i', rule: 'Short I', sound: '/ɪ/' },
          o: { letters: 'o', rule: 'Short O', sound: '/ɒ/' },
          u: { letters: 'u', rule: 'Short U', sound: '/ʌ/' },
        }
        segments.push(shortVowels[ch] || { letters: ch, rule: 'Vowel', sound: ch })
      } else if (singleConsonants[ch]) {
        segments.push(singleConsonants[ch])
      } else {
        segments.push({ letters: ch, rule: '?', sound: '' })
      }
      i++
    }
  }

  return segments
}

// 构建音节信息（从 segments 数组）
function buildSyllables(segments: PhonicsSegment[]): SyllableInfo[] {
  const boundaries = detectSyllableBoundaries(segments)
  const syllables: SyllableInfo[] = []
  for (let bi = 0; bi < boundaries.length; bi++) {
    const start = bi === 0 ? 0 : boundaries[bi]
    const end = bi + 1 < boundaries.length ? boundaries[bi + 1] : segments.length
    const sylSegments = segments.slice(start, end)
    const sylType = classifySyllable(sylSegments)
    const dominantRule = getDominantRule(sylSegments, sylType)
    const displayText = sylSegments.map(s => {
      if (s.isSilent) return s.letters
      return s.markedLetters || s.letters
    }).join('')
    syllables.push({ segments: sylSegments, dominantRule, syllableType: sylType, displayText })
  }
  return syllables
}

// 核心分析函数
export function analyzeWord(word: string): WordAnalysisEnhanced {
  const w = word.toLowerCase().replace(/[^a-z]/g, '')
  if (!w) return { word, segments: [], isRegular: false, syllables: [], syllableCount: 0, displayWord: '' }

  // 第一步：后缀剥离
  const suffixResult = stripSuffix(w)
  const root = suffixResult ? suffixResult.root : w

  // 第二步：分析词根 segments
  const rootSegments = analyzeSegments(root)

  // 第三步：如果有后缀，添加后缀 segment
  const allSegments = [...rootSegments]
  if (suffixResult) {
    allSegments.push(getSuffixSegment(suffixResult.suffix))
  }

  const isRegular = allSegments.every(s => s.rule !== '?')

  // 给每个 segment 添加元音标记
  for (const seg of allSegments) {
    seg.markedLetters = addVowelMarks(seg.letters, seg.rule)
  }

  // 音节分析：词根和后缀分别分析，确保后缀始终从新音节开始
  let syllables: SyllableInfo[]
  if (suffixResult) {
    // 词根音节
    const rootSyllables = buildSyllables(rootSegments)
    // 后缀作为一个独立音节
    const suffixSeg = getSuffixSegment(suffixResult.suffix)
    suffixSeg.markedLetters = addVowelMarks(suffixSeg.letters, suffixSeg.rule)
    const suffixSyllable: SyllableInfo = {
      segments: [suffixSeg],
      dominantRule: suffixResult.ruleName,
      syllableType: 'closed',
      displayText: suffixSeg.letters,
    }
    syllables = [...rootSyllables, suffixSyllable]
  } else {
    syllables = buildSyllables(allSegments)
  }

  const displayWord = syllables.map(s => s.displayText).join('-')

  return {
    word,
    segments: allSegments,
    isRegular,
    syllables,
    syllableCount: syllables.length,
    displayWord,
  }
}

export function analyzeText(text: string): WordAnalysisEnhanced[] {
  const words = text.split(/\s+/).filter(w => w.length > 0)
  return words.map(w => analyzeWord(w))
}
