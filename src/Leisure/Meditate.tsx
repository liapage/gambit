import Box from "../Common/Box.tsx";
import {useGame} from "../Providers/GameProvider.tsx";
import Rewards from "../Common/Rewards.tsx";

function Meditate() {
    const {gameState, addMoney, addMaxTime} = useGame();

    const cost = 5;
    const addedMaxTime = 10;

    function buy() {
        addMoney(-cost);
        addMaxTime(addedMaxTime);
    }

    return (
        <Box title="Meditate" description="Meditation increases your focus, allowing you to conserve more time.">
            <section>
                <h2>Rewards:</h2>
                <Rewards maxTime={addedMaxTime} />
            </section>

            <button disabled={gameState.money < cost} onClick={buy} >${cost}</button>
        </Box>
    );
}

export default Meditate;