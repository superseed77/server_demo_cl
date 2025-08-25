import cors from 'cors';
import express from 'express';
import { ApolloServer } from '@apollo/server';
import { expressMiddleware as apolloMiddleware } from '@as-integrations/express5';
import { readFile } from 'node:fs/promises';
import { resolvers } from './resolver.js';

const PORT = 9000;

const app = express();
app.use(express.json());

const typeDefs = await readFile('./schema.graphql', 'utf8');

const apolloServer = new ApolloServer({typeDefs, resolvers})
await apolloServer.start();
app.use('', apolloMiddleware(apolloServer))

app.listen({ port: PORT }, () => {
  console.log(`Server running on port ${PORT}`);

});
