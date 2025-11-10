import { FastifyInstance, FastifyPluginAsync } from "fastify";
import { routeAdapter } from "../../shared/adapters/routeAdapter";

import { makeCreateUserController } from "../../users/presentation/factories/makeCreateUserController";
import { makeGetUserController } from "../../users/presentation/factories/makeGetUserController";
import { makeLoginController } from "../../users/presentation/factories/makeLoginController";
import { makeUpdateUserController } from "../../users/presentation/factories/makeUpdateUserController";
import { createUserRouteSchema } from "../../users/presentation/schemas/createUserSchema";
import { getUserRouteSchema } from "../../users/presentation/schemas/getUserSchema";
import { loginRouteSchema } from "../../users/presentation/schemas/loginSchema";
import { updateUserRouteSchema } from "../../users/presentation/schemas/updateUserSchema";

export const userRoutes: FastifyPluginAsync = async (
  fastify: FastifyInstance
) => {
  fastify.get(
    "/users/:id",
    {
      schema: getUserRouteSchema,
      preHandler: [fastify.authenticate],
    },
    routeAdapter(makeGetUserController(fastify))
  );

  fastify.post(
    "/users",
    { schema: createUserRouteSchema },
    routeAdapter(makeCreateUserController(fastify))
  );

  fastify.post(
    "/login",
    { schema: loginRouteSchema },
    routeAdapter(makeLoginController(fastify))
  );

  fastify.put(
    "/users/:id",
    {
      schema: updateUserRouteSchema,
      onRequest: [
        fastify.authenticate,
        fastify.authorize(["admin", "candidate"]),
      ],
    },
    routeAdapter(makeUpdateUserController(fastify))
  );
};
