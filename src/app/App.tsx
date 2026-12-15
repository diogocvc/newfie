import { useState, useEffect, useRef } from 'react';
import { X, ZoomIn, Menu } from 'lucide-react';
import Group1 from '../imports/Group11/Group11';
import '../styles/animations.css';
import solutionDesignImage from '../imports/image-2.png';
import aceleraiLogo from '../imports/image-3.png';
import contraLogo from '../imports/image-4.png';
import caioPepeImage from '../imports/image-5.png';
import atitusLogo from '../imports/atitus.png';
import belasArtesLogo from '../imports/belas-artes.png';
import cardanoLogo from '../imports/cardano.png';
import cartesiLogo from '../imports/cartesi.png';
import einsteinLogo from '../imports/einstein.png';
import fractalLogo from '../imports/fractal.png';
import globoLogo from '../imports/globo.png';
import mouraLogo from '../imports/moura.png';
import realioLogo from '../imports/realio.png';
import sebrae1Logo from '../imports/sebrae-1.png';
import sebraeLogo from '../imports/sebrae.png';
import suhaiLogo from '../imports/suhai.png';
import uniftecLogo from '../imports/uniftec.png';
import unisaLogo from '../imports/unisa.png';
import yazigiLogo from '../imports/yazigi.png';
import contactBgImage from '../imports/image-6.png';

const navItems = [
  { label: 'Sobre', id: 'sobre' },
  { label: 'Solution Design', id: 'solution-design' },
  { label: 'Os Newfies', id: 'os-newfies' },
  { label: 'Parceiros', id: 'parceiros' },
  { label: 'Clientes', id: 'clientes' },
  { label: 'FAQ', id: 'faq' },
  { label: 'Contato', id: 'contato' },
];

