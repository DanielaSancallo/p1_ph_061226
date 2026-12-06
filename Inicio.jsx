function Inicio() {
  return (
    <main className="pagina">
      <section className="hero">
        <h1>Tecnología e Innovación</h1>
        <p>Conoce cómo la tecnología transforma nuestra vida y nuestro entorno.</p>
      </section>

      <section className="contenido">
        <h2>Innovación tecnológica</h2>
        <p>
          La tecnología está presente en diferentes áreas de nuestra vida.
          Sus avances permiten crear nuevas herramientas, servicios y formas
          de comunicación.
        </p>

        <div className="tarjetas">
          <article className="tarjeta">
            <img src="/danny_img/car.jpg" alt="Tecnología" />
            <h3>Tecnología</h3>
            <p>Conoce diferentes aplicaciones y avances tecnológicos.</p>
          </article>

          <article className="tarjeta">
            <img src="/danny_img/car1.jpg" alt="Innovación" />
            <h3>Innovación</h3>
            <p>Descubre nuevas ideas que buscan solucionar necesidades.</p>
          </article>

          <article className="tarjeta">
            <img src="/danny_img/car2.jpg" alt="Futuro" />
            <h3>Futuro</h3>
            <p>Explora algunos cambios que producen las nuevas tecnologías.</p>
          </article>
        </div>
      </section>
    </main>
  )
}

export default Inicio
