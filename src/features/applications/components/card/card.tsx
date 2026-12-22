import Badge from "../badge/badge.tsx";
import "./card.css";
import {differenceInCalendarDays, parseISO, format, isValid} from 'date-fns';
import * as React from "react";
import type {Application} from "../../application.types.ts";
import {useState} from "react";

interface CardProps extends Application {
    onClick?: () => void;
}

export default function Card({id, company, role, workType, date, onClick}: CardProps) {
    const parsedDate = parseISO(date.trim());
    const daysAgo = differenceInCalendarDays(new Date(), parsedDate);
    const dateToDisplay = daysAgo === 0
        ? "Saved today"
        : `Saved ${daysAgo}d ago`;
    const [isDragging, setIsDragging] = useState(false);

    function handleDragStart(e: React.DragEvent<HTMLElement>) {
        e.dataTransfer.setData("text/plain", id);
        e.dataTransfer.effectAllowed = "move";
        // Defer state update by 1 frame so the browser's drag screenshot captures the solid card, not the dimmed state!
        requestAnimationFrame(() => setIsDragging(true));
    }

    function handleDragEnd() {
        setIsDragging(false);
    }

    function handleKeyDown(e: React.KeyboardEvent<HTMLElement>) {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onClick?.();
        }
    }

    return <article
        className={`card ${isDragging ? "card--dragging" : ""}`}
        draggable
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        role={onClick ? "button" : undefined}
        tabIndex={onClick ? 0 : undefined}
        onClick={onClick}
        onKeyDown={handleKeyDown}>
        <h4 className="text-normal bold">{company}</h4>
        <p className="text-normal mb-8">{role}</p>
        <div className="card--footer">
            <Badge workType={workType}/>
            {date.trim() && (isValid(parsedDate) ? (
                <time className="card--date" dateTime={date.trim()}>
                    {daysAgo >= 0 && daysAgo < 10 ? dateToDisplay : format(parsedDate, "d MMM yyyy")}
                </time>
            ) : (
                <span className="card--date">Invalid date</span>
            ))}
        </div>
    </article>;
}
