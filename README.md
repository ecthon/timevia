# Timevia

PWA de agendamento para pequenos negócios de serviço. O primeiro cliente é a **Oliveira Barbearia**: 3 profissionais, segunda a sábado, das 7h às 17h, agenda aberta para os próximos 7 dias e cliente agendando sem cadastro — só nome e WhatsApp.

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS 4 com tokens semânticos
- shadcn/ui (componentes em `components/ui`)
- HugeIcons (pacote free)
- PWA básico: manifest, ícone e metadata instalável

## Rotas desta fundação

- `/` — agenda pública: serviço → profissional (ou qualquer um) → dia → horário → nome + WhatsApp → confirmação com código.
- `/painel` — painel do barbeiro: agenda do dia por profissional, status (aguardando/atendendo/concluído/faltou), encaixe manual, lista de espera com chamada no WhatsApp, resumo financeiro do dia e PDF de fechamento gerado no navegador.
- `/cancelar?codigo=TV-XXXXX` — tela do link de cancelamento do cliente.

## Rodando localmente

```bash
npm install
npm run dev
```

Abra http://localhost:3000. Para validar antes de subir:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## O que ainda é exemplo

Esta entrega é a **fundação navegável**, ainda sem banco de dados:

- Serviços, preços, profissionais, horários ocupados, agenda do painel e lista de espera são dados de exemplo em `lib/data.ts` (valores editáveis depois no painel).
- A confirmação e o cancelamento são simulados no navegador; nada é persistido entre cliente e barbeiro ainda.
- O PDF é um fechamento simples de uma página, gerado localmente sem serviço externo.
- O PWA tem manifest e ícone, mas ainda não tem service worker/offline.

## Próximos passos (fase Supabase)

1. Tabelas `businesses`, `professionals`, `services`, `appointments`, `waitlist`, `blocks` (folgas/feriados/almoço) com RLS.
2. Reserva real com trava contra choque de horário e código/link de cancelamento persistido.
3. Login do barbeiro/dono e painel lendo a agenda real; cliente continua sem login.
4. Lista de espera real: cancelamento libera o horário e destaca o próximo pra chamar no WhatsApp.
5. Financeiro persistido (forma de pagamento, total por profissional) e PDF a partir dos dados reais.
6. Service worker para instalação/offline do PWA e domínio público da barbearia.
