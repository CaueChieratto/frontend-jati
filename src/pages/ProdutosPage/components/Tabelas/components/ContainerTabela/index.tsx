import type { ReactNode } from "react";
import Styles from "./ContainerTabela.module.css";

type ContainerTabelaProps = {
  children: ReactNode;
  backgroundColor: string;
  hasDadosExtra?: boolean;
};

export const ContainerTabela = ({
  children,
  backgroundColor,
  hasDadosExtra,
}: ContainerTabelaProps) => {
  return (
    <div
      className={
        hasDadosExtra ? Styles.container_tabela_grande : Styles.container_tabela
      }
      style={{ backgroundColor: backgroundColor }}
    >
      {children}
    </div>
  );
};
