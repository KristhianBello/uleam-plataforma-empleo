import { HashRouter, Routes, Route, Link } from 'react-router-dom'

const Inicio = () => (
  <main className="mx-auto max-w-3xl p-6">
    <h1 className="text-3xl font-bold text-brand-ink">Plataforma de Empleo y Centro de Negocios ULEAM</h1>
    <p className="mt-2">Prototipo en construccion (IS-701, 2026-2).</p>
    <nav className="mt-6 flex gap-4" aria-label="Principal">
      <Link className="underline" to="/">Inicio</Link>
    </nav>
  </main>
)

// HashRouter: las rutas funcionan en GitHub Pages sin configuracion de servidor.
export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Inicio />} />
      </Routes>
    </HashRouter>
  )
}
