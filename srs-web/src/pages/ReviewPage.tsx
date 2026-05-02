import { useEffect, useState } from 'react'
import { http } from '../api/http'

type Card = {
  id: number
  front: string
  back: string
}

const qualityButtons = [
  { quality: 0, label: 'Не знал', color: '#dc2626' },
  { quality: 1, label: 'Плохо', color: '#ea580c' },
  { quality: 2, label: 'С трудом', color: '#d97706' },
  { quality: 3, label: 'Неплохо', color: '#65a30d' },
  { quality: 4, label: 'Хорошо', color: '#16a34a' },
  { quality: 5, label: 'Отлично', color: '#15803d' },
]

export default function ReviewPage() {
  const [cards, setCards] = useState<Card[]>([])
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(false)

  useEffect(() => {
    const loadCards = async () => {
      try {
        const res = await http.get<any>('/cards')
        const data: Card[] = Array.isArray(res.data) ? res.data : res.data.content ?? []
        setCards(data)
        if (res.data.length === 0) setDone(true)
      } catch {
        setError('Не удалось загрузить карточки')
      } finally {
        setLoading(false)
      }
    }

    loadCards()
  }, [])

  const handleFlip = () => {
    if (!submitting) setFlipped(!flipped)
  }

  const handleReview = async (quality: number) => {
    const card = cards[index]
    setSubmitting(true)

    try {
      await http.post(`/cards/${card.id}/review`, { quality })

      const nextIndex = index + 1

      if (nextIndex >= cards.length) {
        setDone(true)
      } else {
        setIndex(nextIndex)
        setFlipped(false)
      }
    } catch {
      setError('Ошибка при сохранении оценки')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <p>Загрузка карточек...</p>
  if (error) return <p style={{ color: '#dc2626' }}>{error}</p>

  if (done) {
    return (
      <div style={{ textAlign: 'center', paddingTop: '48px' }}>
        <div style={{ fontSize: '48px', marginBottom: '16px' }}>🎉</div>
        <h2>На сегодня всё!</h2>
        <p style={{ color: '#6b7280' }}>Все карточки повторены. Возвращайся завтра.</p>
      </div>
    )
  }

  const card = cards[index]

  return (
    <div style={{ maxWidth: '640px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', color: '#6b7280' }}>
        <span>Повторение</span>
        <span>{index + 1} / {cards.length}</span>
      </div>

      {/* Карточка с анимацией переворота */}
      <div
        onClick={handleFlip}
        style={{
          perspective: '1000px',
          cursor: 'pointer',
          marginBottom: '32px',
          userSelect: 'none',
        }}
      >
        <div
          style={{
            position: 'relative',
            height: '240px',
            transformStyle: 'preserve-3d',
            transition: 'transform 0.5s ease',
            transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
          }}
        >
          {/* Лицевая сторона */}
          <div
            style={{
              position: 'absolute',
              width: '100%',
              height: '100%',
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              background: '#ffffff',
              border: '1px solid #e5e7eb',
              borderRadius: '16px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '32px',
            }}
          >
            <p style={{ fontSize: '14px', color: '#9ca3af', marginBottom: '12px' }}>Вопрос</p>
            <p style={{ fontSize: '24px', fontWeight: '600', textAlign: 'center', margin: 0 }}>
              {card.front}
            </p>
            <p style={{ fontSize: '13px', color: '#9ca3af', marginTop: '24px' }}>
              Нажми, чтобы перевернуть
            </p>
          </div>

          {/* Обратная сторона */}
          <div
            style={{
              position: 'absolute',
              width: '100%',
              height: '100%',
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              background: '#f0fdf4',
              border: '1px solid #bbf7d0',
              borderRadius: '16px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '32px',
              transform: 'rotateY(180deg)',
            }}
          >
            <p style={{ fontSize: '14px', color: '#9ca3af', marginBottom: '12px' }}>Ответ</p>
            <p style={{ fontSize: '24px', fontWeight: '600', textAlign: 'center', margin: 0 }}>
              {card.back}
            </p>
          </div>
        </div>
      </div>

      {/* Кнопки оценки — показываем только после переворота */}
      {flipped && (
        <div>
          <p style={{ textAlign: 'center', color: '#6b7280', marginBottom: '12px' }}>
            Насколько хорошо ты это знал?
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
            {qualityButtons.map(({ quality, label, color }) => (
              <button
                key={quality}
                onClick={() => handleReview(quality)}
                disabled={submitting}
                style={{
                  padding: '12px 8px',
                  border: 'none',
                  borderRadius: '10px',
                  background: color,
                  color: '#fff',
                  fontWeight: '600',
                  cursor: 'pointer',
                  opacity: submitting ? 0.6 : 1,
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}