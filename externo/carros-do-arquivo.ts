import calendario from "@/dados/calendario.json";
import carros from "@/dados/carros.json";
import palpites from "@/dados/palpites.json";
import type { Carro } from "@/dominio/carro";
import type { FonteDeCarros } from "@/dominio/portas";

/** Lê os carros dos arquivos JSON que vão junto com o site. */
export const carrosDoArquivo: FonteDeCarros = {
  carregar: async () => ({
    carros: carros as Carro[],
    calendario,
    // No arquivo os nomes ficam separados por marca, só para facilitar a edição.
    outrosNomes: Object.values(palpites).flat(),
  }),
};
