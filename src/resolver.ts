import { title } from "node:process"
import { getJobs } from "./db/jobs.js"
import { JobEntity } from "./db/types.js"
import { random } from "nanoid"

export const resolvers = {

    Query: {


        jobs: () => getJobs()

    },
    Job: {

        title: (job: JobEntity) =>job.title, //this is the default behavior
        date: (job: JobEntity) => {
            console.log(job, 'inside resolver')
            return job.createdAt //.slice(0, 'yyyy-mm-dd'.length);
        }
    }
}