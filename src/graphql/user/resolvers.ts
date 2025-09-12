import UserService from "../../services/user.js";

const resolvers = {
  Query: {
    users: () => [],
    user: (_: any, args: { id: string }) => null
  },
  Mutation: {
    createUser: async (_: any, args: { name: string, email: string, password: string }) => { return await UserService.createUser(args);},
    verifyUser: async (_: any, args: {email: string, password: string}) => { return await UserService.verifyUser(args);},
    updateUser: (_: any, args: { id: string, name?: string, email?: string }) => null,
    deleteUser: (_: any, args: { id: string }) => false
  }
};

export default resolvers;
