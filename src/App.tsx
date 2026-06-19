/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import MerplacLogo from './components/MerplacLogo';
import {
  Battery,
  Recycle,
  ChevronRight,
  ArrowRight,
  ShieldCheck,
  MapPin,
  Phone,
  Mail,
  Clock,
  Menu,
  X,
  Calculator,
  Scale,
  RefreshCw,
  CheckCircle,
  Sparkles,
  Info,
  Building,
  Wrench,
  FileCheck,
  AlertTriangle
} from 'lucide-react';

// Interfaces & Types
const CYCLE_STEPS = [
  {
    id: 1,
    title: 'Batería en Desuso',
    short: 'La materia prima',
    description: 'Baterías agotadas de automotores e industrias ingresan a nuestro centro de Mercedes bajo estrictos controles aduaneros y ambientales.',
    highlights: ['Clasificación por tipo', 'Acopio sobre canteros estancos', 'Neutralización previa de fugas']
  },
  {
    id: 2,
    title: 'Molienda Científica',
    short: 'Separación física de componentes',
    description: 'Se tritura la batería mecánicamente. El plástico (polipropileno) flota y se recupera; el ácido sulfúrico se neutraliza químicamente; y las pastas de plomo se concentran.',
    highlights: ['Separación por densidad', 'Neutralización de ácidos', 'Recuperación de plásticos']
  },
  {
    id: 3,
    title: 'Fusión e Inyección',
    short: 'Tratamiento térmico de purificación',
    description: 'Las pastas y rejillas de plomo se funden en horno rotativo a más de 400°C. A través de etapas de escorificación y reactivos gaseosos, eliminamos impurezas y cobre.',
    highlights: ['Horno de alta eficiencia', 'Remoción de cobre y estaño', 'Purity test por colado continuo']
  },
  {
    id: 4,
    title: 'Aleación y Colada',
    short: 'Dosificación exacta de Ca/Sb',
    description: 'En crisoles de refinación, dosificamos porcentajes minuciosos de Calcio (Ca) y Antimonio (Sb) según demanda del cliente. Se solidifica en moldes certificados.',
    highlights: ['Fórmula a medida', 'Trazabilidad por lote', 'Formato lingote rectificado']
  }
];

