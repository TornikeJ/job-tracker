import {STAGES} from "../../features/applications/application.constants.ts";
import "./board.css";
import BoardColumn from "./board-column/board-column.tsx";
import {useAppContext} from "../../features/applications/hooks/useAppContext.ts";
import ApplicationHeader from "../../features/applications/components/applications-header/application-header.tsx";
import {useApplicationModal} from "../../features/applications/hooks/useApplicationModal.ts";
import ApplicationModal from "../../features/applications/components/application-modal/application-modal.tsx";
import {useApplicationSearch} from "../../features/applications/hooks/useApplicationSearch.ts";

export default function Board() {
    const {
        applications,
        filteredApplications,
        activeApplications,
        moveApplication,
    } = useAppContext();
    const {openCreate, openEdit, modalProps} = useApplicationModal();

    const {results, setQuery} = useApplicationSearch(filteredApplications);
    const columns = STAGES.map((stage) => ({
        stage,
        cards: results.filter((app) => app.stage === stage),
    }));

    return <section className="board">
        <ApplicationHeader activeApplications={activeApplications}
                           total={applications.length} onSearch={setQuery}
                           handleAddNewCard={openCreate}/>
        <ApplicationModal {...modalProps}/>
        <section className="board--columns">
            {columns.map(column => (
                <BoardColumn
                    key={column.stage}
                    column={column}
                    addNewCard={openCreate}
                    onDropCard={moveApplication}
                    onEditCard={openEdit}
                />
            ))}
        </section>
    </section>
}
