import "./sidebar.css";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faCalendar, faChartColumn, faChartSimple, faFileLines, faList} from "@fortawesome/free-solid-svg-icons";
import {NavLink} from "react-router";

export default function Sidebar() {
    return <section>
        <div className="header">
            <div className="icon">
                <FontAwesomeIcon icon={faChartColumn} size="sm"/>
            </div>
            <h3>Pipeline</h3>
        </div>
        <nav aria-label="Views">
            <p className="views-title">Views</p>
            <ul className="views">
                <li>
                    <NavLink
                        to="/board"
                        className={({ isActive }) => (isActive ? "view active" : "view")}
                    >
                        <FontAwesomeIcon icon={faChartSimple} />
                        Board
                    </NavLink>
                </li>
                <li>
                    <NavLink
                        to="/list"
                        className={({ isActive }) => (isActive ? "view active" : "view")}
                    >
                        <FontAwesomeIcon icon={faList} />
                        List
                    </NavLink>
                </li>
                <li>
                    <NavLink
                        to="/calendar"
                        className={({ isActive }) => (isActive ? "view active" : "view")}
                    >
                        <FontAwesomeIcon icon={faCalendar} />
                        Calendar
                    </NavLink>
                </li>
                <li>
                    <NavLink
                        to="/notes"
                        className={({ isActive }) => (isActive ? "view active" : "view")}
                    >
                        <FontAwesomeIcon icon={faFileLines} />
                        Notes
                    </NavLink>
                </li>
            </ul>
        </nav>
        <p className="filters-title">Filters</p>
        <ul className="filters">
            <li className="filter filter--remote">
                Remote
            </li>
            <li className="filter filter--hybrid">
                Hybrid
            </li>
            <li className="filter filter--on-site">
                On-site
            </li>
        </ul>
    </section>
}