import './CuandoUsar.css'

const cards = [
  {
    title: 'Antes de comprar',
    desc: 'Detecta problemas visibles antes de comprometer una inversión. Lo que no ves hoy puede costarte millones mañana.',
  },
  {
    title: 'Antes de negociar',
    desc: 'Llega a la mesa con datos técnicos reales. Cada hallazgo es un argumento concreto para mover el precio a tu favor.',
  },
  {
    title: 'Protege tu inversión',
    desc: 'Anticipa riesgos antes de arrendar o vender. Respaldo técnico que te da claridad y reduce sorpresas de costo.',
  },
] as const

export default function CuandoUsar() {
  return (
    <section
      className="cuando-usar"
      id="cuando-usar"
      aria-labelledby="cuando-usar-heading"
    >
      <p className="section-tag">Cuándo usar</p>
      <h2 id="cuando-usar-heading">
        Hay momentos donde una
        <br />
        inspección cambia la decisión.
      </h2>
      <p className="section-sub">
        Úsalo cuando todavía estás a tiempo de evaluar, negociar o proteger el
        valor real de una propiedad.
      </p>
      <div className="grid">
        {cards.map((card) => (
          <div key={card.title} className="card">
            <div className="card-line" aria-hidden="true" />
            <h3>{card.title}</h3>
            <p>{card.desc}</p>
            <div className="card-arrow" aria-hidden="true">
              <svg
                width="13"
                height="13"
                viewBox="0 0 13 13"
                fill="none"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M2 11L11 2M11 2H5M11 2v6" />
              </svg>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
