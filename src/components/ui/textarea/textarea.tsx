import "./textarea.css";
import type {ComponentProps} from "react";


interface TextAreaProps extends Omit<ComponentProps<"textarea">, "size"> {
    size?: "sm" | "md" | "flexible";
    border?: "none";
}

export default function Textarea({size = 'md', border, ...rest}: TextAreaProps) {
    return <div className={`textarea size-${size} ${border ? `border-${border}` : ''}`}>
        <textarea {...rest}/>
    </div>
}