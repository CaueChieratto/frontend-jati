import type { Produto } from "../components/Produtos/interfaces/produto";
import { produtosService } from "../services/produtosService";
import { useRemoteData } from "@/hooks/useRemoteData";

export type UseProdutosReturn = {
  produtos: Produto[];
  defaultLoad: boolean;
  error: string | null;
  reloading: () => Promise<void>;
  produtosTabela: (produtoId: number) => Promise<Produto>;
};

export const useProdutos = (nomeLinha: string): UseProdutosReturn => {
  const { data, defaultLoad, error, reloading } = useRemoteData<Produto[]>(
    () => produtosService.listarProdutos(nomeLinha),
    [nomeLinha],
    {
      initialData: [],
    },
  );

  const produtosTabela = async (produtoId: number) => {
    return await produtosService.listarPorProdutoId(nomeLinha, produtoId);
  };

  return {
    produtos: data,
    defaultLoad,
    error,
    reloading,
    produtosTabela,
  };
};
