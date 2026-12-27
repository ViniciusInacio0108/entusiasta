import { Aplicacao } from "./Aplicacao";

export default async function Home() {
  // O build de produção apaga este trecho. Veja next.config.ts.
  if (process.env.FERRAMENTAS_DE_TESTE) {
    const { AplicacaoDeTeste } = await import("./teste/AplicacaoDeTeste");
    return <AplicacaoDeTeste />;
  }
  return <Aplicacao />;
}
