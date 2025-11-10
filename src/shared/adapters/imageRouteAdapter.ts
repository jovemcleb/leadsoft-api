import { FastifyReply, FastifyRequest } from "fastify";
import { Controller } from "../interfaces/IController";

export function imageRouteAdapter(controller: Controller) {
  return async (request: FastifyRequest, reply: FastifyReply) => {
    const { statusCode, body } = await controller.handle(request);

    if (Buffer.isBuffer(body)) {
      reply.header("Content-Type", "image/jpeg");
      reply.header("Cache-Control", "public, max-age=86400");
      return reply.status(statusCode).send(body);
    }

    return reply.status(statusCode).send(body);
  };
}
