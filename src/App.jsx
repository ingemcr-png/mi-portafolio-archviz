import React, { useState } from 'react';
import {
  HardHat,
  Mail,
  Phone,
  MapPin,
  Camera,
  Box,
  Layout,
  Trees,
  Building2,
  Factory,
  Compass,
  Menu,
  X,
  Linkedin,
  Instagram,
  Download,
  ChevronRight,
  ChevronLeft,
  Activity,
  Settings,
  MonitorPlay,
  Layers,
  Sun,
  Sofa,
  Utensils,
  Palmtree,
  Users,
  Video,
  MessageCircle,
} from 'lucide-react';

// ==========================================
// COMPONENTE: Galería Inteligente
// ==========================================
const ProjectGallery = ({ images, altText }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!images || images.length === 0) return null;

  const nextImg = () => setCurrentIndex((prev) => (prev + 1) % images.length);
  const prevImg = () =>
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);

  return (
    <div className="flex-1 w-full aspect-[4/3] rounded-[2rem] overflow-hidden relative group shadow-2xl shadow-slate-200/50 bg-slate-100">
      <img
        src={images[currentIndex]}
        alt={altText}
        className="w-full h-full object-cover transition-opacity duration-300"
        key={currentIndex}
      />

      {images.length > 1 && (
        <>
          <div className="absolute inset-0 flex items-center justify-between px-6 opacity-0 group-hover:opacity-100 transition-opacity z-20">
            <button
              onClick={prevImg}
              className="p-3 bg-white/90 rounded-full text-slate-900 hover:bg-[#2563eb] hover:text-white transition-all shadow-md"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={nextImg}
              className="p-3 bg-white/90 rounded-full text-slate-900 hover:bg-[#2563eb] hover:text-white transition-all shadow-md"
            >
              <ChevronRight size={20} />
            </button>
          </div>
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`h-2 rounded-full transition-all ${
                  currentIndex === i
                    ? 'bg-[#2563eb] w-6'
                    : 'bg-white/60 w-2 hover:bg-white'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // ==========================================
  // ENLACES DE REDES Y CONTACTO
  // ==========================================
  const links = {
    instagram:
      'https://www.instagram.com/el_rendetista_civil?igsh=YzV2b3F4OHNwY3l5',
    linkedin:
      'https://www.linkedin.com/in/edward-castillo-1112a45b?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    whatsapp: 'https://wa.me/584241207341',
    cv: 'https://drive.google.com/file/d/15GNA4zDlQDHzzViD6pnHCDZHXpArEqxB/view?usp=sharing',
  };

  // ==========================================
  // ENLACES DE IMÁGENES Y VIDEO
  // ==========================================
  const projectImages = {
    hero: 'https://i.postimg.cc/NFp300NJ/modern-house-luminescent-pool-n926oqb3p0b1kpwn.jpg',
    video:
      'https://www.dropbox.com/scl/fi/dcj5vxn3jpf71v0fkz31n/VIDEO_COCINA.mp4?rlkey=s6d0da3vwndhvj48ohvuyh4z7&raw=1',

    exteriores: [
      'https://i.postimg.cc/FR6189vV/EXTERIOR1.jpg',
      'https://i.postimg.cc/mDnhJb4X/EXTERIOR2.jpg',
      'https://i.postimg.cc/9z50XJrC/EXTERIOR3.png',
      'https://i.postimg.cc/NLqFGp5Y/EXTERIOR4.png',
    ],
    interiores: [
      'https://i.postimg.cc/4xSfy5LK/INTERIORES1.jpg',
      'https://i.postimg.cc/fRrzyK2V/INTERIORES2.jpg',
      'https://i.postimg.cc/xdN0zzhN/INTERIORES3.png',
      'https://i.postimg.cc/Jz2r0q6k/INTERIORES4.png',
    ],
    cocinas: [
      'https://i.postimg.cc/zfQFx9dz/COCINA1.jpg',
      'https://i.postimg.cc/0N40VLt8/COCINA2.jpg',
      'https://i.postimg.cc/XvPksT2n/COCINA3.jpg',
      'https://i.postimg.cc/mrnym0dR/COCINA4.jpg',
      'https://i.postimg.cc/wvscZ0Pd/SALA1.png',
      'https://i.postimg.cc/63GLgYSs/SALA2.jpg',
    ],
    turistico: [
      'https://i.postimg.cc/8cZ5HVH6/TURISTICO1.jpg',
      'https://i.postimg.cc/3NtRBHBG/TURISTICO2.jpg',
      'https://i.postimg.cc/vT0Bzdz9/TURISTICO3.jpg',
      'https://i.postimg.cc/hv2jrqrT/TURISTICO4.jpg',
      'https://i.postimg.cc/kGT4cdcF/TURISTICO5.jpg',
      'https://i.postimg.cc/prsTZtZB/TURISTICO7.jpg',
    ],
    urbanismo: [
      'https://i.postimg.cc/tJcbJRk5/MATALINDA1.jpg',
      'https://i.postimg.cc/4y0Gy4Pv/MATALINDA2.jpg',
      'https://i.postimg.cc/prSvrVCY/MATALINDA3.jpg',
      'https://i.postimg.cc/yxGKx6jm/MATALINDA4.jpg',
      'https://i.postimg.cc/rsHTsyjh/MATALINDA5.jpg',
      'https://i.postimg.cc/zvQNvD72/MATALINDA6.jpg',
      'https://i.postimg.cc/0j4vj5nW/MATALINDA7.jpg',
      'https://i.postimg.cc/x8ZQ8j5B/MATALINDA8.jpg',
      'https://i.postimg.cc/0j4vj5Z1/MATALINDA9.jpg',
    ],
    industrial: [
      'https://i.postimg.cc/HxPR4ZMc/PLANTA1.jpg',
      'https://i.postimg.cc/fW1TM5PR/PLANTA10.jpg',
      'https://i.postimg.cc/XJDmcH5B/PLANTA2.jpg',
      'https://i.postimg.cc/Sst37T9n/PLANTA3.jpg',
      'https://i.postimg.cc/sX0q96WZ/PLANTA4.jpg',
      'https://i.postimg.cc/WzFK9Gm6/PLANTA5.jpg',
      'https://i.postimg.cc/qqhYmscj/PLANTA6.jpg',
      'https://i.postimg.cc/HnqNFrBT/PLANTA7.jpg',
      'https://i.postimg.cc/nrj5d4KK/PLANTA8.jpg',
      'https://i.postimg.cc/T2BYTQs8/PLANTA9.jpg',
    ],
  };

  const navigation = [
    { label: 'INICIO', href: '#inicio' },
    { label: 'PERFIL', href: '#perfil' },
    { label: 'PROYECTOS', href: '#proyectos' },
    { label: 'SERVICIOS', href: '#servicios' },
    { label: 'CONTACTO', href: '#contacto' },
  ];

  const tools = [
    {
      name: 'AUTOCAD',
      desc: 'DISEÑO TÉCNICO Y PLANOS',
      icon: <Activity size={20} />,
    },
    {
      name: 'SKETCHUP',
      desc: 'MODELADO 3D ARQUITECTÓNICO',
      icon: <Box size={20} />,
    },
    {
      name: 'LUMION',
      desc: 'RENDERIZADO EN TIEMPO REAL',
      icon: <Camera size={20} />,
    },
    {
      name: 'TWINMOTION',
      desc: 'VISUALIZACIÓN INMERSIVA',
      icon: <Compass size={20} />,
    },
    {
      name: 'PHOTOSHOP',
      desc: 'POST-PRODUCCIÓN Y EDICIÓN',
      icon: <Layout size={20} />,
    },
  ];

  const projects = [
    {
      id: 'p1',
      category: 'RENDERS DE EXTERIORES',
      title: 'Arquitectura Residencial\n& Paisajismo',
      description:
        'Visualización fotorrealista de fachadas enfocada en la interacción de la arquitectura con la luz natural y artificial.',
      differential:
        'Estudio de sombras proyectadas e integración de vegetación realista bajo diversas condiciones lumínicas.',
      icon: <Sun size={16} strokeWidth={2.5} />,
      images: projectImages.exteriores,
    },
    {
      id: 'p2',
      category: 'DISEÑO DE INTERIORES',
      title: 'Espacios Residenciales\nde Vanguardia',
      description:
        'Transformación de espacios habitacionales enfocada en la armonía entre funcionalidad y estética contemporánea.',
      differential:
        'Diseño de iluminación escenográfica y modelado de mobiliario a medida con precisión de ingeniería.',
      icon: <Sofa size={16} strokeWidth={2.5} />,
      images: projectImages.interiores,
    },
    {
      id: 'p3',
      category: 'DISEÑO TÉCNICO & INTERIORISMO',
      title: 'Cocinas y Centros de\nEntretenimiento',
      description:
        'Especialización en áreas de alto impacto funcional. El diseño se enfoca en la ergonomía e integración tecnológica.',
      differential:
        'Materiales de alta gama y planificación milimétrica de flujos de trabajo en áreas de servicio.',
      icon: <Utensils size={16} strokeWidth={2.5} />,
      images: projectImages.cocinas,
    },
    {
      id: 'p4',
      category: 'DESARROLLO TURÍSTICO & RESIDENCIAL',
      title: 'Conjunto Residencial\nVacacional',
      description:
        'Visualización a gran escala de complejos recreativos modernos, integrando arquitectura y naturaleza.',
      differential:
        'Coordinación de áreas sociales masivas y modelado de flujos de circulación vehicular en terrenos complejos.',
      icon: <Palmtree size={16} strokeWidth={2.5} />,
      images: projectImages.turistico,
    },
    {
      id: 'p5',
      category: 'URBANISMO Y COMUNIDAD',
      title: 'Zona Gastronómica\nParque Matalinda',
      description:
        'Transformación de un área común en un espacio vibrante para food trucks y recreación comunitaria.',
      differential:
        'Diseño de mobiliario urbano modular y optimización de recursos bajo un enfoque de impacto social.',
      icon: <Users size={16} strokeWidth={2.5} />,
      images: projectImages.urbanismo,
    },
    {
      id: 'p6',
      category: 'INGENIERÍA & VISUALIZACIÓN INDUSTRIAL',
      title: 'Plantas Industriales y\nSistemas de Generación',
      description:
        'Modelado y renderizado de alta fidelidad para infraestructuras industriales complejas y creación de gemelos digitales.',
      differential:
        'Visualización de componentes electromecánicos y etiquetado técnico bajo normativas de ingeniería civil.',
      icon: <Factory size={16} strokeWidth={2.5} />,
      images: projectImages.industrial,
    },
  ];

  const scrollToSection = (id) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#0a192f] font-sans selection:bg-[#2563eb] selection:text-white">
      {/* --- NAVBAR --- */}
      <nav className="fixed w-full bg-white/95 backdrop-blur-md z-50 h-20 shadow-sm">
        <div className="max-w-[1400px] mx-auto px-8 h-full flex items-center justify-between">
          <div
            className="flex flex-col cursor-pointer"
            onClick={() => scrollToSection('#inicio')}
          >
            <span className="font-black text-[22px] tracking-tight text-[#0a192f] leading-none">
              EDWARD CASTILLO
            </span>
            <span className="text-[10px] font-black text-[#2563eb] tracking-[0.2em] mt-1 uppercase">
              ARCHVIZ & ENGINEERING
            </span>
          </div>

          <div className="hidden lg:flex items-center gap-8">
            {navigation.map((item) => (
              <button
                key={item.label}
                onClick={() => scrollToSection(item.href)}
                className="text-[12px] font-bold uppercase tracking-widest text-[#64748b] hover:text-[#0a192f] transition-colors"
              >
                {item.label}
              </button>
            ))}
            <div className="flex items-center gap-5 ml-4 border-l border-slate-200 pl-8">
              <a
                href={links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#64748b] hover:text-[#2563eb] transition-colors"
              >
                <Instagram size={20} />
              </a>
              <a
                href={links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#64748b] hover:text-[#2563eb] transition-colors"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          <button
            className="lg:hidden text-[#0a192f]"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Menú Móvil */}
      {isMenuOpen && (
        <div className="fixed inset-0 bg-white z-[60] flex flex-col items-center justify-center gap-8 p-6 lg:hidden">
          <button
            className="absolute top-8 right-8 text-[#0a192f]"
            onClick={() => setIsMenuOpen(false)}
          >
            <X size={32} />
          </button>
          {navigation.map((item) => (
            <button
              key={item.label}
              onClick={() => scrollToSection(item.href)}
              className="text-2xl font-black uppercase tracking-widest text-[#0a192f] hover:text-[#2563eb]"
            >
              {item.label}
            </button>
          ))}
          <div className="flex gap-6 mt-4">
            <a
              href={links.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0a192f]"
            >
              <Instagram size={28} />
            </a>
            <a
              href={links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0a192f]"
            >
              <Linkedin size={28} />
            </a>
          </div>
        </div>
      )}

      {/* --- SECCIÓN 1: INICIO --- */}
      <section
        id="inicio"
        className="relative h-screen flex items-center justify-center overflow-hidden bg-[#0d1624]"
      >
        <div className="absolute inset-0 z-0">
          <img
            src={projectImages.hero}
            alt="Fondo Arquitectura"
            className="w-full h-full object-cover opacity-30 grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0d1624]/60 via-[#0d1624]/40 to-[#0d1624]/90"></div>
        </div>

        <div className="relative z-10 text-center px-6 max-w-[1000px] mt-10">
          <h1 className="text-[3rem] md:text-[5.5rem] font-black text-white leading-[1.05] mb-6 tracking-tight">
            La precisión de la <br />
            ingeniería <br />
            <span className="text-[#60a5fa]">aplicada al arte digital.</span>
          </h1>
          <p className="text-slate-300 text-[11px] md:text-[14px] font-medium tracking-[0.15em] uppercase mb-12">
            ING. EDWARD CASTILLO — INGENIERO CIVIL | ESPECIALISTA 3D
          </p>
          <button
            onClick={() => scrollToSection('#proyectos')}
            className="bg-[#2563eb] hover:bg-blue-600 text-white px-8 py-4 rounded-[2rem] font-bold text-[14px] transition-all flex items-center gap-2 mx-auto shadow-[0_0_20px_rgba(37,99,235,0.4)]"
          >
            Explorar Proyectos <ChevronRight size={18} />
          </button>
        </div>
      </section>

      {/* --- SECCIÓN 2: PERFIL PROFESIONAL --- */}
      <section id="perfil" className="py-24 px-6 max-w-[1200px] mx-auto">
        <div className="flex items-center gap-4 mb-14">
          <div className="h-1.5 w-10 bg-[#2563eb] rounded-full"></div>
          <h2 className="text-[32px] font-black tracking-tight text-[#0a192f] uppercase">
            PERFIL PROFESIONAL
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between space-y-8 pr-4">
            <div className="space-y-6">
              <p className="text-[17px] text-[#64748b] leading-relaxed font-light">
                "Con{' '}
                <span className="text-[#334155] font-bold">
                  20 años de sólida trayectoria
                </span>{' '}
                en la gestión integral, residencia y supervisión de obras, soy
                un Ingeniero Civil especializado en la intersección del rigor
                técnico y la estética digital."
              </p>
              <p className="text-[16px] text-[#64748b] leading-relaxed font-light">
                Mi experiencia abarca sectores críticos como el industrial y
                eléctrico, destacando en la rehabilitación de plantas
                termoeléctricas. Además, he gestionado con éxito más de 70.000
                m² de infraestructura corporativa para los sectores bancario y
                asegurador.
              </p>
            </div>

            <div>
              <a
                href={links.cv}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 bg-[#0f172a] text-white px-8 py-4 rounded-xl font-bold hover:bg-[#2563eb] transition-colors shadow-lg text-[14px]"
              >
                <Download size={18} /> Ver Currículum
              </a>
            </div>

            <div className="mt-4 flex items-start gap-6 bg-[#f8fafc] p-8 rounded-[1.5rem] border border-slate-100">
              <div className="bg-[#2563eb] p-4 rounded-[1rem] text-white shadow-lg shrink-0">
                <Activity size={28} />
              </div>
              <div>
                <h4 className="text-[18px] font-black text-[#0a192f] tracking-tight mb-2">
                  Visión Integral
                </h4>
                <p className="text-[#64748b] text-[14px] leading-relaxed font-light">
                  Capacidad probada para transformar diagramas técnicos en
                  entornos visuales que facilitan la toma de decisiones y
                  optimizan la preventa inmobiliaria.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 h-full">
            <div className="bg-[#0f172a] rounded-[2rem] p-10 h-full text-white shadow-2xl flex flex-col justify-center">
              <h3 className="text-[#60a5fa] font-black tracking-[0.15em] uppercase text-[14px] mb-8">
                HERRAMIENTAS
              </h3>
              <div className="space-y-4">
                {tools.map((tool) => (
                  <div
                    key={tool.name}
                    className="flex items-center gap-5 p-4 rounded-2xl bg-[#1e293b]/50 border border-white/5 transition-all hover:bg-[#1e293b]"
                  >
                    <div className="w-[48px] h-[48px] rounded-[1rem] bg-[#1e293b] flex items-center justify-center text-[#60a5fa] shadow-inner border border-white/5">
                      {tool.icon}
                    </div>
                    <div>
                      <p className="font-bold text-[14px] tracking-wide text-white">
                        {tool.name}
                      </p>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">
                        {tool.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- SECCIÓN 3: PROYECTOS --- */}
      <section id="proyectos" className="bg-white py-24 px-6">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-24 flex flex-col items-center">
            <h2 className="text-[40px] font-black uppercase tracking-tight text-[#0a192f] mb-4">
              PORTAFOLIO DE PROYECTOS
            </h2>
            <div className="h-[5px] w-[80px] bg-[#2563eb] rounded-full"></div>
          </div>

          <div className="space-y-[120px]">
            {projects.map((project, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={project.id}
                  className={`flex flex-col ${
                    isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  } gap-16 items-center`}
                >
                  <ProjectGallery
                    images={project.images}
                    altText={project.title.replace('\n', ' ')}
                  />

                  <div className="flex-1 space-y-6 text-left">
                    <div className="inline-flex items-center gap-2 bg-[#eff6ff] text-[#2563eb] px-5 py-2.5 rounded-full text-[11px] font-black tracking-widest uppercase mb-2">
                      {project.icon} {project.category}
                    </div>

                    <h3 className="text-[36px] md:text-[44px] font-black text-[#0a192f] leading-[1.1] tracking-tight whitespace-pre-line">
                      {project.title}
                    </h3>

                    <p className="text-[16px] text-[#64748b] leading-relaxed font-light pb-2">
                      {project.description}
                    </p>

                    <div className="bg-white p-6 md:p-8 rounded-[1.5rem] shadow-[0_4px_25px_rgb(0,0,0,0.04)] border border-slate-100">
                      <div className="flex items-center gap-2 mb-3">
                        <Settings size={16} className="text-[#2563eb]" />
                        <h4 className="text-[11px] font-black text-[#0a192f] uppercase tracking-widest">
                          VALOR DIFERENCIAL:
                        </h4>
                      </div>
                      <p className="text-[#475569] italic text-[14px] leading-relaxed font-medium">
                        {project.differential}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* SECCIÓN RECORRIDO VIRTUAL */}
            <div
              id="recorrido"
              className="flex flex-col lg:flex-row gap-16 items-center pt-8"
            >
              <div className="flex-1 w-full aspect-[4/3] rounded-[2rem] overflow-hidden relative shadow-2xl shadow-slate-200/50 bg-black">
                {/* REPRODUCTOR DE VIDEO NATIVO */}
                <video
                  className="w-full h-full object-cover"
                  src={projectImages.video}
                  controls
                  muted
                  loop
                  playsInline
                >
                  Tu navegador no soporta el formato de video.
                </video>
              </div>

              <div className="flex-1 space-y-6 text-left">
                <div className="inline-flex items-center gap-2 bg-[#eff6ff] text-[#2563eb] px-5 py-2.5 rounded-full text-[11px] font-black tracking-widest uppercase mb-2">
                  <Video size={16} strokeWidth={2.5} /> ANIMACIÓN & RECORRIDO
                  VIRTUAL
                </div>

                <h3 className="text-[36px] md:text-[44px] font-black text-[#0a192f] leading-[1.1] tracking-tight whitespace-pre-line">
                  Recorrido Virtual:
                  <br />
                  Experiencia Inmersiva
                </h3>

                <p className="text-[16px] text-[#64748b] leading-relaxed font-light pb-2">
                  Exploración dinámica de la espacialidad y atmósfera del
                  proyecto a través de cámaras cinematográficas.
                </p>

                <div className="bg-white p-6 md:p-8 rounded-[1.5rem] shadow-[0_4px_25px_rgb(0,0,0,0.04)] border border-slate-100">
                  <div className="flex items-center gap-2 mb-3">
                    <Settings size={16} className="text-[#2563eb]" />
                    <h4 className="text-[11px] font-black text-[#0a192f] uppercase tracking-widest">
                      VALOR DIFERENCIAL:
                    </h4>
                  </div>
                  <p className="text-[#475569] italic text-[14px] leading-relaxed font-medium">
                    Demostración fluida de escalas y recorridos que potencian la
                    preventa y aprobación de proyectos.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- SECCIÓN 4: SERVICIOS --- */}
      <section
        id="servicios"
        className="py-24 px-6 bg-white max-w-[1200px] mx-auto text-center border-t border-slate-50"
      >
        <h2 className="text-[32px] font-black uppercase tracking-tight mb-16 text-[#0a192f]">
          SERVICIOS ESPECIALIZADOS
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: 'MODELADO 3D',
              icon: <Layers size={40} strokeWidth={1.5} />,
              desc: 'Creación de volúmenes complejos con el rigor técnico de un Ingeniero Civil.',
            },
            {
              title: 'RENDERS\nFOTORREALISTAS',
              icon: <Box size={40} strokeWidth={1.5} />,
              desc: 'Imágenes de alto impacto visual con texturizado y simulación lumínica real.',
            },
            {
              title: 'RECORRIDOS\nVIRTUALES',
              icon: <MonitorPlay size={40} strokeWidth={1.5} />,
              desc: 'Animaciones cinematográficas para una comprensión espacial absoluta.',
            },
          ].map((service) => (
            <div
              key={service.title}
              className="bg-white p-12 rounded-[2.5rem] shadow-[0_8px_30px_rgba(0,0,0,0.06)] border border-slate-100 text-center flex flex-col items-center"
            >
              <div className="bg-[#2563eb] text-white w-24 h-24 rounded-[1.5rem] flex items-center justify-center mb-8 shadow-lg shadow-blue-200">
                {service.icon}
              </div>
              <h4 className="text-[20px] font-black uppercase tracking-tight mb-4 text-[#0a192f] whitespace-pre-line leading-tight">
                {service.title}
              </h4>
              <p className="text-[#64748b] leading-relaxed font-light text-[14px]">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* --- SECCIÓN 5: CONTACTO --- */}
      <section
        id="contacto"
        className="relative py-32 px-6 text-white overflow-hidden bg-[#0d1624]"
      >
        {/* Imagen de Fondo para la sección de contacto */}
        <div className="absolute inset-0 z-0">
          <img
            src={projectImages.hero}
            alt="Fondo Contacto"
            className="w-full h-full object-cover opacity-20 grayscale"
          />
          {/* Capa de gradiente para suavizar la imagen y mejorar legibilidad */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d1624]/90 via-[#0d1624]/70 to-[#0d1624]/90"></div>
        </div>

        <div className="max-w-[1200px] mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-12 text-left">
              <h2 className="text-[48px] md:text-[60px] font-black leading-[1.05] tracking-tight">
                Visualicemos el éxito de su obra.
              </h2>
              <div className="grid gap-8">
                <a
                  href={links.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-6 group"
                >
                  <div className="bg-[#1e293b]/80 backdrop-blur-sm p-4 rounded-2xl text-[#60a5fa] group-hover:bg-[#2563eb] group-hover:text-white transition-all shadow-md border border-white/5">
                    <Phone size={24} />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-[#94a3b8] uppercase tracking-widest mb-1 group-hover:text-white transition-colors">
                      WhatsApp Directo
                    </p>
                    <p className="text-xl font-bold">0424-1207341</p>
                  </div>
                </a>

                <a
                  href="mailto:ing.emcr@gmail.com"
                  className="flex items-center gap-6 group"
                >
                  <div className="bg-[#1e293b]/80 backdrop-blur-sm p-4 rounded-2xl text-[#60a5fa] group-hover:bg-[#2563eb] group-hover:text-white transition-all shadow-md border border-white/5">
                    <Mail size={24} />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-[#94a3b8] uppercase tracking-widest mb-1 group-hover:text-white transition-colors">
                      Email
                    </p>
                    <p className="text-xl font-bold">ing.emcr@gmail.com</p>
                  </div>
                </a>

                <div className="flex items-center gap-6">
                  <div className="bg-[#1e293b]/80 backdrop-blur-sm p-4 rounded-2xl text-[#60a5fa] shadow-md border border-white/5">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-[#94a3b8] uppercase tracking-widest mb-1">
                      Ubicación
                    </p>
                    <p className="text-xl font-bold">Caracas, Venezuela</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-10 md:p-14 rounded-[3rem] shadow-2xl text-[#0a192f] flex flex-col items-center text-center">
              <div className="w-[88px] h-[88px] bg-[#eff6ff] rounded-[1.5rem] flex items-center justify-center text-[#2563eb] mb-8">
                <MessageCircle size={36} strokeWidth={2} />
              </div>

              <h3 className="text-[26px] font-black mb-10 uppercase tracking-tight">
                Contacto Directo
              </h3>

              <div className="w-full space-y-4">
                <a
                  href={links.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#2563eb] hover:bg-blue-600 text-white py-5 rounded-[1.25rem] font-black uppercase tracking-widest text-[13px] transition-all shadow-[0_10px_25px_rgba(37,99,235,0.4)] flex items-center justify-center gap-3"
                >
                  <MessageCircle size={20} /> Enviar Solicitud
                </a>

                <a
                  href={links.cv}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#f8fafc] hover:bg-slate-100 text-[#0a192f] py-5 rounded-[1.25rem] font-black uppercase tracking-widest text-[12px] transition-all flex items-center justify-center gap-3 border border-slate-50"
                >
                  <Download size={18} /> Abrir Currículum PDF
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="py-10 border-t border-slate-200 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left flex flex-col">
            <span className="font-black text-[18px] tracking-tight text-[#0a192f] leading-none">
              EDWARD CASTILLO
            </span>
            <span className="text-[9px] font-black text-[#2563eb] tracking-[0.2em] mt-1 uppercase">
              ARCHVIZ & ENGINEERING
            </span>
          </div>

          <div className="flex items-center gap-6">
            <a
              href={links.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#64748b] hover:text-[#2563eb] transition-colors"
            >
              <Instagram size={20} />
            </a>
            <a
              href={links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#64748b] hover:text-[#2563eb] transition-colors"
            >
              <Linkedin size={20} />
            </a>
          </div>

          <div className="text-center md:text-right">
            <p className="text-[10px] font-bold text-[#64748b] uppercase tracking-widest">
              © 2026 — Ingeniería & Arte Digital
            </p>
            <p className="text-[9px] text-[#94a3b8] uppercase tracking-widest mt-1">
              Caracas, Venezuela
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
