import type { ReactNode } from "react";
import Styles from "./Card.module.css";

type CardProps = {
  children: ReactNode;
  isStatic?: boolean;
  isProduto?: boolean;
  onClick?: () => void;
};

export const Card = ({ children, isStatic, isProduto, onClick }: CardProps) => {
  return (
    <div
      className={
        isStatic
          ? Styles.card_static
          : isProduto
            ? Styles.card_produto
            : Styles.card
      }
      onClick={onClick}
    >
      {children}
    </div>
  );
};
