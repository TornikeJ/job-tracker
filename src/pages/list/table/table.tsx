import {useState} from "react";
import {format, parseISO} from "date-fns";
import type {Application} from "../../../features/applications/application.types.ts";
import Badge from "../../../features/applications/components/badge/badge.tsx";
import "./table.css";

interface TableProps {
    applications: Application[];
    onEdit: (application: Application) => void;
}

function ShortDate({date}: {date: string}) {
    return <time dateTime={date}>{format(parseISO(date), "MMM d")}</time>;
}

export function Table({applications, onEdit}: TableProps) {
    const [descending, setDescending] = useState(true);
    const rows = [...applications].sort((a, b) => {
        if (!a.date) return b.date ? 1 : 0;
        if (!b.date) return -1;
        return descending ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date);
    });

    return <div className="list-table-wrap">
        <table className="list-table" aria-label="Applications">
            <thead>
            <tr>
                <th>Company</th>
                <th>Stage</th>
                <th>Work type</th>
                <th>Next step</th>
                <th aria-sort={descending ? "descending" : "ascending"}>
                    <button type="button" onClick={() => setDescending(!descending)}>
                        Date applied <span aria-hidden="true">{descending ? "↓" : "↑"}</span>
                    </button>
                </th>
                <th aria-label="Actions"/>
            </tr>
            </thead>
            <tbody>
            {rows.map(app => (
                <tr key={app.id}>
                    <td>
                        <button type="button" className="list-company" onClick={() => onEdit(app)}>
                            {app.company}
                        </button>
                        <div>{app.role}</div>
                    </td>
                    <td><span className="list-stage" data-stage={app.stage}>{app.stage}</span></td>
                    <td><Badge workType={app.workType}/></td>
                    <td className="list-next-step"><span className="mobile-label">Next step</span>{app.nextStep
                        ? <>{app.nextStep.title} <ShortDate date={app.nextStep.date}/></>
                        : <span className="list-dash">—</span>}</td>
                    <td className="list-applied"><span className="mobile-label">Date applied</span>
                        {app.date && <ShortDate date={app.date}/>}
                    </td>
                    <td>
                        <button type="button" className="list-actions" onClick={() => onEdit(app)}
                                aria-label={`Edit or delete ${app.company}`} aria-haspopup="dialog">•••</button>
                    </td>
                </tr>
            ))}
            {!rows.length && <tr><td colSpan={6}>No applications to show.</td></tr>}
            </tbody>
        </table>
    </div>
}