const clientLogos = [
  { src: atitusLogo, name: 'Atitus' },
  { src: belasArtesLogo, name: 'Belas Artes' },
  { src: cardanoLogo, name: 'Cardano' },
  { src: cartesiLogo, name: 'Cartesi' },
  { src: einsteinLogo, name: 'Einstein' },
  { src: fractalLogo, name: 'Fractal' },
  { src: globoLogo, name: 'Globo' },
  { src: mouraLogo, name: 'Moura' },
  { src: realioLogo, name: 'Realio' },
  { src: sebrae1Logo, name: 'SEBRAE' },
  { src: sebraeLogo, name: 'SEBRAE' },
  { src: suhaiLogo, name: 'Suhai' },
  { src: uniftecLogo, name: 'UNIFTEC' },
  { src: unisaLogo, name: 'UNISA' },
  { src: yazigiLogo, name: 'Yázigi' },
];

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [isImageExpanded, setIsImageExpanded] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = navItems.map((i) => i.id);
      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    document.querySelectorAll('[data-parallax]').forEach((el) => {
      if (!prefersReducedMotion) {
        el.classList.add('animate-ready');
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fadeInUp');
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('[data-parallax]').forEach((el) => observer.observe(el));

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 88;
      const elementPosition = element.getBoundingClientRect().top;
      window.scrollTo({
        top: elementPosition + window.pageYOffset - offset,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#EEF4F8]">
      {/* Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#EEF4F8]/90 backdrop-blur-xl shadow-[0_1px_0_rgba(10,37,60,0.06)]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1600px] mx-auto px-6 sm:px-8 lg:px-16">
          <div className="flex items-center justify-between h-20 lg:h-24">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="font-[Syne] font-bold text-2xl lg:text-[28px] text-[#0A253C] tracking-tight hover:text-[#BB8A3E] transition-colors focus-visible:ring-2 focus-visible:ring-[#BB8A3E] focus-visible:outline-none rounded-lg"
            >
              Newfie
            </button>
            <nav className="hidden md:flex items-center gap-1" role="navigation" aria-label="Menu principal">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 focus-visible:ring-2 focus-visible:ring-[#BB8A3E] focus-visible:outline-none ${
                    activeSection === item.id
                      ? 'text-[#0A253C] bg-[#0A253C]/8'
                      : 'text-[#0A253C]/60 hover:text-[#0A253C] hover:bg-[#0A253C]/5'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
            <button
              className="md:hidden p-2 rounded-lg text-[#0A253C] hover:bg-[#0A253C]/5 transition-colors focus-visible:ring-2 focus-visible:ring-[#BB8A3E] focus-visible:outline-none"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-expanded={isMobileMenuOpen}
              aria-label={isMobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
        {isMobileMenuOpen && (
          <div className="md:hidden bg-[#EEF4F8]/95 backdrop-blur-xl border-t border-[#0A253C]/8">
            <nav className="max-w-[1600px] mx-auto px-6 sm:px-8 py-4 flex flex-col gap-1" role="navigation" aria-label="Menu mobile">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`px-4 py-3 rounded-xl text-left text-sm font-medium transition-all duration-300 focus-visible:ring-2 focus-visible:ring-[#BB8A3E] focus-visible:outline-none ${
                    activeSection === item.id
                      ? 'text-[#0A253C] bg-[#0A253C]/8'
                      : 'text-[#0A253C]/60 hover:text-[#0A253C] hover:bg-[#0A253C]/5'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
        )}
      </header>

      {/* Hero - Video Banner */}
      <section className="relative pt-20 lg:pt-24">
        <div className="px-0 lg:px-16">
          <div className="relative w-full aspect-video bg-white rounded-none lg:rounded-[32px] overflow-hidden border-0 lg:border lg:border-[#0A253C]/8 shadow-none lg:shadow-sm group">
            <iframe
              className="absolute inset-0 w-[110%] h-[110%] -left-[5%] -top-[5%] pointer-events-none"
              src="https://www.youtube.com/embed/pkQBGT4a0jc?autoplay=1&mute=1&loop=1&playlist=pkQBGT4a0jc&controls=0&showinfo=0&modestbranding=1&rel=0&playsinline=1&disablekb=1&fs=0&iv_load_policy=3&cc_load_policy=0&autohide=1&enablejsapi=0&widget_referrer=https://newfie.studio"
              title="Newfie - Estúdio de Soluções Corporativas"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              referrerPolicy="strict-origin-when-cross-origin"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Hero - Content */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute right-0 top-0 w-[60%] h-full opacity-20 pointer-events-none">
          <Group1 />
        </div>
        <div className="max-w-[1600px] mx-auto px-6 sm:px-8 lg:px-16 relative z-10">
          <div className="max-w-[1600px] mx-auto" data-parallax>
            <div className="mb-6">
              <span className="text-[#BB8A3E] text-xs tracking-[0.2em] uppercase font-semibold">
                Estúdio de Soluções Corporativas
              </span>
            </div>
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-16">
              <div className="lg:col-span-7">
                <h1 className="font-[Syne] font-bold text-[#0A253C] leading-[1.05] text-[clamp(2.5rem,5vw,4.5rem)] lg:text-[clamp(3.5rem,5.5vw,5.5rem)] tracking-tight">
                  Soluções Corporativas Estratégicas para Empresas
                </h1>
              </div>
              <div className="lg:col-span-5 flex flex-col justify-end">
                <p className="text-[#0A253C]/70 text-base lg:text-lg leading-relaxed max-w-xl">
                  Vasculhar esse vasto campo de desafios, experiências e descobertas em busca de soluções para problemas complexos.
                </p>
                <p className="text-[#0A253C]/70 text-base lg:text-lg leading-relaxed max-w-xl mt-4">
                  Como se sabe, mar calmo nunca fez bom marinheiro: em todo processo de resolução de problema, ao contrário do que muitos pensam, é da restrição que nasce a solução. Para bom solucionador, ruído é dica.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sobre Section */}
      <section id="sobre" className="py-20 lg:py-28">
        <div className="max-w-[1600px] mx-auto px-6 sm:px-8 lg:px-16">
          <div className="space-y-12 lg:space-y-16" data-parallax>
            <div>
              <span className="text-[#0A253C]/40 text-xs tracking-[0.2em] uppercase font-semibold mb-4 block">
                Estratégia aplicada
              </span>
              <h2 className="font-[Syne] font-bold text-[#0A253C] text-[clamp(2rem,4vw,3.5rem)] lg:text-[clamp(2.5rem,4.5vw,4.5rem)] leading-[1.1] tracking-tight">
                Academia + Estúdio + Mercado
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
              <div className="group bg-white rounded-2xl lg:rounded-[28px] p-8 lg:p-12 border border-[#0A253C]/8 hover:border-[#BB8A3E]/30 hover:shadow-lg hover:shadow-[#BB8A3E]/5 transition-all duration-500">
                <div className="w-10 h-10 rounded-full bg-[#BB8A3E]/10 flex items-center justify-center mb-6">
                  <div className="w-4 h-4 rounded-full bg-[#BB8A3E]" />
                </div>
                <h3 className="font-[Syne] font-semibold text-xl lg:text-2xl text-[#0A253C] mb-4">
                  O que fazemos
                </h3>
                <p className="text-[#0A253C]/70 text-base lg:text-lg leading-relaxed">
                  Ciência aplicada no desenho de estratégias customizadas de negócio. Atuamos em gestão corporativa, treinamento e formação de equipes, integração tecnológica com IA, redesenho de processos e comunicação corporativa.
                </p>
              </div>

              <div className="group bg-white rounded-2xl lg:rounded-[28px] p-8 lg:p-12 border border-[#0A253C]/8 hover:border-[#BB8A3E]/30 hover:shadow-lg hover:shadow-[#BB8A3E]/5 transition-all duration-500">
                <div className="w-10 h-10 rounded-full bg-[#BB8A3E]/10 flex items-center justify-center mb-6">
                  <div className="w-4 h-4 rounded-full bg-[#BB8A3E]" />
                </div>
                <h3 className="font-[Syne] font-semibold text-xl lg:text-2xl text-[#0A253C] mb-4">
                  Como fazemos
                </h3>
                <p className="text-[#0A253C]/70 text-base lg:text-lg leading-relaxed">
                  Detecção, desenho e solução de problemas corporativos baseado em 3 eixos essenciais: formação de recursos humanos, redesenho de processos e integração tecnológica.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Design Section */}
      <section id="solution-design" className="py-20 lg:py-28 bg-white">
        <div className="max-w-[1600px] mx-auto px-6 sm:px-8 lg:px-16">
          <div className="flex flex-col items-center gap-10 lg:gap-14" data-parallax>
            <div className="text-center max-w-2xl">
              <span className="text-[#BB8A3E] text-xs tracking-[0.2em] uppercase font-semibold block mb-4">
                by Newfie
              </span>
              <h2 className="font-[Syne] font-bold text-[#0A253C] text-[clamp(2.5rem,4.5vw,4rem)] lg:text-[clamp(3rem,5vw,5rem)] leading-[1.08] tracking-tight">
                Solution Design
              </h2>
              <p className="text-[#0A253C]/60 text-sm mt-3">
                Desenho de Soluções Estratégicas
              </p>
            </div>

            <div className="w-full relative group cursor-pointer">
              <div
                role="button"
                tabIndex={0}
                onClick={() => window.innerWidth < 1024 && setIsImageExpanded(true)}
                onKeyDown={(e) => {
                  if ((e.key === 'Enter' || e.key === ' ') && window.innerWidth < 1024) {
                    e.preventDefault();
                    setIsImageExpanded(true);
                  }
                }}
                className="relative rounded-2xl overflow-hidden border border-[#0A253C]/8 focus-visible:ring-2 focus-visible:ring-[#BB8A3E] focus-visible:outline-none"
                aria-label="Expandir diagrama Solution Design"
              >
                <img src={solutionDesignImage} alt="Solution Design Diagram" className="w-full h-auto" loading="lazy" />
                <div className="lg:hidden absolute top-4 right-4 w-12 h-12 rounded-full bg-[#0A253C]/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ZoomIn className="w-5 h-5 text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {isImageExpanded && (
          <div
            className="fixed inset-0 bg-white/95 z-50 flex items-center justify-center p-4 lg:p-8"
            onClick={() => setIsImageExpanded(false)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') setIsImageExpanded(false);
            }}
            role="dialog"
            aria-modal="true"
            aria-label="Diagrama Solution Design ampliado"
            tabIndex={-1}
            ref={(el) => el && el.focus()}
          >
            <button
              onClick={() => setIsImageExpanded(false)}
              className="absolute top-6 right-6 w-12 h-12 rounded-full bg-[#0A253C]/10 hover:bg-[#0A253C]/20 flex items-center justify-center transition-all duration-300 focus-visible:ring-2 focus-visible:ring-[#0A253C] focus-visible:outline-none"
              aria-label="Fechar diagrama ampliado"
            >
              <X className="w-6 h-6 text-[#0A253C]" />
            </button>
            <img
              src={solutionDesignImage}
              alt="Solution Design Diagram"
              className="max-w-full max-h-full object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        )}
      </section>

      {/* Os Newfies Section */}
      <section id="os-newfies" className="py-20 lg:py-28 bg-[#0A253C]">
        <div className="max-w-[1600px] mx-auto px-6 sm:px-8 lg:px-16">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center" data-parallax>
            <div className="flex items-center justify-center order-2 lg:order-1">
              <div className="relative">
                <div className="absolute -inset-4 bg-[#BB8A3E]/10 rounded-[32px] blur-2xl" />
                <img src={caioPepeImage} alt="Caio Peppe" className="relative w-[85%] mx-auto lg:w-full h-auto rounded-2xl lg:rounded-[28px]" loading="lazy" />
              </div>
            </div>

            <div className="space-y-8 order-1 lg:order-2">
              <span className="text-[#BB8A3E] text-xs tracking-[0.2em] uppercase font-semibold">
                Os Newfies
              </span>
              <div>
                <h2 className="font-[Syne] font-bold text-[#EEF4F8] text-[clamp(2.5rem,4.5vw,4rem)] lg:text-[clamp(3rem,5vw,5rem)] leading-[1.08] tracking-tight mb-3">
                  Caio Peppe
                </h2>
                <p className="text-[#BB8A3E] text-lg lg:text-xl font-medium">
                  Solucionador-chefe
                </p>
              </div>

              <div className="space-y-4">
                {[
                  'PHD em História Política pela Universidade de Passo Fundo',
                  'Mestre em Administração pela UFPE',
                  'Professor de graduação e pós-graduação no Brasil e no exterior',
                  'Larga experiência como gestor de projetos em países como Brasil, Angola, Canadá e EUA',
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#BB8A3E] mt-2.5 flex-shrink-0" />
                    <p className="text-[#EEF4F8]/80 text-base lg:text-lg leading-relaxed">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Parceiros Section */}
      <section id="parceiros" className="py-20 lg:py-28">
        <div className="max-w-[1600px] mx-auto px-6 sm:px-8 lg:px-16">
          <div className="space-y-12 lg:space-y-16" data-parallax>
            <div>
              <h2 className="font-[Syne] font-bold text-[#0A253C] text-[clamp(1.5rem,3vw,2.5rem)] lg:text-[clamp(2rem,3.5vw,3.5rem)] leading-[1.15] tracking-tight">
                Integração estratégica entre tecnologia, branding e inteligência aplicada.
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
              <div className="group bg-white rounded-2xl lg:rounded-[28px] p-8 lg:p-12 border border-[#0A253C]/8 hover:border-[#BB8A3E]/30 hover:shadow-lg hover:shadow-[#BB8A3E]/5 transition-all duration-500">
                <div className="h-12 lg:h-16 flex items-center mb-6">
                  <img src={aceleraiLogo} alt="Acelerai" className="h-full w-auto object-contain" />
                </div>
                <p className="text-[#0A253C]/70 text-base lg:text-lg leading-relaxed">
                  Desenvolvemos Provas de Conceito (PoCs) de modelos LLM, dashboards analíticos avançados e diagnósticos de maturidade digital.
                </p>
              </div>

              <div className="group bg-white rounded-2xl lg:rounded-[28px] p-8 lg:p-12 border border-[#0A253C]/8 hover:border-[#BB8A3E]/30 hover:shadow-lg hover:shadow-[#BB8A3E]/5 transition-all duration-500">
                <div className="h-12 lg:h-16 flex items-center mb-6">
                  <img src={contraLogo} alt="Contra" className="h-full w-auto object-contain" />
                </div>
                <p className="text-[#0A253C]/70 text-base lg:text-lg leading-relaxed">
                  Branding estratégico, campanhas de lançamento e comunicação institucional de alta performance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clientes Section */}
      <section id="clientes" className="py-20 lg:py-28 bg-[#0A253C]">
        <div className="max-w-[1600px] mx-auto px-6 sm:px-8 lg:px-16">
          <div className="space-y-12 lg:space-y-16" data-parallax>
            <div className="max-w-2xl">
              <span className="text-[#BB8A3E] text-xs tracking-[0.2em] uppercase font-semibold block mb-4">
                Clientes
              </span>
              <h2 className="font-[Syne] font-bold text-[#EEF4F8] text-[clamp(2rem,4vw,3.5rem)] lg:text-[clamp(2.5rem,4.5vw,4.5rem)] leading-[1.08] tracking-tight">
                Já desbravaram com a gente
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
              {clientLogos.map((logo, i) => (
                <div
                  key={i}
                  className="group aspect-[3/2] bg-white/[0.03] hover:bg-white/[0.08] rounded-xl lg:rounded-2xl flex items-center justify-center p-6 lg:p-8 border border-white/[0.06] hover:border-[#BB8A3E]/20 transition-all duration-500"
                >
                  <img
                    src={logo.src}
                    alt={logo.name}
                    className="w-full h-full object-contain opacity-70 group-hover:opacity-100 transition-all duration-500"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 lg:py-28 bg-white">
        <div className="max-w-[1600px] mx-auto px-6 sm:px-8 lg:px-16">
          <div className="max-w-3xl mx-auto" data-parallax>
            <div className="text-center mb-12 lg:mb-16">
              <span className="text-[#BB8A3E] text-xs tracking-[0.2em] uppercase font-semibold block mb-4">
                Perguntas Frequentes
              </span>
              <h2 className="font-[Syne] font-bold text-[#0A253C] text-[clamp(2rem,4vw,3.5rem)] lg:text-[clamp(2.5rem,4.5vw,4rem)] leading-[1.1] tracking-tight">
                Dúvidas sobre nossos serviços
              </h2>
            </div>

            <div className="space-y-6">
              <div className="bg-[#EEF4F8] rounded-2xl p-6 lg:p-8">
                <h3 className="font-[Syne] font-semibold text-lg text-[#0A253C] mb-3">
                  Quais serviços a Newfie oferece?
                </h3>
                <p className="text-[#0A253C]/70 text-base leading-relaxed">
                  Oferecemos soluções corporativas em gestão empresarial, treinamento e formação de equipes, integração tecnológica com inteligência artificial, redesenho de processos e comunicação corporativa.
                </p>
              </div>

              <div className="bg-[#EEF4F8] rounded-2xl p-6 lg:p-8">
                <h3 className="font-[Syne] font-semibold text-lg text-[#0A253C] mb-3">
                  Para quem são os serviços da Newfie?
                </h3>
                <p className="text-[#0A253C]/70 text-base leading-relaxed">
                  Trabalhamos com empresas de médio e grande porte, sistemas de educação e redes de escolas que buscam soluções estratégicas para desafios corporativos complexos.
                </p>
              </div>

              <div className="bg-[#EEF4F8] rounded-2xl p-6 lg:p-8">
                <h3 className="font-[Syne] font-semibold text-lg text-[#0A253C] mb-3">
                  Como funciona o processo de trabalho?
                </h3>
                <p className="text-[#0A253C]/70 text-base leading-relaxed">
                  Iniciamos com uma reunião para entender os desafios do seu negócio. A partir daí, desenhamos estratégias customizadas baseadas em ciência, combinando formação de pessoas, processos e tecnologia.
                </p>
              </div>

              <div className="bg-[#EEF4F8] rounded-2xl p-6 lg:p-8">
                <h3 className="font-[Syne] font-semibold text-lg text-[#0A253C] mb-3">
                  Como agendar uma reunião?
                </h3>
                <p className="text-[#0A253C]/70 text-base leading-relaxed">
                  Entre em contato pelo telefone +55 11 9-8987-3481 (WhatsApp) ou pelo e-mail caio.peppe@newfie.studio. Também é possível acessar nosso LinkedIn.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contato Section */}
      <section id="contato" className="py-20 lg:py-28">
        <div className="max-w-[1600px] mx-auto px-6 sm:px-8 lg:px-16">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start" data-parallax>
            <div className="relative rounded-2xl lg:rounded-[28px] overflow-hidden min-h-[400px] lg:min-h-[500px]">
              <img src={contactBgImage} alt="Contato" className="absolute inset-0 w-full h-full object-contain" loading="lazy" />
              <div className="absolute inset-0 rounded-2xl lg:rounded-[28px] bg-gradient-to-t from-[#EEF4F8]/80 via-[#EEF4F8]/20 to-transparent" />
              <div className="relative z-10 h-full flex flex-col justify-end p-8 lg:p-12">
                <span className="text-[#0A253C]/50 text-xs tracking-[0.2em] uppercase font-semibold block mb-3">
                  Contato
                </span>
                <h2 className="font-[Syne] font-bold text-[#0A253C] leading-[1] text-[clamp(2.5rem,6vw,5rem)] lg:text-[clamp(4rem,8vw,8rem)] tracking-tight">
                  Seja um Newfie
                </h2>
              </div>
            </div>

            <div className="flex flex-col justify-center space-y-4 lg:space-y-5">
              <a
                href="tel:+5511989873481"
                className="group bg-white rounded-2xl lg:rounded-[24px] p-6 lg:p-8 border border-[#0A253C]/8 hover:border-[#BB8A3E]/30 hover:shadow-lg hover:shadow-[#BB8A3E]/5 transition-all duration-500 focus-visible:ring-2 focus-visible:ring-[#BB8A3E] focus-visible:outline-none"
              >
                <p className="text-[#0A253C]/40 text-xs tracking-wide uppercase font-semibold mb-2">Telefone + Whatsapp</p>
                <p className="text-[#0A253C] text-lg lg:text-xl font-medium">+55 11 9-8987-3481</p>
              </a>

              <a
                href="mailto:caio.peppe@newfie.studio"
                className="group bg-white rounded-2xl lg:rounded-[24px] p-6 lg:p-8 border border-[#0A253C]/8 hover:border-[#BB8A3E]/30 hover:shadow-lg hover:shadow-[#BB8A3E]/5 transition-all duration-500 focus-visible:ring-2 focus-visible:ring-[#BB8A3E] focus-visible:outline-none"
              >
                <p className="text-[#0A253C]/40 text-xs tracking-wide uppercase font-semibold mb-2">E-mail</p>
                <p className="text-[#0A253C] text-lg lg:text-xl font-medium">caio.peppe@newfie.studio</p>
              </a>

              <a
                href="https://www.linkedin.com/company/newfie-est%C3%BAdio-de-solu%C3%A7%C3%B5es-corporativas"
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white rounded-2xl lg:rounded-[24px] p-6 lg:p-8 border border-[#0A253C]/8 hover:border-[#BB8A3E]/30 hover:shadow-lg hover:shadow-[#BB8A3E]/5 transition-all duration-500 focus-visible:ring-2 focus-visible:ring-[#BB8A3E] focus-visible:outline-none"
              >
                <p className="text-[#0A253C]/40 text-xs tracking-wide uppercase font-semibold mb-2">LinkedIn</p>
                <p className="text-[#0A253C] text-lg lg:text-xl font-medium">newfie-estúdio-de-soluções-corporativas</p>
              </a>
            </div>
          </div>

          <div className="mt-20 lg:mt-28 pt-8 lg:pt-12 border-t border-[#0A253C]/8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-[#0A253C]/40 text-sm">
                &copy; 2026 Newfie. Todos os direitos reservados.
              </p>
              <div className="flex items-center gap-6">
                <button className="text-[#0A253C]/40 hover:text-[#0A253C] text-sm transition-colors">
                  Privacidade
                </button>
                <button className="text-[#0A253C]/40 hover:text-[#0A253C] text-sm transition-colors">
                  Termos
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
