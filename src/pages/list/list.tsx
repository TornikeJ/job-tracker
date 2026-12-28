import "./list.css";
import {Table} from "./table/table.tsx";
import type {Stage} from "../../features/applications/application.types.ts";
import {useAppContext} from "../../features/applications/hooks/useAppContext.ts";
import ApplicationHeader from "../../features/applications/components/applications-header/application-header.tsx";
import {useApplicationModal} from "../../features/applications/hooks/useApplicationModal.ts";
import ApplicationModal from "../../features/applications/components/application-modal/application-modal.tsx";
import {useState} from "react";
import {STAGES} from "../../features/applications/application.constants.ts";
import {useApplicationSearch} from "../../features/applications/hooks/useApplicationSearch.ts";

export default function List() {
    const {
        applications,
        filteredApplications,
        activeApplications,
    } = useAppContext();
    const {openCreate, openEdit, modalProps} = useApplicationModal();

    const {results: matches, setQuery} = useApplicationSearch(filteredApplications);
    const [stageFilter, setStageFilter] = useState<Stage | "All">("All");
    const visible = matches.filter(app => stageFilter === "All" || app.stage === stageFilter);
    const filters = ["All", ...STAGES] as const;

    return <section className="application-list">
        <ApplicationHeader activeApplications={activeApplications}
                           total={applications.length} onSearch={setQuery}
                           handleAddNewCard={openCreate}/>
        <ApplicationModal {...modalProps}/>
        <div className="list-filters">
            <div role="group" aria-label="Stage">
                {filters.map(stage => (
                    <button key={stage} type="button" aria-pressed={stageFilter === stage}
                            onClick={() => setStageFilter(stage)}>
                        {stage} <span>{stage === "All" ? matches.length :
                            matches.filter(app => app.stage === stage).length}</span>
                    </button>
                ))}
            </div>
        </div>
        <Table applications={visible} onEdit={openEdit}/>
        <p className="list-count" role="status">Showing {visible.length} of {applications.length} applications</p>
    </section>
}
