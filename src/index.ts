import express from "express";
import startApolloServer from "./graphql/index.js";
import { expressMiddleware } from "@as-integrations/express5";

async function init() {

  const app = express();
  const PORT = process.env.PORT || 8000;

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  app.get("/", (req, res) => {
    res.send("Node server running...");
  });

  app.use("/graphql", expressMiddleware(await startApolloServer()));

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);  
  });
}

init();
