"use client";

import { useSyncExternalStore } from "react";
import { lerProgresso, type Progresso } from "@/regras/progresso";
import { numeroDoDia } from "./dia";

const CHAVE = "entusiasta:progresso";

let atual: Progresso | null = null;
const ouvintes = new Set<() => void>();

function avisar() {
  ouvintes.forEach((ouvinte) => ouvinte());
}

function lerSalvo(): string | null {
  try {
    return localStorage.getItem(CHAVE);
  } catch {
    // Navegador sem armazenamento: o jogo funciona, mas não guarda nada.
    return null;
  }
}

function obter(): Progresso {
  atual ??= lerProgresso(lerSalvo());
  return atual;
}

export function salvarProgresso(progresso: Progresso) {
  atual = progresso;
  try {
    localStorage.setItem(CHAVE, JSON.stringify(progresso));
  } catch {
    // Sem espaço ou sem permissão: segue só na memória.
  }
  avisar();
}

function assinar(ouvinte: () => void) {
  const outraAba = (evento: StorageEvent) => {
    if (evento.key !== CHAVE && evento.key !== null) return;
    atual = null;
    avisar();
  };
  ouvintes.add(ouvinte);
  window.addEventListener("storage", outraAba);
  return () => {
    ouvintes.delete(ouvinte);
    window.removeEventListener("storage", outraAba);
  };
}

/** Progresso salvo no navegador, ou null enquanto a página carrega. */
export function useProgresso(): Progresso | null {
  return useSyncExternalStore(assinar, obter, () => null);
}

function assinarDia(ouvinte: () => void) {
  const relogio = window.setInterval(ouvinte, 30_000);
  document.addEventListener("visibilitychange", ouvinte);
  return () => {
    window.clearInterval(relogio);
    document.removeEventListener("visibilitychange", ouvinte);
  };
}

/** Número do desafio de hoje. Atualiza sozinho quando o dia vira. */
export function useDia(): number | null {
  return useSyncExternalStore(assinarDia, () => numeroDoDia(), () => null);
}
