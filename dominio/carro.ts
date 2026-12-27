import type { Categoria } from "./enums";

export type Carro = {
  id: string;
  nome: string;
  /** Nome como aparece na placa: maiúsculas, sem acento, espaço ou hífen. */
  letras: string;
  dica: string;
  decada: string;
  pais: string;
  carroceria: string;
  marca: string;
  curiosidade: string;
  ano: number;
  classico: boolean;
  /** Carro famoso, que ganha destaque no jogo. */
  icone: boolean;
  categoria: Categoria;
  /** Só carros com os dados conferidos entram no calendário. */
  conferido: boolean;
};
