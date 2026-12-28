import {useOutletContext} from "react-router";
import type {useApplications} from "./useApplications.ts";

export function useAppContext() {
    return useOutletContext<ReturnType<typeof useApplications>>();
}
