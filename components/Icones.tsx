import { NomeDoIcone } from "@/lib/enums";

const FORMAS: Record<NomeDoIcone, React.ReactNode> = {
  [NomeDoIcone.Cadeado]: (
    <>
      <rect x="5" y="11" width="14" height="9" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </>
  ),
  [NomeDoIcone.Garagem]: (
    <>
      <path d="M3 20V9l9-5 9 5v11" />
      <path d="M7 20v-8h10v8M7 16h10" />
    </>
  ),
  [NomeDoIcone.Compartilhar]: <path d="M12 15V4M8 8l4-4 4 4M5 13v6h14v-6" />,
  [NomeDoIcone.Voltar]: <path d="M15 5l-7 7 7 7" />,
  [NomeDoIcone.Apagar]: <path d="M9 6h11v12H9l-6-6zM12.5 9.5l4 5M16.5 9.5l-4 5" />,
  [NomeDoIcone.Ajuda]: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.5 9.5a2.5 2.5 0 1 1 3.6 2.2c-.8.4-1.1.9-1.1 1.8M12 16.8v.2" />
    </>
  ),
};

export function Icone({
  nome,
  tamanho = 24,
}: {
  nome: NomeDoIcone;
  tamanho?: number;
}) {
  return (
    <svg
      width={tamanho}
      height={tamanho}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0"
    >
      {FORMAS[nome]}
    </svg>
  );
}
