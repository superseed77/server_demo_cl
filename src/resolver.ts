import { title } from "node:process"
import { getJobs } from "./db/jobs.js"
import { JobEntity } from "./db/types.js"

export const resolvers = {

    Query: {


        jobs: () => getJobs()

       

    }, 
    Job: {
        date: (job: JobEntity) => {
            return job.createdAt //.slice(0, 'yyyy-mm-dd'.length);
        }
    }
}