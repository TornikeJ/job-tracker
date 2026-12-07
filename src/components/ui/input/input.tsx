import "./input.css";
import type { ComponentProps } from "react";

interface InputProps extends Omit<ComponentProps<"input">, "size"> {
    size?: "sm" | "md" | "flexible";
    border?: "none";
    error?: boolean;
}

export default function Input({
                                  size = "md",
                                  border,
                                  error = false,
                                  className = "",
                                  ...rest
                              }: InputProps) {
    return (
        <div
            className={`input size-${size} ${border ? `border-${border}` : ""} ${
                error ? "error" : ""
            } ${className}`.trim()}
        >
            <input aria-invalid={error || undefined} {...rest} />
        </div>
    );
}
