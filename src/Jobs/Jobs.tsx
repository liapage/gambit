import './Jobs.css'
import JobFastFood from "./JobFastFood.tsx";
import JobDogWalker from "./JobDogWalker.tsx";
import {Fragment, type ReactNode} from "react";

function Jobs() {
    const jobs: ReactNode[] = [<JobDogWalker />, <JobFastFood />];

    return (
        <div>
            <h2>Work</h2>
            <div style={{ display: "flex", gap: 15 }}>
                {jobs.map((job, i) => (<Fragment key={`work-${i}`}>{job}</Fragment>))}
            </div>
        </div>
    )
}

export default Jobs
