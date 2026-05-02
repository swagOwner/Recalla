import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { http } from '../api/http'

type Deck = {
  id: number
  name: string
  description: string
}

export default function DecksPage() {
  const [decks, setDecks] = useState<Deck[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadDecks = async () => {
      try {
        const response = await http.get<Deck[]>('/decks')
        setDecks(response.data)
      } catch {
        setError('Не удалось загрузить колоды')
      } finally {
        setLoading(false)
      }
    }

    loadDecks()
  }, [])

  if (loading) return <p>Загрузка колод...</p>
  if (error) return <p>{error}</p>

  return (
    <div>
      <h2>Колоды</h2>

      {decks.length === 0 ? (
        <p>Пока нет ни одной колоды.</p>
      ) : (
        <div style={{ display: 'grid', gap: '12px' }}>
          {decks.map((deck) => (
            <Link
              key={deck.id}
              to={`/decks/${deck.id}`}
              style={{
                padding: '16px',
                border: '1px solid #d1d5db',
                borderRadius: '12px',
                background: '#ffffff',
                color: 'inherit',
                display: 'block',
              }}
            >
              <h3 style={{ marginTop: 0 }}>{deck.name}</h3>
              <p style={{ marginBottom: 0 }}>{deck.description}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}