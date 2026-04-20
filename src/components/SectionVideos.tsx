import './SectionVideos.css'

type VideoItem = {
  title: string
  desc: string
  /** Opcional: ID de YouTube para el embed */
  youtubeId?: string
}

const videos: VideoItem[] = [
  {
    title: 'Primera compra',
    desc: 'Una familia cuenta cómo el informe les dio claridad para firmar y negociar el precio con respaldo técnico.',
  },
  {
    title: 'Antes de arrendar',
    desc: 'Experiencia de quienes detectaron riesgos visibles a tiempo y evitaron sorpresas de costo al tomar el arriendo.',
  },
  {
    title: 'Compra para inversión',
    desc: 'Relato de cómo priorizaron hallazgos en el informe para ajustar la oferta y proteger el valor del inmueble.',
  },
]

function PlayIcon() {
  return (
    <svg
      className="section-videos__play-svg"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M8 5v14l11-7L8 5z" />
    </svg>
  )
}

export default function SectionVideos() {
  return (
    <section
      className="section-videos"
      id="testimonial"
      aria-labelledby="testimonial-heading"
    >
      <div className="section-videos__inner">
        <header className="section-videos__head">
          <p className="section-videos__eyebrow">Testimonial</p>
          <h2 className="section-videos__title" id="testimonial-heading">
            Historias de quienes ya inspeccionaron
          </h2>
          <p className="section-videos__lead">
            Videos cortos con experiencias reales: por qué pidieron la inspección,
            qué encontraron y cómo usaron el informe para decidir.
          </p>
        </header>

        <ul className="section-videos__grid">
          {videos.map((item) => (
            <li key={item.title} className="section-videos__card">
              <div className="section-videos__frame">
                {item.youtubeId ? (
                  <iframe
                    className="section-videos__iframe"
                    title={item.title}
                    src={`https://www.youtube-nocookie.com/embed/${item.youtubeId}`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    loading="lazy"
                  />
                ) : (
                  <div className="section-videos__placeholder">
                    <span className="section-videos__play" aria-hidden="true">
                      <PlayIcon />
                    </span>
                    <span className="section-videos__placeholder-label">
                      Video próximo
                    </span>
                  </div>
                )}
              </div>
              <h3 className="section-videos__card-title">{item.title}</h3>
              <p className="section-videos__card-desc">{item.desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
