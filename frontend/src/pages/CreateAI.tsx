import { useState, type ChangeEvent, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { createAIProfile } from '../services/api'
import { useAuth } from '../context/AuthContext'
import type { AIProfileCreatePayload } from '../types'

export default function CreateAI() {
  const navigate = useNavigate()
  const { token } = useAuth()
  const [form, setForm] = useState<AIProfileCreatePayload>({
    name: '',
    description: '',
    role: '',
    personality_type: '',
    customization: {
      settings: {
        tone: 'neutral',
        style: 'claro y directo',
        persona: 'una IA servicial',
        instructions: 'Responde con respeto y claridad.',
      },
    },
  })
  const [error, setError] = useState('')

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target

    if (name in form.customization.settings) {
      setForm({
        ...form,
        customization: {
          settings: {
            ...form.customization.settings,
            [name]: value,
          },
        },
      })
      return
    }

    setForm({ ...form, [name]: value })
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    try {
      const created = await createAIProfile(form, token)
      navigate(`/ais/${created.id}`)
    } catch (err) {
      setError('No se pudo crear la IA. Intenta de nuevo.')
    }
  }

  return (
    <main className="page-container">
      <section className="card">
        <h1>Crear nueva IA</h1>
        <form onSubmit={handleSubmit} className="form-grid">
          <label>
            Nombre de la IA
            <input name="name" value={form.name} onChange={handleChange} required />
          </label>
          <label>
            Descripción
            <textarea name="description" value={form.description} onChange={handleChange} rows={3} />
          </label>
          <label>
            Rol
            <input name="role" value={form.role} onChange={handleChange} />
          </label>
          <label>
            Tipo de personalidad
            <input name="personality_type" value={form.personality_type} onChange={handleChange} />
          </label>

          <h2>Personalización de la IA</h2>
          <label>
            Tono
            <input name="tone" value={form.customization.settings.tone} onChange={handleChange} />
          </label>
          <label>
            Estilo
            <input name="style" value={form.customization.settings.style} onChange={handleChange} />
          </label>
          <label>
            Persona
            <input name="persona" value={form.customization.settings.persona} onChange={handleChange} />
          </label>
          <label>
            Instrucciones adicionales
            <textarea
              name="instructions"
              value={form.customization.settings.instructions}
              onChange={handleChange}
              rows={3}
            />
          </label>

          <button type="submit">Crear IA</button>
          {error && <p className="error-text">{error}</p>}
        </form>
      </section>
    </main>
  )
}
