import { FastifyRequest } from "fastify";

import {
  Controller,
  IResponse,
} from "../../../../shared/interfaces/IController";
import { ListUsersUseCase } from "../../application/ListUsersUseCase";

export class ListUsersController implements Controller {
  constructor(private readonly listUsersUseCase: ListUsersUseCase) {}

  async handle(request: FastifyRequest): Promise<IResponse> {
    const result = await this.listUsersUseCase.execute();

    return {
      statusCode: 200,
      body: result,
    };
  }
}
