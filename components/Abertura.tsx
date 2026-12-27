/** Aparece enquanto os dados carregam, ou quando não foi possível carregar. */
export function Abertura({
  falhou,
  aoTentarDeNovo,
}: {
  falhou: boolean;
  aoTentarDeNovo: () => void;
}) {
  return (
    <main className="mx-auto max-w-[480px] px-4 py-3">
      <h1 className="font-placa text-[26px] font-bold">Entusiasta</h1>
      <p className="font-medium">Um carro por dia, uma dica e 5 chances.</p>
      {falhou && (
        <div role="alert" className="mt-6">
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
