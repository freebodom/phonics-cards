import RuleCard from './RuleCard'
import type { RuleSection as RuleSectionType } from '../data/phonicsData'

interface Props {
  data: RuleSectionType
  onPhonemeClick: (phoneme: string) => void
}

export default function RuleSection({ data, onPhonemeClick }: Props) {
  return (
    <section className="rule-section">
      <h2 className="section-title">{data.title}</h2>
      <div className="rule-cards">
        {data.rules.map((rule, index) => (
          <RuleCard key={index} data={rule} onPhonemeClick={onPhonemeClick} />
        ))}
      </div>
    </section>
  )
}
