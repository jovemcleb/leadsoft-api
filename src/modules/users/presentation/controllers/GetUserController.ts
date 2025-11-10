import { FastifyRequest } from "fastify";
import { NotFound } from "../../../../shared/errors/NotFound";
import {
  Controller,
  IResponse,
} from "../../../../shared/interfaces/IController";
import { GetUserByIdUseCase } from "../../application/GetUserByIdUseCase";

export class GetUserController implements Controller {
  constructor(private readonly getUserByIdUseCase: GetUserByIdUseCase) {}

  async handle(
    request: FastifyRequest<{ Params: { id: string } }>
  ): Promise<IResponse> {
    try {
      const params = request.params;
      const user = await this.getUserByIdUseCase.execute(params.id);

      return {
        statusCode: 200,
        body: user.toPublicDTO(),
      };
    } catch (error) {
      if (error instanceof NotFound) {
        return {
          statusCode: 404,
          body: { error: error.message },
        };
      }
      throw error;
    }
  }
}
