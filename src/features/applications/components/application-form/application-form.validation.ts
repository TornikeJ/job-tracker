import {isValid, parseISO} from "date-fns";
import type {NewApplication} from "../../application.types.ts";

type FormErrors = Partial<Record<keyof NewApplication, string>>;

export function validateApplication(form: NewApplication): FormErrors {
    const errors: FormErrors = {};

    if (!form.company.trim()) {
        errors.company = "Enter the company name.";
    }

    if (!form.role.trim()) {
        errors.role = "Enter the role title.";
    }

    if (form.date.trim() && !isValidIsoDate(form.date.trim())) {
        errors.date = "Use YYYY-MM-DD format (e.g., 2026-12-07).";
    }

    function isValidIsoDate(value: string): boolean {
        return /^\d{4}-\d{2}-\d{2}$/.test(value) && isValid(parseISO(value));
    }

    if (form.job?.trim()) {
        try {
            new URL(form.job);
        } catch {
            errors.job = "Enter a valid URL (e.g., https://...).";
        }
    }

    return errors;
}
