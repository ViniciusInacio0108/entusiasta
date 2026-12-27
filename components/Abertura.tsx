/* eslint-disable no-restricted-syntax --
   Já vem pronta no HTML, antes de o navegador dizer qual é a versão. Por isso é
   a única tela que se adapta por CSS. */

/** Aparece enquanto os dados carregam, ou quando não foi possível carregar. */
export function Abertura({
  falhou,
  aoTentarDeNovo,
}: {
  falhou: boolean;
  aoTentarDeNovo: () => void;
}) {
  return (
    <main className="mx-auto max-w-[480px] px-4 py-3 lg:max-w-none lg:px-8">
      <h1 className="font-placa text-[26px] font-bold lg:text-[32px]">Entusiasta</h1>
      <p className="font-medium">Um carro por dia, uma dica e 5 chances.</p>
      {falhou && (
        <div role="alert" className="mt-6 lg:mx-auto lg:mt-[20dvh] lg:max-w-[480px]">
          <p className="text-lg font-semibold">
            Não deu para carregar o carro de hoje.
          </p>
          <button
            type="button"
            onClick={aoTentarDeNovo}
            className="mt-3 h-[54px] w-full rounded-lg bg-azul font-placa text-2xl font-bold text-white"
          >
            Tentar de novo
          </button>
        </div>
      )}
    </main>
  );
}
