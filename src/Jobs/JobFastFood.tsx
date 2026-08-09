import Box from "../Common/Box.tsx";
import {useGame} from "../Providers/GameProvider.tsx";
import Rewards from "../Common/Rewards.tsx";

function JobFastFood() {
    const cost = 60;
    const reputation = 2;
    const {gameState, addMoney, addTime, addReputation, addEvent} = useGame();

    function work() {
        if (gameState.time < cost) return;
        addTime(-cost);
        addMoney(gameState.fastFoodSalary);
        addReputation(reputation);
        addEvent(`You worked the local fast food spot. Rewards: $${gameState.fastFoodSalary}, ${reputation} reputation.`);
    }

    return (
        <Box title={"Fast Food"} description={"Work the local GambitBurger"}>
            <section>
                <h2>Rewards:</h2>
                <Rewards money={gameState.fastFoodSalary} reputation={reputation} />
            </section>

            <button disabled={gameState.time < cost} onClick={work}>{cost} min</button>
        </Box>
      )
}

export default JobFastFood;
