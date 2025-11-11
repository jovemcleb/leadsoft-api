import { FastifyInstance, FastifyPluginAsync } from "fastify";
import { routeAdapter } from "../../shared/adapters/routeAdapter";

import { makeCreateUserController } from "../../modules/users/presentation/factories/makeCreateUserController";
import { makeCreateAdminUserController } from "../../modules/users/presentation/factories/makeCreateAdminUserController";
import { makeDeleteUserController } from "../../modules/users/presentation/factories/makeDeleteUserController";
import { makeGetUserController } from "../../modules/users/presentation/factories/makeGetUserController";
import { makeListUsersController } from "../../modules/users/presentation/factories/makeListUsersController";
import { makeLoginController } from "../../modules/users/presentation/factories/makeLoginController";
import { makeUpdateUserController } from "../../modules/users/presentation/factories/makeUpdateUserController";

import { deleteUserRouteSchema } from "../../modules/users/presentation/schemas/deleteUserSchema";
import { getUserRouteSchema } from "../../modules/users/presentation/schemas/getUserSchema";
import { listUsersRouteSchema } from "../../modules/users/presentation/schemas/listUsersSchema";
import { loginRouteSchema } from "../../modules/users/presentation/schemas/loginSchema";
import { updateUserRouteSchema } from "../../modules/users/presentation/schemas/updateUserSchema";
import { createUserRouteSchema } from "../../modules/users/presentation/schemas/createUserSchema";
import { createAdminUserRouteSchema } from "../../modules/users/presentation/schemas/createAdminUserSchema";

export const userRoutes: FastifyPluginAsync = async (
  fastify: FastifyInstance
) => {
  fastify.get(
    "/users",
    {
      schema: listUsersRouteSchema,
      onRequest: [fastify.authenticate],
    },
    routeAdapter(makeListUsersController(fastify))
  );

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
    "/admin/users",
    {
      schema: createAdminUserRouteSchema,
      onRequest: [fastify.authenticate, fastify.authorize(["admin"])],
    },
    routeAdapter(makeCreateAdminUserController(fastify))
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
      onRequest: [fastify.authenticate],
    },
    routeAdapter(makeUpdateUserController(fastify))
  );

  fastify.delete(
    "/users/:id",
    {
      schema: deleteUserRouteSchema,
      onRequest: [fastify.authenticate, fastify.authorize(["admin"])],
    },
    routeAdapter(makeDeleteUserController(fastify))
  );
};
