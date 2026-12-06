function Noticias() {
  const noticias = [
    { imagen: '/danny_img/not.jpg', titulo: 'Noticias de tecnología' },
    { imagen: '/danny_img/not1.jpg', titulo: 'Nuevos avances tecnológicos' },
    { imagen: '/danny_img/not2.jpg', titulo: 'Innovación' },
    { imagen: '/danny_img/not3.jpg', titulo: 'Tecnología y sociedad' },
    { imagen: '/danny_img/not4.jpg', titulo: 'El futuro tecnológico' },
    { imagen: '/danny_img/not5.jpg', titulo: 'Novedades' }
  ]

  return (
    <main className="pagina">
      <section className="contenido">
        <h1>Noticias</h1>

        <div className="tarjetas">
          {noticias.map((noticia, index) => (
            <article className="tarjeta" key={index}>
              <img src={noticia.imagen} alt={noticia.titulo} />
              <h2>{noticia.titulo}</h2>
              <p>Información relacionada con tecnología e innovación.</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

export default Noticias
