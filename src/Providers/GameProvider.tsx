import {createContext, type ReactNode, useContext, useState} from 'react';

interface GameState {
    time: number;
    maxTime: number;
    events: string[];
    money: number;
    reputation: number;

    dogWalkSalary: number;
    dogWalkCounter: number;

    fastFoodSalary: number;
    fastFoodCounter: number;
}

interface GameContextType {
    gameState: GameState;
    save: () => void;
    lastSaveTime: Date | undefined;

    addTime: (add: number) => void;
    addMaxTime: (add: number) => void;
    addEvent: (event: string) => void;
    addMoney: (add: number) => void;
    addReputation: (add: number) => void;

    addDogWalkSalary: (add: number) => void;
    addDogWalkCounter: (add: number) => void;

    addFastFoodSalary: (add: number) => void;
    addFastFoodCounter: (add: number) => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

interface GameProviderProps {
    children: ReactNode;
}

export const GameProvider = ({ children }: GameProviderProps) => {
    const [gameState, setGameState] = useState<GameState>(() => {
    const saved = localStorage.getItem('game_state');
        return saved ? JSON.parse(saved) as GameState : {
            time: 0,
            maxTime: 10,
            events: ["Your existence begins."],
            money: 0,
            reputation: 0,

            dogWalkSalary: 2,
            dogWalkCounter: 0,

            fastFoodSalary: 15,
            fastFoodCounter: 0,
        } as GameState;
    });
    const [lastSaveTime, setLastSaveTime] = useState<Date | undefined>();

    return (
        <GameContext.Provider value={{
            gameState: gameState,
            save: () => {
                localStorage.setItem('game_state', JSON.stringify(gameState));
                setLastSaveTime(new Date());
            },
            lastSaveTime: lastSaveTime,
            addTime: (add) => setGameState(prev => {
                let newTime = prev.time + add;
                if (newTime >= prev.maxTime) {
                    newTime = prev.maxTime;
                }
                return {...prev, time: newTime};
            }),
            addMaxTime: (add) => setGameState(prev => {
                return {...prev, maxTime: prev.maxTime + add};
            }),
            addEvent: (event) => setGameState(prev => {
                return {...prev, events: [...prev.events, event]};
            }),
            addMoney: (add) => setGameState(prev => {
                return {...prev, money: prev.money + add};
            }),
            addReputation: (add) => setGameState(prev => {
                return {...prev, reputation: prev.reputation + add};
            }),

            addDogWalkSalary: (add) => setGameState(prev => {
                return {...prev, dogWalkSalary: prev.dogWalkSalary + add};
            }),
            addDogWalkCounter: (add) => setGameState(prev => {
                return {...prev, dogWalkCounter: prev.dogWalkCounter + add};
            }),
            addFastFoodSalary: (add) => setGameState(prev => {
                return {...prev, dogWalkSalary: prev.dogWalkSalary + add};
            }),
            addFastFoodCounter: (add) => setGameState(prev => {
                return {...prev, fastFoodCounter: prev.fastFoodCounter + add};
            }),
        }}>
            {children}
        </GameContext.Provider>
    );
};

export const useGame = (): GameContextType => {
    const context = useContext(GameContext);

    if (context === undefined) {
        throw new Error('useGame must be used within a GameProvider');
    }

    return context;
};