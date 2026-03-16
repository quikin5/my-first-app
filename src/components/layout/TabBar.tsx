type Tab = 'overview' | 'deepdive'

interface TabBarProps {
  activeTab: Tab
  onChange: (tab: Tab) => void
}

const tabs: { id: Tab; label: string; icon: string }[] = [
  { id: 'overview', label: 'Overview', icon: '📊' },
  { id: 'deepdive', label: 'UK Deep Dive', icon: '🔎' },
]

export default function TabBar({ activeTab, onChange }: TabBarProps) {
  return (
    <div style={{ background: '#fff', borderBottom: '2px solid #F0F0F2' }} className="px-6 shadow-sm">
      <nav className="flex gap-1 max-w-screen-xl mx-auto">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            style={
              activeTab === tab.id
                ? { borderBottom: '3px solid #FF441F', color: '#FF441F', background: 'transparent' }
                : { borderBottom: '3px solid transparent', color: '#6B6B6B', background: 'transparent' }
            }
            className="flex items-center gap-2 px-5 py-4 text-sm font-semibold transition-all hover:text-[#FF441F]"
          >
            <span>{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </nav>
    </div>
  )
}
