type Highlight = 'warning' | 'danger' | 'success' | 'neutral' | 'info' | 'primary'

interface KpiCardProps {
  label: string
  displayValue: string
  subLabel?: string
  highlight?: Highlight
  icon?: string
}

const config: Record<Highlight, {
  bg: string
  accent: string       // top bar color
  iconBg: string
  iconColor: string
  valueColor: string
  labelColor: string
  subColor: string
}> = {
  primary: {
    bg: 'linear-gradient(135deg, #FF441F 0%, #FF6B4A 100%)',
    accent: 'transparent',
    iconBg: 'rgba(255,255,255,0.25)',
    iconColor: '#fff',
    valueColor: '#fff',
    labelColor: 'rgba(255,255,255,0.8)',
    subColor: 'rgba(255,255,255,0.65)',
  },
  success: {
    bg: '#fff',
    accent: '#34C85A',
    iconBg: '#E8F8ED',
    iconColor: '#1A7A35',
    valueColor: '#1A7A35',
    labelColor: '#6B6B6B',
    subColor: '#AAAAB8',
  },
  warning: {
    bg: '#fff',
    accent: '#FBDC25',
    iconBg: '#FFFDE0',
    iconColor: '#7A6800',
    valueColor: '#7A6800',
    labelColor: '#6B6B6B',
    subColor: '#AAAAB8',
  },
  danger: {
    bg: '#fff',
    accent: '#FF4242',
    iconBg: '#FFE8E8',
    iconColor: '#CC0000',
    valueColor: '#CC0000',
    labelColor: '#6B6B6B',
    subColor: '#AAAAB8',
  },
  info: {
    bg: '#fff',
    accent: '#3B82F6',
    iconBg: '#EBF2FF',
    iconColor: '#1D4ED8',
    valueColor: '#1D4ED8',
    labelColor: '#6B6B6B',
    subColor: '#AAAAB8',
  },
  neutral: {
    bg: '#fff',
    accent: '#D0D0D8',
    iconBg: '#F4F4F6',
    iconColor: '#6B6B6B',
    valueColor: '#1A1A1A',
    labelColor: '#6B6B6B',
    subColor: '#AAAAB8',
  },
}

export default function KpiCard({ label, displayValue, subLabel, highlight = 'neutral', icon }: KpiCardProps) {
  const c = config[highlight]
  const isPrimary = highlight === 'primary'

  return (
    <div style={{
      background: c.bg,
      borderRadius: 16,
      boxShadow: isPrimary
        ? '0 6px 24px rgba(255,68,31,0.35)'
        : '0 2px 8px rgba(0,0,0,0.06)',
      overflow: 'hidden',
      fontFamily: 'Poppins, system-ui, sans-serif',
      position: 'relative',
    }}>
      {/* Top accent bar (non-primary cards) */}
      {!isPrimary && (
        <div style={{ height: 4, background: c.accent }} />
      )}

      <div style={{ padding: '18px 20px 16px' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 }}>
          <p style={{
            fontSize: 11, fontWeight: 700, color: c.labelColor,
            textTransform: 'uppercase', letterSpacing: '0.06em',
            margin: 0, lineHeight: 1.3,
          }}>
            {label}
          </p>
          {icon && (
            <div style={{
              background: c.iconBg, borderRadius: 10,
              width: 36, height: 36, flexShrink: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <span style={{ fontSize: 18 }}>{icon}</span>
            </div>
          )}
        </div>

        <p style={{
          fontSize: 28, fontWeight: 800, color: c.valueColor,
          margin: '10px 0 4px', lineHeight: 1,
          letterSpacing: '-0.02em',
        }}>
          {displayValue}
        </p>

        {subLabel && (
          <p style={{ fontSize: 11, color: c.subColor, margin: 0, fontWeight: 500 }}>
            {subLabel}
          </p>
        )}
      </div>
    </div>
  )
}
