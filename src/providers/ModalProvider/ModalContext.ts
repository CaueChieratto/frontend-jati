import { createContext } from "react";
import type { ModalPayload, ModalState, OpenModalInput } from "./types";

export type ModalContextValue = {
  state: ModalState;
  openModal: (input: OpenModalInput) => void;
  closeModal: () => void;
  setLoading: (value: boolean) => void;
  isActionLoading: boolean;
  updatePayload: (payload: Partial<ModalPayload>) => void;
};

export const ModalContext = createContext<ModalContextValue | null>(null);
