import Box from "../Common/Box.tsx";
import {useGame} from "../Providers/GameProvider.tsx";

function Time() {
    const {addTime} = useGame();

    function onClick() {
        addTime(1);
    }

    return (
        <Box title="Time" description="Convert kinetic energy to time">
            <button onClick={onClick}>Add Time</button>
        </Box>
    );
}

export default Time;