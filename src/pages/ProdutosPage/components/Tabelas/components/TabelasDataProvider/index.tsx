import { useEffect, useState } from "react";
import { Load } from "@/ui/Uiverse/Load";
import Styles from "./TabelasDataProvider.module.css";
import type { Produto } from "../../../Produtos/interfaces/produto";
import { Tabelas } from "../..";
import { useModal } from "@/providers/ModalProvider/useModal";

type TabelasDataProviderProps = {
  produto: Produto;
  produtosTabela: (id: number) => Promise<Produto>;
};

export function TabelasDataProvider({
  produto,
  produtosTabela,
}: TabelasDataProviderProps) {
  const [produtoCompleto, setProdutoCompleto] = useState<Produto | null>(null);
  const [error, setError] = useState(false);
  const { updatePayload } = useModal();

  useEffect(() => {
    let isMounted = true;

    produtosTabela(produto.produto_id)
      .then((data) => {
        if (isMounted) {
          setProdutoCompleto(data);

          const pnList = data.tabelas_produto?.map((t) => t.pn) ?? [];
          updatePayload({ pn: pnList });
        }
      })
      .catch(() => {
        if (isMounted) setError(true);
      });

    return () => {
      isMounted = false;
    };
  }, [produto.produto_id, produtosTabela, updatePayload]);

  if (error) {
    return (
      <div className={Styles.error}>
        <p>Falha ao carregar as tabelas do produto.</p>
      </div>
    );
  }

  if (!produtoCompleto) {
    return <Load inCard />;
  }

  return <Tabelas produto={produtoCompleto} />;
}
