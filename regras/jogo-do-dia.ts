import { estaNaLista, type Carro } from "@/lib/carros";
import { Marca, PalpiteRecusado, Situacao, Tela } from "@/lib/enums";
import {
  avaliar,
  CHANCES,
  dicasDoCarro,
  marcasDoTeclado,
  situacaoDaPartida,
  type Dica,
} from "./partida";
import {
  diasSeguidosAte,
  palpitesDoDia,
  type Progresso,
} from "./progresso";

export type LinhaDePalpite = {
  letras: string;
  marcas?: Marca[];
  faixa: string;
  /** A linha em que a pessoa está digitando. */
  atual: boolean;
  /** Linhas que ainda não foram usadas. */
  futura: boolean;
};

export type JogoDoDia = {
  dica: string;
  tamanho: number;
  situacao: Situacao;
  dicas: Dica[];
  linhas: LinhaDePalpite[];
  teclas: Record<string, Marca>;
  diasSeguidos: number;
  recordeAcertos: number;
};

/** Tudo o que a página do jogo mostra, a partir do progresso salvo. */
export function montarJogoDoDia(
  progresso: Progresso,
  dia: number,
  carro: Carro,
  digitado: string,
): JogoDoDia {
  const resposta = carro.letras;
  const palpites = palpitesDoDia(progresso, dia);
  const situacao = situacaoDaPartida(palpites, resposta);
  const erros = palpites.filter((palpite) => palpite !== resposta).length;

  const linhas = Array.from({ length: CHANCES }, (_, i): LinhaDePalpite => {
    const palpite = palpites[i];
    const atual = situacao === Situacao.Jogando && i === palpites.length;
    return {
      letras: palpite ?? (atual ? digitado : ""),
      marcas: palpite ? avaliar(palpite, resposta) : undefined,
      faixa: `${i + 1}ª CHANCE`,
      atual,
      futura: !palpite && !atual,
    };
  });

  return {
    dica: carro.dica,
    tamanho: resposta.length,
    situacao,
    dicas: dicasDoCarro(carro, erros),
    linhas,
    teclas: marcasDoTeclado(palpites, resposta),
    diasSeguidos: diasSeguidosAte(progresso, dia),
    recordeAcertos: progresso.recordeAcertos,
  };
}

/** Diz por que o palpite não vale, ou null se ele pode ser registrado. */
export function recusarPalpite(
  digitado: string,
  palpites: string[],
  tamanho: number,
): PalpiteRecusado | null {
  if (digitado.length < tamanho) return PalpiteRecusado.Incompleto;
  if (palpites.includes(digitado)) return PalpiteRecusado.Repetido;
  if (!estaNaLista(digitado)) return PalpiteRecusado.ForaDaLista;
  return null;
}

export function avisoDoPalpite(
  motivo: PalpiteRecusado,
  tamanho: number,
): string {
  switch (motivo) {
    case PalpiteRecusado.Incompleto:
      return `Faltam letras: o nome tem ${tamanho}.`;
    case PalpiteRecusado.Repetido:
      return "Você já chutou esse carro.";
    case PalpiteRecusado.ForaDaLista:
      return "Esse carro não está na lista. Você não perdeu a chance.";
  }
}

/** Acrescenta uma letra, sem passar do tamanho do nome. */
export function digitarLetra(
  digitado: string,
  letra: string,
  tamanho: number,
): string {
  return digitado.length < tamanho ? digitado + letra.toUpperCase() : digitado;
}

export function apagarLetra(digitado: string): string {
  return digitado.slice(0, -1);
}

export function ehLetraOuNumero(tecla: string): boolean {
  return /^[a-z0-9]$/i.test(tecla);
}

/** Decide qual página aparece. */
export function telaAtual({
  escolhida,
  viuComoJogar,
  situacao,
  revelando,
}: {
  escolhida: Tela;
  viuComoJogar: boolean;
  situacao: Situacao;
  /** As cores do último palpite ainda estão aparecendo. */
  revelando: boolean;
}): Tela {
  if (!viuComoJogar) return Tela.ComoJogar;
  if (escolhida !== Tela.Jogo) return escolhida;
  const acabou = situacao !== Situacao.Jogando;
  return acabou && !revelando ? Tela.Resultado : Tela.Jogo;
}
