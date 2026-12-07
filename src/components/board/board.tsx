import "./board.css";
import BoardColumn from "./board-column/board-column.tsx";
import type {Application, NewApplication, StageType} from "../../types/application.ts";
import SearchInput from "../ui/search-input/search-input.tsx";
import Button from "../button/button.tsx";
import Modal from "../ui/modals/modal.tsx";
import {useState} from "react";
import ApplicationForm from "../application-form/application-form.tsx";

import {useAppContext} from "../../hooks/useAppContext.tsx";

export default function Board() {
    const {applications, setApplications} = useAppContext();

    const STAGES: StageType[] = ["Wishlist", "Applied", "Interview", "Offer"];
    const ACTIVE_STAGES: StageType[] = ["Interview", "Offer"];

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

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [stage, setStage] = useState<StageType>('Wishlist');

    function handleCloseModal() {
        setIsModalOpen(false);
        setStage('Wishlist');
    }

    function handleAddNewCard(stage: StageType) {
        setStage(stage);
        setIsModalOpen(true);
    }

    return <section className="board">
        <div className="board--header">
            <div className="board--header-title">
                <h2>Applications</h2>
                <p className="text-normal">{activeApplications} active applications</p>
            </div>
            <div className="board--header-action">
                <SearchInput></SearchInput>
                <Button onClick={() => setIsModalOpen(true)}>New Application</Button>
                <Modal
                    isOpen={isModalOpen}
                    onClose={handleCloseModal}
                    formId="application-form"
                    title="New application"
                >
                    <ApplicationForm
                        stage={stage}
                        formId="application-form"
                        onSubmit={(newApp) => handleAddApplication(newApp)}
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
                />
            ))}
        </section>
    </section>
}