import Badge from "../badge/badge.tsx";
import "./card.css";
import {differenceInCalendarDays, parseISO, format} from 'date-fns';
import * as React from "react";
import type {Application} from "../../types/application.ts";

interface CardProps extends Application {
    onClick?: () => void;
}

export default function Card({id, company, role, workType, date, onClick}: CardProps) {
    const parsedDate = parseISO(date);
    const daysAgo = differenceInCalendarDays(new Date(), parsedDate);
    const dateToDisplay =
        daysAgo < 10
            ? daysAgo <= 0
                ? "Saved today"
                : `Saved ${daysAgo}d ago`
            : format(parsedDate, "d MMM");

    function handleDragStart(e: React.DragEvent<HTMLElement>) {
        e.dataTransfer.setData("text/plain", id);
        e.dataTransfer.effectAllowed = "move";
    }

    function handleKeyDown(e: React.KeyboardEvent<HTMLElement>) {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onClick?.();
        }
    }

    return <article className="card" draggable onDragStart={handleDragStart} role={onClick ? "button" : undefined}
                    tabIndex={onClick ? 0 : undefined}
                    onClick={onClick}
                    onKeyDown={handleKeyDown}>
        <h4 className="text-normal bold">{company}</h4>
        <p className="text-normal mb-8">{role}</p>
        <div className="card--footer">
            <Badge workType={workType}/>
            <time className="card--date" dateTime={date}>{dateToDisplay}</time>
        </div>
    </article>;
}