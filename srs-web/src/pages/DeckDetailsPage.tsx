import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { http } from '../api/http'

type Deck = {
  id: number
  name: string
  description: string
}

type Card = {
  id: number
  front: string
  back: string
  intervalDays: number
  repetitions: number
}

export default function DeckDetailsPage() {
  const { id } = useParams()

  const [deck, setDeck] = useState<Deck | null>(null)
  const [cards, setCards] = useState<Card[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [front, setFront] = useState('')
  const [back, setBack] = useState('')
  const [creating, setCreating] = useState(false)
  const [createError, setCreateError] = useState('')
  const [showForm, setShowForm] = useState(false)

  const loadData = async () => {
    try {
      const [deckRes, cardsRes] = await Promise.all([
        http.get<Deck>(`/decks/${id}`),
        http.get<Card[]>(`/decks/${id}/cards`),
      ])
      setDeck(deckRes.data)
      setCards(cardsRes.data)
    } catch {
      setError('Не удалось загрузить данные')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [id])

  const handleCreateCard = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setCreating(true)
    setCreateError('')

    try {
      await http.post('/cards', {
        deckId: Number(id),
        front,
        back,
      })

      setFront('')
      setBack('')
      setShowForm(false)
      await loadData()
    } catch {
      setCreateError('Не удалось создать карточку')
    } finally {
      setCreating(false)
    }
  }

  if (loading) return <p>Загрузка...</p>
  if (error) return <p style={{ color: '#dc2626' }}>{error}</p>
  if (!deck) return <p>Колода не найдена.</p>

  return (
    <div>
      <Link to="/">← Назад к списку</Link>

      <h2 style={{ marginTop: '16px' }}>{deck.name}</h2>
      <p style={{ color: '#6b7280' }}>{deck.description}</p>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <h3 style={{ margin: 0 }}>Карточки ({cards.length})</h3>
        <button
          onClick={() => setShowForm(!showForm)}
          style={{
            padding: '8px 14px',
            border: 'none',
            borderRadius: '8px',
            background: '#2563eb',
            color: '#fff',
            cursor: 'pointer',
          }}
        >
          {showForm ? 'Отмена' : '+ Новая карточка'}
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleCreateCard}
          style={{
            padding: '16px',
            border: '1px solid #d1d5db',
            borderRadius: '12px',
            marginBottom: '20px',
            background: '#f9fafb',
            display: 'grid',
            gap: '12px',
          }}
        >
          <h4 style={{ margin: 0 }}>Новая карточка</h4>

          <div>
            <label htmlFor="front">Вопрос / Слово</label>
            <input
              id="front"
              value={front}
              onChange={(e) => setFront(e.target.value)}
              required
              style={{
                display: 'block',
                width: '100%',
                padding: '8px',
                marginTop: '4px',
                border: '1px solid #d1d5db',
                borderRadius: '8px',
              }}
            />
          </div>

          <div>
            <label htmlFor="back">Ответ / Перевод</label>
            <textarea
              id="back"
              value={back}
              onChange={(e) => setBack(e.target.value)}
              required
              rows={3}
              style={{
                display: 'block',
                width: '100%',
                padding: '8px',
                marginTop: '4px',
                border: '1px solid #d1d5db',
                borderRadius: '8px',
              }}
            />
          </div>

          <button
            type="submit"
            disabled={creating}
            style={{
              padding: '10px',
              border: 'none',
              borderRadius: '8px',
              background: '#16a34a',
              color: '#fff',
              cursor: 'pointer',
            }}
          >
            {creating ? 'Сохранение...' : 'Сохранить карточку'}
          </button>

          {createError && <p style={{ color: '#dc2626', margin: 0 }}>{createError}</p>}
        </form>
      )}

      {cards.length === 0 ? (
        <p style={{ color: '#6b7280' }}>В этой колоде пока нет карточек.</p>
      ) : (
        <div style={{ display: 'grid', gap: '10px' }}>
          {cards.map((card) => (
            <div
              key={card.id}
              style={{
                padding: '14px 16px',
                border: '1px solid #e5e7eb',
                borderRadius: '10px',
                background: '#ffffff',
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '8px',
              }}
            >
              <div>
                <span style={{ fontSize: '12px', color: '#9ca3af' }}>Вопрос</span>
                <p style={{ margin: '4px 0 0' }}>{card.front}</p>
              </div>
              <div>
                <span style={{ fontSize: '12px', color: '#9ca3af' }}>Ответ</span>
                <p style={{ margin: '4px 0 0' }}>{card.back}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}