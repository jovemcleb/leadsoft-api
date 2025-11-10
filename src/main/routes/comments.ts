import { FastifyInstance } from "fastify";

import { makeCreateCommentController } from "../../modules/comments/presentation/factories/makeCreateCommentController";
import { makeDeleteCommentController } from "../../modules/comments/presentation/factories/makeDeleteCommentController";
import { makeListCommentsController } from "../../modules/comments/presentation/factories/makeListCommentsController";

import { createCommentRouteSchema } from "../../modules/comments/presentation/schemas/createCommentSchema";
import { deleteCommentRouteSchema } from "../../modules/comments/presentation/schemas/deleteCommentSchema";
import { listCommentsRouteSchema } from "../../modules/comments/presentation/schemas/listCommentsSchema";

import { routeAdapter } from "../../shared/adapters/routeAdapter";

export async function commentRoutes(fastify: FastifyInstance) {
  fastify.post(
    "/users/:targetUserId/comments",
    {
      schema: createCommentRouteSchema,
      onRequest: [fastify.authenticate],
    },
    routeAdapter(makeCreateCommentController(fastify))
  );

  fastify.get(
    "/users/:targetUserId/comments",
    {
      schema: listCommentsRouteSchema,
      onRequest: [fastify.authenticate],
    },
    routeAdapter(makeListCommentsController(fastify))
  );

  fastify.delete(
    "/users/:targetUserId/comments/:commentId",
    {
      schema: deleteCommentRouteSchema,
      onRequest: [fastify.authenticate],
    },
    routeAdapter(makeDeleteCommentController(fastify))
  );
}
