import './ComoFunciona.css'

const steps = [
  {
    num: '01',
    title: 'Agenda',
    desc: 'Coordinamos fecha, lugar y alcance. Sin trámites complicados, en menos de 24 horas.',
  },
  {
    num: '02',
    title: 'Inspección',
    desc: 'Visitamos la propiedad en terreno y registramos cada hallazgo con evidencia fotográfica.',
  },
  {
    num: '03',
    title: 'Análisis',
    desc: 'Ordenamos y evaluamos cada observación con criterio técnico especializado.',
  },
  {
    num: '04',
    title: 'Informe',
    desc: 'Recibes un reporte claro, firmado y validado. Listo para negociar o decidir.',
  },
] as const

export default function ComoFunciona() {
  return (
    <section
      className="como-funciona"
      id="como-funciona"
      aria-labelledby="como-funciona-heading"
    >
      <div className="concrete-bg" aria-hidden="true" />
      <div className="content">
        <p className="section-tag">Cómo funciona</p>
        <h2 id="como-funciona-heading">
          Un proceso claro, rápido
          <br />
          y validado por especialistas.
        </h2>
        <p className="section-sub">
          Desde la agenda hasta la entrega del informe, cada etapa está pensada
          para darte claridad antes de tomar una decisión.
        </p>
        <div className="steps">
          {steps.map((step) => (
            <div key={step.num} className="step">
              <div className="step-num" aria-hidden="true">
                {step.num}
              </div>
              <div className="step-line" aria-hidden="true" />
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
