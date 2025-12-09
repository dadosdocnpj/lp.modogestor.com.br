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
  Phone
} from "lucide-react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState, useEffect } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Switch } from "@/components/ui/switch";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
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

  if (!isVisible) return null;

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      onClick={scrollToTop}
      className="fixed bottom-24 md:bottom-6 right-6 z-40 w-12 h-12 bg-slate-900 text-white rounded-full shadow-lg hover:bg-slate-800 transition-colors flex items-center justify-center"
      aria-label="Voltar ao topo"
      data-testid="button-back-to-top"
    >
      <ArrowUp className="w-5 h-5" />
    </motion.button>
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
      transition={{ delay: 1 }}
      className="fixed bottom-20 md:bottom-6 right-6 z-50 w-14 h-14 bg-green-500 text-white rounded-full shadow-lg hover:bg-green-600 transition-colors flex items-center justify-center hover:scale-110"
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

  if (!isVisible) return null;

  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      exit={{ y: 100 }}
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-white border-t border-slate-200 p-3 shadow-lg"
      role="complementary"
      aria-label="Ação rápida"
    >
      <Button 
        className="w-full font-bold text-slate-900 bg-primary hover:bg-yellow-500 h-12" 
        asChild
        data-testid="button-sticky-cta"
      >
        <a href="#pricing">
          TESTE GRÁTIS POR 14 DIAS <ArrowRight className="ml-2 w-4 h-4" aria-hidden="true" />
        </a>
      </Button>
    </motion.div>
  );
};

const LiveCounter = () => {
  const [count, setCount] = useState(143);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount(prev => prev + Math.floor(Math.random() * 2));
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 2 }}
      className="fixed left-6 bottom-6 z-30 hidden lg:flex items-center gap-3 bg-white/90 backdrop-blur-sm px-4 py-3 rounded-full shadow-lg border border-slate-100"
      data-testid="live-counter"
    >
      <span className="relative flex h-3 w-3">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
      </span>
      <span className="text-sm font-medium text-slate-700">
        <strong className="text-slate-900">{count}</strong> empresas testando esta semana
      </span>
    </motion.div>
  );
};

// Assets
import logoDark from "@assets/modoGESTOR_preta_1765119699203.png";
import logoLight from "@assets/modoGESTOR_branca_1765119699203.png";
import itauLogo from "@assets/2023_Itaú_Unibanco_Logo_1765121388827.png";
import bradescoLogo from "@assets/bradesco-logo-4_1765121388828.png";
import nubankLogo from "@assets/nubank-logo-2_1765121388828.png";
import interLogo from "@assets/banco_inter_png_1765121388827.png";
import santanderLogo from "@assets/png-clipart-santander-bank-santander-group-santander-securitie_1765121388829.png";
import caixaLogo from "@assets/caixa-logo-png_1765121388828.png";

// --- COMPONENTS ---

