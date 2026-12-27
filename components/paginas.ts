import type { ComponentType, ReactNode } from "react";
import type { Carro } from "@/dominio/carro";
import type { Tela } from "@/dominio/enums";
import type { Servicos } from "@/dominio/portas";
import type { montarGaragem } from "@/dominio/regras/garagem";
import type { JogoDoDia } from "@/dominio/regras/jogo-do-dia";
import type { ResultadoDoDia } from "@/dominio/regras/resultado";

export type Navegar = (destino: Tela) => void;

export type PropsDaMoldura = {
  tela: Tela;
  aoNavegar: Navegar;
  children: ReactNode;
};

export type PropsDeComoJogar = { aoJogar: () => void };

export type PropsDoJogoDoDia = {
  jogo: JogoDoDia;
  aviso: { texto: string; vez: number } | null;
  chutouAgora: boolean;
  digitar: (letra: string) => void;
  apagar: () => void;
  chutar: () => void;
  aoNavegar: Navegar;
};

export type PropsDoResultado = {
  carro: Carro;
  resultado: ResultadoDoDia;
  compartilhar: Servicos["compartilhar"];
  aoVerGaragem: () => void;
};

export type PropsDaGaragem = {
  garagem: ReturnType<typeof montarGaragem>;
  aoVoltar: () => void;
};

/** O que cada versão, de celular ou de computador, precisa desenhar. */
export type Paginas = {
  /** O que fica em volta de todas as páginas. */
  Moldura: ComponentType<PropsDaMoldura>;
  ComoJogar: ComponentType<PropsDeComoJogar>;
  JogoDoDia: ComponentType<PropsDoJogoDoDia>;
  Resultado: ComponentType<PropsDoResultado>;
  Garagem: ComponentType<PropsDaGaragem>;
};
