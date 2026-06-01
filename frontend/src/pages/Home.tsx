import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Home() {
  const { token } = useAuth()

  return (
    <main className="page-container hero">
      <section className="hero-card">
        <h1>Custom AI Chat</h1>
        <p>Una plataforma para crear y probar IAs personalizadas con estilo, personalidad y reglas propias.</p>
        <div className="hero-actions">
          {token ? (
            <Link to="/dashboard" className="button button-primary">
              Ir al dashboard
            </Link>
          ) : (
            <>
              <Link to="/login" className="button button-primary">
                Iniciar sesión
              </Link>
              <Link to="/register" className="button button-secondary">
                Registrarse
              </Link>
            </>
          )}
        </div>
      </section>
    </main>
  )
}
