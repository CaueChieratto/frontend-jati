import { Card } from "@/ui/Card";
import ImageProduto from "../../../../assets/ADAPT B JEI x P DFF.jpg";
import Styles from "./Produtos.module.css";
import type { Produto } from "./interfaces/produto";
import type { Linha } from "@/pages/CatalogoPage/components/Linhas/interfaces/linha";
import { useOpenModalTabela } from "./hooks/useOpenModalTabela";

type ProdutosProps = {
  produto: Produto;
  linha?: Linha;
  produtosTabela?: (id: number) => Promise<Produto>;
};

export const Produtos = ({ produto, linha, produtosTabela }: ProdutosProps) => {
  const { openTabela } = useOpenModalTabela(produto, produtosTabela);

  if (!linha) return null;

  return (
    <Card isProduto onClick={openTabela}>
      <div className={Styles.container_content}>
        <img
          src={ImageProduto}
          alt={produto.nome_produto}
          className={Styles.image}
        />
        <div className={Styles.container_wrapper}>
          {produto.imagem_patente && (
            <img
              src={produto.imagem_patente}
              className={Styles.image_patente}
            />
          )}
          <div className={Styles.container}>
            <h1 className={Styles.linha}>{linha.linha}</h1>
            <h2 className={Styles.produto}>{produto.nome_produto}</h2>
          </div>
        </div>
      </div>
    </Card>
  );
};
