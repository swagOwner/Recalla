import { useState, useRef, useEffect } from 'react'
import { sendAiMessage } from '../api/ai'
import type { Message } from '../types/chat'

export default function AiChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      role: 'assistant',
      text: 'Привет! Я помогу тебе с изучением материала. Могу объяснить алгоритм повторения, помочь создать карточки или ответить на вопросы по теме.',
    },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSend = async () => {
    const text = input.trim()
    if (!text || loading) return

    const userMsg: Message = { id: Date.now(), role: 'user', text }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setLoading(true)

    try {
      const response = await sendAiMessage(text)
      const aiMsg: Message = { id: Date.now() + 1, role: 'assistant', text: response }
      setMessages((prev) => [...prev, aiMsg])
    } catch {
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, role: 'assistant', text: 'Произошла ошибка. Попробуй ещё раз.' },
      ])
    } finally {
      setLoading(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 120px)' }}>
      <h2 style={{ marginBottom: '16px' }}>AI-помощник</h2>

      {/* История сообщений */}
      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          padding: '16px',
          background: '#f8fafc',
          borderRadius: '12px',
          marginBottom: '16px',
          border: '1px solid #e2e8f0',
        }}
      >
        {messages.map((msg) => (
          <div
            key={msg.id}
            style={{
              display: 'flex',
              justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
            }}
          >
            <div
              style={{
                maxWidth: '75%',
                padding: '12px 16px',
                borderRadius: msg.role === 'user' ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                background: msg.role === 'user' ? '#2563eb' : '#ffffff',
                color: msg.role === 'user' ? '#ffffff' : '#1f2937',
                boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
                fontSize: '15px',
                lineHeight: '1.6',
                whiteSpace: 'pre-wrap',
              }}
            >
              {msg.text}
            </div>
          </div>
        ))}

        {loading && (
          <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
            <div
              style={{
                padding: '12px 16px',
                borderRadius: '18px 18px 18px 4px',
                background: '#ffffff',
                color: '#6b7280',
                boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
                fontSize: '15px',
              }}
            >
              Думаю...
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Поле ввода */}
      <div style={{ display: 'flex', gap: '10px' }}>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Напиши вопрос... (Enter — отправить, Shift+Enter — новая строка)"
          rows={2}
          style={{
            flex: 1,
            padding: '12px 16px',
            borderRadius: '12px',
            border: '1px solid #d1d5db',
            fontSize: '15px',
            resize: 'none',
            fontFamily: 'inherit',
            outline: 'none',
          }}
        />
        <button
          onClick={handleSend}
          disabled={loading || !input.trim()}
          style={{
            padding: '12px 24px',
            borderRadius: '12px',
            background: loading || !input.trim() ? '#93c5fd' : '#2563eb',
            color: '#ffffff',
            border: 'none',
            cursor: loading || !input.trim() ? 'not-allowed' : 'pointer',
            fontSize: '15px',
            fontWeight: 600,
            alignSelf: 'flex-end',
          }}
        >
          {loading ? '...' : 'Отправить'}
        </button>
      </div>
    </div>
  )
}