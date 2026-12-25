"use client";

import { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Calendar03Icon,
  ChartIncreaseIcon,
  Download04Icon,
  PlusSignIcon,
  Queue02Icon,
  Wallet01Icon,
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
  initialAppointments,
  initialWaitlist,
  professionalById,
  professionals,
  serviceById,
  services,
  type Appointment,
  type AppointmentStatus,
  type WaitlistEntry,
} from "@/lib/data";
import { downloadSimplePdf } from "@/lib/pdf";

const statusLabel: Record<AppointmentStatus, string> = {
  aguardando: "Aguardando",
  atendendo: "Atendendo",
  concluido: "Concluído",
  faltou: "Faltou",
};

const statusVariant: Record<AppointmentStatus, "warning" | "default" | "success" | "danger"> = {
  aguardando: "warning",
  atendendo: "default",
  concluido: "success",
  faltou: "danger",
};

const sourceLabel = { online: "Online", telefone: "Telefone", encaixe: "Encaixe" } as const;

function PanelContent() {
  const [appointments, setAppointments] = useState<Appointment[]>(initialAppointments);
  const [waitlist, setWaitlist] = useState<WaitlistEntry[]>(initialWaitlist);
  const [walkInName, setWalkInName] = useState("");
  const [walkInService, setWalkInService] = useState(services[0].id);
  const [walkInProfessional, setWalkInProfessional] = useState(professionals[0].id);
  const [walkInTime, setWalkInTime] = useState("15:30");
  const [message, setMessage] = useState("");

  const completed = useMemo(() => appointments.filter((item) => item.status === "concluido"), [appointments]);
  const total = completed.reduce((sum, item) => sum + serviceById(item.serviceId).price, 0);
  const ticket = completed.length ? total / completed.length : 0;
  const todayLabel = new Intl.DateTimeFormat("pt-BR", { weekday: "long", day: "2-digit", month: "long" }).format(new Date());

  function updateStatus(id: string, status: AppointmentStatus) {
    setAppointments((current) =>
      current.map((item) => (item.id === id ? { ...item, status, payment: status === "concluido" ? item.payment ?? "Pix" : item.payment } : item)),
    );
  }

  function addWalkIn() {
    if (walkInName.trim().length < 2) return setMessage("Informe o nome do cliente do encaixe.");
    setAppointments((current) =>
      [...current, {
        id: `a-${Date.now()}`,
        clientName: walkInName.trim(),
        serviceId: walkInService,
        professionalId: walkInProfessional,
        time: walkInTime,
        status: "aguardando" as const,
        source: "encaixe" as const,
      }].sort((a, b) => a.time.localeCompare(b.time)),
    );
    setWalkInName("");
    setMessage("Encaixe adicionado à agenda de exemplo.");
  }

  function downloadPdf() {
    const lines = [
      `${business.name} - ${todayLabel}`,
      "",
      `Total realizado: ${formatMoney(total)}`,
      `Atendimentos concluidos: ${completed.length}`,
      `Ticket medio: ${formatMoney(ticket)}`,
      "",
      "Por profissional:",
      ...professionals.map((professional) => {
        const own = completed.filter((item) => item.professionalId === professional.id);
        const ownTotal = own.reduce((sum, item) => sum + serviceById(item.serviceId).price, 0);
        return `- ${professional.name}: ${formatMoney(ownTotal)} (${own.length} atendimentos)`;
      }),
      "",
      "Agenda do dia:",
      ...appointments.map((item) => `${item.time} - ${item.clientName} - ${serviceById(item.serviceId).name} - ${professionalById(item.professionalId)?.name} - ${statusLabel[item.status]} - ${formatMoney(serviceById(item.serviceId).price)}`),
    ];
    downloadSimplePdf("timevia-fechamento-do-dia.pdf", "Timevia - fechamento do dia", lines);
  }

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-5 sm:px-6 sm:py-8">
      <header className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-3xl font-extrabold tracking-tight">time<span className="text-primary">via</span> <span className="text-lg text-muted-foreground">painel</span></p>
          <p className="mt-1 capitalize text-sm text-muted-foreground">{business.name} · {todayLabel}</p>
        </div>
        <div className="flex gap-2">
          <Button asChild variant="outline"><Link href="/">Ver agenda pública</Link></Button>
          <Button onClick={downloadPdf}><HugeiconsIcon icon={Download04Icon} size={20} /> PDF do dia</Button>
        </div>
      </header>

      <section className="mb-5 grid gap-3 sm:grid-cols-3">
        <Card><CardContent className="flex items-center gap-4 pt-5"><span className="grid size-12 place-items-center rounded-2xl bg-secondary text-primary"><HugeiconsIcon icon={Wallet01Icon} size={24} /></span><div><p className="text-sm text-muted-foreground">Total realizado</p><p className="text-2xl font-extrabold">{formatMoney(total)}</p></div></CardContent></Card>
        <Card><CardContent className="flex items-center gap-4 pt-5"><span className="grid size-12 place-items-center rounded-2xl bg-secondary text-primary"><HugeiconsIcon icon={Calendar03Icon} size={24} /></span><div><p className="text-sm text-muted-foreground">Atendimentos concluídos</p><p className="text-2xl font-extrabold">{completed.length}</p></div></CardContent></Card>
        <Card><CardContent className="flex items-center gap-4 pt-5"><span className="grid size-12 place-items-center rounded-2xl bg-secondary text-primary"><HugeiconsIcon icon={ChartIncreaseIcon} size={24} /></span><div><p className="text-sm text-muted-foreground">Ticket médio</p><p className="text-2xl font-extrabold">{formatMoney(ticket)}</p></div></CardContent></Card>
      </section>

      <div className="grid items-start gap-5 lg:grid-cols-[1fr_360px]">
        <Card>
          <CardHeader>
            <CardTitle>Agenda de hoje</CardTitle>
            <CardDescription>Dados de exemplo nesta fundação. Troque o status e veja o financeiro reagir.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            {professionals.map((professional) => {
              const own = appointments.filter((item) => item.professionalId === professional.id);
              const ownTotal = own.filter((item) => item.status === "concluido").reduce((sum, item) => sum + serviceById(item.serviceId).price, 0);
              return (
                <section key={professional.id}>
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <h2 className="flex items-center gap-2 font-bold"><span className="grid size-9 place-items-center rounded-full bg-secondary text-xs font-extrabold">{professional.initials}</span>{professional.name}</h2>
                    <Badge variant="secondary">{formatMoney(ownTotal)} realizados</Badge>
                  </div>
                  <div className="divide-y divide-border rounded-2xl border">
                    {own.length === 0 && <p className="p-4 text-sm text-muted-foreground">Nenhum horário hoje.</p>}
                    {own.map((item) => (
                      <div key={item.id} className="grid gap-3 p-4 sm:grid-cols-[64px_1fr_auto] sm:items-center">
                        <strong className="text-lg">{item.time}</strong>
                        <div>
                          <p className="font-bold">{item.clientName}</p>
                          <p className="text-sm text-muted-foreground">{serviceById(item.serviceId).name} · {formatMoney(serviceById(item.serviceId).price)} · {sourceLabel[item.source]}{item.payment ? ` · ${item.payment}` : ""}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant={statusVariant[item.status]}>{statusLabel[item.status]}</Badge>
                          <select aria-label={`Status de ${item.clientName}`} value={item.status} onChange={(event) => updateStatus(item.id, event.target.value as AppointmentStatus)} className="h-10 rounded-xl border border-input bg-card px-2 text-sm font-semibold">
                            {Object.entries(statusLabel).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                          </select>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              );
            })}
          </CardContent>
        </Card>

        <div className="space-y-5">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><HugeiconsIcon icon={PlusSignIcon} size={20} className="text-primary" /> Encaixe manual</CardTitle>
              <CardDescription>Pra cliente que chegou ou ligou pra barbearia.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2"><Label htmlFor="encaixe-nome">Nome</Label><Input id="encaixe-nome" value={walkInName} onChange={(event) => setWalkInName(event.target.value)} placeholder="Nome do cliente" /></div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2"><Label htmlFor="encaixe-servico">Serviço</Label><select id="encaixe-servico" value={walkInService} onChange={(event) => setWalkInService(event.target.value)} className="h-12 w-full rounded-xl border border-input bg-card px-3 text-sm font-semibold">{services.map((service) => <option key={service.id} value={service.id}>{service.name}</option>)}</select></div>
                <div className="space-y-2"><Label htmlFor="encaixe-hora">Hora</Label><Input id="encaixe-hora" type="time" min="07:00" max="17:00" value={walkInTime} onChange={(event) => setWalkInTime(event.target.value)} /></div>
              </div>
              <div className="space-y-2"><Label htmlFor="encaixe-profissional">Profissional</Label><select id="encaixe-profissional" value={walkInProfessional} onChange={(event) => setWalkInProfessional(event.target.value)} className="h-12 w-full rounded-xl border border-input bg-card px-3 text-sm font-semibold">{professionals.map((professional) => <option key={professional.id} value={professional.id}>{professional.name}</option>)}</select></div>
              {message && <p className="rounded-xl bg-secondary p-3 text-sm font-semibold text-secondary-foreground">{message}</p>}
              <Button className="w-full" onClick={addWalkIn}>Adicionar encaixe</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><HugeiconsIcon icon={Queue02Icon} size={20} className="text-primary" /> Lista de espera</CardTitle>
              <CardDescription>Cancelou um horário? Chame o próximo da fila.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {waitlist.length === 0 && <p className="text-sm text-muted-foreground">Ninguém esperando agora.</p>}
              {waitlist.map((entry, index) => (
                <div key={entry.id} className="flex items-center gap-3 rounded-2xl bg-muted p-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-card font-extrabold text-primary">{index + 1}</span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-bold">{entry.clientName}</p>
                    <p className="truncate text-xs text-muted-foreground">{serviceById(entry.serviceId).name} · {entry.professionalId === "qualquer" ? "qualquer profissional" : professionalById(entry.professionalId)?.name}</p>
                  </div>
                  <Button asChild size="sm" variant="outline">
                    <a href={`https://wa.me/55${entry.whatsapp}?text=${encodeURIComponent(`Oi, ${entry.clientName}! Abriu um horário na ${business.name}. Quer garantir?`)}`} target="_blank" rel="noreferrer">
                      <HugeiconsIcon icon={WhatsappIcon} size={18} /> Chamar
                    </a>
                  </Button>
                  <Button size="sm" variant="ghost" onClick={() => setWaitlist((current) => current.filter((item) => item.id !== entry.id))}>Remover</Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}

export default function PanelPage() {
  return (
    <Suspense>
      <PanelContent />
    </Suspense>
  );
}
