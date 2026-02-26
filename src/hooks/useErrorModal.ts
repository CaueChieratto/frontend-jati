import { useEffect } from "react";
import type { ReactNode } from "react";
import { useModal } from "@/providers/ModalProvider/useModal";

type UseErrorModalProps = {
  defaultLoad: boolean;
  error: unknown;
  errorContent: ReactNode;
  text: string;
  action?: () => void;
};

export const useErrorModal = ({
  defaultLoad,
  error,
  errorContent,
  text,
  action,
}: UseErrorModalProps) => {
  const { state, openModal, closeModal } = useModal();

  useEffect(() => {
    if (!defaultLoad && Boolean(error) && !state.isOpen) {
      openModal({
        id: "error",
        payload: {
          title: "Erro",
          content: text,
          errorText: errorContent,
          onClose: action,
          closeOnBackdrop: true,
        },
      });
    }
  }, [defaultLoad, error, state.isOpen, openModal, text, errorContent, action]);

  useEffect(() => {
    return () => {
      closeModal();
    };
  }, [closeModal]);
};
