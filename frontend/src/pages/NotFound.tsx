import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main className="page-container">
      <section className="card">
        <h1>404</h1>
        <p>No encontramos esa página.</p>
        <Link to="/">Volver al inicio</Link>
      </section>
    </main>
  )
}
