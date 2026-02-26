import Styles from "./Button.module.css";

type ButtonProps = {
  text: string;
  onClick: () => void;
  variant: "outline" | "filled";
};

export const Button = ({ text, onClick, variant }: ButtonProps) => {
  return (
    <button className={`${Styles.button} ${Styles[variant]}`} onClick={onClick}>
      <span className={Styles.text}>{text}</span>
    </button>
  );
};
