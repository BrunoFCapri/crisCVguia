import { useEffect, useRef, useState } from 'react'
import InfinityCube from './InfinityCube'
import RadarChart from './RadarChart'
import './App.css'
import photoshopIcon from './assets/photoshop.svg'
import illustratorIcon from './assets/illustrator.svg'
import indesignIcon from './assets/indesign.svg'
import afterEffectsIcon from './assets/after-effects.svg'
import figmaIcon from './assets/figma.svg'
import lightroomIcon from './assets/lightroom.svg'
import canvaIcon from './assets/canva.svg'
import wordIcon from './assets/word.svg'
import excelIcon from './assets/excel.svg'

const particleSpecs = [
  { id: 'particle-1', left: 4, top: 10, size: 13, glow: '2.8s', opacity: 0.44 },
  { id: 'particle-2', left: 89, top: 12, size: 16, glow: '3s', opacity: 0.5 },
  { id: 'particle-3', left: 15, top: 36, size: 11, glow: '2.4s', opacity: 0.43 },
  { id: 'particle-4', left: 84, top: 34, size: 14, glow: '3.2s', opacity: 0.48 },
  { id: 'particle-5', left: 9, top: 64, size: 12, glow: '2.6s', opacity: 0.46 },
  { id: 'particle-6', left: 71, top: 70, size: 10, glow: '2.9s', opacity: 0.42 },
  { id: 'particle-7', left: 44, top: 22, size: 8, glow: '2.3s', opacity: 0.4 },
  { id: 'particle-8', left: 56, top: 86, size: 10, glow: '3s', opacity: 0.43 },
  { id: 'particle-9', left: 28, top: 80, size: 9, glow: '2.7s', opacity: 0.41 }
]

