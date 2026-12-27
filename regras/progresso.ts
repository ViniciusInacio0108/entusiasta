import { carroDoDia, carroPorId } from "@/lib/carros";
import { Situacao } from "@/lib/enums";
import { situacaoDaPartida } from "./partida";

export type CarroGanho = { id: string; dia: number; tentativa: number };

export type Progresso = {
  versao: 1;
  viuComoJogar: boolean;
  partida: { dia: number; palpites: string[] } | null;
  /** Último dia em que a pessoa terminou o desafio. */
  ultimoDia: number | null;
  diasSeguidos: number;
  recordeDias: number;
  acertosSeguidos: number;
  recordeAcertos: number;
  estepes: number;
  garagem: CarroGanho[];
};

export const MAXIMO_DE_ESTEPES = 1;
/** A cada tantos dias seguidos, a pessoa ganha um estepe novo. */
export const DIAS_PARA_ESTEPE = 7;

export const PROGRESSO_INICIAL: Progresso = {
  versao: 1,
  viuComoJogar: false,
  partida: null,
  ultimoDia: null,
  diasSeguidos: 0,
  recordeDias: 0,
  acertosSeguidos: 0,
  recordeAcertos: 0,
  estepes: 1,
  garagem: [],
};

export function palpitesDoDia(progresso: Progresso, dia: number): string[] {
  return progresso.partida?.dia === dia ? progresso.partida.palpites : [];
}

/** O estepe cobre um único dia perdido. */
function sequenciaContinua(progresso: Progresso, dia: number): boolean {
  if (progresso.ultimoDia === null) return false;
  const perdidos = dia - progresso.ultimoDia - 1;
  return perdidos <= 0 || (perdidos === 1 && progresso.estepes > 0);
}

/** Dias seguidos para mostrar hoje: volta a zero se a sequência já quebrou. */
export function diasSeguidosAte(progresso: Progresso, dia: number): number {
  return sequenciaContinua(progresso, dia) ? progresso.diasSeguidos : 0;
}

/** Registra um palpite válido e, se a partida acabou, atualiza tudo. */
export function registrarPalpite(
  progresso: Progresso,
  dia: number,
  palpite: string,
): Progresso {
  const carro = carroDoDia(dia);
  const anteriores = palpitesDoDia(progresso, dia);
  if (situacaoDaPartida(anteriores, carro.letras) !== Situacao.Jogando) {
    return progresso;
  }

  const palpites = [...anteriores, palpite];
  const novo: Progresso = { ...progresso, partida: { dia, palpites } };
  const situacao = situacaoDaPartida(palpites, carro.letras);
  if (situacao === Situacao.Jogando) return novo;

  // Relógio atrasado: um dia que já passou não conta de novo.
  if (progresso.ultimoDia !== null && dia <= progresso.ultimoDia) return novo;

  const continua = sequenciaContinua(progresso, dia);
  const usouEstepe = continua && dia - (progresso.ultimoDia ?? dia) === 2;
  novo.diasSeguidos = continua ? progresso.diasSeguidos + 1 : 1;
  novo.recordeDias = Math.max(progresso.recordeDias, novo.diasSeguidos);
  novo.ultimoDia = dia;

  novo.estepes = progresso.estepes - (usouEstepe ? 1 : 0);
  if (novo.diasSeguidos % DIAS_PARA_ESTEPE === 0) {
    novo.estepes = Math.min(MAXIMO_DE_ESTEPES, novo.estepes + 1);
  }

  if (situacao === Situacao.Acertou) {
    novo.acertosSeguidos = progresso.acertosSeguidos + 1;
    novo.recordeAcertos = Math.max(
      progresso.recordeAcertos,
      novo.acertosSeguidos,
    );
    if (!progresso.garagem.some((ganho) => ganho.id === carro.id)) {
      novo.garagem = [
        { id: carro.id, dia, tentativa: palpites.length },
        ...progresso.garagem,
      ];
    }
  } else {
    novo.acertosSeguidos = 0;
  }

  return novo;
}

const contagem = (valor: unknown): number =>
  typeof valor === "number" && Number.isInteger(valor) && valor >= 0
    ? valor
    : 0;

/** Lê o que está salvo no navegador, descartando o que não fizer sentido. */
export function lerProgresso(texto: string | null): Progresso {
  if (!texto) return PROGRESSO_INICIAL;
  try {
    const salvo = JSON.parse(texto);
    if (salvo?.versao !== 1) return PROGRESSO_INICIAL;
    const partida = salvo.partida;
    const garagem: unknown[] = Array.isArray(salvo.garagem) ? salvo.garagem : [];
    return {
      versao: 1,
      viuComoJogar: salvo.viuComoJogar === true,
      partida:
        Number.isInteger(partida?.dia) && Array.isArray(partida.palpites)
          ? {
              dia: partida.dia,
              palpites: partida.palpites.filter(
                (palpite: unknown) => typeof palpite === "string",
              ),
            }
          : null,
      ultimoDia: Number.isInteger(salvo.ultimoDia) ? salvo.ultimoDia : null,
      diasSeguidos: contagem(salvo.diasSeguidos),
      recordeDias: contagem(salvo.recordeDias),
      acertosSeguidos: contagem(salvo.acertosSeguidos),
      recordeAcertos: contagem(salvo.recordeAcertos),
      estepes: Math.min(MAXIMO_DE_ESTEPES, contagem(salvo.estepes)),
      garagem: garagem.filter(
        (ganho): ganho is CarroGanho =>
          carroPorId((ganho as CarroGanho | null)?.id ?? "") !== undefined,
      ),
    };
  } catch {
    return PROGRESSO_INICIAL;
  }
}
