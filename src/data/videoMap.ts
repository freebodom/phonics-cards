// 音标 → KK 教学视频映射
// 视频文件位于 public/video/{KK符号}.mp4

// 项目音标(IPA，不含斜杠) → KK 视频文件名(不含扩展名)
const phonemeToVideo: Record<string, string> = {
  // 短元音
  'æ': 'æ', 'ɛ': 'ɛ', 'ɪ': 'ɪ', 'ɒ': 'ɒ', 'ʌ': 'ʌ', 'ɑ': 'ɑ',
  // 长元音 & 中央元音
  'iː': 'i', 'uː': 'u', 'ʊ': 'ʊ', 'ɔː': 'ɔ', 'ə': 'ə', 'ɚ': 'ɚ',
  // 双元音
  'eɪ': 'eɪ', 'aɪ': 'aɪ', 'oʊ': 'oʊ', 'juː': 'ju', 'ɔɪ': 'ɔɪ', 'aʊ': 'aʊ',
  // R控制元音
  'ɑːr': 'ɑr', 'ɜːr': 'ɝ', 'ɔːr': 'ɔ', 'ɪr': 'ɪr', 'ɛr': 'ɛr', 'ʊr': 'ʊr',
  // 辅音
  'p': 'p', 'b': 'b', 't': 't', 'd': 'd', 'tʃ': 'tʃ', 'dʒ': 'dʒ',
  'k': 'k', 'ɡ': 'g', 'f': 'f', 'v': 'v', 'θ': 'θ', 'ð': 'ð',
  's': 's', 'z': 'z', 'ʃ': 'ʃ', 'ʒ': 'ʒ', 'h': 'h', 'm': 'm', 'n': 'n',
  'ŋ': 'ŋ', 'l': 'l', 'r': 'r', 'w': 'w', 'j': 'j',
}

// 根据音标(可含/ /)返回视频路径，无对应视频返回 null
export function getVideoPath(phoneme: string): string | null {
  const symbol = phoneme.replace(/\//g, '')
  const video = phonemeToVideo[symbol]
  return video ? `/video/${video}.mp4` : null
}

// 判断音标是否有对应视频
export function hasVideo(phoneme: string): boolean {
  return getVideoPath(phoneme) !== null
}
