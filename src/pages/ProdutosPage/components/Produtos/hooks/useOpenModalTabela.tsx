import { useCallback, useMemo } from "react";
import { useModal } from "@/providers/ModalProvider/useModal";
import type { Produto } from "../interfaces/produto";
import { TabelasDataProvider } from "../../Tabelas/components/TabelasDataProvider";

export function useOpenModalTabela(
  produto: Produto,
  produtosTabela?: (id: number) => Promise<Produto>,
) {
  const { openModal } = useModal();

  const pnList = useMemo(
    () => produto.tabelas_produto?.map((t) => t.pn) ?? [],
    [produto.tabelas_produto],
  );

  const openTabela = useCallback(() => {
    if (!produtosTabela) return;

    openModal({
      id: "tabelas",
      payload: {
        title: produto.nome_produto,
        description: produto.descricao_produto,
        pdf: produto.pdf_produto,
        pn: pnList,
        content: (
          <TabelasDataProvider
            produto={produto}
            produtosTabela={produtosTabela}
          />
        ),
        closeOnBackdrop: true,
      },
    });
  }, [produto, produtosTabela, openModal, pnList]);

  return { openTabela };
}