export default function App() {
  // Navigation states
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Interactive Cycle Step index
  const [activeCycleStep, setActiveCycleStep] = useState(1);

  // Contact Form states
  const [nombre, setNombre] = useState('');
  const [empresa, setEmpresa] = useState('');
  const [email, setEmail] = useState('');
  const [telefono, setTelefono] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [formStatus, setFormStatus] = useState<{ type: 'success' | 'error' | null; message: string }>({ type: null, message: '' });

  // Form submission handler
  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!nombre || !email || !mensaje) {
      setFormStatus({
        type: 'error',
        message: 'Por favor completá todos los campos obligatorios del formulario.'
      });
      return;
    }

    const subject = encodeURIComponent(`Consulta Técnica de ${nombre} — Merplac Web`);
    const bodyText = [
      `Nombre completo: ${nombre}`,
      empresa ? `Empresa: ${empresa}` : null,
      `Email de contacto: ${email}`,
      telefono ? `Teléfono: ${telefono}` : null,
      '',
      'Mensaje o simulación del cliente:',
      mensaje
    ].filter(Boolean).join('\n');

    const mailtoUrl = `mailto:info@merplac.com.ar?subject=${subject}&body=${encodeURIComponent(bodyText)}`;
    
    // Attempt window open fallback
    window.location.href = mailtoUrl;

    setFormStatus({
      type: 'success',
      message: 'Abriendo cliente de correo predeterminado para enviar un mensaje directo a info@merplac.com.ar...'
    });
  };

  return (
    <div className="min-h-screen bg-brand-bg text-brand-ink selection:bg-brand-lead selection:text-white relative">
      
      {/* HEADER */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-brand-bg/90 backdrop-blur-md border-b border-brand-line transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo brand custom vector matching the uploaded visual */}
          <a href="#inicio" className="flex items-center gap-1 group">
            <MerplacLogo className="h-14 sm:h-16" variant="full" />
          </a>

          {/* Desktop navigation links */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#inicio" className="text-sm font-medium text-brand-soft hover:text-brand-ink transition-colors relative py-1 hover:after:w-full after:w-0 after:h-[2px] after:bg-brand-oxide after:absolute after:bottom-0 after:left-0 after:transition-all after:duration-250">
              Inicio
            </a>
            <a href="#nosotros" className="text-sm font-medium text-brand-soft hover:text-brand-ink transition-colors relative py-1 hover:after:w-full after:w-0 after:h-[2px] after:bg-brand-oxide after:absolute after:bottom-0 after:left-0 after:transition-all after:duration-250">
              Quiénes Somos
            </a>
            <a href="#ciclo" className="text-sm font-medium text-brand-soft hover:text-brand-ink transition-colors relative py-1 hover:after:w-full after:w-0 after:h-[2px] after:bg-brand-oxide after:absolute after:bottom-0 after:left-0 after:transition-all after:duration-250">
              Economía Circular
            </a>
            <a href="#servicios" className="text-sm font-medium text-brand-soft hover:text-brand-ink transition-colors relative py-1 hover:after:w-full after:w-0 after:h-[2px] after:bg-brand-oxide after:absolute after:bottom-0 after:left-0 after:transition-all after:duration-250">
              Servicios
            </a>
          </nav>

          {/* Call to action (desktop) */}
          <div className="hidden md:block">
            <a 
              href="#contacto" 
              className="inline-flex items-center justify-center text-xs font-semibold uppercase tracking-wider text-white bg-brand-ink hover:bg-brand-lead px-5 py-3 rounded-md transition-colors duration-200 border border-transparent shadow-sm"
            >
              Contactar Planta
            </a>
          </div>

          {/* Mobile hamburger button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
            className="md:hidden p-2 rounded-md hover:bg-brand-alt transition-colors text-brand-ink focus:outline-none"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

        </div>
      </header>

      {/* MOBILE MENU DRAWER */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-20 z-40 md:hidden bg-brand-bg/95 backdrop-blur-lg border-b border-brand-line py-6 px-4 shadow-xl flex flex-col gap-4"
          >
            <a 
              href="#inicio" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg font-display font-medium text-brand-soft hover:text-brand-ink p-2 rounded-md hover:bg-brand-alt transition-all"
            >
              Inicio
            </a>
            <a 
              href="#nosotros" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg font-display font-medium text-brand-soft hover:text-brand-ink p-2 rounded-md hover:bg-brand-alt transition-all"
            >
              Quiénes Somos
            </a>
            <a 
              href="#ciclo" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg font-display font-medium text-brand-soft hover:text-brand-ink p-2 rounded-md hover:bg-brand-alt transition-all"
            >
              Economía Circular
            </a>
            <a 
              href="#servicios" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg font-display font-medium text-brand-soft hover:text-brand-ink p-2 rounded-md hover:bg-brand-alt transition-all"
            >
              Servicios
            </a>
            <a 
              href="#contacto" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-center text-sm font-semibold uppercase tracking-wider text-white bg-brand-oxide hover:bg-brand-oxide-dark py-3.5 rounded-md transition-colors shadow-sm block mt-2"
            >
              Enviar Mensaje
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="pt-20">

        {/* HERO SECTION */}
        <section id="inicio" className="py-20 md:py-32 overflow-hidden bg-gradient-to-b from-brand-bg via-brand-bg to-brand-alt relative">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-radial from-brand-lead-dark/5 to-transparent pointer-events-none" />
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Text column */}
            <div className="md:col-span-7 flex flex-col justify-center">
              <span className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-widest text-brand-lead mb-6">
                <span className="w-4 h-[2px] bg-brand-oxide" />
                Mercedes · Provincia de Buenos Aires
              </span>
              
              <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-brand-ink leading-[1.08] mb-6">
                Recuperamos el metal que otros <span className="text-brand-lead italic relative">descartan<span className="absolute left-0 bottom-1 w-full h-[6px] bg-brand-oxide/10 -z-10" /></span>.
              </h1>
              
              <p className="text-lg text-brand-soft leading-relaxed max-w-xl mb-8">
                Merplac recicla baterías industriales de plomo-ácido y produce aleaciones de plomo, calcio y antimonio con destino a los principales fabricantes mundiales de acumuladores, bajo metodologías reguladas por la OPR.
              </p>

              <div className="flex flex-wrap gap-4 mb-10">
                <a 
                  href="#contacto" 
                  className="inline-flex items-center gap-2 bg-brand-oxide hover:bg-brand-oxide-dark text-white font-semibold text-sm px-6 py-3.5 rounded-md transition-all duration-200 transform hover:-translate-y-0.5 shadow-sm"
                >
                  Solicitar Cotización
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a 
                  href="#servicios" 
                  className="inline-flex items-center gap-2 bg-transparent text-brand-ink border border-brand-line hover:border-brand-ink font-semibold text-sm px-6 py-3.5 rounded-md transition-colors"
                >
                  Nuestros Servicios
                </a>
              </div>

              {/* Composition bar typical live view */}
              <div className="max-w-md p-4 bg-white/70 border border-brand-line rounded-lg shadow-xs backdrop-blur-xs">
                <div className="flex justify-between text-xs font-mono text-brand-soft mb-2 uppercase tracking-wider font-semibold">
                  <span>Composición metalúrgica típica</span>
                  <span className="text-brand-lead">Aleación Ternaria</span>
                </div>
                
                {/* Visual Stacked bar */}
                <div className="h-3 w-full bg-brand-alt rounded-full overflow-hidden flex">
                  <div className="bg-brand-lead h-full transition-all duration-500" style={{ width: '96%' }} title="Plomo (Pb) 96%" />
                  <div className="bg-brand-oxide h-full transition-all duration-500" style={{ width: '2.5%' }} title="Antimonio (Sb) 2.5%" />
                  <div className="bg-brand-ink h-full transition-all duration-500" style={{ width: '1.5%' }} title="Calcio (Ca) 1.5%" />
                </div>

                <div className="flex gap-4 mt-3 text-xs font-mono text-brand-soft font-medium">
                  <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-brand-lead" />Plomo (Pb) 96%</span>
                  <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-brand-oxide" />Antimonio (Sb) 2.5%</span>
                  <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-brand-ink" />Calcio (Ca) 1.5%</span>
                </div>
              </div>

            </div>

            {/* Elegant Brand Card Showcase replacing selecting product */}
            <div className="md:col-span-5 flex justify-center">
              <div className="relative w-full max-w-sm">
                
                {/* Background ambient accents */}
                <div className="absolute inset-x-4 -top-4 bottom-4 bg-brand-alt border border-brand-line rounded-xl -rotate-2 transform transition-transform duration-300 pointer-events-none" />
                
                <div className="relative bg-white border border-brand-line rounded-xl p-8 shadow-xl text-center flex flex-col items-center justify-center min-h-[365px]">
                  <div className="w-24 h-24 rounded-full bg-brand-bg/80 border border-brand-line flex items-center justify-center p-2 mb-6 shadow-sm relative overflow-hidden group">
                    <div className="absolute inset-0 bg-radial from-brand-lead-dark/10 to-transparent scale-150 transition-transform duration-250 group-hover:scale-175" />
                    <MerplacLogo className="h-16 w-16" variant="icon" />
                  </div>

                  <span className="text-[10px] font-mono tracking-widest text-brand-oxide font-bold uppercase mb-2">
                    Estándar de Calidad
                  </span>
                  
                  <h3 className="font-display font-bold text-2xl text-brand-ink mb-3 tracking-tight">
                    Planta Mercedes
                  </h3>
                  
                  <p className="text-xs text-brand-soft leading-relaxed max-w-xs mb-6">
                    Comprometidos con el desarrollo sustentable y la economía circular mediante procesos certificados de recuperación metalúrgica de acumuladores.
                  </p>

                  <div className="w-full flex justify-between pt-4 border-t border-brand-line font-mono text-[10px] text-brand-soft uppercase tracking-wider font-semibold">
                    <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-brand-lead" /> Mercedes, BA</span>
                    <span className="flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5 text-brand-oxide" /> OPDS Certificado</span>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </section>

        {/* STATS STRIP SECTION */}
        <section className="bg-brand-alt py-12 border-y border-brand-line">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-none md:divide-brand-line">
              <div className="text-center md:px-6">
                <div className="font-display font-bold text-4xl lg:text-5xl text-brand-ink mb-1">
                  +20<span className="text-brand-oxide">Añ</span>
                </div>
                <p className="text-xs font-mono font-semibold uppercase tracking-wider text-brand-soft">
                  En el mercado industrial
                </p>
              </div>
              <div className="text-center md:px-6">
                <div className="font-display font-bold text-4xl lg:text-5xl text-brand-ink mb-1">
                  100%
                </div>
                <p className="text-xs font-mono font-semibold uppercase tracking-wider text-brand-soft">
                  Plomo recuperado útil
                </p>
              </div>
              <div className="text-center md:px-6">
                <div className="font-display font-bold text-4xl lg:text-5xl text-brand-ink mb-1">
                  3<span className="text-brand-lead">El</span>
                </div>
                <p className="text-xs font-mono font-semibold uppercase tracking-wider text-brand-soft">
                  Metales: Pb · Ca · Sb
                </p>
              </div>
              <div className="text-center md:px-6">
                <div className="font-display font-bold text-4xl lg:text-5xl text-brand-ink mb-1">
                  10KT<span className="text-brand-oxide">+</span>
                </div>
                <p className="text-xs font-mono font-semibold uppercase tracking-wider text-brand-soft">
                  Capacidad de procesamiento
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT SECTION ("Nosotros / Quiénes somos") */}
        <section id="nosotros" className="py-20 bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            
            <span className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-widest text-brand-lead mb-4">
              <span className="w-4 h-[2px] bg-brand-oxide" />
              Quiénes somos
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-ink tracking-tight mb-6">
              Una planta recicladora con dos décadas de trayectoria
            </h2>
            <div className="space-y-6 text-brand-soft leading-relaxed">
              <p className="text-md sm:text-lg">
                <strong>Merplac</strong> opera como planta especializada de reciclado de baterías de automotores e industriales en Mercedes, Provincia de Buenos Aires. Desarmamos, fundimos y refinamos materias primas críticas para reintegrarlas productivamente bajo economías circulares eficientes.
              </p>
              <p className="text-md sm:text-lg">
                Nuestros procesos son auditados regularmente y cuentan con certificaciones para asegurar que el plomo, metal altamente tóxico de manejo delicado, sea acondicionado técnicamente sin impacto ecológico.
              </p>
            </div>

          </div>
        </section>

        {/* ECONOMÍA CIRCULAR INTERACTIVE DIAGRAM */}
        <section id="ciclo" className="py-20 bg-brand-alt border-y border-brand-line">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-widest text-brand-lead mb-4">
                <span className="w-4 h-[2px] bg-brand-oxide" />
                Economía Circular
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-ink tracking-tight mb-4">
                El plomo no se gasta, se recupera
              </h2>
              <p className="text-brand-soft">
                Una batería al final de su vida útil no es un residuo: es la materia prima metálica indispensable con la que se manufacturarán las tecnologías de movilidad del mañana.
              </p>
            </div>

            {/* Step-by-step circular diagram with dynamic details */}
            <div className="grid md:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              
              {/* Interactive buttons left column */}
              <div className="md:col-span-5 flex flex-col justify-between gap-3">
                {CYCLE_STEPS.map((step) => (
                  <button
                    key={step.id}
                    onClick={() => setActiveCycleStep(step.id)}
                    className={`flex items-start text-left gap-4 p-4 rounded-xl border transition-all ${
                      activeCycleStep === step.id 
                        ? 'bg-white border-brand-lead shadow-md translate-x-2'
                        : 'bg-white/50 border-brand-line hover:border-brand-soft hover:bg-white'
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-mono font-bold text-sm shrink-0 ${
                      activeCycleStep === step.id 
                        ? 'bg-brand-lead text-white' 
                        : 'bg-brand-alt text-brand-soft'
                    }`}>
                      0{step.id}
                    </div>
                    <div>
                      <h4 className="font-display font-semibold text-brand-ink text-sm sm:text-base">
                        {step.title}
                      </h4>
                      <span className="text-[11px] font-mono text-brand-soft block mt-0.5 uppercase tracking-wider font-medium">
                        {step.short}
                      </span>
                    </div>
                  </button>
                ))}
              </div>

              {/* Explanatory graphic view right column */}
              <div className="md:col-span-7 bg-white border border-brand-line rounded-xl p-8 flex flex-col justify-between relative shadow-sm overflow-hidden">
                
                {/* Visual dynamic schema mapping */}
                <div>
                  <div className="flex justify-between items-center mb-6 border-b border-brand-line pb-4">
                    <span className="text-xs font-mono font-bold text-brand-oxide uppercase tracking-wider">
                      Fase Activa de Recuperación: 0{activeCycleStep}
                    </span>
                    <span className="text-xs font-mono text-brand-soft">
                      Proceso Industrial Integrado
                    </span>
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeCycleStep}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                      transition={{ duration: 0.25 }}
                    >
                      <h3 className="font-display font-bold text-2xl text-brand-ink mb-4">
                        {CYCLE_STEPS[activeCycleStep - 1].title}
                      </h3>
                      
                      <p className="text-brand-soft text-sm sm:text-md leading-relaxed mb-6">
                        {CYCLE_STEPS[activeCycleStep - 1].description}
                      </p>

                      <div className="space-y-2.5">
                        <span className="text-xs font-mono font-bold tracking-wide text-brand-ink block uppercase mb-1">
                          Puntos de Control Clave
                        </span>
                        {CYCLE_STEPS[activeCycleStep - 1].highlights.map((highlight, index) => (
                          <div key={index} className="flex items-center gap-2.5 font-mono text-xs text-brand-soft">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-oxide shrink-0" />
                            {highlight}
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Constant loop back indicator */}
                <div className="pt-6 border-t border-brand-line mt-8 flex items-center gap-3 text-brand-soft">
                  <RefreshCw className="w-5 h-5 text-brand-lead animate-spin-slow shrink-0" />
                  <span className="text-[11px] font-mono uppercase tracking-wider leading-snug">
                    La batería nueva vuelve a ser, en el futuro, batería agotada · Cierre de bucle garantizado por Merplac mercedes
                  </span>
                </div>

              </div>

            </div>

          </div>
        </section>

        {/* SERVICES SECTION */}
        <section id="servicios" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="max-w-3xl mb-16">
              <span className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-widest text-brand-lead mb-4">
                <span className="w-4 h-[2px] bg-brand-oxide" />
                Servicios autorizados
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-ink tracking-tight mb-2">
                Qué hacemos en planta
              </h2>
              <p className="text-brand-soft text-lg">
                Cubrimos el ciclo metalúrgico integral, desde la logística de captación de chatarra hasta la refinación certificada de aleaciones.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-px bg-brand-line border border-brand-line rounded-lg overflow-hidden shadow-xs">
              
              {/* Card 1 */}
              <div className="bg-white p-8 hover:bg-brand-alt/50 transition-colors duration-250 flex flex-col justify-between group">
                <div>
                  <div className="w-12 h-12 rounded-lg bg-brand-lead/10 text-brand-lead flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-200">
                    <Battery className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-brand-ink mb-3">
                    Reciclaje de Acumuladores
                  </h3>
                  <p className="text-sm text-brand-soft leading-relaxed">
                    Recepción y trituración mecánica de acumuladores de plomo-ácido en desuso, tanto de origen vehicular como estacionarios industriales.
                  </p>
                </div>
                <div className="pb-1 border-b border-transparent group-hover:border-brand-oxide w-fit transition-all duration-300 mt-6 pt-2">
                  <span className="text-xs font-mono font-bold text-brand-oxide uppercase tracking-wider">
                    Logística autorizada
                  </span>
                </div>
              </div>

              {/* Card 2 */}
              <div className="bg-white p-8 hover:bg-brand-alt/50 transition-colors duration-250 flex flex-col justify-between group">
                <div>
                  <div className="w-12 h-12 rounded-lg bg-brand-oxide/10 text-brand-oxide flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-200">
                    <Recycle className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-brand-ink mb-3">
                    Refinado Térmico
                  </h3>
                  <p className="text-sm text-brand-soft leading-relaxed">
                    Remoción de impurezas insolubles mediante tratamiento térmico catalítico en horno rotativo, logrando un plomo puro de alta densidad.
                  </p>
                </div>
                <div className="pb-1 border-b border-transparent group-hover:border-brand-oxide w-fit transition-all duration-300 mt-6 pt-2">
                  <span className="text-xs font-mono font-bold text-brand-oxide uppercase tracking-wider">
                    Hasta 99.98% pureza
                  </span>
                </div>
              </div>

              {/* Card 3 */}
              <div className="bg-white p-8 hover:bg-brand-alt/50 transition-colors duration-250 flex flex-col justify-between group">
                <div>
                  <div className="w-12 h-12 rounded-lg bg-brand-ink/10 text-brand-ink flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-200">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-brand-ink mb-3">
                    Fórmulas Ternarias Pb-Ca-Sb
                  </h3>
                  <p className="text-sm text-brand-soft leading-relaxed">
                    Preparación exacta de aleaciones adicionando antimonio endurecedor y calcio desgasificante con homogeneidad uniforme probada.
                  </p>
                </div>
                <div className="pb-1 border-b border-transparent group-hover:border-brand-oxide w-fit transition-all duration-300 mt-6 pt-2">
                  <span className="text-xs font-mono font-bold text-brand-oxide uppercase tracking-wider">
                    Espectrometría directa
                  </span>
                </div>
              </div>

              {/* Card 4 */}
              <div className="bg-white p-8 hover:bg-brand-alt/50 transition-colors duration-250 flex flex-col justify-between group">
                <div>
                  <div className="w-12 h-12 rounded-lg bg-red-100 text-brand-oxide flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-200">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-brand-ink mb-3">
                    Gestión Segura de Ácidos
                  </h3>
                  <p className="text-sm text-brand-soft leading-relaxed">
                    Neutralización del ácido sulfúrico diluido en efluente acuoso con base de cal hidratada para neutralizar la sal sulfatada antes de su disposición.
                  </p>
                </div>
                <div className="pb-1 border-b border-transparent group-hover:border-brand-oxide w-fit transition-all duration-300 mt-6 pt-2">
                  <span className="text-xs font-mono font-bold text-brand-oxide uppercase tracking-wider">
                    Impacto cero
                  </span>
                </div>
              </div>

              {/* Card 5 */}
              <div className="bg-white p-8 hover:bg-brand-alt/50 transition-colors duration-250 flex flex-col justify-between group">
                <div>
                  <div className="w-12 h-12 rounded-lg bg-brand-lead/10 text-brand-lead flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-200">
                    <Building className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-brand-ink mb-3">
                    Distribución de Lingotes
                  </h3>
                  <p className="text-sm text-brand-soft leading-relaxed">
                    Despacho nacional en camiones cerrados y paletizados con certificado de estibado seguro y trazabilidad de control químico por lote.
                  </p>
                </div>
                <div className="pb-1 border-b border-transparent group-hover:border-brand-oxide w-fit transition-all duration-300 mt-6 pt-2">
                  <span className="text-xs font-mono font-bold text-brand-oxide uppercase tracking-wider">
                    Despacho B2B certificado
                  </span>
                </div>
              </div>

              {/* Card 6 */}
              <div className="bg-white p-8 hover:bg-brand-alt/50 transition-colors duration-250 flex flex-col justify-between group">
                <div>
                  <div className="w-12 h-12 rounded-lg bg-brand-alt text-brand-soft flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-200">
                    <FileCheck className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-brand-ink mb-3">
                    Ensayos Espectrográficos
                  </h3>
                  <p className="text-sm text-brand-soft leading-relaxed">
                    Disponemos de laboratorio interno de análisis óptico por emisión de plasma para registrar y emitir planillas de pureza exactas a cada comprador.
                  </p>
                </div>
                <div className="pb-1 border-b border-transparent group-hover:border-brand-oxide w-fit transition-all duration-300 mt-6 pt-2">
                  <span className="text-xs font-mono font-bold text-brand-oxide uppercase tracking-wider">
                    Trazabilidad loteada
                  </span>
                </div>
              </div>

            </div>

          </div>
        </section>



        {/* WORK PROCESS STEP STRIP BACKGROUND ON INK */}
        <section className="bg-brand-ink text-white py-20 relative overflow-hidden">
          <div className="absolute inset-0 bg-radial from-brand-oxide/10 to-transparent opacity-40 pointer-events-none" />
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="max-w-3xl mb-16">
              <span className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-widest text-[#8FA8DA] mb-4">
                <span className="w-4 h-[2px] bg-brand-oxide" />
                Cómo trabajamos
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight mb-2">
                De la batería usada al lingote
              </h2>
              <p className="text-[#A9ACB0]">
                Cuatro etapas estrictamente secuenciales que combinan ingeniería térmica y gestión ecológica regulada.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 relative z-10">
              
              <div className="relative group">
                <div className="font-mono text-6xl text-brand-oxide opacity-20 font-extrabold mb-4 group-hover:opacity-40 transition-opacity duration-300">01</div>
                <h4 className="font-display font-bold text-lg text-white mb-2">Recepción &amp; Aduana</h4>
                <p className="text-xs text-[#A9ACB0] leading-relaxed">
                  Ingreso con pesaje fiscal y clasificación visual por marcas. Detección automática de grietas con desgasificado ambiental.
                </p>
              </div>

              <div className="relative group">
                <div className="font-mono text-6xl text-brand-oxide opacity-20 font-extrabold mb-4 group-hover:opacity-40 transition-opacity duration-300">02</div>
                <h4 className="font-display font-bold text-lg text-white mb-2">Molienda &amp; Flotado</h4>
                <p className="text-xs text-[#A9ACB0] leading-relaxed">
                  Trituración estanca. El plástico flota en hidrociclones para separarse del barro sulfatado de plomo que rinde el horno.
                </p>
              </div>

              <div className="relative group">
                <div className="font-mono text-6xl text-brand-oxide opacity-20 font-extrabold mb-4 group-hover:opacity-40 transition-opacity duration-300">03</div>
                <h4 className="font-display font-bold text-lg text-white mb-2">Fusión &amp; Pureza</h4>
                <p className="text-xs text-[#A9ACB0] leading-relaxed">
                  Horneado a más de 450°C. Inyección de refinantes para eliminar el cobre residual, logrando bloques de plomo virgen de alta densidad.
                </p>
              </div>

              <div className="relative group">
                <div className="font-mono text-6xl text-brand-oxide opacity-20 font-extrabold mb-4 group-hover:opacity-40 transition-opacity duration-300">04</div>
                <h4 className="font-display font-bold text-lg text-white mb-2">Colada &amp; Despacho</h4>
                <p className="text-xs text-[#A9ACB0] leading-relaxed">
                  Colado en rieleras de enfriamiento progresivo que evitan burbujas de vacío internas. Lingotes terminados de 25kg estrobados.
                </p>
              </div>

            </div>

          </div>
        </section>

        {/* SECCION CONTACTO / COTIZACION */}
        <section id="contacto" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left side text information */}
            <div className="md:col-span-5">
              <span className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-widest text-brand-lead mb-4">
                <span className="w-4 h-[2px] bg-brand-oxide" />
                Vías de atención B2B
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-ink tracking-tight mb-8">
                Iniciemos un contacto técnico
              </h2>

              <div className="space-y-6">
                
                <div className="flex gap-4 items-start p-4 hover:bg-brand-bg rounded-lg transition-colors border-l-2 border-brand-lead">
                  <Phone className="w-5 h-5 text-brand-lead shrink-0 mt-0.5" />
                  <div>
                    <span className="font-mono text-[10px] font-bold text-brand-soft uppercase block tracking-wider mb-0.5">TELÉFONO DE PLANTA</span>
                    <a href="tel:+542324544381" className="font-semibold text-brand-ink text-base hover:text-brand-lead transition-colors">
                      +54 (2324) 54-4381
                    </a>
                  </div>
                </div>

                <div className="flex gap-4 items-start p-4 hover:bg-brand-bg rounded-lg transition-colors border-l-2 border-brand-oxide">
                  <Mail className="w-5 h-5 text-brand-oxide shrink-0 mt-0.5" />
                  <div>
                    <span className="font-mono text-[10px] font-bold text-brand-soft uppercase block tracking-wider mb-0.5">CORREO CORPORATIVO</span>
                    <a href="mailto:info@merplac.com.ar" className="font-semibold text-brand-ink text-base hover:text-brand-lead transition-colors">
                      info@merplac.com.ar
                    </a>
                  </div>
                </div>

                <div className="flex gap-4 items-start p-4 hover:bg-brand-bg rounded-lg transition-colors border-l-2 border-brand-ink">
                  <MapPin className="w-5 h-5 text-brand-ink shrink-0 mt-0.5" />
                  <div>
                    <span className="font-mono text-[10px] font-bold text-brand-soft uppercase block tracking-wider mb-0.5">UBICACIÓN</span>
                    <span className="font-semibold text-brand-ink text-base">
                      Mercedes, Provincia de Buenos Aires, Argentina
                    </span>
                  </div>
                </div>

              </div>

              {/* Working hours box */}
              <div className="mt-8 p-6 bg-brand-alt border border-brand-line rounded-lg">
                <h4 className="font-mono text-xs font-bold text-brand-ink uppercase tracking-wide mb-3 flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-brand-lead" />
                  Horario de Funcionamiento
                </h4>
                <div className="space-y-2 text-sm text-brand-soft font-medium">
                  <div className="flex justify-between">
                    <span>Lunes a Viernes</span>
                    <span className="text-brand-ink font-semibold">09:00 – 18:00</span>
                  </div>
                  <div className="flex justify-between border-t border-brand-line/55 pt-2">
                    <span>Sábados (Guardia)</span>
                    <span className="text-brand-ink font-semibold">09:00 – 13:00</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Right side form */}
            <div className="md:col-span-7 bg-brand-bg border border-brand-line rounded-xl p-6 sm:p-8 shadow-xs">
              
              <form onSubmit={handleContactSubmit} className="space-y-5">
                
                {/* Visual title form */}
                <div className="pb-4 border-b border-brand-line mb-3">
                  <h3 className="font-display font-bold text-lg text-brand-ink">
                    Formulario de Requerimiento Técnico
                  </h3>
                  <p className="text-xs text-brand-soft mt-1">
                    Completá el pliego a continuación. La simulación de pesos o aleaciones configurada arriba se añade de forma automatizada al texto final si presionaste "Aplicar".
                  </p>
                </div>

                {/* Grid Inputs rows */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="nombre" className="text-xs font-sans font-bold text-brand-ink block mb-1.5">
                      Nombre completo *
                    </label>
                    <input 
                      type="text" 
                      id="nombre"
                      value={nombre}
                      onChange={(e) => setNombre(e.target.value)}
                      required 
                      className="w-full bg-white border border-brand-line rounded-md p-3 text-sm text-brand-ink focus:outline-none focus:border-brand-lead duration-200"
                      placeholder="Ej: Ing. Martín Rodríguez"
                    />
                  </div>
                  <div>
                    <label htmlFor="empresa" className="text-xs font-sans font-bold text-brand-ink block mb-1.5">
                      Empresa / Institución
                    </label>
                    <input 
                      type="text" 
                      id="empresa"
                      value={empresa}
                      onChange={(e) => setEmpresa(e.target.value)}
                      className="w-full bg-white border border-brand-line rounded-md p-3 text-sm text-brand-ink focus:outline-none focus:border-brand-lead duration-200"
                      placeholder="Ej: Acumuladores del Norte S.A."
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="email" className="text-xs font-sans font-bold text-brand-ink block mb-1.5">
                      Email de contacto *
                    </label>
                    <input 
                      type="email" 
                      id="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full bg-white border border-brand-line rounded-md p-3 text-sm text-brand-ink focus:outline-none focus:border-brand-lead duration-200"
                      placeholder="ejemplo@empresa.com.ar"
                    />
                  </div>
                  <div>
                    <label htmlFor="telefono" className="text-xs font-sans font-bold text-brand-ink block mb-1.5">
                      Teléfono móvil / Planta
                    </label>
                    <input 
                      type="tel" 
                      id="telefono"
                      value={telefono}
                      onChange={(e) => setTelefono(e.target.value)}
                      className="w-full bg-white border border-brand-line rounded-md p-3 text-sm text-brand-ink focus:outline-none focus:border-brand-lead duration-200"
                      placeholder="+54 11 4455-9999"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="mensaje" className="text-xs font-sans font-bold text-brand-ink block mb-1.5">
                    Especificación de pliego o consulta *
                  </label>
                  <textarea 
                    id="mensaje"
                    value={mensaje}
                    onChange={(e) => setMensaje(e.target.value)}
                    required
                    rows={4}
                    className="w-full bg-white border border-brand-line rounded-md p-3 text-sm text-brand-ink focus:outline-none focus:border-brand-lead duration-200 resize-y"
                    placeholder="Contanos qué necesitás: volumen total estimado, frecuencia de entrega, cotización especial de lingote..."
                  />
                </div>

                {/* Success or Error alert message */}
                {formStatus.type && (
                  <div className={`p-4 rounded-md text-xs font-medium flex items-start gap-2.5 ${
                    formStatus.type === 'success' 
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' 
                      : 'bg-rose-50 text-rose-800 border border-rose-200'
                  }`}>
                    {formStatus.type === 'success' ? (
                      <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                    ) : (
                      <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0" />
                    )}
                    <span>{formStatus.message}</span>
                  </div>
                )}

                <button 
                  type="submit" 
                  className="w-full bg-brand-ink hover:bg-brand-lead text-white font-semibold text-sm py-3.5 rounded-md transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer border border-transparent shadow-xs"
                >
                  <Mail className="w-4 h-4" />
                  Enviar Requerimiento por Correo
                </button>

                <p className="text-[11px] font-mono text-brand-soft text-center leading-relaxed mt-2 uppercase">
                  Al enviar este pliego se abrirá tu cliente de correo externo con los datos cargados para certificar el envío directo a info@merplac.com.ar.
                </p>

              </form>

            </div>

          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="bg-brand-ink text-[#A9ACB0] pt-16 pb-8 border-t border-[#333538] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid md:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-[#333538]">
            
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center">
                <MerplacLogo className="h-14 sm:h-16 -ml-3" variant="white" />
              </div>
              <p className="text-xs text-[#8FA8DA] leading-relaxed max-w-sm">
                Planta metalúrgica de reciclado y trituración de acumuladores en Mercedes, Buenos Aires. Provisión calificada de lingotes de base plomo, antimonio y calcio para el mercado latinoamericano.
              </p>
            </div>

            <div className="md:col-span-3">
              <h5 className="font-mono text-[11px] text-[#75787C] uppercase tracking-wider font-bold mb-4">
                Navegación Interna
              </h5>
              <div className="space-y-2.5 text-xs font-medium">
                <a href="#inicio" className="text-[#C7C9CC] hover:text-white block transition-colors">Inicio</a>
                <a href="#nosotros" className="text-[#C7C9CC] hover:text-white block transition-colors">Quiénes Somos</a>
                <a href="#ciclo" className="text-[#C7C9CC] hover:text-white block transition-colors">Economía Circular</a>
                <a href="#servicios" className="text-[#C7C9CC] hover:text-white block transition-colors">Servicios</a>
                <a href="#calculadora" className="text-[#C7C9CC] hover:text-white block transition-colors">Calculadora Técnica</a>
              </div>
            </div>

            <div className="md:col-span-4">
              <h5 className="font-mono text-[11px] text-[#75787C] uppercase tracking-wider font-bold mb-4">
                Ubicación &amp; Contacto
              </h5>
              <div className="space-y-2.5 text-xs font-mono">
                <span className="block text-[#C7C9CC]">Mercedes, Provincia de Buenos Aires, Argentina</span>
                <a href="tel:+542324544381" className="block text-[#C7C9CC] hover:text-white transition-colors">
                  Tel: +54 (2324) 54-4381
                </a>
                <a href="mailto:info@merplac.com.ar" className="block text-[#C7C9CC] hover:text-white transition-colors">
                  Email: info@merplac.com.ar
                </a>
              </div>
            </div>

          </div>

          <div className="pt-6 flex flex-wrap gap-4 justify-between items-center text-xs text-[#75787C]">
            <span>© 2026 Merplac. Todos los derechos reservados.</span>
            <div className="flex gap-4 font-mono text-[11.5px]">
              <span>Planta Mercedes · Pb · Ca · Sb</span>
              <a href="#inicio" className="hover:text-white transition-colors">▲ Subir</a>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