const Navbar = () => {
  return (
    <nav 
      className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md border-slate-200"
      role="navigation"
      aria-label="Navegação principal"
    >
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <a href="#" className="flex items-center" aria-label="modoGESTOR - Página inicial" data-testid="link-logo">
            <img src={logoDark} alt="modoGESTOR" className="h-8 w-auto object-contain" />
          </a>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600" role="menubar">
          <a href="#features" className="hover:text-primary transition-colors" role="menuitem" data-testid="link-features">Funcionalidades</a>
          <a href="#comparison" className="hover:text-primary transition-colors" role="menuitem" data-testid="link-comparison">Comparação</a>
          <a href="#testimonials" className="hover:text-primary transition-colors" role="menuitem" data-testid="link-testimonials">Depoimentos</a>
          <a href="#pricing" className="hover:text-primary transition-colors" role="menuitem" data-testid="link-pricing">Planos</a>
        </div>

        <div className="flex items-center gap-4">
          <a 
            href="https://app.modogestor.com.br/login" 
            className="text-sm font-medium text-slate-600 hover:text-primary hidden md:block"
            data-testid="link-login"
          >
            Entrar
          </a>
          <Button className="font-bold text-slate-900 bg-primary hover:bg-yellow-500 hidden md:flex" asChild data-testid="button-cta-nav">
            <a href="#pricing">Começar Grátis (14 dias) <ArrowRight className="ml-2 w-4 h-4" /></a>
          </Button>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden" aria-label="Abrir menu" data-testid="button-mobile-menu">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <nav className="flex flex-col gap-4 mt-8" aria-label="Menu mobile">
                <a href="#features" className="text-lg font-medium" data-testid="mobile-link-features">Funcionalidades</a>
                <a href="#comparison" className="text-lg font-medium" data-testid="mobile-link-comparison">Comparação</a>
                <a href="#testimonials" className="text-lg font-medium" data-testid="mobile-link-testimonials">Depoimentos</a>
                <a href="#pricing" className="text-lg font-medium" data-testid="mobile-link-pricing">Planos</a>
                <div className="h-px bg-slate-100 my-2" aria-hidden="true" />
                <a href="https://app.modogestor.com.br/login" className="text-lg font-medium" data-testid="mobile-link-login">Entrar</a>
                <Button className="w-full font-bold text-slate-900 bg-primary hover:bg-yellow-500" asChild data-testid="mobile-button-cta">
                  <a href="#pricing">Começar Grátis (14 dias)</a>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
};

const HeroDashboard = () => {
  return (
    <div className="relative w-full max-w-[600px] bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-visible mx-auto lg:mx-0">
      {/* Fake Browser Header */}
      <div className="h-8 bg-slate-50 border-b border-slate-100 flex items-center px-4 gap-2">
        <div className="w-3 h-3 rounded-full bg-red-400/80" />
        <div className="w-3 h-3 rounded-full bg-yellow-400/80" />
        <div className="w-3 h-3 rounded-full bg-green-400/80" />
        <div className="ml-4 w-1/2 h-4 bg-slate-200/50 rounded-full" />
      </div>

      {/* Dashboard Content */}
      <div className="p-4 sm:p-6 grid grid-cols-12 gap-4 bg-slate-50/30">
        {/* Sidebar */}
        <div className="col-span-2 hidden sm:flex flex-col gap-4 pt-2">
          <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center mb-4">
            <TrendingUp className="w-5 h-5 text-primary-foreground" />
          </div>
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="w-full aspect-square rounded-lg bg-slate-200/50" />
          ))}
        </div>

        {/* Main Content */}
        <div className="col-span-12 sm:col-span-10 flex flex-col gap-3 sm:gap-4 pb-20 sm:pb-0">
          {/* Header */}
          <div className="flex justify-between items-center mb-2">
            <div>
              <div className="h-4 w-32 bg-slate-200 rounded mb-1" />
              <div className="h-3 w-20 bg-slate-100 rounded" />
            </div>
            <div className="flex gap-2">
               <div className="h-8 w-8 rounded-full bg-slate-200" />
            </div>
          </div>

          {/* Cards Row */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
            <div className="bg-white p-2 sm:p-3 rounded-xl shadow-sm border border-slate-100 h-full flex flex-col justify-center">
               <div className="text-[10px] sm:text-xs text-slate-400 mb-1">Receita Mensal</div>
               <div className="text-xs sm:text-sm font-bold text-green-600">R$ 45.280</div>
            </div>
            <div className="bg-white p-2 sm:p-3 rounded-xl shadow-sm border border-slate-100 h-full flex flex-col justify-center">
               <div className="text-[10px] sm:text-xs text-slate-400 mb-1">Despesas</div>
               <div className="text-xs sm:text-sm font-bold text-red-500">R$ 28.350</div>
            </div>
            <div className="bg-slate-900 p-2 sm:p-3 rounded-xl shadow-sm text-white col-span-2 sm:col-span-1 flex flex-col justify-center h-full">
               <div className="text-[10px] sm:text-xs text-slate-400 mb-1">Lucro Real</div>
               <div className="text-xs sm:text-sm font-bold text-primary">R$ 16.930</div>
            </div>
          </div>

          {/* Chart Area */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-4 pt-10 pb-16 relative flex items-end justify-between gap-2 min-h-[180px]">
             <div className="absolute top-4 left-4 text-xs font-bold text-slate-500">Fluxo de Caixa (7 dias)</div>
             {[30, 45, 35, 60, 50, 75, 65].map((h, i) => (
               <motion.div 
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`w-full rounded-t-sm ${i === 6 ? 'bg-primary' : 'bg-slate-100'}`}
               />
             ))}

             {/* Floating Badge - Positioned Left to avoid covering the primary bar */}
             <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 bg-white p-1.5 sm:p-2 rounded-lg shadow-lg border border-slate-100 flex items-center gap-2 z-10"
              >
                <div className="bg-green-100 p-1 rounded-md text-green-700">
                  <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4" />
                </div>
                <div>
                  <div className="text-[10px] font-semibold text-slate-500 leading-tight">Status</div>
                  <div className="text-[10px] sm:text-xs font-bold text-slate-900 leading-tight">Lucro Confirmado</div>
                </div>
              </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-12 pb-20 lg:pt-24 lg:pb-32 overflow-hidden bg-gradient-to-b from-white to-slate-50/50">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-yellow-100/40 via-transparent to-transparent -z-10" />

      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6 max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-600 w-fit">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              ERP FINANCEIRO INTELIGENTE
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
              Faturamento é vaidade, <br/>
              <span className="text-primary relative">
                Lucro é sanidade.
                <svg className="absolute w-full h-3 -bottom-1 left-0 text-yellow-200 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
                </svg>
              </span>
            </h1>

            <p className="text-lg text-slate-600 leading-relaxed max-w-lg">
              Pare de pilotar sua empresa no escuro. O <strong>modoGESTOR</strong> conecta seus bancos via <strong>Open Finance</strong>, automatiza a <strong>Conciliação Bancária</strong> e mostra seu <strong>Lucro Líquido Real</strong> em tempo real.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mt-2">
              <Button size="lg" className="text-base font-bold bg-primary text-slate-900 hover:bg-yellow-500 px-8 h-14" asChild>
                <a href="#pricing">TESTE GRÁTIS POR 14 DIAS <ArrowRight className="ml-2 w-5 h-5" /></a>
              </Button>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-6 text-sm text-slate-500 font-medium pt-4">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-500" />
                Cancele quando quiser
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-500" />
                Configuração em 10 min
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex justify-center lg:justify-end"
          >
            <HeroDashboard />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const IntegrationSection = () => {
  const bankLogos = [
    { src: itauLogo, alt: "Itaú" },
    { src: bradescoLogo, alt: "Bradesco" },
    { src: nubankLogo, alt: "Nubank" },
    { src: interLogo, alt: "Banco Inter" },
    { src: santanderLogo, alt: "Santander" },
    { src: caixaLogo, alt: "Caixa" }
  ];

  const features = [
    { title: "Conciliação automática", desc: "Seus extratos baixam e categorizam sozinhos." },
    { title: "Separação PF/PJ", desc: "Nunca mais misture contas pessoais com empresariais." },
    { title: "DRE instantâneo", desc: "Veja seu lucro real em 1 clique, sem planilhas." }
  ];

  return (
    <section className="py-20 bg-white border-b border-slate-100" aria-labelledby="integration-title">
      <div className="container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <Badge variant="secondary" className="mb-4 bg-green-100 text-green-700 hover:bg-green-100 border-none">
            Open Finance Empresarial Homologado
          </Badge>
          <h2 id="integration-title" className="text-3xl md:text-4xl font-bold mb-4">
            Sincronização automática. <br/>
            <span className="text-primary">Seus bancos conectados sem você fazer nada.</span>
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto mb-12">
            <strong>+800 instituições</strong> conectadas via Open Finance. Seus bancos, maquininhas e cartões corporativos sincronizados automaticamente. <strong>Sem digitação. Sem erro.</strong>
          </p>
        </motion.div>

        <motion.div 
          className="flex flex-wrap justify-center items-center gap-6 md:gap-8 mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
        >
          {bankLogos.map((logo, i) => (
            <motion.div 
              key={i} 
              className="w-16 h-16 md:w-20 md:h-20 bg-white rounded-2xl flex items-center justify-center p-4 shadow-sm border border-slate-100 hover:border-primary/50 hover:shadow-md transition-all duration-300 group"
              variants={fadeInUp}
              data-testid={`bank-logo-${i}`}
            >
              <img 
                src={logo.src} 
                alt={logo.alt}
                className="w-full h-full object-contain grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300"
                loading="lazy"
              />
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto text-left"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
        >
          {features.map((item, i) => (
            <motion.div key={i} className="flex gap-4" variants={fadeInUp} data-testid={`integration-feature-${i}`}>
              <div className="w-10 h-10 rounded-full bg-yellow-50 flex items-center justify-center flex-shrink-0 text-primary" aria-hidden="true">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900">{item.title}</h4>
                <p className="text-sm text-slate-500">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const PainSection = () => {
  const painPoints = [
    { icon: <Ban className="w-6 h-6 text-red-500" />, title: "Cegueira", desc: "Você vende, mas não vê a cor do dinheiro no fim do mês." },
    { icon: <AlertTriangle className="w-6 h-6 text-orange-500" />, title: "Risco Fiscal", desc: "Medo de cair na malha fina por confusão patrimonial." },
    { icon: <Landmark className="w-6 h-6 text-slate-500" />, title: "Crédito Negado", desc: "Bancos recusam empréstimo por falta de organização." },
    { icon: <Clock className="w-6 h-6 text-blue-500" />, title: "Escravidão", desc: "Perder horas digitando extrato e errando fórmulas." },
  ];

  return (
    <section className="py-24 bg-slate-50" aria-labelledby="pain-section-title">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 id="pain-section-title" className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            O erro nº 1 que quebra empresas: <br/>misturar a conta física com a jurídica.
          </h2>
        </motion.div>

        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
        >
          {painPoints.map((item, i) => (
            <motion.div key={i} variants={fadeInUp}>
              <Card className="border-none shadow-md hover:-translate-y-1 transition-transform duration-300 h-full" data-testid={`card-pain-${i}`}>
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center mb-4" aria-hidden="true">
                    {item.icon}
                  </div>
                  <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                  <p className="text-slate-500 text-sm">{item.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const ComparisonTable = () => {
  return (
    <section id="comparison" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold mb-4">A diferença entre 'achar que tem lucro' e 'ter certeza'.</h2>
          <p className="text-slate-500">Compare o que você perde usando planilhas versus ter controle real.</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px] border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="py-6 px-4 text-slate-500 font-medium w-1/3">Critério</th>
                <th className="py-6 px-4 text-slate-900 font-bold bg-yellow-50/50 rounded-t-xl w-1/4 border-t border-x border-yellow-100">modoGESTOR 🚀</th>
                <th className="py-6 px-4 text-slate-500 font-medium w-1/4">Planilhas / Excel</th>
                <th className="py-6 px-4 text-slate-500 font-medium w-1/4">Bancos Tradicionais</th>
              </tr>
            </thead>
            <tbody>
              {[
                { label: "Tempo Gasto/Semana", bad: "4 a 6 horas", mid: "2 horas", good: "10 minutos (Automático)" },
                { label: "Conciliação Bancária", bad: "Manual", mid: "Não faz", good: "Automática (Open Finance)" },
                { label: "DRE (Lucro Real)", bad: "Complexo", mid: "Não existe", good: "Pronto em 1 clique" },
                { label: "Risco de Erros", bad: "Altíssimo", mid: "Médio", good: "Zero (Dados oficiais)" },
              ].map((row, i) => (
                <tr key={i} className="group hover:bg-slate-50/50">
                  <td className="py-6 px-4 border-b border-slate-100 font-medium text-slate-700">{row.label}</td>
                  <td className="py-6 px-4 border-b border-yellow-100 bg-yellow-50/30 text-slate-900 font-bold border-x border-yellow-100 group-last:rounded-b-xl group-last:border-b-yellow-100">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-primary" />
                      {row.good}
                    </div>
                  </td>
                  <td className="py-6 px-4 border-b border-slate-100 text-slate-500">{row.bad}</td>
                  <td className="py-6 px-4 border-b border-slate-100 text-slate-500">{row.mid}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-12 text-center flex flex-col items-center gap-3">
          <Button size="lg" className="font-bold bg-primary text-slate-900 hover:bg-yellow-500" asChild>
            <a href="#pricing">Quero automatizar minha gestão</a>
          </Button>
          <span className="text-sm text-slate-500 font-medium">Teste grátis de 14 dias.</span>
        </div>
      </div>
    </section>
  );
};

const FeaturesGrid = () => {
  return (
    <section id="features" className="py-24 bg-slate-50 relative">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            A potência de um ERP Completo. <br/>A simplicidade de um App.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-auto">
          {/* Card 1 - Large Left */}
          <Card className="md:col-span-2 md:row-span-2 bg-white border-slate-100 hover:shadow-lg transition-all group overflow-hidden relative">
            <CardContent className="p-6 h-full flex flex-col justify-start z-10 relative">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
                <div className="relative z-20 max-w-full md:max-w-sm">
                  <div className="w-10 h-10 bg-slate-50 rounded-xl shadow-sm flex items-center justify-center mb-4">
                    <BarChart3 className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Lucro Real em 1 Clique</h3>
                  <p className="text-sm text-slate-500">
                    Veja seu DRE Gerencial e descubra se sua empresa dá lucro ou prejuízo. A resposta exata em 1 clique.
                  </p>
                </div>
                
                {/* Abstract Visual Representation */}
                <div className="flex items-end gap-2 h-32 md:h-40 w-full md:w-48 md:mt-4">
                   <div className="flex-1 bg-slate-100 rounded-t-lg h-[40%]" />
                   <div className="flex-1 bg-slate-200 rounded-t-lg h-[60%]" />
                   <div className="flex-1 bg-primary rounded-t-lg h-[85%] shadow-lg" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Card 2 - Top Right */}
          <Card className="bg-white border-slate-100 hover:shadow-lg transition-all group">
            <CardContent className="p-5 h-full flex flex-col">
              <div className="w-10 h-10 bg-yellow-50 rounded-xl flex items-center justify-center mb-3 text-yellow-600">
                <LayoutDashboard className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold mb-1">Fim da Digitação</h3>
              <p className="text-sm text-slate-500">
                Use a Conciliação Bancária para baixar e categorizar seus extratos automaticamente.
              </p>
            </CardContent>
          </Card>

          {/* Card 3 - Middle Right - PREVISIBILIDADE */}
          <Card className="bg-white border-slate-100 hover:shadow-lg transition-all group">
            <CardContent className="p-5 h-full flex flex-col">
              <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center mb-3 text-white">
                <TrendingUp className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold mb-1">Previsibilidade Total</h3>
              <p className="text-sm text-slate-500">
                Use o Fluxo de Caixa para ter previsibilidade e pagar fornecedores sem susto.
              </p>
            </CardContent>
          </Card>

           {/* Card 4 - Bottom Left - GESTÃO DE EQUIPE */}
           <Card className="bg-white border-slate-100 hover:shadow-lg transition-all group">
            <CardContent className="p-5 h-full flex flex-col">
              <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center mb-3 text-blue-600">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold mb-1">Gestão de Equipe</h3>
              <p className="text-sm text-slate-500">
                Convide sócios e contadores com permissões personalizadas de acesso.
              </p>
            </CardContent>
          </Card>
          
           {/* Card 5 - Bottom Wide */}
           <Card className="md:col-span-2 bg-slate-900 text-white border-slate-800 hover:shadow-lg transition-all group relative overflow-hidden">
            <CardContent className="p-5 h-full flex flex-col sm:flex-row items-center gap-6">
              <div className="flex-1 z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-xs font-semibold text-primary mb-3">
                  <Star className="w-3 h-3 fill-primary" />
                  IA Financeira
                </div>
                <h3 className="text-lg font-bold mb-1">Consultor Financeiro 24h</h3>
                <p className="text-sm text-slate-400">
                  A IA analisa seus dados e aponta onde cortar gastos automaticamente.
                </p>
              </div>
              <div className="w-32 h-32 bg-gradient-to-br from-primary to-yellow-600 rounded-full blur-2xl opacity-20 absolute right-0 top-0 pointer-events-none" />
              <div className="relative z-10 bg-slate-800 p-3 rounded-xl border border-slate-700 max-w-[180px]">
                <div className="flex gap-2 items-center mb-2">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span className="text-xs font-mono text-slate-300">AI Analysis...</span>
                </div>
                <div className="space-y-1.5">
                  <div className="h-2 bg-slate-700 rounded w-full" />
                  <div className="h-2 bg-slate-700 rounded w-3/4" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

const ProductsSection = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge className="mb-4 bg-yellow-100 text-yellow-800 hover:bg-yellow-200 border-none">Solução Completa</Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">De Zero a Controle Total em 10 Minutos</h2>
          <p className="text-slate-500">Um ERP Financeiro completo com múltiplos módulos integrados.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {[
            {
              title: "Seu Financeiro no Piloto Automático",
              desc: "Conecte seus bancos via Open Finance e deixe a Conciliação Bancária importar e categorizar tudo sozinha.",
              features: ["Sincronização em tempo real", "Categorização inteligente", "Reconciliação automática"],
              icon: <Zap className="w-6 h-6 text-yellow-600" />
            },
            {
              title: "Sua Empresa dá Lucro ou Prejuízo?",
              desc: "O Painel DRE mostra o resultado líquido real da sua operação em 1 clique.",
              features: ["DRE gerencial automático", "Balanço patrimonial", "Gráficos interativos"],
              icon: <BarChart3 className="w-6 h-6 text-green-600" />
            },
            {
              title: "Simule Cenários e Proteja seu Lucro",
              desc: "Use o Planejamento Financeiro Estratégico para projetar sua margem líquida e testar decisões antes de executá-las.",
              features: ["Projeção de 12 meses", "Alertas de vencimento", "Análise de tendências"],
              icon: <TrendingUp className="w-6 h-6 text-blue-600" />
            },
            {
              title: "Detector de Vazamento de Lucro",
              desc: "Seu consultor financeiro 24h. A IA Financeira analisa seus dados e aponta onde cortar gastos.",
              features: ["Análise automática de padrões", "Alertas de gastos incomuns", "Sugestões de economia"],
              icon: <Search className="w-6 h-6 text-purple-600" />
            }
          ].map((item, i) => (
            <div key={i} className="flex gap-6 p-6 rounded-2xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
              <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center flex-shrink-0 border border-slate-100">
                {item.icon}
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-slate-500 mb-4">{item.desc}</p>
                <ul className="space-y-2">
                  {item.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm font-medium text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-primary" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const AdditionalFeatures = () => {
  return (
    <section className="py-24 bg-slate-50 border-y border-slate-200">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
           <h2 className="text-3xl font-bold mb-4">Recursos Avançados para Gestão Completa</h2>
           <p className="text-slate-500">Funcionalidades profissionais de ERP Financeiro.</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
           {[
             { title: "Simule o Futuro", desc: "Projeções inteligentes e simulação de cenários.", badge: true },
             { title: "Metas e Orçamentos", desc: "Defina limites por categoria e receba alertas.", badge: true },
             { title: "Gestão de Equipe", desc: "Acesso controlado para cada função (Contador, BPO).", badge: true },
             { title: "Folha de Pagamento", desc: "Custos de pessoal integrados ao seu financeiro.", badge: false },
             { title: "Orçado vs Realizado", desc: "Entenda onde você está acertando ou errando.", badge: false },
             { title: "Contas a Pagar e Receber", desc: "Organize seus compromissos financeiros e nunca perca um vencimento.", badge: false },
           ].map((item, i) => (
             <Card key={i} className="hover:shadow-md transition-shadow">
               <CardHeader>
                 <div className="flex justify-between items-start">
                    <CardTitle className="text-lg">{item.title}</CardTitle>
                    {item.badge && <Badge variant="secondary" className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Premium</Badge>}
                 </div>
                 <CardDescription>{item.desc}</CardDescription>
               </CardHeader>
             </Card>
           ))}
        </div>
      </div>
    </section>
  )
}

const SocialProof = () => {
  const stats = [
    { val: "500+", label: "Empreendedores" },
    { val: "R$ 1,2M", label: "Economia Identificada" },
    { val: "15+", label: "Segmentos" },
    { val: "4.8/5", label: "Avaliação Média" },
  ];

  const testimonials = [
    { name: "Ricardo Almeida", role: "Dono de Barbearia", text: "Eu misturava o dinheiro do corte com o do almoço. O modoGESTOR foi o único que consegui usar sem curso.", highlight: "30% economia" },
    { name: "Fernanda Lima", role: "Consultora de Marketing", text: "Conectei meu Nubank PJ e o sistema puxou tudo. O que eu levava 4 horas no domingo, agora faço em 10 minutos.", highlight: "4h → 10min" },
    { name: "Carlos Eduardo", role: "Pequeno Varejista", text: "Fiquei com receio da mensalidade, mas na primeira semana o sistema achou taxas duplicadas. Se pagou por 1 ano.", highlight: "ROI em 1 semana" },
  ];

  return (
    <section id="testimonials" className="py-24 bg-white" aria-labelledby="testimonials-title">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <Badge variant="outline" className="mb-4">Depoimentos Verificados</Badge>
          <h2 id="testimonials-title" className="text-3xl md:text-4xl font-bold mb-4">O que nossos clientes dizem</h2>
          <p className="text-slate-500">Mais de <strong>500 empreendedores</strong> já transformaram sua gestão.</p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16 text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
        >
          {stats.map((stat, i) => (
            <motion.div 
              key={i} 
              className="p-4 bg-slate-50 rounded-xl"
              variants={fadeInUp}
              data-testid={`stat-${i}`}
            >
              <div className="text-2xl font-bold text-slate-900">{stat.val}</div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className="grid md:grid-cols-3 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
        >
          {testimonials.map((t, i) => (
            <motion.div key={i} variants={fadeInUp}>
              <Card className="bg-slate-50 border-none h-full" data-testid={`testimonial-${i}`}>
                <CardContent className="p-8">
                  <div className="flex gap-1 mb-4 text-yellow-400" aria-label="5 estrelas">
                    {[1,2,3,4,5].map(s => <Star key={s} className="w-4 h-4 fill-current" aria-hidden="true" />)}
                  </div>
                  <blockquote className="text-slate-700 mb-6 italic">"{t.text}"</blockquote>
                  <div className="flex justify-between items-end">
                    <div>
                      <div className="font-bold text-slate-900">{t.name}</div>
                      <div className="text-xs text-slate-500">{t.role}</div>
                    </div>
                    <Badge variant="outline" className="bg-white">{t.highlight}</Badge>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

const Pricing = () => {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section id="pricing" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-slate-800 to-slate-950 -z-10" />
      
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Investimento que evita a falência</h2>
          <p className="text-slate-400">Custa menos que uma pizza e salva o seu negócio.</p>
          
          <div className="flex items-center justify-center gap-4 mt-8">
            <span className={`text-sm font-medium ${!isYearly ? 'text-white' : 'text-slate-500'}`}>Mensal</span>
            <Switch checked={isYearly} onCheckedChange={setIsYearly} className="data-[state=checked]:bg-primary" />
            <span className={`text-sm font-medium ${isYearly ? 'text-white' : 'text-slate-500'}`}>
              Anual <span className="text-primary text-xs ml-1">(Economize 20%)</span>
            </span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Monthly Card */}
          <Card className={`bg-slate-800 border-slate-700 text-slate-200 ${!isYearly ? 'ring-2 ring-primary' : ''}`}>
            <CardHeader>
              <Badge className="w-fit mb-2 bg-primary/20 text-primary hover:bg-primary/20 border-none">🎁 14 dias grátis</Badge>
              <CardTitle className="text-2xl text-white">Mensal</CardTitle>
              <div className="mt-4">
                <span className="text-slate-500 line-through text-sm">R$ 129,90</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-white">R$ 59,90</span>
                  <span className="text-slate-400">/mês</span>
                </div>
              </div>
              <CardDescription className="text-slate-400">Cobrado mensalmente. Cancele quando quiser.</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {["Receitas, despesas e fluxo de caixa", "Assistente IA", "DRE e Balanço", "Integração bancária automática"].map((f, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-primary" />
                    <span className="text-sm">{f}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full font-bold bg-white text-slate-900 hover:bg-slate-100">TESTAR MENSAL GRÁTIS</Button>
            </CardFooter>
          </Card>

          {/* Yearly Card */}
          <Card className={`bg-slate-800 border-slate-700 text-slate-200 relative overflow-hidden ${isYearly ? 'ring-2 ring-primary' : ''}`}>
             {isYearly && <div className="absolute top-0 right-0 bg-primary text-slate-900 text-xs font-bold px-3 py-1 rounded-bl-xl">MELHOR ESCOLHA</div>}
            <CardHeader>
              <Badge className="w-fit mb-2 bg-primary/20 text-primary hover:bg-primary/20 border-none">🎁 14 dias grátis</Badge>
              <CardTitle className="text-2xl text-white">Anual</CardTitle>
              <div className="mt-4">
                <span className="text-green-400 font-bold text-sm block mb-1">Economize R$ 119,80</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-white">R$ 599,00</span>
                  <span className="text-slate-400">/ano</span>
                </div>
                <div className="text-xs text-slate-500 mt-1">Equivale a R$ 49,92/mês</div>
              </div>
              <CardDescription className="text-slate-400">Cobrado anualmente.</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {["Todas as funcionalidades do Mensal", "Prioridade no suporte", "Mentoria de setup inicial"].map((f, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-primary" />
                    <span className="text-sm">{f}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full font-bold bg-primary text-slate-900 hover:bg-yellow-500">TESTAR ANUAL GRÁTIS</Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </section>
  )
}

const FAQ = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Perguntas Frequentes</h2>
          <p className="text-slate-500">Tire suas dúvidas sobre o modoGESTOR</p>
        </div>

        <Accordion type="single" collapsible className="w-full">
          {[
            { q: "Preciso de cartão de crédito para testar?", a: "Sim, para ativar seu período gratuito de 14 dias é necessário um cartão de crédito. Você não será cobrado se cancelar dentro do período de teste." },
            { q: "É seguro conectar minha conta bancária?", a: "Sim. Usamos tecnologia Open Finance com criptografia de nível bancário. Não armazenamos suas senhas." },
            { q: "O modoGESTOR é ideal para MEI?", a: "Sim! O modoGESTOR foi desenvolvido especialmente para MEIs e pequenas empresas." },
            { q: "Posso cancelar quando quiser?", a: "Sim. Sem burocracia, sem taxas, sem letra miúda." },
            { q: "Quanto tempo leva pra ver resultados?", a: "A maioria dos usuários identifica oportunidades de economia já na primeira semana." },
          ].map((item, i) => (
            <AccordionItem key={i} value={`item-${i}`}>
              <AccordionTrigger className="text-left font-bold text-slate-900">{item.q}</AccordionTrigger>
              <AccordionContent className="text-slate-600">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}

const FinalCTA = () => {
  return (
    <section className="py-24 bg-slate-50 border-t border-slate-200">
      <div className="container mx-auto px-4 text-center max-w-3xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-slate-900">Ainda na dúvida? Teste 14 dias grátis.</h2>
        <p className="text-lg text-slate-600 mb-8">
          Quanto mais você espera, mais dinheiro está deixando na mesa. <br/>
          Comece hoje, veja os primeiros resultados em 14 dias — totalmente grátis.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" className="h-14 px-8 font-bold bg-primary text-slate-900 hover:bg-yellow-500 w-full sm:w-auto">
            <Sparkles className="w-4 h-4 mr-2" />
            COMECE GRÁTIS POR 14 DIAS
          </Button>
          <Button size="lg" variant="outline" className="h-14 px-8 font-bold bg-white text-slate-700 hover:bg-slate-50 w-full sm:w-auto">
            <MessageCircle className="w-4 h-4 mr-2 text-green-600" />
            Falar com nosso time
          </Button>
        </div>
      </div>
    </section>
  )
}

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-white pt-24 pb-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div>
            <div className="mb-6">
               <img src={logoLight} alt="modoGESTOR" className="h-8 w-auto object-contain" />
            </div>
            <p className="text-slate-400 leading-relaxed">
              O ERP financeiro que automatiza o fluxo de caixa e mostra seu lucro real em tempo real.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-6">Produto</h4>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#" className="hover:text-primary transition-colors">Funcionalidades</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Planos</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Integrações</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Segurança</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Empresa</h4>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#" className="hover:text-primary transition-colors">Sobre nós</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Carreiras</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Contato</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Comece agora</h4>
            <p className="text-slate-400 mb-6">Teste 14 dias grátis sem compromisso.</p>
            <Button className="w-full font-bold bg-primary text-slate-900 hover:bg-yellow-500">
              Criar conta grátis
            </Button>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-sm">
          <p>© 2024 modoGESTOR. Todos os direitos reservados.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Termos</a>
            <a href="#" className="hover:text-white">Privacidade</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- MAIN PAGE COMPONENT ---

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-primary/30 scroll-smooth">
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[60] focus:bg-primary focus:text-slate-900 focus:px-4 focus:py-2 focus:rounded-lg focus:font-bold"
      >
        Pular para o conteúdo
      </a>
      
      <Navbar />
      
      <main id="main-content" role="main">
        <Hero />
        <IntegrationSection />
        <PainSection />
        <ComparisonTable />
        <FeaturesGrid />
        <ProductsSection />
        <AdditionalFeatures />
        <SocialProof />
        <Pricing />
        <FAQ />
        <FinalCTA />
        <div className="py-16 bg-slate-50 border-y border-slate-100 flex justify-center" aria-label="Garantia de segurança">
           <div className="flex items-center gap-2 text-slate-500 font-medium">
             <Shield className="w-5 h-5" aria-hidden="true" />
             Segurança bancária para sua paz de espírito.
           </div>
        </div>
      </main>
      
      <Footer />
      
      {/* Floating Elements */}
      <BackToTopButton />
      <WhatsAppButton />
      <StickyMobileCTA />
      <LiveCounter />
    </div>
  );
}
