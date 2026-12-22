import {INITIAL_APPLICATIONS} from "./features/applications/application.mock.ts";
import {Outlet} from "react-router";
import "./App.css";
import Sidebar from "./components/sidebar/sidebar.tsx";
import type {Application} from "./features/applications/application.types.ts";
import * as React from "react";
import {useState} from "react";

export interface AppOutletContext {
    applications: Application[];
    setApplications: React.Dispatch<React.SetStateAction<Application[]>>;
}

function App() {
    const [applications, setApplications] = useState<Application[]>(INITIAL_APPLICATIONS);
    return (
        <div className="container">
            <div className="sidebar">
                <Sidebar/>
            </div>
            <div className="content">
                <Outlet context={{applications, setApplications}}/>
            </div>
        </div>
    );
}

export default App;
