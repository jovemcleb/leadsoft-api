import { FastifyReply, FastifyRequest } from "fastify";
import { Controller } from "../interfaces/IController";

export function routeAdapter(controller: Controller) {
  return async (request: FastifyRequest, reply: FastifyReply) => {
    const { statusCode, body } = await controller.handle(request);

    return reply.status(statusCode).send(body);
  };
}
