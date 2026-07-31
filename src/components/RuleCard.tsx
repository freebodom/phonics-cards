import { speakWord } from '../utils/speech'
import type { RuleCard as RuleCardType } from '../data/phonicsData'

interface Props {
  data: RuleCardType
  onPhonemeClick: (phoneme: string) => void
}

export default function RuleCard({ data, onPhonemeClick }: Props) {
  const handleWordClick = (word: string, e: React.MouseEvent) => {
    e.stopPropagation()
    speakWord(word)
  }

  const handleSoundClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    onPhonemeClick(data.sound)
  }

  const handleCardClick = () => {
    // 点击卡片整体时，依次播放第一个示例单词
    speakWord(data.examples[0])
  }

  return (
    <div className="rule-card" onClick={handleCardClick}>
      <div className="rule-square">
        <span className="rule-pattern">{data.pattern}</span>
        <span className="rule-sound clickable" onClick={handleSoundClick}>{data.sound}</span>
      </div>
      <div className="rule-examples">
        {data.examples.map((word, index) => (
          <span
            key={index}
            className="example-word"
            onClick={(e) => handleWordClick(word, e)}
          >
            {word}
          </span>
        ))}
      </div>
    </div>
  )
}
