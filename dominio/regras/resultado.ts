import type { Carro } from "../carro";
import type { Catalogo } from "../catalogo";
import {
  Compartilhamento,
  EstadoDoDesenho,
  Marca,
  Situacao,
} from "../enums";
import { plural } from "../plural";
import { carrosGanhos } from "./garagem";
import { avaliar, CHANCES, situacaoDaPartida } from "./partida";
import { diasSeguidosAte, palpitesDoDia, type Progresso } from "./progresso";

const EMOJI: Record<Marca, string> = {
  [Marca.Certa]: "🟩",
  [Marca.Fora]: "🟨",
  [Marca.Ausente]: "⬛",
};

export type ResultadoDoDia = {
  acertou: boolean;
  estadoDoDesenho: EstadoDoDesenho;
  titulo: string;
  faixa: string;
  icone: boolean;
  naGaragem: string;
  contagemDaGaragem: string;
  diasSeguidos: number;
  recordeAcertos: number;
  /** Resumo e emojis que vão no texto compartilhado. */
  resumo: string[];
  emojis: string[];
};

function tituloDoResultado(acertou: boolean, tentativa: number): string {
  if (!acertou) return "Não foi dessa vez";
  return tentativa === 1
    ? "Acertou de primeira!"
    : `Acertou na ${tentativa}ª chance`;
}

/** Tudo o que a página de resultado mostra. */
export function montarResultado(
  progresso: Progresso,
  dia: number,
  carro: Carro,
  catalogo: Catalogo,
): ResultadoDoDia {
  const palpites = palpitesDoDia(progresso, dia);
  const acertou =
    situacaoDaPartida(palpites, carro.letras) === Situacao.Acertou;
  const diasSeguidos = diasSeguidosAte(progresso, dia);
  const { recordeAcertos } = progresso;

  return {
    acertou,
    estadoDoDesenho: acertou
      ? EstadoDoDesenho.Normal
      : EstadoDoDesenho.Apagado,
    titulo: tituloDoResultado(acertou, palpites.length),
    faixa: acertou
      ? `${carro.marca.toUpperCase()} · ${carro.ano}`
      : "O CARRO ERA",
    icone: carro.icone,
    naGaragem: `${carro.nome} está na sua garagem`,
    contagemDaGaragem: `${carrosGanhos(progresso, catalogo).length} de ${catalogo.totalDeCarros}`,
    diasSeguidos,
    recordeAcertos,
    resumo: [
      `Entusiasta nº ${dia}`,
      acertou
        ? `Acertei na ${palpites.length}ª de ${CHANCES}`
        : "Não acertei hoje",
      `${diasSeguidos} ${plural(diasSeguidos, "dia", "dias")}, recorde de ${recordeAcertos} ${plural(recordeAcertos, "acerto", "acertos")}`,
    ],
    emojis: palpites.map((palpite) =>
      avaliar(palpite, carro.letras)
        .map((marca) => EMOJI[marca])
        .join(""),
    ),
  };
}

/** Texto para compartilhar. Nunca inclui o nome do carro. */
export function textoParaCompartilhar(
  { resumo, emojis }: Pick<ResultadoDoDia, "resumo" | "emojis">,
  endereco: string,
): string {
  return [...resumo, "", ...emojis, "", endereco].join("\n");
}

/** O que dizer depois de compartilhar. Se o menu abriu, não precisa de aviso. */
export const AVISO_DO_COMPARTILHAMENTO: Record<
  Compartilhamento,
  string | null
> = {
  [Compartilhamento.Enviado]: null,
  [Compartilhamento.Copiado]: "Resultado copiado. É só colar na conversa.",
  [Compartilhamento.Falhou]: "Não deu para copiar neste navegador.",
};
