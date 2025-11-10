import { FastifyInstance } from "fastify";
import { makeGetImageController } from "../../modules/users/presentation/factories/makeGetImageController";
import { imageRouteAdapter } from "../../shared/adapters/imageRouteAdapter";
import { getImageRouteSchema } from "../../modules/users/presentation/schemas/getImageSchema";

export async function imageRoutes(fastify: FastifyInstance) {
  fastify.get<{ Params: { userId: string } }>(
    "/users/:userId/image",
    {
      schema: getImageRouteSchema,
    },
    imageRouteAdapter(makeGetImageController(fastify))
  );
}
