import { title } from "node:process"
import { getJobs } from "./db/jobs.js"

export const resolvers = {

    Query: {


        jobs: () => getJobs()

        // hello: () => 'hello all'

        // jobs: () => {
            
        //     // null
        //   return   [
        //         {
        //         id: 'iuoiu',
        //         title: 'title',
        //         description: 'description is',
        //         nimp:'hello'
        //     },
        //     {
        //         id: 'iuoiu',
        //         title: 'title2',
        //         description: 'description is',
        //         nimp:'hello'
        //     },
            
        // ]
        // }

    }
}