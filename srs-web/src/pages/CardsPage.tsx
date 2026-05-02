import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { http } from '../api/http'

type Card = {
  id: number
  front: string
  back: string
  intervalDays: number
  repetitions: number
  easeFactor: number
  dueAt: string
}

type DeckRef = {
  id: number
  name: string
}

export default function CardsPage() {
  const [cards, setCards] = useState<Card[]>([])
  const [filtered, setFiltered] = useState<Card[]>([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const load = async () => {
      try {
        const res = await http.get<any>('/cards')
        const data: Card[] = Array.isArray(res.data) ? res.data : res.data.content ?? []
        setCards(data)
        setFiltered(data)
      } catch {
        setError('Не удалось загрузить карточки')
      } finally {
        setLoading(false)
      }
    }

    load()
  }, [])

  const handleSearch = (value: string) => {
    setSearch(value)

    if (debounceRef.current) clearTimeout(debounceRef.current)

    debounceRef.current = setTimeout(() => {
      const q = value.toLowerCase()
      setFiltered(
        cards.filter(
          (c) =>
            c.front.toLowerCase().includes(q) ||
            c.back.toLowerCase().includes(q)
        )
      )
    }, 250)
  }

  if (loading) return <p>Загрузка карточек...</p>
  if (error) return <p style={{ color: '#dc2626' }}>{error}</p>

  return (
    <div>
      <h2>Все карточки</h2>

      <input
        type="text"
        placeholder="Поиск по вопросу или ответу..."
        value={search}
        onChange={(e) => handleSearch(e.target.value)}
        style={{
          width: '100%',
          padding: '10px 14px',
          border: '1px solid #d1d5db',
          borderRadius: '10px',
          marginBottom: '20px',
          fontSize: '15px',
        }}
      />

      <p style={{ color: '#6b7280', marginBottom: '16px' }}>
        {filtered.length} {filtered.length === 1 ? 'карточка' : 'карточек'}
      </p>

      {filtered.length === 0 ? (
        <p style={{ color: '#9ca3af' }}>
          {search ? 'Ничего не найдено.' : 'Пока нет ни одной карточки.'}
        </p>
      ) : (
        <div style={{ display: 'grid', gap: '10px' }}>
          {filtered.map((card) => (
            <div
              key={card.id}
              style={{
                padding: '14px 16px',
                border: '1px solid #e5e7eb',
                borderRadius: '12px',
                background: '#ffffff',
                display: 'grid',
                gridTemplateColumns: '1fr 1fr auto',
                gap: '12px',
                alignItems: 'center',
              }}
            >
              <div>
                <span style={{ fontSize: '11px', color: '#9ca3af', textTransform: 'uppercase' }}>Вопрос</span>
                <p style={{ margin: '4px 0 0', fontWeight: 500 }}>{card.front}</p>
              </div>

              <div>
                <span style={{ fontSize: '11px', color: '#9ca3af', textTransform: 'uppercase' }}>Ответ</span>
                <p style={{ margin: '4px 0 0' }}>{card.back}</p>
              </div>

              <div style={{ textAlign: 'right' }}>
                <span
                  style={{
                    fontSize: '12px',
                    padding: '4px 8px',
                    borderRadius: '6px',
                    background: card.repetitions > 0 ? '#dcfce7' : '#f3f4f6',
                    color: card.repetitions > 0 ? '#16a34a' : '#6b7280',
                  }}
                >
                  {card.repetitions > 0 ? `${card.intervalDays}д` : 'Новая'}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}