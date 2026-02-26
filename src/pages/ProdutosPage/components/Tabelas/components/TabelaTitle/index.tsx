import { ContainerTabela } from "../ContainerTabela";
import Styles from "./TabelaTitle.module.css";

type TabelaTitleProps = {
  backgroundColor: string;
  hasDadosExtra?: boolean;
};

export const TabelaTitle = ({
  backgroundColor,
  hasDadosExtra,
}: TabelaTitleProps) => {
  return (
    <ContainerTabela
      backgroundColor={backgroundColor}
      hasDadosExtra={hasDadosExtra}
    >
      <h1 className={Styles.text_title}>DN</h1>
      {!hasDadosExtra && <h1 className={Styles.text_title}>EMBALAGEM</h1>}
      <h1 className={Styles.text_title}>CÓDIGO</h1>
      {hasDadosExtra && (
        <>
          <h1 className={Styles.text_title}>DE</h1>
          <h1 className={Styles.text_title}>ESP</h1>
          <h1 className={Styles.text_title}>COMP</h1>
          <h1 className={Styles.text_title}>PESO</h1>
        </>
      )}
    </ContainerTabela>
  );
};
