import type { Dados } from "../../interfaces/dados";
import { ContainerTabela } from "../ContainerTabela";
import Styles from "./TabelaDados.module.css";

type TabelaDadosProps = {
  dadosColor: string;
  dado: Dados;
  index: number;
  hasDadosExtra?: boolean;
};

export const TabelaDados = ({
  dado,
  dadosColor,
  index,
  hasDadosExtra,
}: TabelaDadosProps) => {
  return (
    <ContainerTabela
      backgroundColor={index % 2 === 0 ? "#F5F6FA" : dadosColor}
      hasDadosExtra={hasDadosExtra}
    >
      <h2 className={Styles.text_dados}>{dado.dn}</h2>
      {!hasDadosExtra && (
        <h2 className={Styles.text_dados}>{dado.embalagem}</h2>
      )}
      <h2 className={Styles.text_dados}>{dado.codigo}</h2>
      {hasDadosExtra && (
        <>
          <h2 className={Styles.text_dados}>{dado.de}</h2>
          <h2 className={Styles.text_dados}>{dado.esp}</h2>
          <h2 className={Styles.text_dados}>{dado.comp}</h2>
          <h2 className={Styles.text_dados}>{dado.peso}</h2>
        </>
      )}
    </ContainerTabela>
  );
};
