import { speakLetter, speakWord } from '../utils/speech'
import type { LetterCard as LetterCardType } from '../data/phonicsData'

interface Props {
  data: LetterCardType
  onPhonemeClick: (phoneme: string) => void
}

export default function LetterCard({ data, onPhonemeClick }: Props) {
  const handleLetterClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    speakLetter(data.letter[0])
  }

  const handleSoundClick = (sound: string, e: React.MouseEvent) => {
    e.stopPropagation()
    onPhonemeClick(sound)
  }

  const handleWordClick = (word: string, e: React.MouseEvent) => {
    e.stopPropagation()
    speakWord(word)
  }

  return (
    <div className="letter-card">
      <div className="letter clickable" onClick={handleLetterClick}>{data.letter}</div>
      <div className="sound">
        <span className="clickable" onClick={(e) => handleSoundClick(data.sound, e)}>{data.sound}</span>
        {data.sound2 && (
          <span className="clickable" onClick={(e) => handleSoundClick(data.sound2!, e)}>{data.sound2}</span>
        )}
      </div>
      <div className="example-words">
        <span className="example-word clickable" onClick={(e) => handleWordClick(data.exampleWord, e)}>{data.exampleWord}</span>
        {data.exampleWord2 && (
          <span className="example-word clickable" onClick={(e) => handleWordClick(data.exampleWord2!, e)}>{data.exampleWord2}</span>
        )}
      </div>
    </div>
  )
}
