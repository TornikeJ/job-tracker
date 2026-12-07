import "./button.css";
import type {ComponentProps} from "react";

type Variant = "primary" | "secondary";
type Size = "sm" | "md";
type Border = "border" | "none";

interface ButtonProps extends ComponentProps<"button"> {
    variant?: Variant;
    size?: Size;
    border?: Border;
}

export default function Button({
                                            variant = "primary",
                                            size = "md",
                                            border = "border",
                                            children,
                                            ...rest
                                        }: ButtonProps) {
    return <button
        className={`button text-small button-${size} border-${border} button-${variant}`}
        {...rest}>
        {children}
    </button>
}