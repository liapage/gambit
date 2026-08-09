import Box from "../Common/Box.tsx";
import {useGame} from "../Providers/GameProvider.tsx";
import Rewards from "../Common/Rewards.tsx";

function JobDogWalker() {
    const cost = 10;
    const reputation = 1;
    const {gameState, addMoney, addTime, addEvent, addDogWalkSalary, addDogWalkCounter, addReputation} = useGame();

    function work() {
        if (gameState.time < cost) return;

        addTime(-cost);
        addMoney(gameState.dogWalkSalary);
        addReputation(reputation);
        addDogWalkCounter(1);
        addEvent(`You walked Charlie's dog. Rewards: $${gameState.dogWalkSalary}, ${reputation} reputation.`);

        if (gameState.dogWalkCounter == 3) {
            addDogWalkSalary(1);
            addEvent("Charlie saw your hard work and decided to give you a $1 raise!");
        }
    }

    return (
        <Box title={"Dog Walker"} description={`Walk your neighbor Charlie's dog.\n\nYou have a crush on Charlie so you don't charge much.`}>
            <section>
                <h2>Rewards:</h2>
                <Rewards money={gameState.dogWalkSalary} reputation={reputation} />
            </section>

            <button disabled={gameState.time < cost} onClick={work}>{cost} min</button>
        </Box>
      )
}

export default JobDogWalker;
