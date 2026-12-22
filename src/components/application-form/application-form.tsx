import Input from "../ui/input/input.tsx";
import "./application-form.css";
import Select from "../ui/select/select.tsx";
import Tabs from "../ui/tabs/tabs.tsx";
import {type FormEvent, useState} from "react";
import Textarea from "../ui/textarea/textarea.tsx";
import type {Application, NewApplication, StageType} from "../../types/application.ts";
import {format, isValid, parseISO} from "date-fns";

type FormErrors = Partial<Record<keyof NewApplication, string>>;

function validate(form: NewApplication): FormErrors {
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

export default function ApplicationForm({
                                            formId,
                                            stage,
                                            card,
                                            onSubmit,
                                        }: {
    formId: string;
    card?: Application;
    stage?: StageType;
    onSubmit: (form: NewApplication) => void;
}) {
    const [form, setForm] = useState<NewApplication>(() =>
        card
            ? {...card, job: card.job ?? "", note: card.note ?? ""}
            : {
                company: "",
                role: "",
                date: format(new Date(), "yyyy-MM-dd"),
                stage: stage ?? "Wishlist",
                job: "",
                workType: "Remote",
                note: "",
            }
    );
    const [touched, setTouched] = useState<Partial<Record<keyof NewApplication, boolean>>>({});
    const [isSubmitted, setIsSubmitted] = useState(false);

    const errors = validate(form);
    const isValid = Object.keys(errors).length === 0;

    const getFieldError = (field: keyof NewApplication) =>
        touched[field] || isSubmitted ? errors[field] : undefined;

    function handleBlur(field: keyof NewApplication) {
        setTouched((prev) => ({...prev, [field]: true}));
    }


    function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setIsSubmitted(true);

        if (!isValid) return;

        onSubmit({...form, date: form.date.trim()});
    }

    const companyError = getFieldError("company");
    const roleError = getFieldError("role");
    const jobError = getFieldError("job");
    const dateError = getFieldError("date");

    return (
        <form onSubmit={handleSubmit} id={formId} noValidate>
            <div className="application-row">
                <div className="col">
                    <div className="form-group">
                        <label htmlFor="Company">Company</label>
                        <span>Required</span>
                        <Input
                            required
                            id="Company"
                            value={form.company}
                            error={Boolean(companyError)}
                            onBlur={() => handleBlur("company")}
                            onChange={(e) =>
                                setForm((prev) => ({...prev, company: e.target.value}))
                            }
                            placeholder="Company"
                            autoFocus={true}
                        />
                        {companyError && (
                            <span className="error-message" role="alert">
                                {companyError}
                            </span>
                        )}
                    </div>
                </div>
                <div className="col">
                    <div className="form-group">
                        <label htmlFor="Role">Role</label>
                        <span>Required</span>
                        <Input
                            required
                            id="Role"
                            placeholder="Role"
                            value={form.role}
                            error={Boolean(roleError)}
                            onBlur={() => handleBlur("role")}
                            onChange={(e) =>
                                setForm((prev) => ({...prev, role: e.target.value}))
                            }
                        />
                        {roleError && (
                            <span className="error-message" role="alert">
                                {roleError}
                            </span>
                        )}
                    </div>
                </div>
            </div>

            <div className="application-row">
                <div className="col">
                    <div className="form-group">
                        <label htmlFor="Stage">Stage</label>
                        <Select
                            id="Stage"
                            value={form.stage}
                            options={[
                                {label: "Wishlist", value: "Wishlist"},
                                {label: "Applied", value: "Applied"},
                                {label: "Interview", value: "Interview"},
                                {label: "Offer", value: "Offer"},
                            ]}
                            placeholder="Select Stage"
                            onSelect={(stage) => setForm((prev) => ({...prev, stage}))}
                        />
                    </div>
                </div>
                <div className="col">
                    <div className="form-group">
                        <label htmlFor="Date">Date applied</label>
                        <Input
                            id="Date"
                            placeholder="YYYY-MM-DD"
                            error={Boolean(dateError)}
                            aria-describedby={dateError ? "date-error" : undefined}
                            onBlur={() => handleBlur("date")}
                            value={form.date}
                            onChange={(e) =>
                                setForm((prev) => ({...prev, date: e.target.value}))
                            }
                        />
                        {dateError && (
                            <span id="date-error" className="error-message" role="alert">
                                {dateError}
                            </span>
                        )}
                    </div>
                </div>
            </div>

            <div className="application-row">
                <div className="col">
                    <div className="form-group">
                        <label>Work Type</label>
                        <Tabs
                            options={[
                                {name: "Remote", value: "Remote"},
                                {name: "Hybrid", value: "Hybrid"},
                                {name: "On-site", value: "On-site"},
                            ]}
                            value={form.workType}
                            onSelect={(workType) =>
                                setForm((prevState) => ({...prevState, workType}))
                            }
                        />
                    </div>
                </div>
            </div>

            <div className="application-row">
                <div className="col">
                    <div className="form-group">
                        <label htmlFor="Job">Job link</label>
                        <Input
                            id="Job"
                            size="flexible"
                            placeholder="https://"
                            value={form.job}
                            error={Boolean(jobError)}
                            onBlur={() => handleBlur("job")}
                            onChange={(e) =>
                                setForm((prev) => ({...prev, job: e.target.value}))
                            }
                        />
                        {jobError && (
                            <span className="error-message" role="alert">
                                {jobError}
                            </span>
                        )}
                    </div>
                </div>
            </div>

            <div className="application-row">
                <div className="col">
                    <div className="form-group">
                        <label htmlFor="Notes">Notes</label>
                        <Textarea
                            id="Notes"
                            placeholder="Recruiter name, salary range, anything to remember"
                            rows={3}
                            size="flexible"
                            value={form.note}
                            onChange={(e) =>
                                setForm((prev) => ({...prev, note: e.target.value}))
                            }
                        />
                    </div>
                </div>
            </div>
        </form>
    );
}
