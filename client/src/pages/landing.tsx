import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Shield,
  TrendingUp,
  CreditCard,
  Users,
  LayoutDashboard,
  Zap,
  BarChart3,
  PieChart,
  Search,
  Menu,
  Star,
  Landmark,
  AlertTriangle,
  Ban,
  Clock,
  Sparkles,
  MessageCircle,
  Check,
  FileText,
  Phone,
  Play,
  ChevronRight,
  ArrowUpRight,
  Building2,
  Wallet,
  LineChart
} from "lucide-react";
import { motion, useScroll, useMotionValueEvent, useTransform, useSpring, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Switch } from "@/components/ui/switch";

// Assets
import logoDark from "@assets/modogestor_dark_optimized.png";
import logoLight from "@assets/modogestor_light_optimized.png";
import itauLogo from "@assets/itau_optimized.png";
import bradescoLogo from "@assets/bradesco_optimized.png";
import nubankLogo from "@assets/nubank_optimized.png";
import interLogo from "@assets/inter_optimized.png";
import santanderLogo from "@assets/santander_optimized.png";
import caixaLogo from "@assets/caixa_optimized.png";

// Mockup images
import dashboardMockup from "@assets/image_1765818920462.png";
import banksMockup from "@assets/image_1765818938940.png";
import dreMockup from "@assets/image_1765818979624.png";
import cashflowMockup from "@assets/image_1765818996542.png";

// Premium Animation Variants
const smoothFadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      duration: 0.8, 
      ease: "easeOut" as const
    } 
  }
};

const smoothScale = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { 
    opacity: 1, 
    scale: 1, 
    transition: { 
      duration: 0.7, 
      ease: "easeOut" as const
    } 
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1, 
    transition: { 
      staggerChildren: 0.08,
      delayChildren: 0.1
    } 
  }
};

const microBounce = {
  hover: { 
    y: -4, 
    transition: { 
      type: "spring", 
      stiffness: 400, 
      damping: 17 
    } 
  }
};

// Floating elements animation
const floatAnimation = {
  y: [-8, 8, -8],
  transition: {
    duration: 6,
    repeat: Infinity,
    ease: "easeInOut"
  }
};

// --- UTILITY COMPONENTS ---

const GlowOrb = ({ className = "", color = "yellow" }: { className?: string; color?: string }) => {
  const colorMap: Record<string, string> = {
    yellow: "from-yellow-400/30 via-yellow-300/20 to-transparent",
    blue: "from-blue-400/20 via-blue-300/10 to-transparent",
    green: "from-green-400/20 via-green-300/10 to-transparent",
    purple: "from-purple-400/20 via-purple-300/10 to-transparent"
  };
  
  return (
    <div 
      className={`absolute rounded-full blur-3xl bg-gradient-radial ${colorMap[color]} pointer-events-none ${className}`}
    />
  );
};

const BackToTopButton = () => {
  const [isVisible, setIsVisible] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsVisible(latest > 400);
  });

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={scrollToTop}
          className="fixed bottom-24 md:bottom-8 right-6 z-40 w-12 h-12 bg-slate-900/90 backdrop-blur-sm text-white rounded-2xl shadow-xl hover:bg-slate-800 transition-colors flex items-center justify-center border border-slate-700/50"
          aria-label="Voltar ao topo"
          data-testid="button-back-to-top"
        >
          <ArrowUp className="w-5 h-5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

