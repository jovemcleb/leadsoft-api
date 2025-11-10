import { FastifyInstance } from "fastify";
import { JwtAdapter } from "../../../../shared/adapters/JwtAdapter";

export function makeJwtAdapter(fastify: FastifyInstance) {
  return new JwtAdapter(fastify);
}
