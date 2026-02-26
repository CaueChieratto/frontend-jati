export const produtosRoutes = {
  porProdutosPorLinha: (linhaName: string) => `/catalogo/${linhaName}/produtos`,

  porProdutosID: (linhaName: string, id: number) =>
    `/catalogo/${linhaName}/${id}`,
};
