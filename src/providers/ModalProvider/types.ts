import type { ReactNode } from "react";

export type KnownModalId = "tabelas" | "error";

export type ModalId = KnownModalId | (string & {});

export type ModalPayload = {
  title?: string;
  content?: ReactNode;
  pn?: string[];
  description?: string;
  pdf?: string;

  successText?: string;
  errorText?: ReactNode;
  onClose?: () => void;

  closeOnBackdrop?: boolean;
};

export type OpenModalInput = {
  id: ModalId;
  payload?: ModalPayload;
};

export type ModalState = {
  isOpen: boolean;
  id: ModalId | null;
  payload?: ModalPayload;
};

export type OpenModal = (input: OpenModalInput) => void;
