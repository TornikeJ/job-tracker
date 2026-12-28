import {useState} from "react";
import type {Application, NewApplication, Stage} from "../application.types.ts";
import {useAppContext} from "./useAppContext.ts";

export type ModalState =
    | { type: "create"; stage?: Stage }
    | { type: "edit"; card: Application }
    | null;

export function useApplicationModal() {
    const {addApplication, updateApplication, deleteApplication} = useAppContext();
    const [modal, setModal] = useState<ModalState>(null);

    function openCreate(stage?: Stage) {
        setModal({type: "create", stage});
    }

    function openEdit(card: Application) {
        setModal({type: "edit", card});
    }

    function closeModal() {
        setModal(null);
    }

    function handleCreate(data: NewApplication) {
        addApplication(data);
        closeModal();
    }

    function handleUpdate(application: Application) {
        updateApplication(application);
        closeModal();
    }

    function handleDelete(id: string) {
        deleteApplication(id);
        closeModal();
    }

    return {
        openCreate,
        openEdit,
        modalProps: {
            modal,
            onClose: closeModal,
            onCreate: handleCreate,
            onUpdate: handleUpdate,
            onDelete: handleDelete,
        },
    };
}