function App() {
  const skills = [
    { name: 'Puntual', level: 100 },
    { name: 'Organizado', level: 71 },
    { name: 'Adaptabilidad', level: 75 },
    { name: 'Honesto', level: 90 },
    { name: 'Trabajo en equipo', level: 78 }
  ]

  const tools = [
    { name: 'Photoshop', icon: photoshopIcon, level: 60 },
    { name: 'Illustrator', icon: illustratorIcon, level: 91 },
    { name: 'InDesign', icon: indesignIcon, level: 50 },
    { name: 'After Effects', icon: afterEffectsIcon, level: 60 },
    { name: 'Figma', icon: figmaIcon, level: 90 },
    { name: 'Lightroom', icon: lightroomIcon, level: 45 },
    { name: 'Canva', icon: canvaIcon, level: 87 },
    { name: 'Word', icon: wordIcon, level: 82 },
    { name: 'Excel', icon: excelIcon, level: 73 }
  ]

  const projects = [
    {
      title: 'Proyecto V-Nych',
      description:
        'Pagina web y otros componentes en proceso (UI y UX designer: BrunoFCapri).'
    }
  ]

  const personalData = [
    'Nombre: Cristhian Stefano Macahuachi Rojas',
    'Edad: 21 anos',
    'Direccion: JR. Francisco Bolognesi 109'
  ]

  const hobbies = [
    'Dibujar: Diseno de personajes y objetos',
    'Capoeira: Pasatiempo deportivo'
  ]

  const cvSections = {
    experiencia: [
      '$ empresa: Vodafone - CallCenter',
      '$ puesto: Atencion al cliente'
    ],
    educacion: [
      '$ instituto: ICPNA - Lima, Peru',
      '$ carrera: Ingles - Basico, (2019 - 2021)',
      ' ',
      '$ instituto: Cibertec - Lima, Peru',
      '$ carrera: Diseno Grafico (2024 - Actual)'
    ]
  }

  const [activeSection, setActiveSection] = useState('experiencia')
  const [typingRun, setTypingRun] = useState(0)
  const particleRefs = useRef([])
  const cardRef = useRef(null)
  const animationFrameRef = useRef(0)
  const pointerStateRef = useRef({ active: false, hoveredIndex: -1, x: 0, y: 0 })
  const particleStateRef = useRef(
    particleSpecs.map((particle, index) => ({
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      rotation: index * 14,
      opacity: particle.opacity
    })),
  )

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const motionFactor = prefersReducedMotion.matches ? 0.35 : 1

    const animateParticles = () => {
      const container = cardRef.current

      if (!container) {
        animationFrameRef.current = window.requestAnimationFrame(animateParticles)
        return
      }

      const rect = container.getBoundingClientRect()
      const pointerState = pointerStateRef.current
      const elapsed = performance.now() * 0.001

      particleSpecs.forEach((particle, index) => {
        const particleNode = particleRefs.current[index]
        const particleState = particleStateRef.current[index]

        if (!particleNode || !particleState) {
          return
        }

        const baseX = (particle.left / 100) * rect.width
        const baseY = (particle.top / 100) * rect.height
        const driftX =
          (Math.cos(elapsed * 0.7 + index * 1.4) * 12 + Math.sin(elapsed * 1.2 + index) * 5) *
          motionFactor
        const driftY =
          (Math.sin(elapsed * 0.8 + index * 1.1) * 10 + Math.cos(elapsed * 1.05 + index * 0.6) * 4) *
          motionFactor
        const targetX = pointerState.active
          ? pointerState.x - baseX + Math.cos(index * 1.2 + elapsed * 2.2) * 18 * motionFactor
          : driftX
        const targetY = pointerState.active
          ? pointerState.y - baseY + Math.sin(index * 1.2 + elapsed * 2.2) * 18 * motionFactor
          : driftY
        const stiffness = pointerState.active ? 0.14 * motionFactor : 0.05 * motionFactor
        const damping = pointerState.active ? 0.74 : 0.87

        particleState.vx += (targetX - particleState.x) * stiffness
        particleState.vy += (targetY - particleState.y) * stiffness
        particleState.vx *= damping
        particleState.vy *= damping
        particleState.x += particleState.vx
        particleState.y += particleState.vy
        particleState.rotation += particleState.vx * 0.22 + particleState.vy * 0.18

        const travelDistance = Math.hypot(particleState.x, particleState.y)
        const dynamicScale = 1 + Math.min(0.24, travelDistance / 2400)
        const hoverScale = pointerState.active && pointerState.hoveredIndex === index ? 1.45 : 1
        const dynamicOpacity = pointerState.active
          ? Math.min(0.96, particle.opacity + 0.3)
          : particle.opacity

        particleNode.style.transform = `translate3d(${particleState.x}px, ${particleState.y}px, 0) rotate(${particleState.rotation}deg) scale(${dynamicScale * hoverScale})`
        particleNode.style.opacity = `${dynamicOpacity}`
      })

      animationFrameRef.current = window.requestAnimationFrame(animateParticles)
    }

    animationFrameRef.current = window.requestAnimationFrame(animateParticles)

    return () => {
      window.cancelAnimationFrame(animationFrameRef.current)
    }
  }, [])

  const setParticleRef = (index) => (node) => {
    particleRefs.current[index] = node
  }

  const updatePointerTarget = (event, index = -1) => {
    const container = cardRef.current

    if (!container) {
      return
    }

    const rect = container.getBoundingClientRect()
    pointerStateRef.current = {
      active: true,
      hoveredIndex: index,
      x: event.clientX - rect.left,
      y: event.clientY - rect.top
    }
  }

  const releasePointerTarget = () => {
    pointerStateRef.current = {
      active: false,
      hoveredIndex: -1,
      x: 0,
      y: 0
    }
  }

  const handleSectionChange = (section) => {
    if (section === activeSection) {
      return
    }

    setActiveSection(section)
    setTypingRun((current) => current + 1)
  }

  return (
    <main className="page">
      <article className="cv-card intro-sequence" ref={cardRef}>
        <div className="neon-particles" aria-hidden="true">
          {particleSpecs.map((particle, index) => (
            <span
              key={particle.id}
              ref={setParticleRef(index)}
              onPointerEnter={(event) => updatePointerTarget(event, index)}
              onPointerMove={(event) => updatePointerTarget(event, index)}
              onPointerLeave={releasePointerTarget}
              style={{
                left: `${particle.left}%`,
                top: `${particle.top}%`,
                width: `${particle.size}px`,
                height: `${particle.size}px`,
                animationDuration: particle.glow,
                opacity: particle.opacity
              }}
            />
          ))}
        </div>
        <div className="glitch-overlay" aria-hidden="true" />

        <header className="hero reveal-block reveal-1">
          <div className="infinity-cube-wrap" aria-hidden="true">
            <InfinityCube />
          </div>

          <p className="eyebrow type-item">Graphic Designer</p>
          <h1 className="brand-title type-item">CRISTHIAN</h1>
          <p className="subtitle type-item">Direccion visual • Branding • Contenido digital</p>

          <nav className="cv-tabs" aria-label="Secciones del CV">
            <button
              type="button"
              className={activeSection === 'experiencia' ? 'is-active' : ''}
              onClick={() => handleSectionChange('experiencia')}
            >
              Experiencia
            </button>
            <button
              type="button"
              className={activeSection === 'educacion' ? 'is-active' : ''}
              onClick={() => handleSectionChange('educacion')}
            >
              Educacion
            </button>
            <button type="button" onClick={() => {
              const element = document.getElementById('proyectos');
              if (element) {
                const offset = element.getBoundingClientRect().top + window.scrollY - 100;
                window.scrollTo({ top: offset, behavior: 'smooth' });
              }
            }}>
              Proyectos
            </button>
            <button type="button" onClick={() => {
              const element = document.getElementById('contacto');
              if (element) {
                const offset = element.getBoundingClientRect().top + window.scrollY - 100;
                window.scrollTo({ top: offset, behavior: 'smooth' });
              }
            }}>
              Contacto
            </button>
          </nav>
        </header>

        <section className="grid extra-grid reveal-block reveal-2">
          <div className="panel info-panel">
            <h2 className="type-item">Datos personales</h2>
            <ul className="info-list">
              {personalData.map((item) => (
                <li key={item} className="type-item">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="panel info-panel">
            <h2 className="type-item">Aficiones</h2>
            <ul className="info-list">
              {hobbies.map((item) => (
                <li key={item} className="type-item">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="grid top-grid reveal-block reveal-3">
          <div className="panel about">
            <h2 className="type-item">Perfil laboral</h2>
            <p className="type-item">
              Disenador grafico enfocado en crear identidades modernas y piezas de alto
              impacto. Transformo ideas en conceptos visuales claros para marcas,
              artistas y emprendimientos.
            </p>
          </div>

          <div className="panel stats">
            <h2 className="type-item">{activeSection === 'experiencia' ? 'Experiencia' : 'Educacion'}</h2>
            <div className="code-window" role="status" aria-live="polite">
              {cvSections[activeSection].map((line, index) => (
                <div
                  key={`${activeSection}-${typingRun}-${index}`}
                  className="typewriter-effect code-line"
                  style={{ '--line-delay': `${index * 0.34}s`, '--characters': line.length }}
                >
                  <div className="text">{line}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="grid middle-grid reveal-block reveal-4">
          <div className="panel">
            <h2 className="type-item">Soft skills</h2>
            <div className="radar-chart-wrapper">
              <RadarChart skills={skills} size={300} />
            </div>
          </div>

          <div className="panel">
            <h2 className="type-item">Software</h2>
            <div className="tool-grid">
              {tools.map((tool) => (
                <div key={tool.name} className="tool-item">
                  <img src={tool.icon} alt={tool.name} title={tool.name} className="tool-icon" />
                  <div className="tool-level-bar">
                    <div className="tool-level-fill" style={{ width: `${tool.level}%` }}></div>
                  </div>
                  <span className="tool-level-text">{tool.level}%</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="proyectos" className="panel projects reveal-block reveal-5">
          <h2 className="type-item">Proyectos destacados</h2>
          <div className="project-grid">
            {projects.map((project) => (
              <article
                key={project.title}
                className="project-card"
                onPointerEnter={updatePointerTarget}
                onPointerMove={updatePointerTarget}
                onPointerLeave={releasePointerTarget}
              >
                <h3 className="type-item">{project.title}</h3>
                <p className="type-item">{project.description}</p>
              </article>
            ))}
          </div>
        </section>

        <footer id="contacto" className="panel contact reveal-block reveal-6">
          <h2 className="type-item">Contacto</h2>
          <div className="contact-links">
            <a href="mailto:cristhian241004maca@gmail.com" className="type-item">
              cristhian241004maca@gmail.com
            </a>
            <a href="tel:+51959876394" className="type-item">+51 959876394</a>
          </div>
        </footer>
      </article>

      <p className="footnote reveal-block reveal-7 type-item">
        Tip: cambia los textos y enlaces para personalizar el CV antes de publicarlo en
        Vercel.
      </p>
    </main>
  )
}

export default App
