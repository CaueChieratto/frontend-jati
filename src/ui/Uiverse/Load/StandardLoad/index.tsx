import Styles from "./StandardLoad.module.css";

export const StandardLoad = () => {
  return (
    <div className={Styles.container}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 384 384"
        className={Styles.loader}
      >
        <circle
          r="176"
          cy="192"
          cx="192"
          strokeWidth="32"
          fill="transparent"
          pathLength="360"
          className={Styles.active}
        ></circle>
        <circle
          r="176"
          cy="192"
          cx="192"
          strokeWidth="32"
          fill="transparent"
          pathLength="360"
          className={Styles.track}
        ></circle>
      </svg>
    </div>
  );
};
