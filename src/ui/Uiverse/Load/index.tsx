import { StandardLoad } from "./StandardLoad";
import { TruckLoad } from "./TruckLoad";

type LoadProps = {
  inCard?: boolean;
};

export const Load = ({ inCard }: LoadProps) => {
  return (
    <>
      {inCard ? (
        <>
          <StandardLoad />
        </>
      ) : (
        <>
          <TruckLoad />
        </>
      )}
    </>
  );
};
