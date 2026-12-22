import {ACTIVE_STAGES, STAGES} from "../../features/applications/application.constants.ts";
import "./board.css";
import BoardColumn from "./board-column/board-column.tsx";
import type {Application, NewApplication, Stage} from "../../features/applications/application.types.ts";
import SearchInput from "../../components/ui/search-input/search-input.tsx";
import Button from "../../components/ui/button/button.tsx";
import Modal from "../../components/ui/modal/modal.tsx";
import {useState} from "react";
import ApplicationForm from "../../features/applications/components/application-form/application-form.tsx";

import {useAppContext} from "../../features/applications/hooks/useAppContext.ts";

export default function Board() {
    const {applications, setApplications} = useAppContext();

    const columns = STAGES.map((stage) => ({
        stage,
        cards: applications.filter((app) => app.stage === stage),
    }));

    const activeApplications = applications.filter((app) =>
        ACTIVE_STAGES.includes(app.stage)
    ).length;

    function handleAddApplication(newApp: NewApplication) {
        const created: Application = {
            ...newApp,
            id: crypto.randomUUID(),
        };
        setApplications((prev) => [...prev, created]);
        handleCloseModal();
    }

    function handleEditApplication(application: Application) {
        setApplications((prev) =>
            prev.map((app) =>
                app.id === application.id ? {...application} : app
            )
        );
        handleCloseModal();
    }

    type ModalState =
        | { type: "create"; stage?: Stage }
        | { type: "edit"; card: Application }
        | null;

    const [modal, setModal] = useState<ModalState>(null);
    const card = modal?.type === "edit" ? modal.card : undefined;
    const stage = modal?.type === "create" ? modal.stage : undefined;

    function handleAddNewCard(stage?: Stage) {
        setModal({type: "create", stage});
    }

    function handleEditCard(card: Application) {
        setModal({type: "edit", card});
    }

    function handleCloseModal() {
        setModal(null);
    }


    function handleMoveCard(cardId: string, targetStage: Stage) {
        setApplications((prev) => {
            const current = prev.find((app) => app.id === cardId);
            if (!current || current.stage === targetStage) return prev;

            return prev.map((app) =>
                app.id === cardId ? {...app, stage: targetStage} : app
            );
        });
    }

    function handleDeleteCard(cardId: string) {
        setApplications((prev) => prev.filter((app) => app.id !== cardId));
        handleCloseModal();
    }

    return <section className="board">
        <div className="board--header">
            <div className="board--header-title">
                <h2>Applications</h2>
                <p className="text-normal">{activeApplications} active applications</p>
            </div>
            <div className="board--header-action">
                <SearchInput></SearchInput>
                <Button onClick={() => handleAddNewCard()}>New Application</Button>
                <Modal
                    isOpen={modal !== null}
                    onClose={handleCloseModal}
                    formId="application-form"
                    title={`${card ? 'Edit' : 'New'} application`}
                    onDelete={card ? () => handleDeleteCard(card.id) : undefined}
                >
                    <ApplicationForm
                        stage={stage}
                        formId="application-form"
                        card={card}
                        onSubmit={(values) =>
                            card ? handleEditApplication({...card, ...values}) : handleAddApplication(values)
                        }
                    />
                </Modal>
            </div>
        </div>
        <section className="board--columns">
            {columns.map(column => (
                <BoardColumn
                    key={column.stage}
                    column={column}
                    addNewCard={(stage) => handleAddNewCard(stage)}
                    onDropCard={handleMoveCard}
                    onEditCard={handleEditCard}
                />
            ))}
        </section>
    </section>
}
