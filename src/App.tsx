import React, { useState, useRef, useEffect } from "react";
import { 
  Activity, 
  FileHeart, 
  ShieldAlert, 
  SearchCode, 
  Apple, 
  Droplets, 
  Pill, 
  HeartPulse, 
  Salad, 
  MapPin, 
  Phone, 
  Mail, 
  Calendar, 
  Clock, 
  Sparkles, 
  Send, 
  CheckCircle2, 
  ChevronDown, 
  ChevronUp, 
  Volume2, 
  Award, 
  ShieldCheck, 
  Stethoscope,
  ChevronRight,
  User,
  FileText
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { CLINIC_SERVICES, KIDNEY_TIPS, FAQ_ITEMS } from "./data";
import { ClinicService, KidneyTip, AppointmentData } from "./types";
import TTSPlayer from "./components/TTSPlayer";

// Map icon string names to Lucide icon components
const IconMapper: Record<string, React.ComponentType<any>> = {
  Activity,
  FileHeart,
  ShieldAlert,
  SearchCode,
  Apple,
  Droplets,
  Pill,
  HeartPulse,
  Salad
};

export default function App() {
  // Navigation active tab (for visual feedback)
  const [activeNav, setActiveNav] = useState("inicio");

  // Selected clinic service for detailed display and TTS playback
  const [selectedService, setSelectedService] = useState<ClinicService>(CLINIC_SERVICES[0]);

  // Selected tip category
  const [selectedTipCategory, setSelectedTipCategory] = useState<string>("Todos");

  // FAQ open/close states
  const [openFaq, setOpenFaq] = useState<string | null>(null);

  // AI Assistant state
  const [aiQuestion, setAiQuestion] = useState("");
  const [aiAnswer, setAiAnswer] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);

  // Form appointment data
  const [appointment, setAppointment] = useState<AppointmentData>({
    name: "",
    email: "",
    phone: "",
    service: CLINIC_SERVICES[0].title,
    date: "",
    time: "",
    notes: ""
  });
  const [appointmentSuccess, setAppointmentSuccess] = useState(false);
  const [isSubmittingAppointment, setIsSubmittingAppointment] = useState(false);

  // Ref to scroll to sections
  const appointmentSectionRef = useRef<HTMLDivElement>(null);
  const servicesSectionRef = useRef<HTMLDivElement>(null);
  const assistantSectionRef = useRef<HTMLDivElement>(null);
  const tipsSectionRef = useRef<HTMLDivElement>(null);

  const scrollTo = (ref: React.RefObject<HTMLDivElement | null>) => {
    if (ref.current) {
      ref.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Get unique list of tip categories
  const tipCategories = ["Todos", ...Array.from(new Set(KIDNEY_TIPS.map(tip => tip.category)))];

  const filteredTips = selectedTipCategory === "Todos" 
    ? KIDNEY_TIPS 
    : KIDNEY_TIPS.filter(tip => tip.category === selectedTipCategory);

  // Handle AI Chatbot form
  const handleAskAI = async (e?: React.FormEvent, customQuestion?: string) => {
    if (e) e.preventDefault();
    const query = customQuestion || aiQuestion;
    if (!query.trim()) return;

    setIsAiLoading(true);
    setAiError(null);
    setAiAnswer(null);

    try {
      const response = await fetch("/api/ask", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ question: query })
      });

      if (!response.ok) {
        throw new Error("No se pudo obtener respuesta del asistente médico.");
      }

      const data = await response.json();
      setAiAnswer(data.answer);
      if (!customQuestion) {
        setAiQuestion("");
      }
    } catch (err: any) {
      console.error(err);
      setAiError(err.message || "Lo sentimos, hubo un error temporal en el servidor.");
    } finally {
      setIsAiLoading(false);
    }
  };

  // Handle appointment form submit
  const handleAppointmentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingAppointment(true);

    // Simulate database saving / email triggering
    setTimeout(() => {
      setIsSubmittingAppointment(false);
      setAppointmentSuccess(true);
    }, 1200);
  };

  const resetAppointmentForm = () => {
    setAppointment({
      name: "",
      email: "",
      phone: "",
      service: CLINIC_SERVICES[0].title,
      date: "",
      time: "",
      notes: ""
    });
    setAppointmentSuccess(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-blue-100 selection:text-blue-900">
      
      {/* 1. Header Navigation */}
      <nav className="sticky top-0 z-50 bg-white border-b border-slate-200/80 backdrop-blur-md bg-white/95 px-4 sm:px-12 py-4 flex items-center justify-between shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 bg-blue-600 rounded-xl flex items-center justify-center shadow-md shadow-blue-200 hover:scale-105 transition-transform duration-300">
            <Activity className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900 leading-none">Monte Sinaí</h1>
            <p className="text-[10px] uppercase tracking-widest text-blue-600 font-bold mt-1">Clínica de Hemodiálisis</p>
          </div>
        </div>
        
        {/* Nav Links - Desktop */}
        <div className="hidden md:flex gap-8 text-sm font-semibold text-slate-600">
          <button 
            onClick={() => { setActiveNav("inicio"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            className={`cursor-pointer transition-colors ${activeNav === "inicio" ? "text-blue-600 border-b-2 border-blue-600 pb-1" : "hover:text-blue-600"}`}
          >
            Inicio
          </button>
          <button 
            onClick={() => { setActiveNav("servicios"); scrollTo(servicesSectionRef); }}
            className={`cursor-pointer transition-colors ${activeNav === "servicios" ? "text-blue-600 border-b-2 border-blue-600 pb-1" : "hover:text-blue-600"}`}
          >
            Especialidades
          </button>
          <button 
            onClick={() => { setActiveNav("asistente"); scrollTo(assistantSectionRef); }}
            className={`cursor-pointer transition-colors ${activeNav === "asistente" ? "text-blue-600 border-b-2 border-blue-600 pb-1" : "hover:text-blue-600"}`}
          >
            Asistente IA
          </button>
          <button 
            onClick={() => { setActiveNav("prevencion"); scrollTo(tipsSectionRef); }}
            className={`cursor-pointer transition-colors ${activeNav === "prevencion" ? "text-blue-600 border-b-2 border-blue-600 pb-1" : "hover:text-blue-600"}`}
          >
            Cuidado Renal
          </button>
        </div>

        <div>
          <button 
            onClick={() => scrollTo(appointmentSectionRef)}
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-full text-sm font-semibold shadow-md shadow-blue-200 transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer flex items-center gap-2"
          >
            <Calendar className="w-4 h-4" />
            <span className="hidden sm:inline">Agendar Cita</span>
            <span className="sm:hidden">Cita</span>
          </button>
        </div>
      </nav>

      {/* 2. Main Viewport Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-8 lg:py-12 space-y-16">
        
        {/* A. Hero Section */}
        <section className="flex flex-col lg:flex-row gap-12 items-center">
          <div className="w-full lg:w-1/2 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-blue-50 text-blue-700 text-xs font-bold rounded-lg uppercase tracking-wider border border-blue-100/50">
              <Award className="w-3.5 h-3.5 text-blue-600" />
              Atención Médica Especializada de Excelencia
            </div>
            
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-[1.1] tracking-tight">
              Tu salud renal es nuestra <span className="text-blue-600 relative">máxima prioridad.</span>
            </h2>
            
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              En la <strong className="text-slate-900 font-semibold">Clínica de Hemodiálisis Monte Sinaí</strong> brindamos atención integral para la prevención, diagnóstico y tratamiento de enfermedades renales con tecnología de vanguardia y un trato profundamente humano.
            </p>

            {/* Quick Hero Statistics */}
            <div className="grid grid-cols-3 gap-4 py-4 border-y border-slate-200/60 max-w-lg">
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-blue-600">100%</p>
                <p className="text-xs text-slate-500 font-medium">Bioseguridad</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-emerald-600">20+</p>
                <p className="text-xs text-slate-500 font-medium">Años de Exp.</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-teal-600">Certificada</p>
                <p className="text-xs text-slate-500 font-medium">Calidad Médica</p>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-2">
              <button 
                onClick={() => scrollTo(appointmentSectionRef)}
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold shadow-md shadow-blue-100 transition-all duration-300 flex items-center gap-2 cursor-pointer"
              >
                Solicitar Consulta Médica
                <ChevronRight className="w-4 h-4" />
              </button>
              <button 
                onClick={() => scrollTo(servicesSectionRef)}
                className="px-6 py-3 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-xl font-bold transition-all duration-300 cursor-pointer"
              >
                Ver Especialidades
              </button>
            </div>
          </div>
          
          {/* Hero Visual Card / Presentation Player */}
          <div className="w-full lg:w-1/2">
            <div className="bg-gradient-to-br from-blue-50 to-teal-50/50 rounded-3xl p-6 sm:p-8 border border-slate-200/50 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-200/20 rounded-full blur-2xl"></div>
              <div className="absolute bottom-0 left-0 w-40 h-40 bg-teal-200/20 rounded-full blur-3xl"></div>

              <div className="relative space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-600/10 text-blue-600 rounded-lg flex items-center justify-center">
                    <Stethoscope className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-base">Escucha Nuestro Mensaje Institucional</h3>
                    <p className="text-xs text-slate-500">Reproduce nuestra filosofía en voz alta</p>
                  </div>
                </div>

                {/* Presentation TTS Box */}
                <div className="bg-white/80 backdrop-blur-xs p-4 rounded-xl border border-slate-200/60 text-sm text-slate-600 leading-relaxed italic">
                  &ldquo;En Clínica de Hemodiálisis Monte Sinaí brindamos atención especializada para la prevención, diagnóstico y tratamiento de las enfermedades renales. Nuestro servicio de nefrología ofrece una evaluación integral, seguimiento personalizado y atención médica basada en la experiencia, la calidad y un trato humano. Porque cuidar tu salud renal es cuidar tu calidad de vida.&rdquo;
                </div>

                <TTSPlayer 
                  text="En Clínica de Hemodiálisis Monte Sinaí brindamos atención especializada para la prevención, diagnóstico y tratamiento de las enfermedades renales. Nuestro servicio de nefrología ofrece una evaluación integral, seguimiento personalizado y atención médica basada en la experiencia, la calidad y un trato humano. Porque cuidar tu salud renal es cuidar tu calidad de vida."
                  label="Presentación Monte Sinaí"
                />

                <div className="flex items-center gap-3 text-xs text-slate-500 bg-white/50 p-3 rounded-lg border border-slate-100">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Nuestra tecnología de síntesis de voz reproduce fielmente las indicaciones para facilitar el acceso a personas con dificultades visuales.</span>
                </div>
              </div>
            </div>
          </div>
        </section>


        {/* B. Specialized Services Grid & Detail Panel */}
        <section ref={servicesSectionRef} id="servicios" className="space-y-8 scroll-mt-24">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600 bg-blue-50 px-3 py-1 rounded-md">Servicios Médicos</span>
            <h3 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">Nuestras Especialidades Nefrológicas</h3>
            <p className="text-sm sm:text-base text-slate-500">
              Ofrecemos soluciones integrales y eficaces para la salud de tus riñones, diseñadas a la medida de tu estilo de vida.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Services Left List Selector */}
            <div className="lg:col-span-5 space-y-3">
              {CLINIC_SERVICES.map((serv) => {
                const IconComponent = IconMapper[serv.icon] || Activity;
                const isSelected = selectedService.id === serv.id;
                return (
                  <button
                    key={serv.id}
                    onClick={() => setSelectedService(serv)}
                    className={`w-full text-left p-4 rounded-xl border transition-all duration-300 flex items-start gap-4 cursor-pointer ${
                      isSelected 
                        ? "bg-white border-blue-500 shadow-md ring-1 ring-blue-500/10" 
                        : "bg-white border-slate-100 hover:border-slate-300 hover:shadow-xs"
                    }`}
                  >
                    <div className={`p-2.5 rounded-lg shrink-0 ${
                      isSelected ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-600"
                    }`}>
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-bold text-slate-900 text-sm sm:text-base">{serv.title}</h4>
                      <p className="text-xs text-slate-500 line-clamp-2">{serv.description}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Services Right Detail Presentation Panel with voice */}
            <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/70 p-6 sm:p-8 shadow-sm flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                    {(() => {
                      const IconComponent = IconMapper[selectedService.icon] || Activity;
                      return <IconComponent className="w-6 h-6" />;
                    })()}
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-wider font-bold text-blue-600">Especialidad Destacada</span>
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 leading-tight">{selectedService.title}</h3>
                  </div>
                </div>

                <div className="w-full h-px bg-slate-100"></div>

                <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                  {selectedService.description}
                </p>

                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <h5 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <Volume2 className="w-4 h-4 text-teal-600" />
                    ¿Qué incluye este servicio? Escúchalo en detalle:
                  </h5>
                  <p className="text-xs text-slate-500 leading-relaxed mb-4">
                    {selectedService.ttsText}
                  </p>

                  <TTSPlayer 
                    text={selectedService.ttsText} 
                    label={`Detalles de: ${selectedService.title}`}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-100 text-xs text-slate-400 font-medium">
                <span>Atención con Nefrólogos Certificados</span>
                <button 
                  onClick={() => scrollTo(appointmentSectionRef)}
                  className="text-blue-600 hover:text-blue-700 font-bold flex items-center gap-1 cursor-pointer"
                >
                  Agendar este servicio
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </section>


        {/* C. Interactive AI Kidney Health Assistant */}
        <section ref={assistantSectionRef} id="asistente-ia" className="bg-gradient-to-r from-slate-900 to-slate-850 text-white rounded-3xl p-6 sm:p-10 shadow-xl relative overflow-hidden scroll-mt-24">
          <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl"></div>

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* AI Assistant Intro */}
            <div className="lg:col-span-5 space-y-6">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-500/20 text-blue-300 text-xs font-bold rounded-lg uppercase tracking-wider border border-blue-400/20">
                <Sparkles className="w-3.5 h-3.5 animate-pulse text-blue-400" />
                Asistencia de Inteligencia Artificial
              </span>
              <h3 className="text-3xl sm:text-4xl font-bold tracking-tight leading-none text-white">
                Asistente Virtual de <span className="text-blue-400">Salud Renal</span>
              </h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                ¿Tienes dudas sobre el cuidado renal, prevención, o qué alimentos benefician tu riñón? Nuestro Nefrólogo Virtual con Inteligencia Artificial te responde al instante.
              </p>

              {/* Preset Questions Helper */}
              <div className="space-y-2">
                <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Preguntas Frecuentes de Pacientes:</p>
                <div className="flex flex-wrap gap-2">
                  {[
                    "¿Cuáles son los primeros signos de daño renal?",
                    "¿Qué alimentos dañan mis riñones?",
                    "¿Cómo me preparo para una sesión de hemodiálisis?",
                    "¿Cuánta agua es saludable tomar diariamente?"
                  ].map((preset, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setAiQuestion(preset);
                        handleAskAI(undefined, preset);
                      }}
                      className="text-xs bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700/50 hover:border-slate-600 text-slate-200 py-1.5 px-3 rounded-lg text-left transition-all cursor-pointer"
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Interactive Chat Console */}
            <div className="lg:col-span-7 bg-slate-800/90 border border-slate-700/60 rounded-2xl p-5 sm:p-6 shadow-2xl flex flex-col space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-700/50">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping"></div>
                  <span className="text-xs font-semibold text-slate-300">Nefrólogo Virtual Monte Sinaí - Activo</span>
                </div>
                <span className="text-[10px] uppercase bg-blue-950 text-blue-300 px-2.5 py-0.5 rounded-full font-bold border border-blue-800/30">
                  Modelo Gemini-3.5
                </span>
              </div>

              {/* Chat Output */}
              <div className="min-h-[160px] max-h-[300px] overflow-y-auto space-y-4 pr-1">
                {!aiAnswer && !isAiLoading && !aiError && (
                  <div className="h-full flex flex-col items-center justify-center text-center text-slate-500 py-10 space-y-2">
                    <Activity className="w-10 h-10 text-slate-600 animate-pulse" />
                    <p className="text-xs">Escribe una pregunta médica abajo o selecciona un preset.</p>
                  </div>
                )}

                {isAiLoading && (
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white shrink-0 text-xs font-bold">
                      AI
                    </div>
                    <div className="bg-slate-750 p-3.5 rounded-xl rounded-tl-none border border-slate-700/40 text-sm space-y-2 max-w-[90%]">
                      <div className="flex items-center gap-2 text-slate-300">
                        <span className="text-xs">El Nefrólogo Virtual está analizando tu consulta...</span>
                      </div>
                      <div className="flex gap-1">
                        <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: "0s" }}></span>
                        <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></span>
                        <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: "0.4s" }}></span>
                      </div>
                    </div>
                  </div>
                )}

                {aiError && (
                  <div className="p-3 bg-red-950/40 border border-red-900/50 text-red-300 rounded-xl text-xs">
                    {aiError}
                  </div>
                )}

                <AnimatePresence>
                  {aiAnswer && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-4"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white shrink-0 text-xs font-bold">
                          AI
                        </div>
                        <div className="bg-slate-750 p-4 rounded-xl rounded-tl-none border border-slate-700/40 text-sm leading-relaxed max-w-[90%] text-slate-100">
                          {aiAnswer}
                          
                          <div className="mt-4 border-t border-slate-700/50 pt-3">
                            <span className="text-[10px] text-slate-400 font-semibold block mb-2 uppercase tracking-wide">
                              Escuchar esta respuesta médica:
                            </span>
                            <TTSPlayer 
                              text={aiAnswer} 
                              label="Respuesta del Nefrólogo Virtual"
                              className="!bg-slate-800 !border-slate-700 !text-slate-100"
                              promptInstruction="Lee de manera sumamente empática, pausada, clara y con un tono médico tranquilizador en español:"
                            />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Chat Input form */}
              <form onSubmit={handleAskAI} className="flex gap-2 pt-2">
                <input
                  type="text"
                  value={aiQuestion}
                  onChange={(e) => setAiQuestion(e.target.value)}
                  placeholder="Ej: ¿Qué cuidados debo tener si tengo hipertensión?"
                  disabled={isAiLoading}
                  className="flex-1 bg-slate-900 border border-slate-700 focus:border-blue-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500/30 text-white placeholder-slate-500 disabled:opacity-50"
                />
                <button
                  type="submit"
                  disabled={isAiLoading || !aiQuestion.trim()}
                  className="bg-blue-600 hover:bg-blue-700 disabled:bg-slate-700 text-white rounded-xl px-5 flex items-center justify-center transition-all cursor-pointer"
                  title="Enviar consulta"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </section>


        {/* D. Filterable Kidney Health Tips Card Grid */}
        <section ref={tipsSectionRef} id="consejos" className="space-y-8 scroll-mt-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-teal-600 bg-teal-50 px-3 py-1 rounded-md">Consejos Clínicos</span>
              <h3 className="text-3xl font-bold text-slate-900 tracking-tight">Hábitos para Cuidar tu Salud Renal</h3>
              <p className="text-sm text-slate-500 max-w-xl">
                Acciones diarias avaladas por nuestros nefrólogos para mantener la salud de tus riñones en óptimas condiciones.
              </p>
            </div>

            {/* Category selection */}
            <div className="flex flex-wrap gap-1.5">
              {tipCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedTipCategory(cat)}
                  className={`text-xs font-semibold px-3 py-1.5 rounded-lg border transition-all cursor-pointer ${
                    selectedTipCategory === cat
                      ? "bg-teal-600 text-white border-teal-600"
                      : "bg-white text-slate-600 border-slate-200 hover:border-slate-300"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredTips.map((tip) => {
              const IconComponent = IconMapper[tip.icon] || Droplets;
              return (
                <div 
                  key={tip.id} 
                  className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm hover:shadow-md hover:border-slate-200 transition-all duration-300 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 bg-teal-50 text-teal-600 rounded-xl flex items-center justify-center">
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] bg-teal-50 text-teal-700 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
                        {tip.category}
                      </span>
                    </div>

                    <h4 className="text-base sm:text-lg font-bold text-slate-900">{tip.title}</h4>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{tip.content}</p>
                  </div>

                  {/* Built-in voice player for the tip */}
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-100/50">
                    <TTSPlayer 
                      text={`${tip.title}. ${tip.content}`} 
                      label={`Escuchar recomendación`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>


        {/* E. Interactive Appointment Scheduling */}
        <section ref={appointmentSectionRef} id="agendar" className="scroll-mt-24">
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-lg overflow-hidden flex flex-col lg:flex-row">
            {/* Left Info Panel */}
            <div className="lg:w-5/12 bg-blue-600 text-white p-8 sm:p-12 flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 w-60 h-60 bg-white/5 rounded-full blur-2xl"></div>
              
              <div className="space-y-6 relative">
                <span className="inline-block px-3 py-1 bg-white/20 text-white text-[10px] font-bold rounded-lg uppercase tracking-widest">
                  Atención Humana y Rápida
                </span>
                
                <h3 className="text-3xl sm:text-4xl font-bold leading-tight">Agenda tu consulta nefrológica hoy</h3>
                <p className="text-sm text-blue-100 leading-relaxed">
                  Completa el formulario en pocos segundos. Nuestro personal médico se pondrá en contacto contigo para coordinar y confirmar tu horario óptimo.
                </p>

                <div className="space-y-4 pt-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div className="text-xs">
                      <p className="font-bold">Ubicación de la Clínica</p>
                      <p className="text-blue-100">Av. Universidad 450, Piso 2, CDMX</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div className="text-xs">
                      <p className="font-bold">Teléfono de Contacto</p>
                      <p className="text-blue-100">+52 (55) 1234-5678</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="text-xs">
                      <p className="font-bold">Emergencias 24/7</p>
                      <p className="text-blue-100">emergencias@montesinai.mx</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-8 border-t border-white/20 text-xs text-blue-150 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-300" />
                <span>Atención médica 100% regulada y segura.</span>
              </div>
            </div>

            {/* Right Appointment Form */}
            <div className="lg:w-7/12 p-8 sm:p-12">
              <AnimatePresence mode="wait">
                {appointmentSuccess ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="h-full flex flex-col items-center justify-center text-center space-y-4 py-8"
                  >
                    <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <h4 className="text-2xl font-bold text-slate-900">¡Cita Solicitada con Éxito!</h4>
                    <p className="text-sm text-slate-600 max-w-md">
                      Gracias por depositar tu confianza en Clínica Monte Sinaí. Un asesor médico de nuestro equipo nefrológico te llamará al <strong className="text-slate-900 font-semibold">{appointment.phone}</strong> dentro de las próximas 2 horas hábiles para confirmar tu espacio el día <strong className="text-slate-900 font-semibold">{appointment.date}</strong> a las <strong className="text-slate-900 font-semibold">{appointment.time}</strong>.
                    </p>
                    <div className="pt-4">
                      <button
                        onClick={resetAppointmentForm}
                        className="px-6 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-lg text-xs cursor-pointer transition-colors"
                      >
                        Agendar otra cita
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleAppointmentSubmit}
                    className="space-y-4"
                  >
                    <div className="space-y-1">
                      <h4 className="text-xl font-bold text-slate-900">Formulario de Reserva Médica</h4>
                      <p className="text-xs text-slate-500">Completa los campos marcados para recibir atención prioritaria.</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name */}
                      <div className="space-y-1">
                        <label htmlFor="apt-name" className="text-xs font-semibold text-slate-700 block">Nombre Completo *</label>
                        <div className="relative">
                          <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                          <input
                            id="apt-name"
                            type="text"
                            required
                            placeholder="Ej: Alejandro Gómez"
                            value={appointment.name}
                            onChange={(e) => setAppointment({ ...appointment, name: e.target.value })}
                            className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-4 py-2.5 focus:outline-none focus:border-blue-500 text-slate-800"
                          />
                        </div>
                      </div>

                      {/* Phone */}
                      <div className="space-y-1">
                        <label htmlFor="apt-phone" className="text-xs font-semibold text-slate-700 block">Teléfono / Celular *</label>
                        <div className="relative">
                          <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                          <input
                            id="apt-phone"
                            type="tel"
                            required
                            placeholder="Ej: +52 55 1234 5678"
                            value={appointment.phone}
                            onChange={(e) => setAppointment({ ...appointment, phone: e.target.value })}
                            className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-4 py-2.5 focus:outline-none focus:border-blue-500 text-slate-800"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Email */}
                      <div className="space-y-1">
                        <label htmlFor="apt-email" className="text-xs font-semibold text-slate-700 block">Correo Electrónico *</label>
                        <div className="relative">
                          <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                          <input
                            id="apt-email"
                            type="email"
                            required
                            placeholder="ejemplo@correo.com"
                            value={appointment.email}
                            onChange={(e) => setAppointment({ ...appointment, email: e.target.value })}
                            className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-4 py-2.5 focus:outline-none focus:border-blue-500 text-slate-800"
                          />
                        </div>
                      </div>

                      {/* Service Selection */}
                      <div className="space-y-1">
                        <label htmlFor="apt-service" className="text-xs font-semibold text-slate-700 block">Servicio Requerido *</label>
                        <div className="relative">
                          <Stethoscope className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                          <select
                            id="apt-service"
                            value={appointment.service}
                            onChange={(e) => setAppointment({ ...appointment, service: e.target.value })}
                            className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-4 py-2.5 focus:outline-none focus:border-blue-500 text-slate-800 appearance-none cursor-pointer"
                          >
                            {CLINIC_SERVICES.map((serv) => (
                              <option key={serv.id} value={serv.title}>
                                {serv.title}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Date */}
                      <div className="space-y-1">
                        <label htmlFor="apt-date" className="text-xs font-semibold text-slate-700 block">Fecha Tentativa *</label>
                        <div className="relative">
                          <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                          <input
                            id="apt-date"
                            type="date"
                            required
                            value={appointment.date}
                            onChange={(e) => setAppointment({ ...appointment, date: e.target.value })}
                            className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-4 py-2.5 focus:outline-none focus:border-blue-500 text-slate-800 cursor-pointer"
                          />
                        </div>
                      </div>

                      {/* Time */}
                      <div className="space-y-1">
                        <label htmlFor="apt-time" className="text-xs font-semibold text-slate-700 block">Horario Preferido *</label>
                        <div className="relative">
                          <Clock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                          <input
                            id="apt-time"
                            type="time"
                            required
                            value={appointment.time}
                            onChange={(e) => setAppointment({ ...appointment, time: e.target.value })}
                            className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-4 py-2.5 focus:outline-none focus:border-blue-500 text-slate-800 cursor-pointer"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Notes */}
                    <div className="space-y-1">
                      <label htmlFor="apt-notes" className="text-xs font-semibold text-slate-700 block">Mensaje o Síntomas (Opcional)</label>
                      <div className="relative">
                        <FileText className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                        <textarea
                          id="apt-notes"
                          rows={3}
                          placeholder="Escribe aquí cualquier síntoma relevante o antecedente clínico..."
                          value={appointment.notes}
                          onChange={(e) => setAppointment({ ...appointment, notes: e.target.value })}
                          className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-4 py-2.5 focus:outline-none focus:border-blue-500 text-slate-800"
                        />
                      </div>
                    </div>

                    <button
                      id="btn-submit-appointment"
                      type="submit"
                      disabled={isSubmittingAppointment}
                      className="w-full py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-400 text-white rounded-xl text-sm font-bold shadow-md shadow-blue-100 transition-all cursor-pointer flex items-center justify-center gap-2"
                    >
                      {isSubmittingAppointment ? "Guardando Información..." : "Confirmar Solicitud de Cita"}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </section>


        {/* F. FAQ Component Accordion */}
        <section className="bg-white rounded-3xl border border-slate-100 p-6 sm:p-10 shadow-sm space-y-6">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2.5 py-1 rounded-md">Resolución de Dudas</span>
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900">Preguntas Frecuentes</h3>
            <p className="text-xs sm:text-sm text-slate-500">Respuestas rápidas para entender la salud renal y los procesos clínicos.</p>
          </div>

          <div className="space-y-4 max-w-3xl mx-auto">
            {FAQ_ITEMS.map((faq) => {
              const isOpen = openFaq === faq.id;
              return (
                <div 
                  key={faq.id} 
                  className="border border-slate-150 rounded-xl overflow-hidden bg-slate-50/50 hover:bg-slate-50 transition-colors"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                    className="w-full text-left px-5 py-4 flex items-center justify-between font-bold text-slate-950 text-sm sm:text-base cursor-pointer focus:outline-none"
                  >
                    <span>{faq.question}</span>
                    {isOpen ? <ChevronUp className="w-4 h-4 text-blue-600" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-white">
                          <p className="mb-4">{faq.answer}</p>
                          
                          {/* Dedicated audio reader inside FAQ answer */}
                          <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                            <TTSPlayer 
                              text={`${faq.question} ${faq.answer}`} 
                              label="Escuchar Pregunta y Respuesta"
                            />
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>

      </main>

      {/* 3. Footer Bar */}
      <footer className="bg-slate-900 text-white py-12 px-4 sm:px-12 mt-16 border-t border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 shrink-0">
          <div className="flex flex-wrap justify-center md:justify-start gap-12">
            <div>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest mb-1 font-semibold">Ubicación</p>
              <p className="text-sm font-medium text-slate-200">Av. Universidad 450, Piso 2, CDMX</p>
            </div>
            <div>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest mb-1 font-semibold">Atención 24/7</p>
              <p className="text-sm font-medium text-slate-200">+52 (55) 1234-5678</p>
            </div>
            <div>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest mb-1 font-semibold">Emergencias</p>
              <p className="text-sm font-medium text-slate-200">emergencias@montesinai.mx</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-xs text-slate-400 font-medium">Cuidar tu salud renal es</p>
              <p className="text-sm font-bold text-blue-400 uppercase tracking-wider">Cuidar tu calidad de vida</p>
            </div>
            <div className="w-px h-10 bg-slate-700 hidden sm:block"></div>
            <div className="flex gap-2">
              <a href="#" className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center border border-slate-700 hover:bg-slate-700 text-xs font-bold transition-all" title="Facebook">f</a>
              <a href="#" className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center border border-slate-700 hover:bg-slate-700 text-xs font-bold transition-all" title="LinkedIn">in</a>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-slate-800 text-center text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Clínica de Hemodiálisis Monte Sinaí. Todos los derechos reservados. Diseñado con altos estándares médicos.</p>
        </div>
      </footer>
    </div>
  );
}
