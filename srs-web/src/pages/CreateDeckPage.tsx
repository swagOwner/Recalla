import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { http } from '../api/http'

export default function CreateDeckPage() {
  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      await http.post('/decks', {
        name,
        description,
      })

      navigate('/')
    } catch (err) {
      setError('Не удалось создать колоду')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <h2>Новая колода</h2>

      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '16px', maxWidth: '520px' }}>
        <div>
          <label htmlFor="name">Название</label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            style={{
              width: '100%',
              padding: '10px',
              marginTop: '6px',
              border: '1px solid #d1d5db',
              borderRadius: '8px',
            }}
          />
        </div>

        <div>
          <label htmlFor="description">Описание</label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={5}
            style={{
              width: '100%',
              padding: '10px',
              marginTop: '6px',
              border: '1px solid #d1d5db',
              borderRadius: '8px',
            }}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          style={{
            padding: '12px 16px',
            border: 'none',
            borderRadius: '8px',
            background: '#2563eb',
            color: '#fff',
            cursor: 'pointer',
          }}
        >
          {loading ? 'Создание...' : 'Создать колоду'}
        </button>

        {error && <p style={{ color: '#dc2626' }}>{error}</p>}
      </form>
    </div>
  )
}