const WhatsAppButton = () => {
  const whatsappNumber = "5511999999999";
  const message = encodeURIComponent("Olá! Gostaria de saber mais sobre o modoGESTOR.");

  return (
    <motion.a
      href={`https://wa.me/${whatsappNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      transition={{ delay: 1, type: "spring", stiffness: 400, damping: 17 }}
      className="fixed bottom-20 md:bottom-8 right-20 md:right-24 z-50 w-14 h-14 bg-green-500 text-white rounded-2xl shadow-xl hover:bg-green-600 transition-colors flex items-center justify-center hover:shadow-green-500/25 hover:shadow-2xl"
      aria-label="Falar no WhatsApp"
      data-testid="button-whatsapp"
    >
      <svg viewBox="0 0 24 24" className="w-7 h-7 fill-current" aria-hidden="true">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
    </motion.a>
  );
};

const StickyMobileCTA = () => {
  const [isVisible, setIsVisible] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsVisible(latest > 600);
  });

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-white/80 backdrop-blur-xl border-t border-slate-200/50 p-4 shadow-2xl"
          role="complementary"
          aria-label="Ação rápida"
        >
          <Button 
            className="w-full font-bold text-slate-900 bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 h-14 text-base rounded-2xl shadow-lg shadow-yellow-500/20" 
            asChild
            data-testid="button-sticky-cta"
          >
            <a href="#pricing">
              TESTE GRÁTIS POR 14 DIAS <ArrowRight className="ml-2 w-5 h-5" aria-hidden="true" />
            </a>
          </Button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const LiveCounter = () => {
  const [count, setCount] = useState(247);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount(prev => prev + Math.floor(Math.random() * 2));
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 2, duration: 0.6 }}
      className="fixed left-6 bottom-8 z-30 hidden lg:flex items-center gap-3 bg-white/70 backdrop-blur-xl px-5 py-3 rounded-2xl shadow-xl border border-slate-100/50"
      data-testid="live-counter"
    >
      <span className="relative flex h-3 w-3">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
      </span>
      <span className="text-sm font-medium text-slate-600">
        <strong className="text-slate-900">{count}</strong> empresas testando agora
      </span>
    </motion.div>
  );
};

// --- MAIN COMPONENTS ---

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 50);
  });

  return (
    <motion.nav 
      className={`sticky top-0 z-50 w-full transition-all duration-500 ${
        scrolled 
          ? 'bg-white/70 backdrop-blur-xl border-b border-slate-200/50 shadow-sm' 
          : 'bg-transparent border-b border-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
      role="navigation"
      aria-label="Navegação principal"
    >
      <div className="container mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
        <motion.div 
          className="flex items-center gap-2"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <a href="#" className="flex items-center" aria-label="modoGESTOR - Página inicial" data-testid="link-logo">
            <img src={logoDark} alt="modoGESTOR" className="h-9 w-auto object-contain" />
          </a>
        </motion.div>

        <div className="hidden md:flex items-center gap-10 text-sm font-medium text-slate-600" role="menubar">
          {[
            { href: "#features", label: "Funcionalidades" },
            { href: "#comparison", label: "Por que nós" },
            { href: "#testimonials", label: "Depoimentos" },
            { href: "#pricing", label: "Planos" }
          ].map((link) => (
            <motion.a 
              key={link.href}
              href={link.href} 
              className="relative hover:text-slate-900 transition-colors py-2"
              whileHover={{ y: -1 }}
              role="menuitem" 
              data-testid={`link-${link.href.slice(1)}`}
            >
              {link.label}
              <motion.span 
                className="absolute bottom-0 left-0 w-full h-0.5 bg-yellow-400 origin-left"
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.3 }}
              />
            </motion.a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <motion.a 
            href="https://app.modogestor.com.br/login" 
            className="text-sm font-medium text-slate-600 hover:text-slate-900 hidden md:block transition-colors"
            whileHover={{ x: 2 }}
            data-testid="link-login"
          >
            Entrar
          </motion.a>
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
            <Button 
              className="font-semibold text-slate-900 bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 hidden md:flex rounded-xl px-6 shadow-lg shadow-yellow-500/20 border-0" 
              asChild 
              data-testid="button-cta-nav"
            >
              <a href="#pricing">Começar Grátis <ArrowRight className="ml-2 w-4 h-4" /></a>
            </Button>
          </motion.div>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden rounded-xl" aria-label="Abrir menu" data-testid="button-mobile-menu">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent className="bg-white/95 backdrop-blur-xl">
              <nav className="flex flex-col gap-6 mt-12" aria-label="Menu mobile">
                {["Funcionalidades", "Por que nós", "Depoimentos", "Planos"].map((label, i) => (
                  <motion.a 
                    key={label}
                    href={`#${["features", "comparison", "testimonials", "pricing"][i]}`} 
                    className="text-xl font-medium text-slate-900 hover:text-yellow-600 transition-colors"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    {label}
                  </motion.a>
                ))}
                <div className="h-px bg-slate-100 my-4" aria-hidden="true" />
                <a href="https://app.modogestor.com.br/login" className="text-lg font-medium text-slate-600" data-testid="mobile-link-login">Entrar</a>
                <Button className="w-full font-bold text-slate-900 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-xl h-14 mt-4" asChild data-testid="mobile-button-cta">
                  <a href="#pricing">Começar Grátis</a>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.nav>
  );
};

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={containerRef} className="relative min-h-[95vh] flex items-center overflow-hidden bg-gradient-to-b from-slate-50 via-white to-white">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <GlowOrb className="w-[800px] h-[800px] -top-40 -right-40" color="yellow" />
        <GlowOrb className="w-[600px] h-[600px] top-1/2 -left-60" color="blue" />
        <motion.div 
          className="absolute top-20 right-1/4 w-3 h-3 rounded-full bg-yellow-400"
          animate={{ y: [0, -20, 0], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        <motion.div 
          className="absolute bottom-40 left-1/3 w-2 h-2 rounded-full bg-blue-400"
          animate={{ y: [0, 20, 0], opacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: 5, repeat: Infinity, delay: 1 }}
        />
        <motion.div 
          className="absolute top-1/3 left-20 w-4 h-4 rounded-full bg-green-300"
          animate={{ y: [0, -15, 0], opacity: [0.4, 0.9, 0.4] }}
          transition={{ duration: 6, repeat: Infinity, delay: 2 }}
        />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-12 items-center">
          
          <motion.div 
            style={{ y, opacity }}
            className="flex flex-col gap-8 max-w-2xl"
          >
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-slate-900/5 border border-slate-200/50 text-sm font-medium text-slate-700 w-fit backdrop-blur-sm"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
              </span>
              +800 instituições via Open Finance
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.05]"
            >
              Faturamento
              <br />
              é vaidade.
              <br />
              <span className="relative inline-block">
                <span className="relative z-10 bg-gradient-to-r from-yellow-400 to-yellow-500 bg-clip-text text-transparent">
                  Lucro é sanidade.
                </span>
                <motion.svg 
                  className="absolute w-full h-4 -bottom-2 left-0 text-yellow-300/60" 
                  viewBox="0 0 100 10" 
                  preserveAspectRatio="none"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: 0.8 }}
                >
                  <motion.path 
                    d="M0 5 Q 25 0, 50 5 T 100 5" 
                    stroke="currentColor" 
                    strokeWidth="4" 
                    fill="none"
                    strokeLinecap="round"
                  />
                </motion.svg>
              </span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-xl text-slate-600 leading-relaxed max-w-lg"
            >
              Conecte seus bancos, automatize a conciliação e veja seu 
              <strong className="text-slate-900"> lucro líquido real</strong> em tempo real. 
              Sem planilhas. Sem erros.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 mt-2"
            >
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Button 
                  size="lg" 
                  className="text-lg font-bold bg-gradient-to-r from-yellow-400 to-yellow-500 text-slate-900 hover:from-yellow-500 hover:to-yellow-600 px-8 h-16 rounded-2xl shadow-xl shadow-yellow-500/25 border-0" 
                  asChild
                >
                  <a href="#pricing" className="flex items-center gap-3">
                    TESTE GRÁTIS 14 DIAS 
                    <ArrowRight className="w-5 h-5" />
                  </a>
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Button 
                  size="lg" 
                  variant="outline"
                  className="text-lg font-medium border-2 border-slate-200 text-slate-700 hover:bg-slate-50 px-8 h-16 rounded-2xl" 
                  asChild
                >
                  <a href="#features" className="flex items-center gap-3">
                    <Play className="w-5 h-5 fill-current" />
                    Ver como funciona
                  </a>
                </Button>
              </motion.div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="flex flex-wrap items-center gap-6 text-sm text-slate-500 font-medium pt-4"
            >
              {[
                "Sem cartão para testar",
                "Setup em 10 minutos",
                "Cancele quando quiser"
              ].map((text, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center">
                    <Check className="w-3 h-3 text-green-600" />
                  </div>
                  {text}
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Hero Image - Dashboard Mockup */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.4, 0.25, 1] }}
            className="relative flex justify-center lg:justify-end"
          >
            <motion.div 
              className="relative"
              whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              {/* Glow behind mockup */}
              <div className="absolute -inset-8 bg-gradient-to-br from-yellow-400/20 via-yellow-300/10 to-transparent rounded-[40px] blur-2xl" />
              
              {/* Main mockup */}
              <div className="relative bg-white rounded-3xl shadow-2xl shadow-slate-900/10 overflow-hidden border border-slate-200/50">
                <img 
                  src={dashboardMockup} 
                  alt="Dashboard modoGESTOR" 
                  className="w-full max-w-[600px] h-auto"
                />
              </div>

              {/* Floating badge */}
              <motion.div 
                className="absolute -bottom-4 -left-4 md:-left-8 bg-white rounded-2xl shadow-xl px-5 py-4 border border-slate-100"
                initial={{ opacity: 0, x: -20, y: 0 }}
                animate={{ opacity: 1, x: 0, y: [-6, 6, -6] }}
                transition={{ 
                  opacity: { delay: 1, duration: 0.6, ease: [0.25, 0.4, 0.25, 1] },
                  x: { delay: 1, duration: 0.6, ease: [0.25, 0.4, 0.25, 1] },
                  y: { duration: 6, repeat: Infinity, ease: [0.45, 0.05, 0.55, 0.95] }
                }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 font-medium">Lucro do mês</div>
                    <div className="text-xl font-bold text-green-600">+R$ 16.930</div>
                  </div>
                </div>
              </motion.div>

              {/* Connected banks badge */}
              <motion.div 
                className="absolute -top-4 -right-4 md:-right-8 bg-white rounded-2xl shadow-xl px-4 py-3 border border-slate-100"
                initial={{ opacity: 0, x: 20, y: 0 }}
                animate={{ opacity: 1, x: 0, y: [-5, 5, -5] }}
                transition={{ 
                  opacity: { delay: 1.2, duration: 0.6, ease: [0.25, 0.4, 0.25, 1] },
                  x: { delay: 1.2, duration: 0.6, ease: [0.25, 0.4, 0.25, 1] },
                  y: { duration: 7, repeat: Infinity, ease: [0.45, 0.05, 0.55, 0.95] }
                }}
              >
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {[itauLogo, nubankLogo, interLogo].map((logo, i) => (
                      <img 
                        key={i} 
                        src={logo} 
                        alt="" 
                        className="w-8 h-8 rounded-full border-2 border-white object-contain bg-white"
                      />
                    ))}
                  </div>
                  <span className="text-sm font-semibold text-slate-700">+3 bancos</span>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const TrustedBy = () => {
  const bankLogos = [
    { src: itauLogo, alt: "Itaú" },
    { src: bradescoLogo, alt: "Bradesco" },
    { src: nubankLogo, alt: "Nubank" },
    { src: interLogo, alt: "Banco Inter" },
    { src: santanderLogo, alt: "Santander" },
    { src: caixaLogo, alt: "Caixa" }
  ];

  return (
    <section className="py-16 bg-white border-y border-slate-100">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          className="text-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
        >
          <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">
            Conecte seus bancos via Open Finance
          </p>
        </motion.div>

        <motion.div 
          className="flex flex-wrap justify-center items-center gap-8 md:gap-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
        >
          {bankLogos.map((logo, i) => (
            <motion.div 
              key={i} 
              className="group"
              variants={smoothFadeUp}
              whileHover={{ y: -3, scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <div className="w-20 h-20 md:w-24 md:h-24 bg-white rounded-2xl flex items-center justify-center p-5 shadow-sm border border-slate-100 group-hover:border-yellow-300/50 group-hover:shadow-lg group-hover:shadow-yellow-500/10 transition-all duration-300">
                <img 
                  src={logo.src} 
                  alt={logo.alt}
                  className="w-full h-full object-contain grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300"
                  loading="lazy"
                />
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.p 
          className="text-center text-slate-400 text-sm mt-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          E mais de <strong className="text-slate-600">800 instituições</strong> via Open Finance
        </motion.p>
      </div>
    </section>
  );
};

// Feature Showcase Component - Bento Grid with Mockups
const FeatureShowcase = () => {
  return (
    <section id="features" className="py-24 md:py-32 bg-slate-50 relative overflow-hidden">
      <GlowOrb className="w-[600px] h-[600px] -top-60 -left-60" color="blue" />
      <GlowOrb className="w-[500px] h-[500px] bottom-0 right-0" color="yellow" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          <motion.div 
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-100 text-yellow-800 text-sm font-semibold mb-6"
            whileHover={{ scale: 1.02 }}
          >
            <Sparkles className="w-4 h-4" />
            Funcionalidades Premium
          </motion.div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6 leading-tight">
            Tudo que você precisa.
            <br />
            <span className="text-slate-400">Nada que você não precisa.</span>
          </h2>
          <p className="text-xl text-slate-600">
            Ferramentas poderosas com interface simples. 
            Resultados em minutos, não horas.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-auto">
          
          {/* Feature 1 - Dashboard - Large */}
          <motion.div 
            className="lg:col-span-2 lg:row-span-2 group"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7 }}
          >
            <div className="h-full bg-white rounded-3xl border border-slate-200/50 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-500 overflow-hidden">
              <div className="p-8 pb-0">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-yellow-400 to-yellow-500 flex items-center justify-center shadow-lg shadow-yellow-500/25">
                    <LayoutDashboard className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">Dashboard Inteligente</h3>
                    <p className="text-slate-600">
                      Visão completa do seu financeiro em uma tela. Receitas, despesas, lucro e fluxo de caixa atualizados em tempo real.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 mb-6">
                  {["Saldo em tempo real", "Top fornecedores", "Top clientes", "Ações rápidas"].map((tag) => (
                    <span key={tag} className="px-3 py-1.5 bg-slate-100 rounded-full text-xs font-medium text-slate-600">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <motion.div 
                className="relative"
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent z-10 pointer-events-none" />
                <img 
                  src={dashboardMockup} 
                  alt="Dashboard modoGESTOR"
                  className="w-full rounded-t-2xl shadow-inner"
                />
              </motion.div>
            </div>
          </motion.div>

          {/* Feature 2 - Bank Connection */}
          <motion.div 
            className="group"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div className="h-full bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl border border-slate-700/50 shadow-sm hover:shadow-xl hover:shadow-slate-900/20 transition-all duration-500 overflow-hidden p-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-yellow-400" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">Piloto Automático</h3>
                  <p className="text-slate-400 text-sm">
                    Conecte bancos via Open Finance e deixe a conciliação automática.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 mb-4">
                <Badge className="bg-green-500/20 text-green-400 border-0">2 bancos</Badge>
                <Badge className="bg-yellow-500/20 text-yellow-400 border-0">Conectado</Badge>
              </div>
              <div className="space-y-3">
                {[
                  { name: "InfinitePay", status: "Atualizado" },
                  { name: "Inter Empresas", status: "Conectado" }
                ].map((bank, i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                    <span className="text-white text-sm font-medium">{bank.name}</span>
                    <span className="text-green-400 text-xs">{bank.status}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Feature 3 - DRE */}
          <motion.div 
            className="group"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="h-full bg-white rounded-3xl border border-slate-200/50 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-500 overflow-hidden p-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-400 to-green-500 flex items-center justify-center shadow-lg shadow-green-500/25">
                  <PieChart className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-1">DRE Automático</h3>
                  <p className="text-slate-600 text-sm">
                    Saiba se sua empresa dá lucro ou prejuízo em 1 clique.
                  </p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 bg-green-50 rounded-xl">
                  <span className="text-slate-700 text-sm font-medium">Receita Bruta</span>
                  <span className="text-green-600 font-bold">R$ 15.520</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-red-50 rounded-xl">
                  <span className="text-slate-700 text-sm font-medium">Despesas</span>
                  <span className="text-red-500 font-bold">R$ 6.291</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-slate-900 rounded-xl">
                  <span className="text-white text-sm font-medium">Lucro Líquido</span>
                  <span className="text-yellow-400 font-bold text-lg">R$ 9.228</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Feature 4 - Cash Flow - Wide */}
          <motion.div 
            className="lg:col-span-2 group"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <div className="h-full bg-white rounded-3xl border border-slate-200/50 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-500 overflow-hidden">
              <div className="p-8 pb-0">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-6">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-400 to-blue-500 flex items-center justify-center shadow-lg shadow-blue-500/25">
                      <LineChart className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-slate-900 mb-2">Fluxo de Caixa</h3>
                      <p className="text-slate-600">
                        Preveja o futuro do seu caixa. Saiba quando vai faltar dinheiro antes que aconteça.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="text-center p-4 bg-green-50 rounded-xl">
                      <div className="text-green-600 font-bold text-lg">R$ 8.000</div>
                      <div className="text-slate-500 text-xs">Receitas</div>
                    </div>
                    <div className="text-center p-4 bg-red-50 rounded-xl">
                      <div className="text-red-500 font-bold text-lg">R$ 5.215</div>
                      <div className="text-slate-500 text-xs">Despesas</div>
                    </div>
                    <div className="text-center p-4 bg-slate-900 rounded-xl">
                      <div className="text-yellow-400 font-bold text-lg">R$ 2.785</div>
                      <div className="text-slate-400 text-xs">Saldo</div>
                    </div>
                  </div>
                </div>
              </div>
              <motion.div 
                className="relative h-48 overflow-hidden"
                whileHover={{ y: -3 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent z-10 pointer-events-none" />
                <img 
                  src={cashflowMockup} 
                  alt="Fluxo de Caixa modoGESTOR"
                  className="w-full object-cover object-top"
                />
              </motion.div>
            </div>
          </motion.div>

          {/* Feature 5 - AI Assistant */}
          <motion.div 
            className="group"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            <div className="h-full bg-gradient-to-br from-purple-600 to-purple-700 rounded-3xl border border-purple-500/30 shadow-sm hover:shadow-xl hover:shadow-purple-500/20 transition-all duration-500 overflow-hidden p-8 relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl" />
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <Badge className="bg-white/20 text-white border-0 text-xs">IA Financeira</Badge>
                </div>
                <h3 className="text-xl font-bold text-white mb-3">Consultor 24h</h3>
                <p className="text-purple-200 text-sm mb-6">
                  IA analisa seus dados e encontra onde você está perdendo dinheiro.
                </p>
                <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    <span className="text-white/80 text-xs font-mono">Analisando...</span>
                  </div>
                  <div className="space-y-2">
                    <div className="h-2 bg-white/20 rounded w-full" />
                    <div className="h-2 bg-white/20 rounded w-4/5" />
                    <div className="h-2 bg-white/20 rounded w-3/5" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

// Comparison Section
const ComparisonSection = () => {
  const comparisons = [
    { 
      label: "Tempo gasto por semana", 
      modogestor: "10 min", 
      planilha: "4-6 horas", 
      banco: "2 horas" 
    },
    { 
      label: "Conciliação bancária", 
      modogestor: "Automática", 
      planilha: "Manual", 
      banco: "Não faz" 
    },
    { 
      label: "DRE (Lucro real)", 
      modogestor: "1 clique", 
      planilha: "Complexo", 
      banco: "Não existe" 
    },
    { 
      label: "Risco de erros", 
      modogestor: "Zero", 
      planilha: "Alto", 
      banco: "Médio" 
    }
  ];

  return (
    <section id="comparison" className="py-24 md:py-32 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Por que empresas estão migrando
          </h2>
          <p className="text-xl text-slate-600">
            Compare o que você perde usando métodos antigos
          </p>
        </motion.div>

        <motion.div 
          className="max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
        >
          <div className="bg-slate-50 rounded-3xl border border-slate-200/50 overflow-hidden">
            {/* Header */}
            <div className="grid grid-cols-4 gap-4 p-6 bg-white border-b border-slate-100">
              <div className="text-slate-500 font-medium text-sm">Critério</div>
              <div className="text-center">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full text-slate-900 font-bold text-sm shadow-lg shadow-yellow-500/25">
                  modoGESTOR
                </div>
              </div>
              <div className="text-center text-slate-500 font-medium text-sm">Planilhas</div>
              <div className="text-center text-slate-500 font-medium text-sm">Bancos</div>
            </div>

            {/* Rows */}
            {comparisons.map((row, i) => (
              <motion.div 
                key={i}
                className="grid grid-cols-4 gap-4 p-6 border-b border-slate-100 last:border-0 hover:bg-white transition-colors"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="text-slate-700 font-medium text-sm">{row.label}</div>
                <div className="text-center">
                  <span className="inline-flex items-center gap-2 text-green-600 font-bold text-sm">
                    <CheckCircle2 className="w-4 h-4" />
                    {row.modogestor}
                  </span>
                </div>
                <div className="text-center text-slate-400 text-sm">{row.planilha}</div>
                <div className="text-center text-slate-400 text-sm">{row.banco}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div 
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
            <Button 
              size="lg" 
              className="font-bold bg-gradient-to-r from-yellow-400 to-yellow-500 text-slate-900 hover:from-yellow-500 hover:to-yellow-600 rounded-2xl px-8 h-14 shadow-lg shadow-yellow-500/25" 
              asChild
            >
              <a href="#pricing">
                Quero automatizar minha gestão <ArrowRight className="ml-2 w-5 h-5" />
              </a>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

// Social Proof / Testimonials
const SocialProof = () => {
  const stats = [
    { value: "500+", label: "Empresas" },
    { value: "R$ 1.2M", label: "Economia identificada" },
    { value: "15+", label: "Segmentos" },
    { value: "4.8/5", label: "Avaliação" }
  ];

  const testimonials = [
    {
      name: "Ricardo Almeida",
      role: "Dono de Barbearia",
      text: "Eu misturava o dinheiro do corte com o do almoço. O modoGESTOR foi o único que consegui usar sem curso.",
      metric: "30% economia",
      avatar: "RA"
    },
    {
      name: "Fernanda Lima",
      role: "Consultora de Marketing",
      text: "Conectei meu Nubank PJ e o sistema puxou tudo. O que eu levava 4 horas no domingo, agora faço em 10 minutos.",
      metric: "4h → 10min",
      avatar: "FL"
    },
    {
      name: "Carlos Eduardo",
      role: "Pequeno Varejista",
      text: "Fiquei com receio da mensalidade, mas na primeira semana o sistema achou taxas duplicadas. Se pagou por 1 ano.",
      metric: "ROI em 1 semana",
      avatar: "CE"
    }
  ];

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-slate-50 relative overflow-hidden">
      <GlowOrb className="w-[500px] h-[500px] top-0 left-1/2 -translate-x-1/2" color="yellow" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Stats */}
        <motion.div 
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
        >
          {stats.map((stat, i) => (
            <motion.div 
              key={i}
              className="text-center p-6 bg-white rounded-2xl border border-slate-200/50 shadow-sm"
              variants={smoothFadeUp}
              whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <div className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">{stat.value}</div>
              <div className="text-sm text-slate-500 font-medium uppercase tracking-wide">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Testimonials */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            O que nossos clientes dizem
          </h2>
          <p className="text-xl text-slate-600">
            Histórias reais de empresas que transformaram sua gestão
          </p>
        </motion.div>

        <motion.div 
          className="grid md:grid-cols-3 gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
        >
          {testimonials.map((t, i) => (
            <motion.div 
              key={i}
              variants={smoothFadeUp}
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <Card className="h-full bg-white border-slate-200/50 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-500 rounded-3xl">
                <CardContent className="p-8">
                  {/* Stars */}
                  <div className="flex gap-1 mb-6">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  
                  {/* Quote */}
                  <blockquote className="text-slate-700 text-lg leading-relaxed mb-8">
                    "{t.text}"
                  </blockquote>
                  
                  {/* Author */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-slate-200 to-slate-300 flex items-center justify-center font-bold text-slate-600">
                        {t.avatar}
                      </div>
                      <div>
                        <div className="font-bold text-slate-900">{t.name}</div>
                        <div className="text-sm text-slate-500">{t.role}</div>
                      </div>
                    </div>
                    <Badge className="bg-green-100 text-green-700 border-0">{t.metric}</Badge>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// Pricing Section
const Pricing = () => {
  const [isYearly, setIsYearly] = useState(false);

  const plans = [
    {
      name: "Mensal",
      price: "59,90",
      originalPrice: "129,90",
      period: "/mês",
      description: "Cobrado mensalmente. Cancele quando quiser.",
      features: [
        "Receitas, despesas e fluxo de caixa",
        "Assistente IA",
        "DRE e Balanço",
        "Integração bancária automática"
      ],
      cta: "TESTAR MENSAL GRÁTIS",
      popular: !isYearly
    },
    {
      name: "Anual",
      price: "599,00",
      savings: "Economize R$ 119,80",
      period: "/ano",
      monthlyEquivalent: "R$ 49,92/mês",
      description: "Cobrado anualmente.",
      features: [
        "Todas as funcionalidades do Mensal",
        "Prioridade no suporte",
        "Mentoria de setup inicial"
      ],
      cta: "TESTAR ANUAL GRÁTIS",
      popular: isYearly
    }
  ];

  return (
    <section id="pricing" className="py-24 md:py-32 bg-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-800 via-slate-900 to-slate-950" />
      <GlowOrb className="w-[600px] h-[600px] top-0 left-1/2 -translate-x-1/2 opacity-30" color="yellow" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Investimento que salva empresas
          </h2>
          <p className="text-xl text-slate-400 mb-10">
            Custa menos que uma pizza e evita a falência do seu negócio.
          </p>

          {/* Toggle */}
          <div className="inline-flex items-center gap-4 p-2 bg-slate-800 rounded-2xl">
            <span className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${!isYearly ? 'bg-white text-slate-900' : 'text-slate-400'}`}>
              Mensal
            </span>
            <Switch 
              checked={isYearly} 
              onCheckedChange={setIsYearly} 
              className="data-[state=checked]:bg-yellow-500" 
            />
            <span className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${isYearly ? 'bg-yellow-500 text-slate-900' : 'text-slate-400'}`}>
              Anual <span className="text-xs ml-1">(-20%)</span>
            </span>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <Card className={`h-full relative overflow-hidden transition-all duration-300 rounded-3xl ${
                plan.popular 
                  ? 'bg-white border-yellow-400/50 shadow-xl shadow-yellow-500/10' 
                  : 'bg-slate-800 border-slate-700'
              }`}>
                {plan.popular && (
                  <div className="absolute top-0 right-0 bg-gradient-to-r from-yellow-400 to-yellow-500 text-slate-900 text-xs font-bold px-4 py-1.5 rounded-bl-2xl">
                    MAIS POPULAR
                  </div>
                )}
                <CardHeader className="pb-4">
                  <Badge className={`w-fit mb-4 ${plan.popular ? 'bg-yellow-100 text-yellow-800' : 'bg-yellow-500/20 text-yellow-400'} border-0`}>
                    🎁 14 dias grátis
                  </Badge>
                  <CardTitle className={`text-2xl ${plan.popular ? 'text-slate-900' : 'text-white'}`}>
                    {plan.name}
                  </CardTitle>
                  <div className="mt-4">
                    {plan.originalPrice && (
                      <span className="text-slate-400 line-through text-sm block">
                        R$ {plan.originalPrice}
                      </span>
                    )}
                    {plan.savings && (
                      <span className="text-green-500 font-bold text-sm block mb-1">
                        {plan.savings}
                      </span>
                    )}
                    <div className="flex items-baseline gap-1">
                      <span className={`text-5xl font-bold ${plan.popular ? 'text-slate-900' : 'text-white'}`}>
                        R$ {plan.price}
                      </span>
                      <span className={plan.popular ? 'text-slate-500' : 'text-slate-400'}>
                        {plan.period}
                      </span>
                    </div>
                    {plan.monthlyEquivalent && (
                      <div className="text-sm text-slate-500 mt-2">{plan.monthlyEquivalent}</div>
                    )}
                  </div>
                  <CardDescription className={plan.popular ? 'text-slate-500' : 'text-slate-400'}>
                    {plan.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-4">
                    {plan.features.map((feature, j) => (
                      <li key={j} className="flex items-center gap-3">
                        <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                          plan.popular ? 'bg-green-100' : 'bg-green-500/20'
                        }`}>
                          <Check className={`w-3 h-3 ${plan.popular ? 'text-green-600' : 'text-green-400'}`} />
                        </div>
                        <span className={`text-sm ${plan.popular ? 'text-slate-700' : 'text-slate-300'}`}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <motion.div className="w-full" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button 
                      className={`w-full h-14 font-bold rounded-2xl ${
                        plan.popular 
                          ? 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-slate-900 hover:from-yellow-500 hover:to-yellow-600 shadow-lg shadow-yellow-500/25' 
                          : 'bg-white text-slate-900 hover:bg-slate-100'
                      }`}
                    >
                      {plan.cta}
                    </Button>
                  </motion.div>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// FAQ Section
const FAQ = () => {
  const faqs = [
    {
      q: "Preciso de cartão de crédito para testar?",
      a: "Sim, para ativar seu período gratuito de 14 dias é necessário um cartão de crédito. Você não será cobrado se cancelar dentro do período de teste."
    },
    {
      q: "É seguro conectar minha conta bancária?",
      a: "Sim. Usamos tecnologia Open Finance regulamentada pelo Banco Central com criptografia de nível bancário. Não armazenamos suas senhas."
    },
    {
      q: "O modoGESTOR é ideal para MEI?",
      a: "Sim! O modoGESTOR foi desenvolvido especialmente para MEIs e pequenas empresas que querem profissionalizar sua gestão financeira."
    },
    {
      q: "Posso cancelar quando quiser?",
      a: "Sim. Sem burocracia, sem taxas, sem letra miúda. Você tem total controle da sua assinatura."
    },
    {
      q: "Quanto tempo leva para ver resultados?",
      a: "A maioria dos usuários identifica oportunidades de economia já na primeira semana de uso."
    }
  ];

  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Perguntas frequentes
          </h2>
          <p className="text-xl text-slate-600">
            Tire suas dúvidas sobre o modoGESTOR
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, i) => (
              <AccordionItem 
                key={i} 
                value={`item-${i}`}
                className="bg-slate-50 rounded-2xl border-none px-6"
              >
                <AccordionTrigger className="text-left font-semibold text-slate-900 hover:no-underline py-6">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-slate-600 pb-6">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};

// Final CTA
const FinalCTA = () => {
  return (
    <section className="py-24 md:py-32 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden">
      <GlowOrb className="w-[800px] h-[800px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" color="yellow" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div 
          className="text-center max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-8 leading-tight">
            Pronto para ver seu
            <br />
            <span className="bg-gradient-to-r from-yellow-400 to-yellow-500 bg-clip-text text-transparent">
              lucro real?
            </span>
          </h2>
          <p className="text-xl text-slate-600 mb-10">
            Junte-se a mais de 500 empresas que já transformaram sua gestão financeira.
          </p>
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
            <Button 
              size="lg" 
              className="text-lg font-bold bg-gradient-to-r from-yellow-400 to-yellow-500 text-slate-900 hover:from-yellow-500 hover:to-yellow-600 px-10 h-16 rounded-2xl shadow-xl shadow-yellow-500/25 border-0" 
              asChild
            >
              <a href="#pricing">
                COMEÇAR TESTE GRÁTIS <ArrowRight className="ml-3 w-5 h-5" />
              </a>
            </Button>
          </motion.div>
          <p className="text-sm text-slate-500 mt-6">
            14 dias grátis • Sem compromisso • Cancele quando quiser
          </p>
        </motion.div>
      </div>
    </section>
  );
};

// Footer
const Footer = () => {
  return (
    <footer className="py-16 bg-slate-900 text-slate-400">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <img src={logoLight} alt="modoGESTOR" className="h-10 mb-6" />
            <p className="text-slate-500 max-w-sm mb-6">
              O ERP financeiro que automatiza seu fluxo de caixa, DRE e conciliação bancária para MEIs e PMEs.
            </p>
            <div className="flex gap-4">
              {["linkedin", "instagram", "youtube"].map((social) => (
                <a 
                  key={social}
                  href="#" 
                  className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center hover:bg-slate-700 transition-colors"
                >
                  <span className="sr-only">{social}</span>
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-4">Produto</h4>
            <ul className="space-y-3">
              {["Funcionalidades", "Preços", "Integrações", "Roadmap"].map((link) => (
                <li key={link}>
                  <a href="#" className="hover:text-white transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-4">Empresa</h4>
            <ul className="space-y-3">
              {["Sobre", "Blog", "Carreiras", "Contato"].map((link) => (
                <li key={link}>
                  <a href="#" className="hover:text-white transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm">© 2024 modoGESTOR. Todos os direitos reservados.</p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
            <a href="#" className="hover:text-white transition-colors">Privacidade</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Main Landing Page Component
export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Navbar />
      <Hero />
      <TrustedBy />
      <FeatureShowcase />
      <ComparisonSection />
      <SocialProof />
      <Pricing />
      <FAQ />
      <FinalCTA />
      <Footer />
      
      {/* Floating Elements */}
      <BackToTopButton />
      <WhatsAppButton />
      <StickyMobileCTA />
      <LiveCounter />
    </div>
  );
}
