"use client";

import { useState } from "react";
import type { Carro } from "@/dominio/carro";
import { Marca } from "@/dominio/enums";
import { NomeDoIcone, TamanhoDaPlaca } from "@/lib/enums";
import type { Servicos } from "@/dominio/portas";
import {
  AVISO_DO_COMPARTILHAMENTO,
  textoParaCompartilhar,
  type ResultadoDoDia,
} from "@/dominio/regras/resultado";
import { DesenhoCarro } from "./DesenhoCarro";
import { Icone } from "./Icones";
import { Placa } from "./Placa";
import { Sequencias } from "./Sequencias";

export function Resultado({
  carro,
  resultado,
  compartilhar,
  aoVerGaragem,
}: {
  carro: Carro;
  resultado: ResultadoDoDia;
  compartilhar: Servicos["compartilhar"];
  aoVerGaragem: () => void;
}) {
  const [aviso, setAviso] = useState<string | null>(null);
  const { acertou } = resultado;

  async function aoCompartilhar() {
    const texto = textoParaCompartilhar(resultado, window.location.origin);
    setAviso(AVISO_DO_COMPARTILHAMENTO[await compartilhar(texto)]);
  }

  return (
    <main className="mx-auto flex w-full max-w-[480px] flex-1 flex-col lg:grid lg:max-w-none lg:grid-cols-[11fr_10fr]">
      <div className="lg:relative">
        <header
          className={`relative h-[clamp(250px,38dvh,322px)] px-5 pt-7 text-white lg:h-full lg:px-8 lg:pt-10 ${
            acertou ? "bg-azul" : "bg-asfalto"
          }`}
        >
          <h1 className="font-placa text-[42px] leading-[44px] font-bold lg:text-center lg:text-[clamp(56px,5vw,84px)] lg:leading-none">
            {resultado.titulo}
          </h1>
          <div className="absolute inset-x-0 bottom-0 h-[62px] bg-tinta lg:h-[200px]" />
          <div className="absolute inset-x-0 bottom-[26px] mx-auto w-[min(87%,42dvh,340px)] lg:bottom-[142px] lg:w-[min(84%,90dvh)]">
            <DesenhoCarro carro={carro} estado={resultado.estadoDoDesenho} />
          </div>
        </header>

        <div className="relative -mt-5 px-4 lg:absolute lg:inset-x-0 lg:bottom-9 lg:mt-0">
          <Placa
            tamanho={TamanhoDaPlaca.Grande}
            letras={carro.letras}
            quantidade={carro.letras.length}
            marcas={
              acertou ? Array.from(carro.letras, () => Marca.Certa) : undefined
            }
            faixa={resultado.faixa}
          />
        </div>
      </div>

      <div className="ampliar flex flex-1 flex-col justify-between gap-3.5 px-4 pt-3.5 pb-4 lg:mx-auto lg:w-full lg:max-w-[560px] lg:justify-center lg:gap-[clamp(14px,2.8dvh,28px)] lg:py-6">
        <p className="text-lg leading-[25px] font-semibold text-pretty lg:text-[26px] lg:leading-[35px]">
          {carro.curiosidade}
        </p>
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
      </div>
    </main>
  );
}
