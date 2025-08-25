import { title } from "node:process"
import {  getJob, getJobs, getJobsByCompany } from "./db/jobs.js"
import { CompanyEntity, JobEntity } from "./db/types.js"
import { random } from "nanoid"
import { getCompany } from "./db/companies.js"

export const resolvers = {

    Query: {
        company: (_, {id}) => getCompany(id),

        job: (_, {id}) => getJob(id),

        jobs: () => getJobs()

    },
    Job: {
        company: (job: JobEntity) => getCompany(job.companyId),
        
        date: (job: JobEntity) => {
            console.log(job, 'inside resolver')
            return job.createdAt //.slice(0, 'yyyy-mm-dd'.length);
        }
    },
    Company: {
        jobs: (company: CompanyEntity) =>  getJobsByCompany(company.id)
    }
}