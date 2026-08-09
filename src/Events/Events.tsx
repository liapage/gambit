import {useGame} from "../Providers/GameProvider.tsx";
import './Events.css'

function Events() {
    const {gameState} = useGame();

    return (
        <div className="events">{gameState.events.toReversed().map((v, i) => <span key={`event-${i}`}>{v}</span>)}</div>
    );
}

export default Events;