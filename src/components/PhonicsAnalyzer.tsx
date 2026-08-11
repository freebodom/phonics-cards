import { useState } from 'react'
import { analyzeText, type WordAnalysisEnhanced, type PhonicsSegment } from '../utils/phonicsAnalyzer'

// 将 segments 按规则组重新分组
// Magic E 相关的 segments 合并为一个组，其他多字母规则保持为一个组，单个辅音独立
function groupSegmentsByRule(segments: PhonicsSegment[]): PhonicsSegment[][] {
  const groups: PhonicsSegment[][] = []
  let i = 0

  while (i < segments.length) {
    const seg = segments[i]

    // 检查是否为 Magic E 模式的开始（元音 segment，规则包含 _e 或 Magic E）
    if (seg.rule.includes('_e') || seg.rule === 'Magic E') {
      // 找到这个 Magic E 组的所有 segments（元音 + 中间辅音 + 静音 e）
      const magicEGroup: PhonicsSegment[] = [seg]
      let j = i + 1
      // 收集后续的辅音和静音 e
      while (j < segments.length) {
        const nextSeg = segments[j]
        magicEGroup.push(nextSeg)
        // 如果遇到静音 e，结束这个组
        if (nextSeg.isSilent && nextSeg.letters === 'e') {
          j++
          break
        }
        j++
      }
      groups.push(magicEGroup)
      i = j
    } else {
      // 其他 segment 独立成组
      groups.push([seg])
      i++
    }
  }

  return groups
}

export default function PhonicsAnalyzer() {
  const [input, setInput] = useState('')
  const [results, setResults] = useState<WordAnalysisEnhanced[]>([])

  const handleAnalyze = () => {
    if (!input.trim()) return
    setResults(analyzeText(input.trim()))
  }

  const handlePrint = () => {
    window.print()
  }

  const handleClear = () => {
    setInput('')
    setResults([])
  }

  return (
    <section className="analyzer-section">
      <h2>拼读分析（Phonics Analyzer）</h2>
      <p className="analyzer-desc">输入单词或句子，按拼读规则逐词拆分。不符合规则的单词将被标记忽略。</p>

      <div className="analyzer-input-area no-print">
        <textarea
          className="analyzer-textarea"
          placeholder="输入英文单词或句子，例如：Nothing is impossible"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter' && e.ctrlKey) handleAnalyze() }}
          rows={3}
        />
        <div className="analyzer-actions">
          <button className="analyzer-btn primary" onClick={handleAnalyze}>分析</button>
          <button className="analyzer-btn" onClick={handleClear}>清空</button>
          {results.length > 0 && (
            <button className="analyzer-btn primary" onClick={handlePrint}>导出打印</button>
          )}
        </div>
      </div>

      {results.length > 0 && (
        <div className="analyzer-results">
          <div className="analyzer-results-header">
            共 {results.length} 个单词，{results.filter(r => r.isRegular).length} 个符合拼读规则
          </div>
          {/* 句子连续显示：所有单词在同一行流式排列 */}
          <div className="sentence-flow">
            {results.map((wa, wi) => (
              <span key={wi} className="sentence-word">
                {wa.isRegular ? (
                  <span className="word-segments">
                    {wa.syllables.map((syl, syi) => {
                      // 将音节的 segments 按规则组重新分组
                      const ruleGroups = groupSegmentsByRule(syl.segments)
                      return (
                        <span key={syi} className="syllable-group">
                          {syi > 0 && <span className="syllable-sep">·</span>}
                          <span className="syllable-block">
                            {/* 音节字母（按规则组合并显示） */}
                            <span className="syllable-letters vowel-mark">
                              {ruleGroups.map((group, gi) => {
                                // 检查这个组是否包含特殊拼读规则（非 Consonant 且非 Short Vowel）
                                const hasSpecialRule = group.some(seg => {
                                  const r = seg.rule
                                  // 排除 Consonant 和 Short Vowel 规则
                                  if (r === 'Consonant') return false
                                  if (r.startsWith('Short ')) return false
                                  return true
                                })
                                return (
                                  <span key={gi} className={`rule-group ${hasSpecialRule ? 'special-rule' : ''}`}>
                                    {group.map((seg, sgi) => (
                                      <span key={sgi} className={seg.isSilent ? 'silent-letter' : ''}
                                            title={`${seg.rule} ${seg.sound}`}>
                                        {seg.isSilent ? seg.letters : (seg.markedLetters || seg.letters)}
                                      </span>
                                    ))}
                                  </span>
                                )
                              })}
                            </span>
                            {/* 音节音标（列出该音节所有 segments 的 sounds） */}
                            <span className="syllable-ipa">
                              {syl.segments.filter(s => s.sound).map(s => s.sound).join(' ')}
                            </span>
                          </span>
                        </span>
                      )
                    })}
                  </span>
                ) : (
                  <span className="word-irregular-inline" title="不规则单词">{wa.word}?</span>
                )}
              </span>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
