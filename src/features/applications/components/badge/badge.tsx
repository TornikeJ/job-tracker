import "./badge.css";
import type {WorkType} from "../../application.types.ts";

interface BadgeProps {
    workType: WorkType;
}

const BADGE_CLASS: Record<WorkType, string> = {
    "Remote": "badge--remote",
    "Hybrid": "badge--hybrid",
    "On-site": "badge--onsite",
};

export default function Badge({workType}: BadgeProps) {
    return <span className={`badge text-small ${BADGE_CLASS[workType]}`}>{workType}</span>
}
