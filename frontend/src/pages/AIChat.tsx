import { useEffect, useState, type FormEvent } from 'react'
import { useParams } from 'react-router-dom'
import { fetchAIProfile, sendChatMessage } from '../services/api'
import { useAuth } from '../context/AuthContext'
import type { AIProfile, ChatMessage } from '../types'

export default function AIChat() {
  const { aiId } = useParams()
  const [profile, setProfile] = useState<AIProfile | null>(null)
  const [message, setMessage] = useState('')
  const [history, setHistory] = useState<ChatMessage[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const { token } = useAuth()

  useEffect(() => {
    if (!aiId) return
    fetchAIProfile(Number(aiId), token)
      .then((data) => setProfile(data))
      .catch(() => setError('No se pudo cargar la IA.'))
      .finally(() => setLoading(false))
  }, [aiId, token])

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!aiId || !message) return

    const question = message
    setMessage('')
    setHistory((prev) => [...prev, { role: 'user', content: question }])

    try {
      const response = await sendChatMessage(Number(aiId), question, token)
      setHistory((prev) => [...prev, { role: 'assistant', content: response.answer }])
    } catch {
      setError('No se pudo enviar el mensaje. Intenta más tarde.')
    }
  }

  if (loading) {
    return <main className="page-container">Cargando IA...</main>
  }

  if (error) {
    return <main className="page-container"><p className="error-text">{error}</p></main>
  }

  if (!profile) {
    return <main className="page-container"><p>No se encontró la IA.</p></main>
  }

  return (
    <main className="page-container">
      <section className="page-header">
        <div>
          <h1>{profile.name}</h1>
          <p>{profile.description || 'IA sin descripción.'}</p>
          <p className="meta">Rol: {profile.role || 'No definido'}</p>
          <p className="meta">Personalidad: {profile.personality_type || 'No definida'}</p>
        </div>
      </section>

      <section className="chat-card">
        <div className="chat-history">
          {history.length === 0 ? (
            <p>Escribe algo para empezar a chatear con esta IA.</p>
          ) : (
            history.map((messageObj, index) => (
              <div key={index} className={`chat-bubble ${messageObj.role}`}>
                <strong>{messageObj.role === 'user' ? 'Tú' : profile.name}</strong>
                <p>{messageObj.content}</p>
              </div>
            ))
          )}
        </div>

        <form onSubmit={handleSubmit} className="chat-form">
          <input
            type="text"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Escribe tu pregunta..."
            required
          />
          <button type="submit">Enviar</button>
        </form>
      </section>
    </main>
  )
}
