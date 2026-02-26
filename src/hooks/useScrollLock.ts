import { useEffect } from "react";

let lockCount = 0;

export const useScrollLock = (
  isLocked: boolean,
  preventScrollToTop: boolean = false,
) => {
  useEffect(() => {
    if (!isLocked) return;

    lockCount++;

    if (lockCount === 1) {
      if (!preventScrollToTop) {
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        });
      }

      const scrollBarWidth =
        window.innerWidth - document.documentElement.clientWidth;

      document.body.style.overflow = "hidden";
      document.body.style.paddingRight = `${scrollBarWidth}px`;
    }

    return () => {
      lockCount--;

      if (lockCount <= 0) {
        lockCount = 0;
        document.body.style.overflow = "auto";
        document.body.style.paddingRight = "0px";
      }
    };
  }, [isLocked, preventScrollToTop]);
};
