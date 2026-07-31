// 发音工具：优先播放本地 Oxford 词典音频，失败回退 Web Speech API

let currentAudio: HTMLAudioElement | null = null

// 音标 → 示例单词映射（用真实单词演示该音素的发音）
// 原因：TTS 无法直接读 IPA 符号，单字母会被读成字母名而非音素
const phonemeMap: Record<string, string> = {
  // 短元音
  '/æ/': 'cat',      // 短 a
  '/ɛ/': 'bed',      // 短 e
  '/ɪ/': 'sit',      // 短 i
  '/ɒ/': 'hot',      // 短 o
  '/ʌ/': 'cup',      // 短 u
  '/ɑ/': 'father',   // 短 ah（美式）
  // 辅音（用单词演示音素，而非字母名）
  '/b/': 'big',      // /b/ 不是 "bee"
  '/d/': 'dog',      // /d/ 不是 "dee"
  '/f/': 'fish',     // /f/ 不是 "ef"
  '/ɡ/': 'go',       // /ɡ/ 不是 "jee"
  '/h/': 'hat',      // /h/ 不是 "aitch"
  '/dʒ/': 'job',     // /dʒ/ 不是 "jay"
  '/k/': 'cat',      // /k/ 不是 "kay"
  '/l/': 'leg',      // /l/ 不是 "el"
  '/m/': 'man',      // /m/ 不是 "em"
  '/n/': 'net',      // /n/ 不是 "en"
  '/p/': 'pen',      // /p/ 不是 "pee"
  '/kw/': 'queen',   // /kw/ 不是 "cue"
  '/r/': 'run',      // /r/ 不是 "ar"
  '/s/': 'sun',      // /s/ 不是 "es"
  '/t/': 'top',      // /t/ 不是 "tee"
  '/v/': 'van',      // /v/ 不是 "vee"
  '/w/': 'wet',      // /w/ 不是 "double-u"
  '/ks/': 'box',     // /ks/
  '/j/': 'yes',      // /j/ 不是 "why"
  '/z/': 'zoo',      // /z/ 不是 "zee"
  // 辅音组合
  '/ʃ/': 'ship',     // sh
  '/ʒ/': 'vision',   // sion/asure
  '/tʃ/': 'chin',    // ch
  '/ð/': 'this',     // 浊音 th
  '/θ/': 'think',    // 清音 th
  '/ŋ/': 'ring',     // ng
  // 长元音 & 双元音
  '/eɪ/': 'cake',    // 长 a
  '/aɪ/': 'ice',     // 长 i
  '/oʊ/': 'boat',    // 长 o
  '/juː/': 'you',    // 长 u
  '/iː/': 'see',     // 长 e
  '/ɔː/': 'saw',     // aw
  '/uː/': 'moon',    // 长 oo
  '/ʊ/': 'book',     // 短 oo
  // R 控制元音
  '/ɑːr/': 'car',    // ar
  '/ɜːr/': 'bird',   // er/ir/ur
  '/ɔːr/': 'fork',   // or
  '/ɪr/': 'here',    // ear/ere
  '/ɛr/': 'hair',    // air/are
  '/ʊr/': 'tour',    // our/ure
  // 双元音
  '/ɔɪ/': 'boy',     // oi/oy
  '/aʊ/': 'cow',     // ou/ow
  // 中央元音
  '/ə/': 'about',    // schwa
  '/ɚ/': 'teacher',  // r化弱读 schwa
}

// 将音标转换为可发音文本
export function phonemeToSpeech(phoneme: string): string {
  return phonemeMap[phoneme] || phoneme.replace(/\//g, '')
}

// 停止当前播放
function stopCurrent(): void {
  if (currentAudio) {
    currentAudio.pause()
    currentAudio = null
  }
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel()
  }
}

// Web Speech API 回退发音
function speakTTS(text: string, rate: number = 0.8): void {
  if (!('speechSynthesis' in window)) return
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = 'en-US'
  utterance.rate = rate
  utterance.pitch = 1
  utterance.volume = 1
  window.speechSynthesis.speak(utterance)
}

// 播放单词发音：优先本地音频，失败回退 TTS
export function speakWord(word: string): void {
  stopCurrent()
  const audio = new Audio(`/audio/${word.toLowerCase()}.mp3`)
  currentAudio = audio
  audio.play().catch(() => {
    // 本地音频不存在，回退到 Web Speech API
    speakTTS(word)
  })
}

// 播放音标发音：优先纯音素音频，回退示例单词
export function speakPhoneme(phoneme: string): void {
  stopCurrent()
  // 提取音标核心符号（去掉 / /）
  const symbol = phoneme.replace(/\//g, '')
  const phonemeAudio = new Audio(`/audio/phonemes/${symbol}.mp3`)
  currentAudio = phonemeAudio
  phonemeAudio.play().catch(() => {
    // 纯音素音频不存在，回退到示例单词
    const word = phonemeToSpeech(phoneme)
    speakWord(word)
  })
}

// 播放字母名
export function speakLetter(letter: string): void {
  stopCurrent()
  speakTTS(letter, 0.7)
}

// 通用发音（兼容旧调用）
export function speak(text: string, rate: number = 0.8): void {
  stopCurrent()
  // 如果是单个单词，优先用本地音频
  if (/^[a-z]+$/i.test(text)) {
    speakWord(text)
    return
  }
  speakTTS(text, rate)
}
