import Badge from "../badge/badge.tsx";
import "./card.css";
import {differenceInDays, format} from 'date-fns';
import type {CardItem} from "../../types/application.ts";

export default function Card({company, role, workType, date}: CardItem) {
    const daysAgo = differenceInDays(new Date(), date);
    const dateToDisplay = daysAgo < 10
        ? (daysAgo <= 0 ? 'Saved today' : `Saved ${daysAgo}d ago`)
        : format(date, 'd MMM');

    return <article className="card">
        <h4 className="text-normal bold">{company}</h4>
        <p className="text-normal mb-8">{role}</p>
        <div className="card--footer">
            <Badge workType={workType}/>
            <time className="card--date" dateTime={date}>{dateToDisplay}</time>
        </div>
    </article>;
}