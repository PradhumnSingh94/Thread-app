import { ApolloServer } from "@apollo/server";
import { User } from "./user/index.js";



const typeDefs = [`#graphql
  type Query 

  type Mutation 
`, User.typedefs]

;

const resolvers = {
  Query: {
    ...User.resolvers.Query,
  },
  Mutation: {
    ...User.resolvers.Mutation
  }
};

const startApolloServer = async () => {

  const server = new ApolloServer({ typeDefs, resolvers });
  await server.start();
  return server;
}

export default startApolloServer;