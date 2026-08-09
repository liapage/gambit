import type {ReactNode} from "react";
import './Box.css'

export interface JobProps {
    title: string;
    description?: ReactNode;
    children?: ReactNode;
}

function Box({title, description, children}: JobProps) {
  return (
    <div className="box">
        <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
            <h1>{title}</h1>
            <div style={{ whiteSpace: "pre-wrap" }}>
                {description || null}
            </div>
        </div>

        {children}
    </div>
  )
}

export default Box;
