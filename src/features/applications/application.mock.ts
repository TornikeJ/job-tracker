import type {Application} from "./application.types.ts";

export const INITIAL_APPLICATIONS: Application[] = [
    {
        id: "1", company: "Fieldstone", role: "Senior Frontend Engineer",
        stage: "Wishlist", workType: "Remote", date: "2026-12-03",
    },
    {
        id: "2", company: "Brightwave", role: "Senior Angular Developer",
        stage: "Applied", workType: "Remote", date: "2026-12-01",
    },
    {
        id: "3", company: "Lumio", role: "Frontend Developer",
        stage: "Wishlist", workType: "Hybrid", date: "2026-12-01",
    },
    {
        id: "4", company: "Pinecone Labs", role: "React Developer",
        stage: "Interview", workType: "Hybrid", date: "2026-11-30",
        nextStep: {title: "HR call", date: "2026-12-03"},
    },
    {
        id: "5", company: "Harbor", role: "Frontend Engineer",
        stage: "Offer", workType: "Remote", date: "2026-11-29",
        nextStep: {title: "Reply by", date: "2026-12-09"},
    },
    {
        id: "6", company: "Kestrel Systems", role: "Frontend Lead",
        stage: "Wishlist", workType: "Remote", date: "2026-11-29",
    },
    {
        id: "7", company: "Orbit & Co", role: "Frontend Engineer",
        stage: "Applied", workType: "On-site", date: "2026-11-28",
    },
    {
        id: "8", company: "Northlake", role: "Senior Frontend Developer",
        stage: "Interview", workType: "Remote", date: "2026-11-26",
        nextStep: {title: "Tech call", date: "2026-12-05"},
    },
    {
        id: "9", company: "Tidepool", role: "UI Engineer",
        stage: "Applied", workType: "Hybrid", date: "2026-11-24",
    },
    {
        id: "10", company: "Copperline", role: "Frontend Developer",
        stage: "Applied", workType: "Remote", date: "2026-11-21",
    },
];
