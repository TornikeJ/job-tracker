import {useOutletContext} from "react-router";
import type {AppOutletContext} from "../../../App.tsx";

export function useAppContext() {
    return useOutletContext<AppOutletContext>();
}