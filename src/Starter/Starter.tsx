import Save from "./Save.tsx";
import Time from "./Time.tsx";

function Starter() {
    return (
        <div>
            <h2>Starter</h2>
            <div style={{ display: "flex", gap: 15 }}>
                <Time />
                <Save />
            </div>
        </div>
    )
}

export default Starter;
