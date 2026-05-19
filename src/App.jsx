import { useState, useEffect, useRef } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'
import './index.css'

function App() {
  const [scrolled, setScrolled] = useState(false)
  const [email, setEmail] = useState('')
  const [enviado, setEnviado] = useState(false)
  const [countersStart, setCountersStart] = useState(false)
  const [titleText, setTitleText] = useState('')
  
  const statsRef = useRef(null)

  useEffect(() => {
    const fullText = "Automatiza las compras en la tienda escolar con tokens digitales"
    let index = 0
    const interval = setInterval(() => {
      setTitleText(fullText.slice(0, index))
      index++
      if (index > fullText.length) clearInterval(interval)
    }, 30)
    return () => clearInterval(interval)
  }, [])

  const handleSubmit = () => {
    setEnviado(true)
    console.log('Simulación: Admin notificado de nuevo contacto')
  }

  useEffect(() => {
    AOS.init({
      duration: 1200,
      once: true,
      offset: 150
    })
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !countersStart) {
          setCountersStart(true)
        }
      })
    }, { threshold: 0.5 })
    
    if (statsRef.current) observer.observe(statsRef.current)
    
    window.addEventListener('scroll', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      observer.disconnect()
    }
  }, [])

  const AnimatedNumber = ({ end, suffix = '' }) => {
    const [count, setCount] = useState(0)
    
    useEffect(() => {
      if (!countersStart) return
      
      let duration = 2000
      let steps = 60
      let stepTime = duration / steps
      let current = 0
      let increment = end / steps
      
      const timer = setInterval(() => {
        current += increment
        if (current >= end) {
          setCount(end)
          clearInterval(timer)
        } else {
          setCount(Math.floor(current))
        }
      }, stepTime)
      
      return () => clearInterval(timer)
    }, [countersStart, end])
    
    return <span>{count}{suffix}</span>
  }

  return (
    <>
      <div className="bg-animation">
        <div className="bg-shape bg-shape-1"></div>
        <div className="bg-shape bg-shape-2"></div>
        <div className="bg-shape bg-shape-3"></div>
      </div>
      {/* Navigation */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <a href="#" className="logo">
          <img src="/image.png" alt="CampusStore" style={{ height: '50px', objectFit: 'contain', backgroundColor: 'transparent' }} />
        </a>
        <ul className="nav-links">
          <li><a href="#problema">Problema</a></li>
          <li><a href="#como-funciona">Cómo Funciona</a></li>
          <li><a href="#features">Características</a></li>
          <li><a href="#roles">Roles</a></li>
          <li><a href="#benefits">Beneficios</a></li>
          <li><a href="#contact">Contacto</a></li>
        </ul>
        <a href="#contact" className="nav-cta">Empezar Ahora</a>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-badge">
            <span>🚀</span> La Nueva Forma de Comprar en la Escuela
          </div>
          <h1 className="hero-title" id="hero-title">
            {titleText.includes('tienda escolar') ? (
              <>
                {titleText.split('tienda escolar')[0]}<span>tienda escolar</span>{titleText.split('tienda escolar')[1]}
              </>
            ) : titleText}
          </h1>
          <p className="hero-description">
            CampusStore elimina las filas, el efectivo y el descontrol. 
            Una aplicación móvil que conecta estudiantes, padres y administradores 
            en un solo sistema de pagos por tokens recargables.
          </p>
          <div className="hero-buttons">
            <a href="#contact" className="btn-primary">
              Conocer Más
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="phone-mockup">
            <div className="phone-notch"></div>
            <div className="phone-screen" style={{background: 'linear-gradient(180deg, #667eea 0%, #764ba2 100%)', padding: '20px', display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative'}}>
              <img src="/image.png" alt="CampusStore" style={{ position: 'absolute', top: '40px', left: '50%', transform: 'translateX(-50%)', width: '120px', opacity: 0.6 }} />
              <div style={{background: 'white', borderRadius: '12px', padding: '15px', marginBottom: '10px', marginTop: '60px'}}>
                <div style={{fontSize: '12px', color: '#64748b'}}>Saldo Disponible</div>
                <div style={{fontSize: '24px', fontWeight: '700', color: '#1e293b'}}>$45.000</div>
              </div>
              <div style={{background: 'white', borderRadius: '12px', padding: '15px', marginBottom: '10px'}}>
                <div style={{fontSize: '12px', color: '#64748b'}}>Menú del Día</div>
                <div style={{fontSize: '14px', fontWeight: '600', color: '#1e293b'}}> Almuerzo: $12.000</div>
              </div>
              <button style={{background: '#2563eb', color: 'white', border: 'none', borderRadius: '8px', padding: '12px', fontWeight: '600', width: '100%'}}>
                Ordenar Ahora
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Problema Section */}
      <section className="problema" id="problema" data-aos="fade-left">
        <div className="section-header">
          <span className="section-tag">El Problema</span>
          <h2 className="section-title">Las tiendas escolares operan sin tecnología</h2>
          <p className="section-description">
            La mayoría de instituciones educativas colombianas enfrentan estos desafíos diarios que afectan a toda la comunidad.
          </p>
        </div>
        <div className="problema-grid">
          <div className="problema-card">
            <div className="problema-icon">⏱️</div>
            <h3>Largas Filas de Espera</h3>
            <p>Los estudiantes pierden tiempo valioso de descanso haciendo cola para comprar</p>
          </div>
          <div className="problema-card">
            <div className="problema-icon">💰</div>
            <h3>Descontrol Financiero</h3>
            <p>Manejo de efectivo sin registro, lo que genera pérdidas e inconsistencias en el inventario</p>
          </div>
          <div className="problema-card">
            <div className="problema-icon">📋</div>
            <h3>Sin Información en Tiempo Real</h3>
            <p>No hay forma de saber qué productos están disponibles antes de llegar a la tienda</p>
          </div>
          <div className="problema-card">
            <div className="problema-icon">👨‍👩‍👧</div>
            <h3>Sin Control Parental</h3>
            <p>Los padres no pueden supervisar ni limitar los gastos de alimentación de sus hijos</p>
          </div>
        </div>
      </section>

      {/* Cómo Funciona Section */}
      <section className="como-funciona" id="como-funciona" data-aos="fade-right">
        <div className="section-header">
          <span className="section-tag">Cómo Funciona</span>
          <h2 className="section-title">Un sistema simple y eficiente</h2>
          <p className="section-description">
            CampusStore conecta a los tres actores en un flujo continuo de compras digitales.
          </p>
        </div>
        <div className="pasos-grid">
          <div className="paso-card">
            <div className="paso-numero">1</div>
            <div className="paso-icon">👨‍👩‍👧</div>
            <h3>Los padres recargan</h3>
            <p>Desde la app, los padres cargan tokens mensualmente y establecen límites de gasto para sus hijos.</p>
          </div>
          <div className="paso-conector"></div>
          <div className="paso-card">
            <div className="paso-numero">2</div>
            <div className="paso-icon">👨‍🎓</div>
            <h3>El estudiante ordena</h3>
            <p>Desde su celular, visualiza el menú en tiempo real y hace su pedido sin moverse ni hacer filas.</p>
          </div>
          <div className="paso-conector"></div>
          <div className=" paso-card">
            <div className="paso-numero">3</div>
            <div className="paso-icon">🏪</div>
            <h3>La tienda prepara</h3>
            <p>La tienda recibe el pedido automáticamente, lo prepara y confirma la entrega.</p>
          </div>
          <div className="paso-conector"></div>
          <div className="paso-card">
            <div className=" paso-numero">4</div>
            <div className="paso-icon">✅</div>
            <h3>El estudiante recibe</h3>
            <p>El estudiante retira su pedido listo en minutos, sin esperar en cola.</p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats" ref={statsRef}>
        <div className="stats-grid">
          <div className="stat-item" data-aos="zoom-in" data-aos-delay="100">
            <span className="stat-number"><AnimatedNumber end={100} suffix="%" /></span>
            <span className="stat-label">Eliminación de efectivo</span>
          </div>
          <div className="stat-item" data-aos="zoom-in" data-aos-delay="200">
            <span className="stat-number"><AnimatedNumber end={3} /></span>
            <span className="stat-label">Actores beneficiados</span>
          </div>
          <div className="stat-item" data-aos="zoom-in" data-aos-delay="300">
            <span className="stat-number"><AnimatedNumber end={2} /></span>
            <span className="stat-label">Opciones de pago</span>
          </div>
          <div className="stat-item" data-aos="zoom-in" data-aos-delay="400">
            <span className="stat-number"><AnimatedNumber end={3} />+</span>
            <span className="stat-label">Problemas resueltos</span>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features" id="features" data-aos="fade-up">
        <div className="section-header">
          <span className="section-tag">Características</span>
          <h2 className="section-title">Todo lo que necesitas en una sola app</h2>
          <p className="section-description">
            Una solución integral que transforma completamente la experiencia de compra en la tienda escolar.
          </p>
        </div>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">📱</div>
            <h3 className="feature-title">Interfaz Intuitiva</h3>
            <p className="feature-description">
              Diseño fácil de usar para que estudiantes de todas las edades puedan navegar y realizar sus pedidos sin complicaciones.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⏱️</div>
            <h3 className="feature-title">Pedidos Anticipados</h3>
            <p className="feature-description">
              Los estudiantes pueden ordenar desde casa o durante clase, eliminando las largas filas en los descansos.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💳</div>
            <h3 className="feature-title">Tokens Recargables</h3>
            <p className="feature-description">
              Sistema de billetera digital donde los padres recargan mensualmente y controlan el gasto de sus hijos.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3 className="feature-title">Inventario Automático</h3>
            <p className="feature-description">
              Control en tiempo real de productos, ventas e ingresos. El administrador gestiona todo desde un panel central.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">👨‍👩‍👧</div>
            <h3 className="feature-title">Control Parental</h3>
            <p className="feature-description">
              Los padres monitorean gastos, establecen límites y reciben notificaciones del uso de tokens de sus hijos.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3 className="feature-title">Pagos Seguros</h3>
            <p className="feature-description">
              Tecnología de tokenización que protege las transacciones, eliminando el riesgo de fraude.
            </p>
          </div>
        </div>
      </section>

      {/* Roles Section */}
      <section className="roles" id="roles" data-aos="fade-up">
        <div className="section-header">
          <span className="section-tag">Usuarios</span>
          <h2 className="section-title">Tres roles, una plataforma</h2>
          <p className="section-description">
            CampusStore está diseñado para satisfacer las necesidades de cada actor del ecosistema escolar.
          </p>
        </div>
        <div className="roles-grid">
          <div className="role-card">
            <div className="role-icon">👨‍🎓</div>
            <h3 className="role-title">Estudiante</h3>
            <p className="role-description">
              La experiencia de compra más rápida y conveniente para los jóvenes.
            </p>
            <ul className="role-features">
              <li>Visualiza productos y menús en tiempo real</li>
              <li>Realiza pedidos sin hacer filas</li>
              <li>Paga con tokens instantáneamente</li>
              <li>Historial de compras siempre disponible</li>
            </ul>
          </div>
          <div className="role-card">
            <div className="role-icon">👨‍👩‍👧</div>
            <h3 className="role-title">Padres</h3>
            <p className="role-description">
              Control total sobre la alimentación y gastos de sus hijos.
            </p>
            <ul className="role-features">
              <li>Recarga tokens mensualmente en línea</li>
              <li>Controla y limita el gasto escolar</li>
              <li>Recibe notificaciones de purchases</li>
              <li>Monitorea hábitos alimenticios</li>
            </ul>
          </div>
          <div className="role-card">
            <div className="role-icon">👨‍💼</div>
            <h3 className="role-title">Administrador</h3>
            <p className="role-description">
              Gestión completa y automatizada de la tienda escolar.
            </p>
            <ul className="role-features">
              <li>Gestiona inventario en tiempo real</li>
              <li>Registra ventas automáticamente</li>
              <li>Monitorea ingresos y reportes</li>
              <li>Controla productos y precios</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="benefits" id="benefits" data-aos="fade-down">
        <div className="benefits-content">
          <div className="benefits-text">
            <span className="section-tag">Beneficios</span>
            <h2>Transformando la experiencia escolar</h2>
            <p>
              CampusStore moderniza y sistematiza el proceso de compra en la tienda escolar, 
              beneficiando a toda la comunidad educativa con tecnología accesible y adaptada.
            </p>
            <ul className="benefits-list">
              <li>
                <div className="benefit-icon">✓</div>
                <span className="benefit-text">Reducción de tiempos de espera durante los descansos</span>
              </li>
              <li>
                <div className="benefit-icon">✓</div>
                <span className="benefit-text">Control financiero automatizado con ventas e inventario en tiempo real</span>
              </li>
              <li>
                <div className="benefit-icon">✓</div>
                <span className="benefit-text">Mayor control parental sobre el gasto escolar</span>
              </li>
              <li>
                <div className="benefit-icon">✓</div>
                <span className="benefit-text">Eliminación total del manejo de efectivo</span>
              </li>
              <li>
                <div className="benefit-icon">✓</div>
                <span className="benefit-text">Contribución a la educación financiera de los estudiantes</span>
              </li>
            </ul>
          </div>
          <div className="benefits-visual">
            <div className="benefit-card">
              <h3>-80%</h3>
              <p>Tiempo en filas</p>
            </div>
            <div className="benefit-card">
              <h3>100%</h3>
              <p>Transacciones digitales</p>
            </div>
            <div className="benefit-card">
              <h3>3x</h3>
              <p>Control parental</p>
            </div>
            <div className="benefit-card">
              <h3>0%</h3>
              <p>Efectivo en transacciones</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta" id="contact" data-aos="zoom-out-up">
        <div className="cta-content">
          <h2>¿Listo para transformar la tienda escolar?</h2>
          <p>
            Únete a la revolución de las compras digitales en instituciones educativas. 
            Implementa CampusStore en tu escuela hoy.
          </p>
          
          {enviado ? (
            <div style={{ marginTop: '1.5rem', color: 'white' }}>
              <p style={{ fontSize: '1.25rem', fontWeight: '600' }}>¡Gracias! Nos contactaremos contigo pronto.</p>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setEnviado(true); }} style={{ marginTop: '1.5rem' }}>
              <input 
                type="email" 
                placeholder="Tu correo electrónico"
                required
                style={{ 
                  padding: '1rem 1.5rem', 
                  borderRadius: '8px', 
                  border: 'none',
                  fontSize: '1rem',
                  width: '280px',
                  marginRight: '0.5rem'
                }}
              />
              <button type="submit" className="btn-primary">
                Contactar
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <img src="/image.png" alt="CampusStore" style={{ height: '100px', objectFit: 'contain', backgroundColor: 'transparent' }} />
          <ul className="footer-links">
            <li><a href="#features">Características</a></li>
            <li><a href="#roles">Roles</a></li>
            <li><a href="#benefits">Beneficios</a></li>
            <li><a href="#contact">Contacto</a></li>
          </ul>
        </div>
        
        {/* Logos ISUM y Quantum */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginTop: '1rem' }}>
          <a href="https://isumdev.com" target="_blank" rel="noopener noreferrer" style={{ transition: 'all 0.3s ease' }} className="footer-logo-link">
            <img src="/isum.jpg" alt="ISUM" style={{ height: '50px', borderRadius: '8px', objectFit: 'contain', backgroundColor: 'transparent' }} className="footer-logo-img" />
          </a>
          <a href="https://isumdev.com/semillero.html" target="_blank" rel="noopener noreferrer" style={{ transition: 'all 0.3s ease' }} className="footer-logo-link">
            <img src="/quantum.jpg" alt="Quantum" style={{ height: '50px', borderRadius: '8px', objectFit: 'contain', backgroundColor: 'transparent' }} className="footer-logo-img" />
          </a>
        </div>

        <style>{`
          .footer-logo-link:hover {
            transform: scale(1.1);
            filter: brightness(1.3);
            box-shadow: 0 0 20px rgba(102, 126, 234, 0.5);
          }
          .footer-logo-img {
            transition: all 0.3s ease;
          }
          .footer-logo-link:hover .footer-logo-img {
            box-shadow: 0 0 15px rgba(102, 126, 234, 0.6);
          }
        `}</style>
        
        {/* Semillero Quantum Info */}
        <div style={{ marginTop: '2rem', padding: '1.5rem', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)' }}>
          <div style={{ fontSize: '0.875rem', color: '#94a3b8', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Proyecto del Semillero Quantum</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', textAlign: 'left' }}>
            <div>
              <div style={{ fontSize: '0.75rem', color: '#64748b', marginBottom: '0.25rem' }}>Docentes</div>
              <div style={{ color: 'white', fontSize: '0.9rem' }}>Juan Carlos Gonzalez Sanchez</div>
              <div style={{ color: 'white', fontSize: '0.9rem' }}>Esteban Ernesto Morales Castro</div>
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: '#64748b', marginBottom: '0.25rem' }}>Ponentes</div>
              <div style={{ color: 'white', fontSize: '0.9rem' }}>Deivi Andrey Rodriguez Hernández</div>
              <div style={{ color: 'white', fontSize: '0.9rem' }}>Valentina Rojas Cázares</div>
              <div style={{ color: 'white', fontSize: '0.9rem' }}>Luisa Maria Herrera Montaña</div>
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: '#64748b', marginBottom: '0.25rem' }}>Tipo de Proyecto</div>
              <div style={{ color: 'white', fontSize: '0.9rem' }}>Propuesta</div>
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: '#64748b', marginBottom: '0.25rem' }}>Programa Académico</div>
              <div style={{ color: 'white', fontSize: '0.9rem' }}>Ingeniería de Sistemas</div>
            </div>
          </div>
        </div>
        
        <div className="footer-copy">
          © 2026 CampusStore. Todos los derechos reservados. Colombia.
        </div>
      </footer>
    </>
  )
}

export default App