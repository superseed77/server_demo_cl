import { GraphQLError } from 'graphql'
import { createJob, getJob, getJobs, getJobsByCompany } from "./db/jobs.js"
import { CompanyEntity, JobEntity } from "./db/types.js"

import {  getCompany } from "./db/companies.js"

import {Resolvers, JobResolvers, CompanyResolvers} from './generated/schema.js'
import DataLoader from 'dataloader'

export interface ResolverContext {
  companyLoader: DataLoader<string, CompanyEntity>
}


export const resolvers: Resolvers<ResolverContext> = {

    Query: {
        company: async (_root, { id }) => {
            const company = await getCompany(id)
            if (!company) {
                throw notFoundError('No Company found with id ' + id)
            }
            return company;
        },

        job: async (_, { id }) => {

            const job = await getJob(id)
            if (!job) {
                throw notFoundError('No Job found with id ' + id)
            }
            return job
        },
        jobs: (_, {limit, offset}) => getJobs(limit, offset)

    },
    Job: {
        company: (job: JobEntity, _arg, {companyLoader}) => companyLoader.load(job.companyId),

        date: (job: JobEntity) => {
            console.log(job, 'inside resolver')
            return job.createdAt //.slice(0, 'yyyy-mm-dd'.length);
        }
    },
    Company: {
        jobs: (company: CompanyEntity) => getJobsByCompany(company.id)
    },

    Mutation: {
        createJob: (_, {input: { title, description }}) => {
            const companyId = 'FjcJCHJALA4i'
            return createJob({ companyId, title, description })
        }

    }

}






function notFoundError(message: string) {
    return new GraphQLError(message,
        { extensions: { code: 'NOT_FOUND' } }
    )
}

