import type {STAGES} from "./application.constants.ts";

export type Stage = typeof STAGES[number];
export type WorkType = "Remote" | "Hybrid" | "On-site";

export interface Application {
    id: string;
    nextStep?: {title: string; date: string};
    company: string;
    role: string;
    workType: WorkType;
    date: string;
    stage: Stage;
    job?: string;
    note?: string;
}

export type NewApplication = Omit<Application, "id">;

export interface BoardColumnData {
    stage: Stage;
    cards: Application[];
}
