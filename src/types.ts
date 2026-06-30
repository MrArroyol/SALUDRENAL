export interface ClinicService {
  id: string;
  title: string;
  description: string;
  icon: string;
  ttsText: string;
}

export interface KidneyTip {
  id: string;
  title: string;
  content: string;
  icon: string;
  category: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface VoiceConfig {
  id: string;
  name: string; // PrebuiltVoiceConfig name: 'Kore', 'Zephyr', 'Puck', 'Charon', 'Fenrir'
  displayName: string;
  gender: "Masculino" | "Femenino" | "Neutro";
  accent: string;
  description: string;
}

export interface AppointmentData {
  name: string;
  email: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  notes: string;
}
