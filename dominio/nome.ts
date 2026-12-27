import { Separador } from "./enums";

/** Maiúsculas e sem acento, como em uma placa: "Karmann-Ghia" → "KARMANN-GHIA". */
export function nomeNaPlaca(nome: string): string {
  return nome.normalize("NFD").replace(/\p{M}/gu, "").toUpperCase();
}

/** Só o que se digita, sem espaço nem hífen: "Bel Air" → "BELAIR". */
export function letrasDoNome(nome: string): string {
  return nomeNaPlaca(nome).replace(/[^A-Z0-9]/g, "");
}

/** Que separador vem antes de cada letra. "Bel Air" tem um espaço antes da 4ª. */
export type Separadores = (Separador | undefined)[];

export function separadoresDoNome(nome: string): Separadores {
  const separadores: Separadores = [];
  let pendente: Separador | undefined;
  for (const caractere of nomeNaPlaca(nome)) {
    if (caractere === Separador.Espaco || caractere === Separador.Hifen) {
      pendente = caractere;
    } else if (letrasDoNome(caractere)) {
      separadores.push(pendente);
      pendente = undefined;
    }
  }
  return separadores;
}
