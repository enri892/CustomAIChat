import { useState, type ChangeEvent, type FormEvent } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import type { LoginPayload } from '../types'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState<LoginPayload>({ email: '', password: '' })
  const [error, setError] = useState('')

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    try {
      await login(form)
      navigate('/dashboard')
    } catch (err) {
      setError('No se pudo iniciar sesión. Revisa tus credenciales.')
    }
  }

  return (
    <main className="page-container">
      <section className="card">
        <h1>Entrar</h1>
        <form onSubmit={handleSubmit} className="form-grid">
          <label>
            Correo
            <input type="email" name="email" value={form.email} onChange={handleChange} required />
          </label>
          <label>
            Contraseña
            <input type="password" name="password" value={form.password} onChange={handleChange} required />
          </label>
          <button type="submit">Ingresar</button>
          {error && <p className="error-text">{error}</p>}
        </form>
        <p>
          ¿No tienes cuenta? <Link to="/register">Regístrate</Link>
        </p>
      </section>
    </main>
  )
}
