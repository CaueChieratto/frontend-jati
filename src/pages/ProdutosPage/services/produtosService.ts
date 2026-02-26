import { httpClient } from "@/services/http/httpClient";
import type { Produto } from "../components/Produtos/interfaces/produto";
import { produtosRoutes } from "../routes/produtosRoutes";

export const produtosService = {
  listarProdutos: async (linhaName: string) => {
    return httpClient.get<Produto[]>(
      produtosRoutes.porProdutosPorLinha(linhaName),
    );
  },

  listarPorProdutoId: async (nomeLinha: string, produtoId: number) => {
    return httpClient.get<Produto>(
      produtosRoutes.porProdutosID(nomeLinha, produtoId),
    );
  },
};
