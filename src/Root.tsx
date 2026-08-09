import './App.css'
import {GameProvider} from "./Providers/GameProvider.tsx";
import App from "./App.tsx";

function Root() {
  return (
    <GameProvider>
      <App />
    </GameProvider>
  )
}

export default Root;
