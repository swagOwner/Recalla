import { Link, Route, Routes } from 'react-router-dom'
import DecksPage from './pages/DecksPage.tsx'
import CreateDeckPage from './pages/CreateDeckPage.tsx'
import CardsPage from './pages/CardsPage.tsx'
import ReviewPage from './pages/ReviewPage.tsx'
import DeckDetailsPage from './pages/DeckDetailsPage.tsx'
import AiChatPage from './pages/AiChatPage'

export default function App() {
  return (
    <div style={{
      minHeight: '100vh',
      background: `
        radial-gradient(circle at 15% 20%, rgba(99, 102, 241, 0.08) 0%, transparent 40%),
        radial-gradient(circle at 85% 10%, rgba(16, 185, 129, 0.07) 0%, transparent 35%),
        radial-gradient(circle at 70% 80%, rgba(99, 102, 241, 0.06) 0%, transparent 40%),
        #f8fafc
      `,
    }}>
      {/* Фоновый SVG-паттерн из точек */}
      <div style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        backgroundImage: `radial-gradient(circle, #c7d2fe 1px, transparent 1px)`,
        backgroundSize: '28px 28px',
        opacity: 0.45,
        pointerEvents: 'none',
      }} />

      <div style={{ position: 'relative', zIndex: 1, maxWidth: 960, margin: '0 auto', padding: '24px' }}>
        <header style={{ marginBottom: '32px' }}>
          {/* Логотип */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <rect width="32" height="32" rx="8" fill="#6366f1"/>
              <rect x="7" y="8" width="18" height="3" rx="1.5" fill="white"/>
              <rect x="7" y="14" width="13" height="3" rx="1.5" fill="white" opacity="0.8"/>
              <rect x="7" y="20" width="9" height="3" rx="1.5" fill="white" opacity="0.6"/>
            </svg>
            <h1 style={{
              margin: 0,
              fontSize: '24px',
              fontWeight: 700,
              letterSpacing: '-0.5px',
              background: 'linear-gradient(135deg, #6366f1 0%, #10b981 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>
              Recalla
            </h1>
          </div>

          <nav style={{ display: 'flex', gap: '4px' }}>
            {[
              { to: '/', label: 'Колоды' },
              { to: '/decks/new', label: 'Новая колода' },
              { to: '/cards', label: 'Карточки' },
              { to: '/review', label: 'Повторение' },
              { to: '/ai', label: '✨ AI-помощник' },
            ].map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                style={{
                  padding: '6px 14px',
                  borderRadius: '8px',
                  textDecoration: 'none',
                  fontSize: '14px',
                  fontWeight: 500,
                  color: '#4b5563',
                  transition: 'background 0.15s, color 0.15s',
                }}
                onMouseEnter={e => {
                  (e.target as HTMLElement).style.background = '#ede9fe'
                  ;(e.target as HTMLElement).style.color = '#6366f1'
                }}
                onMouseLeave={e => {
                  (e.target as HTMLElement).style.background = 'transparent'
                  ;(e.target as HTMLElement).style.color = '#4b5563'
                }}
              >
                {label}
              </Link>
            ))}
          </nav>
        </header>

        <Routes>
          <Route path="/" element={<DecksPage />} />
          <Route path="/decks/new" element={<CreateDeckPage />} />
          <Route path="/decks/:id" element={<DeckDetailsPage />} />
          <Route path="/cards" element={<CardsPage />} />
          <Route path="/review" element={<ReviewPage />} />
          <Route path="/ai" element={<AiChatPage />} />
        </Routes>
      </div>
    </div>
  )
}