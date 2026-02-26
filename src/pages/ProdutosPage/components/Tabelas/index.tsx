import { getPnStyle } from "@/helpers/getPnStyle";
import type { Produto } from "../Produtos/interfaces/produto";
import Styles from "./Tabela.module.css";
import { TabelaTitle } from "./components/TabelaTitle";
import { TabelaDados } from "./components/TabelaDados";
import { hasTabelaDadosExtra } from "@/helpers/hasTabelaDadosExtra";

type TabelasProps = {
  produto: Produto;
};

export const Tabelas = ({ produto }: TabelasProps) => {
  return (
    <>
      {produto.tabelas_produto.map((tabelas) => {
        const { titleColor, dadosColor } = getPnStyle(tabelas.pn);

        const hasDadosExtra = hasTabelaDadosExtra(tabelas);

        return (
          <div className={Styles.container} key={tabelas._id}>
            <div className={Styles.pn} style={{ backgroundColor: titleColor }}>
              {tabelas.pn}
            </div>
            <div className={Styles.tabela}>
              <TabelaTitle
                backgroundColor={titleColor}
                hasDadosExtra={hasDadosExtra}
              />
              {tabelas.dados.map((dado, i) => (
                <TabelaDados
                  dado={dado}
                  dadosColor={dadosColor}
                  index={i}
                  key={dado.codigo}
                  hasDadosExtra={hasDadosExtra}
                />
              ))}
            </div>
          </div>
        );
      })}
    </>
  );
};
