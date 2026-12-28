import Modal from "../../../../components/ui/modal/modal.tsx";
import ApplicationForm from "../application-form/application-form.tsx";
import type {Application, NewApplication} from "../../application.types.ts";
import type {ModalState} from "../../hooks/useApplicationModal.ts";

interface ApplicationModalProps {
    modal: ModalState;
    onCreate: (data: NewApplication) => void;
    onUpdate: (application: Application) => void;
    onDelete: (id: string) => void;
    onClose: () => void;
}

export default function ApplicationModal({modal, onCreate, onUpdate, onDelete, onClose}: ApplicationModalProps) {
    const card = modal?.type === "edit" ? modal.card : undefined;
    const stage = modal?.type === "create" ? modal.stage : undefined;

    return <Modal
        isOpen={modal !== null}
        onClose={onClose}
        formId="application-form"
        title={`${card ? 'Edit' : 'New'} application`}
        onDelete={card ? () => onDelete(card.id) : undefined}
    >
        <ApplicationForm
            stage={stage}
            formId="application-form"
            card={card}
            onSubmit={(values) =>
                card ? onUpdate({...card, ...values}) : onCreate(values)
            }
        />
    </Modal>
}
