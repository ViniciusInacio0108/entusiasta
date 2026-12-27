import { carroDoDia } from "@/lib/carros";
import { registrarPalpite, type Progresso } from "@/regras/progresso";

export const acertar = (progresso: Progresso, dia: number) =>
  registrarPalpite(progresso, dia, carroDoDia(dia).letras);

export const errar = (progresso: Progresso, dia: number) => {
  for (let i = 0; i < 5; i++) progresso = registrarPalpite(progresso, dia, "XXX");
  return progresso;
};
