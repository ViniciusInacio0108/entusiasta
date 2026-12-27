import type { DadosDoCatalogo } from "./catalogo";
import type { Compartilhamento } from "./enums";
import type { Progresso } from "./regras/progresso";

/**
 * O que o jogo precisa do mundo de fora. Tudo é assíncrono, para que um arquivo,
 * um banco ou um backend possam atender ao mesmo contrato.
 */

export interface FonteDeCarros {
  /** Rejeita se não conseguir carregar. A tela oferece tentar de novo. */
  carregar(): Promise<DadosDoCatalogo>;
}

export interface RepositorioDeProgresso {
  /**
   * Quem nunca jogou recebe PROGRESSO_INICIAL. Rejeita se não conseguir ler,
   * para o jogo não recomeçar do zero por cima do que já existe.
   */
  carregar(): Promise<Progresso>;
  /** Não rejeita: tentar de novo é papel de quem implementa. */
  salvar(progresso: Progresso): Promise<void>;
  /** Avisa quando o progresso muda em outro lugar. Devolve como parar. */
  observar(aoMudar: () => void): () => void;
}

export interface Relogio {
  /** Número do desafio de hoje. */
  dia(): number;
  /** Avisa quando o dia pode ter virado. Devolve como parar. */
  observar(aoMudar: () => void): () => void;
}

export type Servicos = {
  carros: FonteDeCarros;
  progresso: RepositorioDeProgresso;
  relogio: Relogio;
  compartilhar: (texto: string) => Promise<Compartilhamento>;
};
