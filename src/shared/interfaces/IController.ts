import { FastifyRequest } from "fastify";

export type IResponse = {
  statusCode: number;
  body: Record<string, any> | null;
};

export interface Controller {
  handle(request: FastifyRequest): Promise<IResponse>;
}
