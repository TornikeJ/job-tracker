import {useState} from "react";
import {INITIAL_APPLICATIONS} from "../application.mock.ts";
import type {Application, NewApplication, Stage, WorkType} from "../application.types.ts";
import {ACTIVE_STAGES} from "../application.constants.ts";

export function useApplications(workTypes: readonly WorkType[]) {
    const [applications, setApplications] =
        useState<Application[]>(INITIAL_APPLICATIONS);

    const filteredApplications = workTypes.length
        ? applications.filter(app => workTypes.includes(app.workType))
        : applications;

    const activeApplications = applications.filter(app =>
        ACTIVE_STAGES.includes(app.stage)
    ).length;

    function addApplication(data: NewApplication) {
        const application = {
            ...data,
            id: crypto.randomUUID(),
        };

        setApplications(prev => [...prev, application]);
    }

    function updateApplication(application: Application) {
        setApplications(prev =>
            prev.map(app =>
                app.id === application.id ? application : app
            )
        );
    }

    function moveApplication(cardId: string, targetStage: Stage) {
        setApplications((prev) => {
            const current = prev.find((app) => app.id === cardId);
            if (!current || current.stage === targetStage) return prev;

            return prev.map((app) =>
                app.id === cardId ? {...app, stage: targetStage} : app
            );
        });
    }

    function deleteApplication(id: string) {
        setApplications(prev =>
            prev.filter(app => app.id !== id)
        );
    }

    return {
        applications,
        filteredApplications,
        activeApplications,
        addApplication,
        updateApplication,
        deleteApplication,
        moveApplication,
    };
}
