import './Rewards.css'
import {Fragment, type ReactNode} from "react";

export interface RewardsProps {
    time?: number;
    maxTime?: number;
    money?: number;
    reputation?: number;
}

function Rewards({time, maxTime, money, reputation}: RewardsProps) {
    const rewards: ReactNode[] = [];
    if (time) {
        rewards.push((
            <div className="reward">
                <span><b>Time:</b> {time} min</span>
            </div>
        ));
    }

    if (maxTime) {
        rewards.push((
            <div className="reward">
                <span><b>Max Time:</b> {maxTime} min</span>
            </div>
        ));
    }

    if (money) {
        rewards.push((
            <div className="reward">
                <span><b>Money:</b> ${money}</span>
            </div>
        ));
    }

    if (reputation) {
        rewards.push((
            <div className="reward">
                <span><b>Reputation:</b> {reputation}</span>
            </div>
        ));
    }

    return (
        <div className="rewards">
            {rewards.map((reward, i) => (<Fragment key={`reward-${i}`}>{reward}</Fragment>))}
        </div>
    )
}

export default Rewards;
