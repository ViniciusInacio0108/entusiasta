import type { PropsDaMoldura } from "../paginas";
import { Cabecalho } from "./Cabecalho";

export function Moldura({ tela, aoNavegar, children }: PropsDaMoldura) {
  return (
    <div className="flex min-h-dvh flex-col">
      <Cabecalho tela={tela} aoNavegar={aoNavegar} />
      {children}
    </div>
  );
}
