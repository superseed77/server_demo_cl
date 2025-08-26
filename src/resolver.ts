import {GraphQLError} from 'graphql'
import {  getJob, getJobs, getJobsByCompany } from "./db/jobs.js"
import { CompanyEntity, JobEntity } from "./db/types.js"

import { getCompany } from "./db/companies.js"

export const resolvers = {

    Query: {
        company: async (_root, { id }) => {
      const company = await getCompany(id);
      if (!company) {
        throw new GraphQLError('No Company found with id ' + id,
            {extensions : {code: 'NOT_FOUND'}}
        )
      }
      return company;
    },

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


