import { ClinicService, KidneyTip, FaqItem, VoiceConfig } from "./types";

export const CLINIC_SERVICES: ClinicService[] = [
  {
    id: "hemodialysis",
    title: "Hemodiálisis de Alta Eficiencia",
    description: "Brindamos sesiones de hemodiálisis con equipos de última generación, filtros de alta permeabilidad y un riguroso control de bioseguridad para garantizar el bienestar de cada paciente.",
    icon: "Activity",
    ttsText: "Nuestro servicio de Hemodiálisis de Alta Eficiencia cuenta con tecnología de vanguardia y filtros de máxima pureza. Cada sesión es supervisada en tiempo real por médicos nefrólogos y enfermeros especialistas, en un entorno seguro, limpio y diseñado para brindar la máxima comodidad y tranquilidad a usted y su familia."
  },
  {
    id: "evaluation",
    title: "Evaluación Nefrológica Integral",
    description: "Evaluación médica exhaustiva a cargo de nefrólogos certificados para diagnosticar y dar seguimiento personalizado a todas las etapas de la enfermedad renal.",
    icon: "FileHeart",
    ttsText: "La Evaluación Nefrológica Integral ofrece un diagnóstico preciso del funcionamiento de sus riñones. Nuestros médicos especialistas analizan su historial clínico, estudios de laboratorio y hábitos para diseñar un plan de tratamiento personalizado y humano que proteja su función renal y mejore su calidad de vida."
  },
  {
    id: "prevention",
    title: "Prevención Renal y Control de Riesgos",
    description: "Identificamos y tratamos factores de riesgo como la hipertensión, diabetes y obesidad que aceleran el daño renal, deteniendo su progresión a tiempo.",
    icon: "ShieldAlert",
    ttsText: "La prevención es el pilar de la salud. En Clínica Monte Sinaí, ayudamos a pacientes con diabetes, hipertensión o antecedentes familiares a cuidar sus riñones a través de un control estricto de factores de riesgo, evitando o retrasando el avance de cualquier daño renal latente."
  },
  {
    id: "diagnosis",
    title: "Diagnóstico Temprano de Nefropatías",
    description: "Estudios avanzados y pruebas clínicas específicas orientadas a detectar anomalías en el funcionamiento del riñón en sus fases iniciales.",
    icon: "SearchCode",
    ttsText: "Detectar a tiempo una alteración renal marca la diferencia. Con nuestro servicio de Diagnóstico Temprano, realizamos análisis específicos de proteinuria, microalbuminuria y filtrado glomerular para identificar silenciosos problemas renales antes de que causen síntomas graves."
  },
  {
    id: "nutrition",
    title: "Nutrición Especializada Renal",
    description: "Asesoría nutricional especializada para adaptar tu alimentación diaria a las necesidades de tus riñones, mejorando los resultados clínicos.",
    icon: "Apple",
    ttsText: "La alimentación correcta es indispensable en nefrología. Nuestra nutricionista clínica renal diseña dietas personalizadas bajas en sodio, potasio o fósforo según su etapa, ayudando a disminuir la carga de trabajo de sus riñones y manteniendo un excelente estado de nutrición."
  }
];

export const KIDNEY_TIPS: KidneyTip[] = [
  {
    id: "hydration",
    title: "Mantén una hidratación adecuada",
    content: "Beber la cantidad de agua recomendada (habitualmente entre 1.5 y 2 litros al día si no hay restricción médica) ayuda a los riñones a eliminar sodio, urea y toxinas del cuerpo de manera eficiente, reduciendo significativamente el riesgo de desarrollar enfermedad renal crónica.",
    icon: "Droplets",
    category: "Hábitos Diarios"
  },
  {
    id: "self-medication",
    title: "Evita la automedicación de analgésicos",
    content: "El uso habitual o excesivo de antiinflamatorios no esteroideos (como el ibuprofeno, ketorolaco o diclofenaco) puede causar graves daños y toxicidad directa en las células renales. Siempre consulta a un médico antes de tomar cualquier medicamento.",
    icon: "Pill",
    category: "Seguridad Médica"
  },
  {
    id: "blood-pressure",
    title: "Controla tu presión arterial",
    content: "La hipertensión arterial es la segunda causa principal de insuficiencia renal en el mundo. Mantener lecturas por debajo de 130 sobre 80 protege la delicada red de vasos sanguíneos dentro de tus riñones de un desgaste irreversible.",
    icon: "HeartPulse",
    category: "Monitoreo"
  },
  {
    id: "salt-intake",
    title: "Reduce el consumo de sal y sodio",
    content: "Consumir demasiada sal aumenta la presión arterial y sobrecarga de trabajo a los filtros del riñón. Intenta sazonar con hierbas naturales, evita alimentos ultraprocesados y enlatados, y prioriza la comida fresca hecha en casa.",
    icon: "Salad",
    category: "Alimentación"
  }
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-1",
    question: "¿Qué es la hemodiálisis y cuándo se necesita?",
    answer: "La hemodiálisis es un tratamiento médico que filtra las toxinas, el exceso de sal y los líquidos de la sangre cuando los riñones ya no pueden realizar esta función de manera adecuada (insuficiencia renal crónica terminal). Se necesita para mantener el equilibrio corporal y prolongar la calidad de vida del paciente."
  },
  {
    id: "faq-2",
    question: "¿Cuáles son los síntomas principales de un riñón enfermo?",
    answer: "Las enfermedades renales suelen ser silenciosas en sus etapas iniciales. Sin embargo, en fases más avanzadas pueden presentarse síntomas como hinchazón en piernas o tobillos (edema), fatiga persistente, cambios en la frecuencia de la orina, orina espumosa, náuseas o picazón constante en la piel."
  },
  {
    id: "faq-3",
    question: "¿Se puede prevenir o revertir el daño renal?",
    answer: "La enfermedad renal crónica generalmente no es reversible una vez establecida, pero un diagnóstico oportuno y un tratamiento integral guiado por nefrología pueden detener por completo o retrasar de forma muy efectiva su progresión, permitiendo al paciente llevar una vida plena."
  }
];

export const AVAILABLE_VOICES: VoiceConfig[] = [
  {
    id: "v-kore",
    name: "Kore",
    displayName: "Elena",
    gender: "Femenino",
    accent: "Español (América Latina)",
    description: "Voz femenina con un tono cálido, profesional y empático, ideal para guías clínicas."
  },
  {
    id: "v-zephyr",
    name: "Zephyr",
    displayName: "Carlos",
    gender: "Masculino",
    accent: "Español (América Latina)",
    description: "Voz masculina natural, clara y de tono reconfortante."
  },
  {
    id: "v-puck",
    name: "Puck",
    displayName: "Sofía",
    gender: "Femenino",
    accent: "Español (España)",
    description: "Voz femenina fresca y conversacional."
  },
  {
    id: "v-charon",
    name: "Charon",
    displayName: "Alejandro",
    gender: "Masculino",
    accent: "Español (España)",
    description: "Voz masculina profunda y formal."
  }
];
