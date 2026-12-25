export type Service = {
  id: string;
  name: string;
  description: string;
  durationMinutes: number;
  price: number;
};

export type Professional = {
  id: string;
  name: string;
  role: string;
  initials: string;
};

export type AppointmentStatus = "aguardando" | "atendendo" | "concluido" | "faltou";

export type Appointment = {
  id: string;
  clientName: string;
  serviceId: string;
  professionalId: string;
  time: string;
  status: AppointmentStatus;
  source: "online" | "telefone" | "encaixe";
  payment?: "Pix" | "Dinheiro" | "Cartão";
};

export type WaitlistEntry = {
  id: string;
  clientName: string;
  whatsapp: string;
  serviceId: string;
  professionalId: string;
};

export const business = {
  name: "Oliveira Barbearia",
  slug: "oliveira",
  openHour: 7,
  closeHour: 17,
  bookingWindowDays: 7,
};

export const services: Service[] = [
  { id: "corte-simples", name: "Corte simples", description: "Corte clássico e acabamento", durationMinutes: 30, price: 35 },
  { id: "fade-americano", name: "Fade / americano", description: "Degradê e desenho no acabamento", durationMinutes: 40, price: 45 },
  { id: "barba", name: "Barba", description: "Modelagem, navalha e toalha quente", durationMinutes: 30, price: 30 },
  { id: "corte-barba", name: "Corte + barba", description: "Combo completo pra sair renovado", durationMinutes: 60, price: 60 },
];

export const professionals: Professional[] = [
  { id: "rafael", name: "Rafael", role: "Barbeiro", initials: "RA" },
  { id: "lucas", name: "Lucas", role: "Barbeiro", initials: "LU" },
  { id: "thiago", name: "Thiago", role: "Barbeiro", initials: "TH" },
];

export const initialAppointments: Appointment[] = [
  { id: "a1", clientName: "Carlos M.", serviceId: "fade-americano", professionalId: "rafael", time: "08:00", status: "concluido", source: "online", payment: "Pix" },
  { id: "a2", clientName: "João P.", serviceId: "corte-barba", professionalId: "lucas", time: "08:40", status: "atendendo", source: "online" },
  { id: "a3", clientName: "Marcos A.", serviceId: "corte-simples", professionalId: "thiago", time: "09:30", status: "aguardando", source: "telefone" },
  { id: "a4", clientName: "Diego R.", serviceId: "barba", professionalId: "rafael", time: "10:00", status: "aguardando", source: "online" },
  { id: "a5", clientName: "André L.", serviceId: "corte-simples", professionalId: "lucas", time: "10:30", status: "concluido", source: "encaixe", payment: "Dinheiro" },
  { id: "a6", clientName: "Felipe S.", serviceId: "fade-americano", professionalId: "thiago", time: "11:00", status: "faltou", source: "online" },
  { id: "a7", clientName: "Bruno T.", serviceId: "corte-barba", professionalId: "rafael", time: "13:00", status: "aguardando", source: "online" },
  { id: "a8", clientName: "Paulo H.", serviceId: "corte-simples", professionalId: "lucas", time: "14:00", status: "aguardando", source: "telefone" },
];

export const initialWaitlist: WaitlistEntry[] = [
  { id: "w1", clientName: "Renato C.", whatsapp: "92999990001", serviceId: "corte-simples", professionalId: "qualquer" },
  { id: "w2", clientName: "Victor M.", whatsapp: "92999990002", serviceId: "barba", professionalId: "rafael" },
];

export function serviceById(id: string) {
  return services.find((service) => service.id === id) ?? services[0];
}

export function professionalById(id: string) {
  return professionals.find((professional) => professional.id === id);
}

export function formatMoney(value: number) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export function nextOpenDays(count = business.bookingWindowDays) {
  const days: Date[] = [];
  const cursor = new Date();
  cursor.setHours(12, 0, 0, 0);
  while (days.length < count) {
    if (cursor.getDay() !== 0) days.push(new Date(cursor));
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
}

export function timeSlots(durationMinutes: number) {
  const slots: string[] = [];
  const start = business.openHour * 60;
  const lastStart = business.closeHour * 60 - durationMinutes;
  for (let minutes = start; minutes <= lastStart; minutes += 30) {
    const hour = Math.floor(minutes / 60).toString().padStart(2, "0");
    const minute = (minutes % 60).toString().padStart(2, "0");
    slots.push(`${hour}:${minute}`);
  }
  return slots;
}

/** Ocupação determinística só para a fundação visual; o Supabase substitui isto. */
export function isSlotTaken(day: Date, time: string, professionalId: string) {
  const seed = `${day.toISOString().slice(0, 10)}-${time}-${professionalId}`;
  let hash = 0;
  for (const char of seed) hash = (hash * 31 + char.charCodeAt(0)) % 997;
  return hash % 5 === 0;
}
