"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import { CancelCircleIcon, CheckmarkCircle02Icon } from "@hugeicons/core-free-icons";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

function CancelContent() {
  const params = useSearchParams();
  const code = params.get("codigo") ?? "sem código";
  const [cancelled, setCancelled] = useState(false);

  return (
    <main className="mx-auto grid min-h-screen w-full max-w-xl place-items-center px-4 py-8">
      <Card className="w-full">
        <CardHeader className="items-center text-center">
          <span className="grid size-16 place-items-center rounded-full bg-secondary text-primary">
            <HugeiconsIcon icon={cancelled ? CheckmarkCircle02Icon : CancelCircleIcon} size={34} strokeWidth={1.8} />
          </span>
          <CardTitle className="text-2xl">{cancelled ? "Agendamento cancelado" : "Cancelar agendamento?"}</CardTitle>
          <CardDescription>
            Código {code}. Nesta fundação o cancelamento é simulado; com o Supabase, este link cancela a reserva real e libera o horário pra lista de espera.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-2">
          <Button asChild variant="outline"><Link href="/">Voltar pra agenda</Link></Button>
          {!cancelled && <Button onClick={() => setCancelled(true)}>Sim, cancelar</Button>}
        </CardContent>
      </Card>
    </main>
  );
}

export default function CancelPage() {
  return (
    <Suspense>
      <CancelContent />
    </Suspense>
  );
}
