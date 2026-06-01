import { useState, type ChangeEvent, type FormEvent } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import type { RegisterPayload } from '../types'

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState<RegisterPayload>({ email: '', password: '', full_name: '' })
  const [error, setError] = useState('')

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    try {
      await register(form)
      navigate('/dashboard')
    } catch (err) {
      setError('No se pudo registrar. Revisa tus datos y vuelve a intentarlo.')
    }
  }

  return (
    <main className="page-container">
      <section className="card">
        <h1>Registrarse</h1>
        <form onSubmit={handleSubmit} className="form-grid">
          <label>
            Nombre completo
            <input type="text" name="full_name" value={form.full_name} onChange={handleChange} required />
          </label>
          <label>
            Correo
            <input type="email" name="email" value={form.email} onChange={handleChange} required />
          </label>
          <label>
            Contraseña
            <input type="password" name="password" value={form.password} onChange={handleChange} required />
          </label>
          <button type="submit">Crear cuenta</button>
          {error && <p className="error-text">{error}</p>}
        </form>
        <p>
          ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
        </p>
      </section>
    </main>
  )
}
