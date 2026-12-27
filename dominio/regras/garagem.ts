import type { Carro } from "../carro";
import type { Catalogo } from "../catalogo";
import { Categoria, Conquista, Nivel, TipoDePlaca } from "../enums";
import { plural } from "../plural";
import { diasSeguidosAte, type Progresso } from "./progresso";

const NOME_DA_CATEGORIA: Record<Categoria, string> = {
  [Categoria.Esportivo]: "Esportivo",
  [Categoria.Seda]: "Sedã",
  [Categoria.Hatch]: "Hatch",
  [Categoria.Suv]: "SUV",
  [Categoria.Perua]: "Perua",
  [Categoria.Picape]: "Picape",
  [Categoria.Conversivel]: "Conversível",
  [Categoria.Jipe]: "Jipe",
  [Categoria.Van]: "Van",
  [Categoria.Microcarro]: "Microcarro",
};

/** Quantos carros na garagem cada nível exige, do menor para o maior. */
export const NIVEIS = [
  { nivel: Nivel.Aprendiz, carros: 0 },
  { nivel: Nivel.Motorista, carros: 5 },
  { nivel: Nivel.Piloto, carros: 20 },
  { nivel: Nivel.Lenda, carros: 60 },
];

export function nivelDaCarteira(carros: number) {
  const indice = NIVEIS.findLastIndex((degrau) => carros >= degrau.carros);
  return { atual: NIVEIS[indice], proximo: NIVEIS[indice + 1] ?? null };
}

const REGRA_DA_CONQUISTA: Record<Conquista, (p: Progresso) => boolean> = {
  [Conquista.SeteDias]: (p) => p.recordeDias >= 7,
  [Conquista.DePrimeira]: (p) =>
    p.garagem.some((ganho) => ganho.tentativa === 1),
  [Conquista.TrintaDias]: (p) => p.recordeDias >= 30,
};

export function conquistas(progresso: Progresso) {
  return Object.values(Conquista).map((nome) => ({
    nome,
    ganhou: REGRA_DA_CONQUISTA[nome](progresso),
  }));
}

export type Carteira = {
  nivel: Nivel;
  estepe: string;
  diasJogados: string;
  maiorSequencia: string;
  /** De 0 a 100, até o próximo nível. */
  avanco: number;
  mensagem: string;
  ultimoCarro: Carro | null;
};

function montarCarteira(
  progresso: Progresso,
  dia: number,
  carros: Carro[],
): Carteira {
  const total = carros.length;
  const { atual, proximo } = nivelDaCarteira(total);
  const { estepes, recordeAcertos } = progresso;
  const dias = diasSeguidosAte(progresso, dia);
  const faltam = proximo ? proximo.carros - total : 0;

  return {
    nivel: atual.nivel,
    estepe: estepes > 0 ? `${estepes} guardado` : "Usado",
    diasJogados: `${dias} ${plural(dias, "seguido", "seguidos")}`,
    maiorSequencia: `${recordeAcertos} ${plural(recordeAcertos, "acerto", "acertos")}`,
    avanco: proximo ? (total / proximo.carros) * 100 : 100,
    mensagem: proximo
      ? `${plural(faltam, "Falta 1 carro", `Faltam ${faltam} carros`)} para virar ${proximo.nivel}`
      : "Você chegou ao nível máximo",
    ultimoCarro: carros[0] ?? null,
  };
}

export type CarroNaGaragem = {
  carro: Carro;
  icone: boolean;
  placa: TipoDePlaca;
  faixa: string;
};

/** Carros ganhos, do mais novo para o mais antigo. Pula os que saíram da lista. */
export function carrosGanhos(progresso: Progresso, catalogo: Catalogo): Carro[] {
  return progresso.garagem.flatMap(({ id }) => catalogo.carroPorId(id) ?? []);
}

/** Tudo o que a página da garagem mostra. */
export function montarGaragem(
  progresso: Progresso,
  dia: number,
  catalogo: Catalogo,
) {
  const carros = carrosGanhos(progresso, catalogo);

  return {
    carteira: montarCarteira(progresso, dia, carros),
    titulo: `${carros.length} ${plural(carros.length, "carro", "carros")} na coleção`,
    totalDeCarros: catalogo.totalDeCarros,
    carros: carros.map(
      (carro): CarroNaGaragem => ({
        carro,
        icone: carro.icone,
        placa: carro.classico ? TipoDePlaca.Colecao : TipoDePlaca.Comum,
        faixa: carro.icone ? "Ícone" : NOME_DA_CATEGORIA[carro.categoria],
      }),
    ),
    conquistas: conquistas(progresso),
  };
}
