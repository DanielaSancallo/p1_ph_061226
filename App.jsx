import { useState } from 'react'
import Inicio from './pages/Inicio'
import Tipos from './pages/Tipos'
import Noticias from './pages/Noticias'
import Contacto from './pages/Contacto'

function App() {
  const [pagina, setPagina] = useState('inicio')

  const mostrarPagina = () => {
    if (pagina === 'tipos') return <Tipos />
    if (pagina === 'noticias') return <Noticias />
    if (pagina === 'contacto') return <Contacto />
    return <Inicio />
  }

  return (
    <div>
      <nav className="navbar">
        <div className="nav-contenedor">
          <button className="marca" onClick={() => setPagina('inicio')}>
            Tecnología e Innovación
          </button>

          <div className="nav-enlaces">
            <button onClick={() => setPagina('inicio')}>Inicio</button>
            <button onClick={() => setPagina('tipos')}>Tipos</button>
            <button onClick={() => setPagina('noticias')}>Noticias</button>
            <button onClick={() => setPagina('contacto')}>Contáctanos</button>
          </div>
        </div>
      </nav>

      {mostrarPagina()}

      <footer className="footer">
        <p>© Tecnología e Innovación</p>
      </footer>
    </div>
  )
}

export default App
