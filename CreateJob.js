import React from 'react'

const CreateJob =()=> {
    const jobCount = 25
    const countJob =()=> {
        return jobCount===0 ? 'No jobs to schedule today!!!'
            : `Jobs running from a Bot: ${jobCount}`;


    }

    return (
        <div>
            <h1>Jobs:{countJob()}</h1>
            <p>Create a Job</p>
        </div>
        
    )
};

export default CreateJob;