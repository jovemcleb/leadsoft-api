import { FastifyReply, FastifyRequest } from "fastify";
import { Controller } from "../interfaces/IController";

export function imageRouteAdapter(controller: Controller) {
  return async (request: FastifyRequest, reply: FastifyReply) => {
    const { statusCode, body } = await controller.handle(request);

    // Body can be either a Buffer or an object { buffer, contentType }
    if (
      Buffer.isBuffer(body) ||
      (body && (body as any).buffer && Buffer.isBuffer((body as any).buffer))
    ) {
      const buf = Buffer.isBuffer(body)
        ? (body as Buffer)
        : ((body as any).buffer as Buffer);
      let contentType: string | undefined =
        (body && (body as any).contentType) || undefined;

      // If contentType not provided, detect by magic bytes
      if (!contentType) {
        contentType = "image/jpeg"; // default
        if (buf.length >= 4) {
          if (
            buf[0] === 0x89 &&
            buf[1] === 0x50 &&
            buf[2] === 0x4e &&
            buf[3] === 0x47
          ) {
            contentType = "image/png";
          } else if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
            contentType = "image/jpeg";
          } else if (
            buf[0] === 0x52 &&
            buf[1] === 0x49 &&
            buf[2] === 0x46 &&
            buf[3] === 0x46
          ) {
            contentType = "image/webp";
          }
        }
      }

      reply.header("Content-Type", contentType);
      reply.header("Cache-Control", "public, max-age=86400");
      reply.header("Access-Control-Allow-Origin", "*");
      return reply.status(statusCode).send(buf);
    }

    return reply.status(statusCode).send(body);
  };
}
