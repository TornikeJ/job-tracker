import {Outlet} from "react-router";
import "./App.css";
import Sidebar from "./components/sidebar/sidebar.tsx";
import type {Application} from "./types/application.ts";
import * as React from "react";
import {useState} from "react";

export interface AppOutletContext {
    applications: Application[];
    setApplications: React.Dispatch<React.SetStateAction<Application[]>>;
}

function App() {
    const INITIAL_APPLICATIONS: Application[] = [
        {
            id: "1",
            company: "Solveva",
            role: "Frontend",
            workType: "Remote",
            date: "2026-12-01",
            stage: "Wishlist",
        },
        {
            id: "2",
            company: "LeverX",
            role: "Frontend",
            workType: "Remote",
            date: "2026-11-02",
            stage: "Wishlist",
        },
        {
            id: "3",
            company: "Solveva",
            role: "Frontend",
            workType: "Remote",
            date: "2026-12-04",
            stage: "Interview",
        },
        {
            id: "4",
            company: "LeverX",
            role: "Frontend",
            workType: "Hybrid",
            date: "2026-12-07",
            stage: "Interview",
        },
    ];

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
