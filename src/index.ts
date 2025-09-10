import express from "express";
import type { Application } from "express";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from '@as-integrations/express5';
import pkg from 'body-parser';
const { json } = pkg;

const typeDefs = `#graphql
  type Query {
    hello: String
  }
`;

const resolvers = {
  Query: {
    hello: () => "Hello from Apollo Server v4!"
  }
};

async function startServer() {
  const app: Application = express();

  const server = new ApolloServer({ typeDefs, resolvers });
  await server.start();

  app.use("/graphql", json(), expressMiddleware(server));

  app.use("/", json(), (req, res) => {
    console.log("Server is running...");
    res.send("Hello from Thread App");
  });


  app.listen(4000, () => {
    console.log("🚀 Server ready at http://localhost:4000/graphql");
  });
}

startServer();
