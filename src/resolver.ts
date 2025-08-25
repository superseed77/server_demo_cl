import { title } from "node:process"
import { getJobs } from "./db/jobs.js"

export const resolvers = {

    Query: {


        jobs: () => getJobs()

       

    }, 
    Job: {
        date: () => '2025-07-04'
    }
}