import UpdateButton from './UpdateButton'

export type ViewId = 'letters' | 'syllabus' | 'combos' | 'syllables' | 'analyzer'

interface Props {
  activeView: ViewId
  onViewChange: (view: ViewId) => void
}

const navItems: { id: ViewId; label: string }[] = [
  { id: 'letters', label: '26 字母' },
  { id: 'syllabus', label: '拼读规则' },
  { id: 'combos', label: '字母组合' },
  { id: 'syllables', label: '音节类型' },
  { id: 'analyzer', label: '拼读分析' },
]

export default function Sidebar({ activeView, onViewChange }: Props) {
  return (
    <nav className="sidebar-nav">
      {navItems.map((item) => (
        <button
          key={item.id}
          className={`sidebar-btn ${activeView === item.id ? 'active' : ''}`}
          onClick={() => onViewChange(item.id)}
        >
          {item.label}
        </button>
      ))}
      <UpdateButton />
    </nav>
  )
}
