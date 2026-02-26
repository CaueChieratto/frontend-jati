import Styles from "./ImagesPanels.module.css";

type ImagesPanelsProps = {
  src: string;
  alt?: string;
};

export const ImagesPanels = ({ src, alt }: ImagesPanelsProps) => {
  return <img src={src} alt={alt} className={Styles.painel} />;
};
