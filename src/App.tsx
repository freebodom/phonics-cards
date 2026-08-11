import { useState } from 'react'
import Sidebar from './components/Sidebar'
import type { ViewId } from './components/Sidebar'
import LetterCard from './components/LetterCard'
import RuleSection from './components/RuleSection'
import VideoPlayer from './components/VideoPlayer'
import PhonicsAnalyzer from './components/PhonicsAnalyzer'
import { letters, ruleSections } from './data/phonicsData'
import { letterComboSections, syllableSections } from './data/classificationData'
import { hasVideo } from './data/videoMap'
import { speakWord, phonemeToSpeech } from './utils/speech'
import './App.css'

function App() {
  const [activePhoneme, setActivePhoneme] = useState<string | null>(null)
  const [playKey, setPlayKey] = useState(0)
  const [activeView, setActiveView] = useState<ViewId>('letters')
  const [activeSection, setActiveSection] = useState<number | null>(null)

  const handleViewChange = (view: ViewId) => {
    setActiveView(view)
    setActiveSection(null)
  }

  const handlePhonemeClick = (phoneme: string) => {
    if (hasVideo(phoneme)) {
      setActivePhoneme(phoneme)
      setPlayKey(k => k + 1)
    } else {
      speakWord(phonemeToSpeech(phoneme))
    }
  }

  // 获取当前视图的分组数据
  const getSections = () => {
    switch (activeView) {
      case 'syllabus': return ruleSections
      case 'combos': return letterComboSections
      case 'syllables': return syllableSections
      default: return []
    }
  }

  const sections = getSections()

  const renderContent = () => {
    if (activeView === 'letters') {
      return (
        <section className="letters-section">
          <h2>26 Letters（字母）</h2>
          <div className="letters-grid">
            {letters.map((letter, index) => (
              <LetterCard key={index} data={letter} onPhonemeClick={handlePhonemeClick} />
            ))}
          </div>
        </section>
      )
    }

    if (activeView === 'analyzer') {
      return <PhonicsAnalyzer />
    }

    const visible = activeSection !== null ? [sections[activeSection]] : sections
    return (
      <div className="rules-container">
        {visible.map((section, index) => (
          <RuleSection key={activeSection !== null ? activeSection : index} data={section} onPhonemeClick={handlePhonemeClick} />
        ))}
      </div>
    )
  }

  return (
    <div className="app">
      <div className="top-bar">
        <Sidebar activeView={activeView} onViewChange={handleViewChange} />
        <nav className={`sub-nav ${sections.length > 10 ? 'compact' : ''}`}>
          {sections.length > 0 && (
            <>
              <button
                className={`sub-btn ${activeSection === null ? 'active' : ''}`}
                onClick={() => setActiveSection(null)}
              >
                全部
              </button>
              {sections.map((s, i) => (
                <button
                  key={i}
                  className={`sub-btn ${activeSection === i ? 'active' : ''}`}
                  onClick={() => setActiveSection(i)}
                >
                  {s.nav ?? s.title.replace(/^\d+\.\s*/, '')}
                </button>
              ))}
            </>
          )}
        </nav>
        <VideoPlayer phoneme={activePhoneme} playKey={playKey} />
      </div>
      <main className="app-main">
        {renderContent()}
      </main>
    </div>
  )
}

export default App
