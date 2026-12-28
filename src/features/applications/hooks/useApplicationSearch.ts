import {useState} from "react";
import type {Application} from "../application.types.ts";

export function useApplicationSearch(applications: Application[]) {
    const [query, setQuery] = useState("");
    const term = query.trim().toLowerCase();
    const results = applications.filter(app =>
        app.company.toLowerCase().includes(term) || app.role.toLowerCase().includes(term)
    );
    return {results, setQuery};
}
