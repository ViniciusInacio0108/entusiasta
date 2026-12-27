/** Data do desafio nº 1. Ajuste para o dia do lançamento. */
export const DIA_INICIAL = "2026-12-27";

const MS_POR_DIA = 24 * 60 * 60 * 1000;

const formato = new Intl.DateTimeFormat("en-CA", {
  timeZone: "America/Sao_Paulo",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

/** Número do desafio. Vira à meia-noite de Brasília, igual para todo mundo. */
export function numeroDoDia(agora: Date = new Date()): number {
  const hoje = Date.parse(formato.format(agora));
  return Math.round((hoje - Date.parse(DIA_INICIAL)) / MS_POR_DIA) + 1;
}
