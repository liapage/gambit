import Box from "../Common/Box.tsx";
import {useGame} from "../Providers/GameProvider.tsx";

function Save() {
    const {gameState, addMoney, save, lastSaveTime} = useGame();

    const cost = 1;

    function buy() {
        addMoney(-cost);
        save();
    }

    return (
        <Box title="Save" description="Save your progress">
            <section>
                {lastSaveTime ? "Last save: " + lastSaveTime.toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'medium' }) : "-"}
            </section>
            <button disabled={gameState.money < cost} onClick={buy} >${cost}</button>
        </Box>
    );
}

export default Save;