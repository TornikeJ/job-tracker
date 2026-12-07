export type StageType = "Wishlist" | "Applied" | "Interview" | "Offer";
export type WorkType = "Remote" | "Hybrid" | "On-site";

export interface Application {
    id: string;
    company: string;
    role: string;
    workType: WorkType;
    date: string;
    stage: StageType;
    job?: string;
    note?: string;
}

// Has every field of Application EXCEPT "id"
export type NewApplication = Omit<Application, "id">;

export interface BoardColumnType {
    stage: StageType;
    cards: Application[];
}