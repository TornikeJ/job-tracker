import "./sidebar.css";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faCalendar, faChartColumn, faChartSimple, faFileLines, faList} from "@fortawesome/free-solid-svg-icons";
import {NavLink} from "react-router";
import {useState} from "react";

import type {WorkType} from "../../features/applications/application.types.ts";

interface SidebarProps {
    selected: WorkType[];
    onToggle: (type: WorkType) => void;
    onClear: () => void;
}

const workTypes: WorkType[] = ["Remote", "Hybrid", "On-site"];

export default function Sidebar({selected, onToggle, onClear}: SidebarProps) {
    const [expanded, setExpanded] = useState(false);
    return <section className="sidebar-panel">
        <div className="header">
            <div className="icon">
                <FontAwesomeIcon icon={faChartColumn} size="sm"/>
            </div>
            <h3>Pipeline</h3>
            <button type="button" className="sidebar-toggle" aria-expanded={expanded}
                    aria-controls="sidebar-menu" onClick={() => setExpanded(!expanded)}>
                {expanded ? "Close" : "Menu"}{selected.length > 0 && ` · ${selected.length} selected`}
            </button>
        </div>
        <div id="sidebar-menu" className={expanded ? "sidebar-menu expanded" : "sidebar-menu"}>
        <nav aria-label="Views">
            <p className="views-title">Views</p>
            <ul className="views">
                <li>
                    <NavLink
                        to="/board"
                        onClick={() => setExpanded(false)}
                        className={({ isActive }) => (isActive ? "view active" : "view")}
                    >
                        <FontAwesomeIcon icon={faChartSimple} />
                        Board
                    </NavLink>
                </li>
                <li>
                    <NavLink
                        to="/list"
                        onClick={() => setExpanded(false)}
                        className={({ isActive }) => (isActive ? "view active" : "view")}
                    >
                        <FontAwesomeIcon icon={faList} />
                        List
                    </NavLink>
                </li>
                <li>
                    <button type="button" className="view" disabled>
                        <FontAwesomeIcon icon={faCalendar} />
                        Calendar <small>Coming soon</small>
                    </button>
                </li>
                <li>
                    <button type="button" className="view" disabled>
                        <FontAwesomeIcon icon={faFileLines} />
                        Notes <small>Coming soon</small>
                    </button>
                </li>
            </ul>
        </nav>
        <div className="filters-title">
            Work type
            {selected.length > 0 && <button type="button" onClick={onClear}>Clear</button>}
        </div>
        <ul className="filters" aria-label="Work type">
            {workTypes.map(type => (
                <li key={type}>
                    <button type="button" className={`filter filter--${type.toLowerCase()}`}
                            aria-pressed={selected.includes(type)} onClick={() => onToggle(type)}>
                        {type}
                    </button>
                </li>
            ))}
        </ul>
        </div>
    </section>
}
