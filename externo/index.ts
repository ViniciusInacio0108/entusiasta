import type { Servicos } from "@/dominio/portas";
import { carrosDoArquivo } from "./carros-do-arquivo";
import { compartilhar } from "./compartilhar";
import { progressoNoNavegador } from "./progresso-no-navegador";

/** Único lugar que escolhe de onde os dados vêm e onde ficam guardados. */
export const servicos: Servicos = {
  carros: carrosDoArquivo,
  progresso: progressoNoNavegador,
  compartilhar,
};
