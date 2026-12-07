import "./tabs.css";

export interface TabOption<T extends string> {
    name: string;
    value: T;
}

interface TabsProps<T extends string> {
    options: readonly TabOption<T>[];
    value: T;
    onSelect: (value: T) => void;
}

export default function Tabs<T extends string>({
                                                   options,
                                                   value,
                                                   onSelect,
                                               }: TabsProps<T>) {
    return (
        <div className="tabs">
            {options.map((item) => (
                <button
                    type="button"
                    key={item.value}
                    className={`tab ${value === item.value ? "tab-selected" : ""}`}
                    onClick={() => onSelect(item.value)}
                >
                    {item.name}
                </button>
            ))}
        </div>
    );
}
