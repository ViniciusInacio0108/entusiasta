import { useState } from "react";
import { NomeDoIcone } from "@/lib/enums";
import {
  AVISO_DO_COMPARTILHAMENTO,
  textoParaCompartilhar,
} from "@/dominio/regras/resultado";
import type { PropsDoResultado } from "../paginas";
import { Icone } from "./Icones";
import { Sequencias } from "./Sequencias";

/** Sequências, resumo para compartilhar e botões. */
export function DetalhesDoResultado({
  carro,
  resultado,
  compartilhar,
  aoVerGaragem,
}: PropsDoResultado) {
  const [aviso, setAviso] = useState<string | null>(null);
  const { acertou } = resultado;

  async function aoCompartilhar() {
    const texto = textoParaCompartilhar(resultado, window.location.origin);
    setAviso(AVISO_DO_COMPARTILHAMENTO[await compartilhar(texto)]);
  }

  return (
    <>
      {acertou && (
        <p className="flex items-center justify-between gap-3 font-placa text-[19px] leading-6 font-semibold">
          <span>
            {resultado.icone && (
              <span className="mr-2 rounded bg-ouro px-2 py-0.5">Ícone</span>
            )}
            {resultado.naGaragem}
          </span>
          <span className="shrink-0">{resultado.contagemDaGaragem}</span>
        </p>
      )}
      <div>
        <Sequencias
          dias={resultado.diasSeguidos}
          recordeAcertos={resultado.recordeAcertos}
        />
        {!acertou && (
          <p className="mt-2 text-[15px] leading-5 font-medium">
            Você jogou hoje, então seus dias seguidos continuam.
          </p>
        )}
      </div>
      <div className="flex items-center justify-between gap-3 rounded-lg bg-white px-4 py-3 font-placa text-[17px] leading-[23px] font-semibold">
        <p>
          {resultado.resumo.map((linha) => (
            <span key={linha} className="block">
              {linha}
            </span>
          ))}
        </p>
        <div
          aria-hidden="true"
          className={`shrink-0 whitespace-nowrap ${
            carro.letras.length > 7 ? "text-[11px] leading-[14px]" : "text-lg leading-[22px]"
          }`}
        >
          {resultado.emojis.map((linha, i) => (
            <span key={i} className="block">
              {linha}
            </span>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <p role="status" className="text-center font-semibold empty:hidden">
          {aviso}
        </p>
        <button
          type="button"
          onClick={aoCompartilhar}
          className="flex h-[54px] items-center justify-center gap-2.5 rounded-lg bg-azul font-placa text-2xl font-bold text-white"
        >
          <Icone nome={NomeDoIcone.Compartilhar} tamanho={22} />
          Compartilhar resultado
        </button>
        <button
          type="button"
          onClick={aoVerGaragem}
          className="h-[46px] rounded-lg border-2 border-tinta font-placa text-xl font-bold"
        >
          Ver garagem
        </button>
      </div>
    </>
  );
}
