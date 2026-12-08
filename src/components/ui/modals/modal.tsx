import {useEffect, useRef} from "react";
import "./modal.css";
import * as React from "react";
import Button from "../../button/button.tsx";

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title?: string;
    subtitle?: string;
    formId?: string;
    children: React.ReactNode;
    onDelete?: () => void;
}

export default function Modal({isOpen, onClose, title, subtitle, formId, children, onDelete}: ModalProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (isOpen) {
            if (!dialog.open) dialog.showModal();
        } else if (dialog.open) {
            dialog.close();
        }
    }, [isOpen]);


    return <dialog
        ref={dialogRef}
        className="modal-panel"
        aria-labelledby="modal-title"
        onClose={() => {
            if (isOpen) onClose();
        }}>
        <header className="modal-header">
            <h2 id="modal-title">{title}</h2>
            {subtitle && <h4>{subtitle}</h4>}
            <button className="modal-header-close" type="button" onClick={onClose} aria-label="Close">
                ✕
            </button>
        </header>
        <div className="modal-body">{isOpen && children}</div>
        <div className="modal-footer">
            {onDelete && (
                <Button type="button" variant="danger" onClick={onDelete}>
                    Delete
                </Button>
            )}
            <div className="footer-action">
                <Button type={'button'} variant={'secondary'} onClick={onClose}>Cancel</Button>
                <Button type={'submit'} form={formId}>Save</Button>
            </div>
        </div>
    </dialog>;
}
