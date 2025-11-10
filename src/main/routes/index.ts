import { FastifyInstance, FastifyPluginAsync } from "fastify";
import { userRoutes } from "./users";

export const routes: FastifyPluginAsync = async (fastify: FastifyInstance) => {
  fastify.register(userRoutes);
};
