import { useState } from 'react'
import ComoFunciona from './components/ComoFunciona'
import CuandoUsar from './components/CuandoUsar'
import SectionVideos from './components/SectionVideos'
import './App.css'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <main className="landing">
      <section
        className="hero-propscan"
        id="inicio"
        aria-labelledby="hero-heading"
      >
        <div className="hero-propscan__media" aria-hidden="true">
          <div className="hero-propscan__bg" />
          <div className="hero-propscan__scrim" />
        </div>

        <div className="hero-propscan__content">
          <header className="site-header">
            <div className="site-header__inner">
              <a href="#inicio" className="site-header__brand">
                <img
                  src="/logo%20propertycheck.svg"
                  alt="PropertyCheck"
                  className="site-header__logo"
                  width={440}
                />
              </a>

              <button
                type="button"
                className="site-header__toggle"
                aria-expanded={menuOpen}
                aria-controls="site-nav"
                onClick={() => setMenuOpen((o) => !o)}
              >
                <span className="site-header__toggle-bars" aria-hidden="true" />
                <span className="site-header__sr-only">
                  {menuOpen ? 'Cerrar menú' : 'Abrir menú'}
                </span>
              </button>

              <nav
                id="site-nav"
                className={`site-header__nav${menuOpen ? ' is-open' : ''}`}
                aria-label="Principal"
              >
                <ul className="site-header__links">
                  <li>
                    <a href="#cuando-usar" onClick={() => setMenuOpen(false)}>
                      Cuándo usar
                    </a>
                  </li>
                  <li>
                    <a href="#como-funciona" onClick={() => setMenuOpen(false)}>
                      Cómo funciona
                    </a>
                  </li>
                  <li>
                    <a
                      href="#testimonial"
                      onClick={() => setMenuOpen(false)}
                    >
                      Testimonial
                    </a>
                  </li>
                  <li>
                    <a href="#informes" onClick={() => setMenuOpen(false)}>
                      Informes
                    </a>
                  </li>
                  <li>
                    <a href="#agendar" onClick={() => setMenuOpen(false)}>
                      Contacto
                    </a>
                  </li>
                </ul>
                <a
                  href="#agendar"
                  className="site-header__cta"
                  onClick={() => setMenuOpen(false)}
                >
                  Agendar inspección
                </a>
              </nav>
            </div>
          </header>

          <div className="hero-propscan__layout">
            <div className="hero-propscan__copy">
              <h1 id="hero-heading" className="hero-propscan__title">
                Antes de comprar, inspecciona.
                <br />
                Después puede ser tarde.
              </h1>
              <div className="hero-propscan__accent" aria-hidden="true" />
              <p className="hero-propscan__sub">
                Detectamos problemas visibles que pueden costarte millones, con
                un informe técnico claro y validado por especialistas.
              </p>
              <div
                className="hero-propscan__actions"
                id="agendar"
                aria-label="Contacto y agendamiento"
              >
                <button
                  type="button"
                  className="hero-propscan__btn hero-propscan__btn--primary"
                >
                  Agendar inspección
                </button>
                <button
                  type="button"
                  className="hero-propscan__btn hero-propscan__btn--secondary"
                >
                  Ver informe real
                </button>
              </div>
              <ul className="hero-propscan__bullets">
                <li>Inspección técnica en terreno</li>
                <li>Informe con evidencia fotográfica</li>
                <li>Validado por especialista</li>
              </ul>
            </div>

            <div className="hero-propscan__visual">
              <div className="hero-propscan__frame">
                <figure className="hero-propscan__main-photo">
                  <img
                    src="/photo-wall-texture-pattern.jpg"
                    alt="Detalle de muro: textura y patrones en superficie"
                    width={420}
                    height={240}
                  />
                </figure>
                <div className="hero-propscan__evidence-row">
                  <figure className="hero-propscan__evidence">
                    <img
                      src="/close-up-wooden-floor.jpg"
                      alt="Detalle de piso de madera en inspección"
                      width={200}
                      height={140}
                    />
                    <figcaption>Piso — detalle</figcaption>
                  </figure>
                  <figure className="hero-propscan__evidence">
                    <img
                      src="/1910.i211.045.burning%20power%20socket%20realistic.jpg"
                      alt="Riesgo eléctrico: toma con sobrecalentamiento"
                      width={200}
                      height={140}
                    />
                    <figcaption>Instalación eléctrica</figcaption>
                  </figure>
                </div>
                <div className="hero-propscan__report">
                  <div className="hero-propscan__report-head">
                    <p className="hero-propscan__report-title">
                      Informe técnico validado
                    </p>
                    <span className="hero-propscan__chip">Score técnico</span>
                  </div>
                  <p className="hero-propscan__report-desc">
                    Hallazgos claros, evidencia en fotos y firma de especialista.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CuandoUsar />

      <ComoFunciona />

      <SectionVideos />

      <section
        className="section-informe"
        id="informes"
        aria-labelledby="informe-heading"
      >
        <div className="section-informe__inner">
          <div className="section-informe__copy">
            <h2 className="section-informe__title" id="informe-heading">
              Esto no es un informe más.
              <br />
              Es una herramienta para decidir.
            </h2>
            <p className="section-informe__lead">
              Diseñado para entender rápidamente el estado visible de una
              propiedad y detectar problemas reales.
            </p>
            <ul className="section-informe__bullets">
              <li>Visual y estructurado</li>
              <li>Hallazgos claros</li>
              <li>Evidencia fotográfica</li>
              <li>Emitido por un especialista</li>
            </ul>
          </div>
          <div className="section-informe__media">
            <figure className="section-informe__figure">
              <img
                src="/Informe-tecnico.png"
                alt="Vista previa del informe técnico PropScan"
                width={680}
                height={520}
                loading="lazy"
                decoding="async"
              />
            </figure>
          </div>
        </div>
      </section>
    </main>
  )
}

export default App
