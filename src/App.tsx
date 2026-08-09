import {useEffect} from 'react'
import './App.css'
import Jobs from "./Jobs/Jobs.tsx";
import {useGame} from "./Providers/GameProvider.tsx";
import Leisure from "./Leisure/Leisure.tsx";
import Starter from "./Starter/Starter.tsx";
import Events from "./Events/Events.tsx";

function App() {
  const {gameState, addTime} = useGame();

  useEffect(() => {
    const intervalId = setInterval(() => {
      addTime(1);
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <>
      <div className="topBar">
        <span><b>Time:</b> {gameState.time}/{gameState.maxTime} min</span>
        <span><b>Cash:</b> ${gameState.money}</span>
        <span><b>Reputation:</b> {gameState.reputation}</span>
      </div>

      <section style={{ paddingTop: 65 }}>
        <Events />
        <Starter />
        <Jobs />
        <Leisure />
      </section>
    </>
  )
}

export default App;
