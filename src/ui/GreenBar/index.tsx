import type { ReactNode } from "react";
import Styles from "./GreenBar.module.css";

type GreenBarProps = {
  children: ReactNode;
  padding?: string;
  borderBottom?: string;
  shadow?: string;
};

export const GreenBar = ({
  children,
  padding,
  borderBottom,
  shadow,
}: GreenBarProps) => {
  return (
    <div
      className={Styles.green_bar}
      style={{
        padding: padding,
        borderBottom: borderBottom,
        boxShadow: shadow,
      }}
    >
      {children}
    </div>
  );
};
