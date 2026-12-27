import calendario from "@/dados/calendario.json";
import lista from "@/dados/carros.json";
import type { Carro } from "@/dominio/carro";
import { criarCatalogo } from "@/dominio/catalogo";
import { registrarPalpite, type Progresso } from "@/dominio/regras/progresso";

export const CALENDARIO = calendario;
export const CARROS = lista as Carro[];
export const catalogo = criarCatalogo({ carros: CARROS, calendario });
export const { carroDoDia, carroPorId, estaNaLista, totalDeCarros } = catalogo;

export const chutar = (progresso: Progresso, dia: number, palpite: string) =>
  registrarPalpite(progresso, dia, carroDoDia(dia), palpite);

export const acertar = (progresso: Progresso, dia: number) =>
  chutar(progresso, dia, carroDoDia(dia).letras);

export const errar = (progresso: Progresso, dia: number) => {
  for (let i = 0; i < 5; i++) progresso = chutar(progresso, dia, "XXX");
  return progresso;
};
