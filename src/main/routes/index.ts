import { FastifyInstance, FastifyPluginAsync } from "fastify";
import { commentRoutes } from "./comments";
import { userRoutes } from "./users";
import { imageRoutes } from "./images";

export const routes: FastifyPluginAsync = async (fastify: FastifyInstance) => {
  fastify.register(userRoutes);
  fastify.register(commentRoutes);
  fastify.register(imageRoutes);
};
