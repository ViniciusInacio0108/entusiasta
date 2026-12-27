/** Mensagem que flutua no topo, como quando o palpite não vale. */
export function Aviso({ texto }: { texto?: string }) {
  return (
    <p
      role="status"
      className="fixed inset-x-4 top-3 z-10 mx-auto w-fit rounded-lg bg-tinta px-4 py-2.5 text-center text-base leading-5 font-semibold text-balance text-white empty:hidden"
    >
      {texto}
    </p>
  );
}
