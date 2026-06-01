import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { fetchAIProfiles } from '../services/api'
import { useAuth } from '../context/AuthContext'
import type { AIProfile } from '../types'

export default function Dashboard() {
  const { token } = useAuth()
  const [profiles, setProfiles] = useState<AIProfile[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchAIProfiles(token)
      .then((data) => setProfiles(data))
      .catch(() => setError('No se pudieron cargar las IAs.'))
      .finally(() => setLoading(false))
  }, [token])

  return (
    <main className="page-container">
      <section className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p>Explora las IAs creadas y prueba las que más te interesen.</p>
        </div>
        <Link to="/create-ai" className="button button-primary">
          Crear IA nueva
        </Link>
      </section>

      {loading && <p>Cargando IAs...</p>}
      {error && <p className="error-text">{error}</p>}

      <div className="grid-list">
        {profiles.map((profile) => (
          <article key={profile.id} className="card small-card">
            <h2>{profile.name}</h2>
            <p>{profile.description ?? 'Sin descripción disponible.'}</p>
            <p className="meta">
              {profile.role ? `Rol: ${profile.role}` : 'Rol no definido'}
            </p>
            <p className="meta">
              {profile.personality_type ? `Personalidad: ${profile.personality_type}` : 'Personalidad no definida'}
            </p>
            <Link to={`/ais/${profile.id}`} className="button button-secondary">
              Probar IA
            </Link>
          </article>
        ))}
      </div>
    </main>
  )
}
