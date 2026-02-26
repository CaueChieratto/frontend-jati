import Styles from "./Headline.module.css";

type HeadlineProps = {
  text: string;
  as: "h1" | "p";
};

export const Headline = ({ text, as: Tag }: HeadlineProps) => {
  return <Tag className={Tag === "h1" ? Styles.head : Styles.foot}>{text}</Tag>;
};
