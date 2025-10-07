import { SetStateAction, Dispatch } from "react";

export type ModalCommonProps = {
   isOpen: boolean;
   setIsOpen: Dispatch<SetStateAction<boolean>>;
};