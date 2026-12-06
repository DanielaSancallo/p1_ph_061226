import { useState } from 'react'

function Contacto() {
  const [mostrarAlerta, setMostrarAlerta] = useState(false)

  const mostrar = () => {
    setMostrarAlerta(true)

    setTimeout(() => {
      setMostrarAlerta(false)
    }, 3000)
  }

  return (
    <main className="contacto-pagina">
      <div className="formulario">
        <form onSubmit={(e) => e.preventDefault()}>
          <label>Nombre de la empresa</label>
          <input type="text" placeholder="Escribir nombre de la empresa" />

          <label>Datos personales</label>
          <input type="text" placeholder="Paterno, materno, nombres" />

          <label>Edad</label>
          <input type="number" placeholder="Edad" />

          <label>Correo electrónico</label>
          <input type="email" placeholder="Correo electrónico" />

          <label>Dirección URL</label>
          <input type="url" placeholder="Dirección URL" />

          <button type="button" onClick={mostrar}>Enviar</button>
        </form>
      </div>

      <div className={`alerta-custom ${mostrarAlerta ? 'mostrar' : ''}`}>
        Tu formulario fue enviado con éxito
      </div>
    </main>
  )
}

export default Contacto
