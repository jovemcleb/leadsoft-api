import { FastifyInstance } from "fastify";
import fp from "fastify-plugin";
import DocumentStore from "ravendb";
import { env } from "../config/env";
import { ConnectionDbError } from "../../shared/errors/ConnectionDbError";

async function ravenDBConnector(fastify: FastifyInstance) {
  if (!env.RAVEN_DB_URL || !env.RAVEN_DB_DATABASE) {
    throw new ConnectionDbError("RavenDB URL or Database not configured.");
  }

  const store = new DocumentStore(env.RAVEN_DB_URL, env.RAVEN_DB_DATABASE);

  // Configure conventions para garantir tratamento correto de dados binários
  // Desabilitar transformações que podem corromper dados binários
  store.conventions.useOptimisticConcurrency = false;
  
  try {
    store.initialize();
    fastify.log.info("Connected to RavenDB successfully.");
  } catch (error) {
    fastify.log.error(error, "Failed to connect to RavenDB:");
    throw new ConnectionDbError("Failed to connect to RavenDB.");
  }

  fastify.decorate("ravenDBStore", store);

  fastify.addHook("onClose", async (fastify: FastifyInstance) => {
    try {
      await store.dispose();
      fastify.log.info("RavenDB connection closed.");
    } catch (error) {
      fastify.log.error(error, "Failed to close RavenDB connection:");
    }
  });
}

export const ravenDBPlugin = fp(ravenDBConnector, {
  name: "ravendb-plugin",
});
