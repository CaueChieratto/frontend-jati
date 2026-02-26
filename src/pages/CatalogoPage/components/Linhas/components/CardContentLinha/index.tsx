import type { Linha } from "../../interfaces/linha";
import { Button } from "@/ui/Uiverse/Button";
import Styles from "./CardContentLinha.module.css";

type CardContentLinhaProps = {
  linha?: Linha;
  onClick?: () => void;
  link?: () => void;
  src?: string;
  description?: string;
};

export const CardContentLinha = ({
  linha,
  onClick,
  link,
  src,
  description,
}: CardContentLinhaProps) => {
  return (
    <div className={Styles.container_card}>
      {linha && <h1 className={Styles.linha_name}>linha {linha.linha}</h1>}
      <img
        onClick={description ? link : onClick}
        src={linha ? linha.imagem_linha : src}
        alt={linha ? linha.linha : src}
        className={Styles.linha_image}
      />
      {onClick && link && (
        <div className={Styles.container_buttons}>
          <Button variant="outline" text="VER PRODUTOS" onClick={onClick} />
          <Button variant="filled" text="VER CATÁLOGO" onClick={link} />
        </div>
      )}

      {description && <p className={Styles.description}>{description}</p>}
    </div>
  );
};
