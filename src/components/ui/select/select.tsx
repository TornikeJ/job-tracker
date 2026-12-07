import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faChevronDown} from "@fortawesome/free-solid-svg-icons";
import "./select.css";

export interface SelectOption<T extends string> {
    label: string;
    value: T;
}

interface SelectProps<T extends string> {
    value: T;
    options: readonly SelectOption<T>[];
    onSelect: (value: T) => void;
    id?: string;
    placeholder?: string;
}

export default function Select<T extends string>({
                                                     value,
                                                     options,
                                                     onSelect,
                                                     placeholder,
                                                     id,
                                                 }: SelectProps<T>) {
    return (
        <div className="wrapper">
            <select
                id={id}
                className="select"
                value={value}
                onChange={(e) => onSelect(e.target.value as T)}
            >
                {placeholder && (
                    <option value="" disabled hidden>
                        {placeholder}
                    </option>
                )}
                {options.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                        {opt.label}
                    </option>
                ))}
            </select>
            <FontAwesomeIcon icon={faChevronDown} className="select-icon"/>
        </div>
    );
}
