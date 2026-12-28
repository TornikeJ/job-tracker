import {Outlet} from "react-router";
import "./App.css";
import Sidebar from "./components/sidebar/sidebar.tsx";
import {useApplications} from "./features/applications/hooks/useApplications.ts";
import {useState} from "react";
import type {WorkType} from "./features/applications/application.types.ts";


function App() {
    const [workTypes, setWorkTypes] = useState<WorkType[]>([]);
    const applicationStore = useApplications(workTypes);

    function toggleWorkType(type: WorkType) {
        setWorkTypes(current => current.includes(type)
            ? current.filter(value => value !== type)
            : [...current, type]);
    }

    return (
        <div className="container">
            <div className="sidebar">
                <Sidebar selected={workTypes} onToggle={toggleWorkType} onClear={() => setWorkTypes([])}/>
            </div>
            <div className="content">
                <Outlet context={applicationStore}/>
            </div>
        </div>
    );
}

export default App;
