import { avaliar, CHANCES, type Marca } from "./jogo";

export function plural(n: number, um: string, varios: string): string {
  return n === 1 ? um : varios;
}

const EMOJI: Record<Marca, string> = { certa: "🟩", fora: "🟨", ausente: "⬛" };

export type Resultado = {
  dia: number;
  palpites: string[];
  resposta: string;
  diasSeguidos: number;
  recordeAcertos: number;
};

export function linhasDeEmoji(palpites: string[], resposta: string): string[] {
  return palpites.map((palpite) =>
    avaliar(palpite, resposta)
      .map((marca) => EMOJI[marca])
      .join(""),
  );
}

export function resumoDoResultado(resultado: Resultado): string[] {
  const { dia, palpites, resposta, diasSeguidos, recordeAcertos } = resultado;
  const acertou = palpites.includes(resposta);
  return [
    `Entusiasta nº ${dia}`,
    acertou ? `Acertei na ${palpites.length}ª de ${CHANCES}` : "Não acertei hoje",
    `${diasSeguidos} ${plural(diasSeguidos, "dia", "dias")}, recorde de ${recordeAcertos} ${plural(recordeAcertos, "acerto", "acertos")}`,
  ];
}

/** Texto para compartilhar. Nunca inclui o nome do carro. */
export function textoParaCompartilhar(
  resultado: Resultado,
  endereco: string,
): string {
  return [
    ...resumoDoResultado(resultado),
    "",
    ...linhasDeEmoji(resultado.palpites, resultado.resposta),
    "",
    endereco,
  ].join("\n");
}
