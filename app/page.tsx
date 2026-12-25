"use client";

import { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  Calendar03Icon,
  CheckmarkCircle02Icon,
  Clock01Icon,
  ScissorIcon,
  UserGroupIcon,
  WhatsappIcon,
} from "@hugeicons/core-free-icons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  business,
  formatMoney,
  isSlotTaken,
  nextOpenDays,
  professionalById,
  professionals,
  services,
  timeSlots,
} from "@/lib/data";
import { cn } from "@/lib/utils";

type Confirmation = { code: string; professionalName: string };

function dayLabel(date: Date) {
  return new Intl.DateTimeFormat("pt-BR", { weekday: "short" }).format(date).replace(".", "");
}

function fullDayLabel(date: Date) {
  return new Intl.DateTimeFormat("pt-BR", { weekday: "long", day: "2-digit", month: "long" }).format(date);
}

function BookingContent() {
  const days = useMemo(() => nextOpenDays(), []);
  const [serviceId, setServiceId] = useState(services[1].id);
  const [professionalId, setProfessionalId] = useState("qualquer");
  const [dayIndex, setDayIndex] = useState(0);
  const [time, setTime] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [error, setError] = useState("");
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);

  const service = services.find((item) => item.id === serviceId) ?? services[0];
  const day = days[dayIndex];
  const slots = timeSlots(service.durationMinutes);

  function slotTaken(slot: string) {
    if (professionalId !== "qualquer") return isSlotTaken(day, slot, professionalId);
    return professionals.every((professional) => isSlotTaken(day, slot, professional.id));
  }

  function chooseService(id: string) {
    setServiceId(id);
    setTime(null);
    setConfirmation(null);
  }

  function confirm() {
    if (!time) return setError("Escolha um horário pra continuar.");
    if (name.trim().length < 2) return setError("Informe seu nome.");
    if (whatsapp.replace(/\D/g, "").length < 10) return setError("Informe um WhatsApp válido com DDD.");
    setError("");
    const assigned =
      professionalId === "qualquer"
        ? professionals.find((professional) => !isSlotTaken(day, time, professional.id)) ?? professionals[0]
        : professionalById(professionalId) ?? professionals[0];
    const code = `TV-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
    setConfirmation({ code, professionalName: assigned.name });
  }

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-5 sm:px-6 sm:py-8">
      <header className="mb-6 flex items-start justify-between gap-4">
        <div>
          <p className="text-3xl font-extrabold tracking-tight">time<span className="text-primary">via</span></p>
          <p className="mt-1 text-sm text-muted-foreground">{business.name} · segunda a sábado, das 7h às 17h</p>
        </div>
        <Button asChild variant="outline" size="sm"><Link href="/painel">Área do barbeiro</Link></Button>
      </header>

      <section className="mb-6 rounded-3xl bg-primary px-5 py-6 text-primary-foreground sm:px-7">
        <Badge className="bg-white/15 text-white">Agenda aberta · próximos 7 dias</Badge>
        <h1 className="mt-3 max-w-xl text-3xl font-extrabold tracking-tight sm:text-4xl">Seu horário na {business.name}, sem cadastro.</h1>
        <p className="mt-2 max-w-xl text-sm text-primary-foreground/85 sm:text-base">Escolha o serviço, o profissional e o melhor horário. Só pedimos nome e WhatsApp no final.</p>
      </section>

      {confirmation ? (
        <Card className="mx-auto max-w-2xl">
          <CardHeader className="items-center text-center">
            <span className="grid size-16 place-items-center rounded-full bg-secondary text-primary">
              <HugeiconsIcon icon={CheckmarkCircle02Icon} size={34} strokeWidth={1.8} />
            </span>
            <CardTitle className="text-2xl">Horário reservado, {name.split(" ")[0]}!</CardTitle>
            <CardDescription>Esta é a confirmação da fundação visual; a reserva real entra com o Supabase.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-2xl bg-muted p-4 text-sm leading-7">
              <p><strong>Serviço:</strong> {service.name} · {formatMoney(service.price)}</p>
              <p><strong>Profissional:</strong> {confirmation.professionalName}</p>
              <p><strong>Quando:</strong> {fullDayLabel(day)} às {time}</p>
              <p><strong>Código:</strong> {confirmation.code}</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <Button asChild variant="outline"><Link href={`/cancelar?codigo=${confirmation.code}`}>Ver link de cancelamento</Link></Button>
              <Button onClick={() => setConfirmation(null)}>Fazer outro agendamento</Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid items-start gap-5 lg:grid-cols-[1fr_340px]">
          <Card>
            <CardContent className="space-y-7 pt-5">
              <section>
                <h2 className="mb-3 flex items-center gap-2 font-bold"><HugeiconsIcon icon={ScissorIcon} size={20} className="text-primary" /> 1. Serviço</h2>
                <div className="grid gap-3 sm:grid-cols-2">
                  {services.map((item) => (
                    <button key={item.id} type="button" onClick={() => chooseService(item.id)} className={cn("min-h-24 rounded-2xl border bg-card p-4 text-left transition hover:border-primary/50", item.id === serviceId && "border-primary bg-accent ring-1 ring-primary")}>
                      <span className="flex items-start justify-between gap-3"><strong>{item.name}</strong><strong className="text-primary">{formatMoney(item.price)}</strong></span>
                      <span className="mt-1 block text-sm text-muted-foreground">{item.description}</span>
                      <span className="mt-2 block text-xs font-semibold text-muted-foreground">{item.durationMinutes} minutos</span>
                    </button>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="mb-3 flex items-center gap-2 font-bold"><HugeiconsIcon icon={UserGroupIcon} size={20} className="text-primary" /> 2. Profissional</h2>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[{ id: "qualquer", name: "Qualquer um", role: "Primeiro livre", initials: "✓" }, ...professionals].map((professional) => (
                    <button key={professional.id} type="button" onClick={() => { setProfessionalId(professional.id); setTime(null); }} className={cn("min-h-28 rounded-2xl border bg-card p-3 text-center transition hover:border-primary/50", professional.id === professionalId && "border-primary bg-accent ring-1 ring-primary")}>
                      <span className="mx-auto grid size-11 place-items-center rounded-full bg-secondary text-sm font-extrabold text-secondary-foreground">{professional.initials}</span>
                      <strong className="mt-2 block text-sm">{professional.name}</strong>
                      <span className="text-xs text-muted-foreground">{professional.role}</span>
                    </button>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="mb-3 flex items-center gap-2 font-bold"><HugeiconsIcon icon={Calendar03Icon} size={20} className="text-primary" /> 3. Dia</h2>
                <div className="grid grid-cols-7 gap-2">
                  {days.map((item, index) => (
                    <button key={item.toISOString()} type="button" onClick={() => { setDayIndex(index); setTime(null); }} className={cn("min-h-16 rounded-xl border bg-card px-1 py-2 text-center capitalize transition hover:border-primary/50", index === dayIndex && "border-primary bg-accent ring-1 ring-primary")}>
                      <span className="block text-[11px] font-semibold text-muted-foreground">{dayLabel(item)}</span>
                      <strong className="text-lg">{item.getDate()}</strong>
                    </button>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="mb-3 flex items-center gap-2 font-bold"><HugeiconsIcon icon={Clock01Icon} size={20} className="text-primary" /> 4. Horário</h2>
                <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
                  {slots.map((slot) => {
                    const taken = slotTaken(slot);
                    return (
                      <button key={slot} type="button" disabled={taken} onClick={() => setTime(slot)} className={cn("h-11 rounded-xl border bg-card text-sm font-bold transition hover:border-primary/50 disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground disabled:line-through disabled:opacity-60", slot === time && "border-primary bg-primary text-primary-foreground")}>{slot}</button>
                    );
                  })}
                </div>
                <p className="mt-2 text-xs text-muted-foreground">Horários riscados estão ocupados nos dados de exemplo.</p>
              </section>
            </CardContent>
          </Card>

          <Card className="lg:sticky lg:top-5">
            <CardHeader>
              <CardTitle>Confirmar</CardTitle>
              <CardDescription>{service.name} · {fullDayLabel(day)}{time ? ` às ${time}` : ""}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="nome">Seu nome</Label>
                <Input id="nome" value={name} onChange={(event) => setName(event.target.value)} placeholder="Como o barbeiro vai te chamar?" autoComplete="name" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="whatsapp">WhatsApp</Label>
                <div className="relative">
                  <HugeiconsIcon icon={WhatsappIcon} size={20} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <Input id="whatsapp" value={whatsapp} onChange={(event) => setWhatsapp(event.target.value)} placeholder="(92) 99999-9999" inputMode="tel" autoComplete="tel" className="pl-11" />
                </div>
              </div>
              {error && <p role="alert" className="rounded-xl bg-rose-50 p-3 text-sm font-semibold text-rose-800">{error}</p>}
              <Button className="w-full" size="lg" onClick={confirm}>Confirmar agendamento <HugeiconsIcon icon={ArrowRight01Icon} size={20} /></Button>
              <p className="text-center text-xs leading-5 text-muted-foreground">Sem senha e sem cadastro. Você recebe um código pra cancelar se precisar.</p>
            </CardContent>
          </Card>
        </div>
      )}
    </main>
  );
}

export default function BookingPage() {
  return (
    <Suspense>
      <BookingContent />
    </Suspense>
  );
}
