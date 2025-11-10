import { FastifyInstance } from "fastify";
import { makeCreateCommentController } from "../../comments/presentation/factories/makeCreateCommentController";
import { makeDeleteCommentController } from "../../comments/presentation/factories/makeDeleteCommentController";
import { makeListCommentsController } from "../../comments/presentation/factories/makeListCommentsController";
import { createCommentSchema } from "../../comments/presentation/schemas/createCommentSchema";
import { deleteCommentSchema } from "../../comments/presentation/schemas/deleteCommentSchema";
import { listCommentsSchema } from "../../comments/presentation/schemas/listCommentsSchema";
import { routeAdapter } from "../../shared/adapters/routeAdapter";

export async function commentRoutes(fastify: FastifyInstance) {
  fastify.post(
    "/users/:targetUserId/comments",
    {
      schema: createCommentSchema,
      onRequest: [fastify.authenticate],
    },
    routeAdapter(makeCreateCommentController(fastify))
  );

  fastify.get(
    "/users/:targetUserId/comments",
    {
      schema: listCommentsSchema,
      onRequest: [fastify.authenticate],
    },
    routeAdapter(makeListCommentsController(fastify))
  );

  fastify.delete(
    "/comments/:commentId",
    {
      schema: deleteCommentSchema,
      onRequest: [fastify.authenticate],
    },
    routeAdapter(makeDeleteCommentController(fastify))
  );
}
