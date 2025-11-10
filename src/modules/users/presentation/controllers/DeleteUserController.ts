import { FastifyRequest } from "fastify";
import { NotFound } from "../../../../shared/errors/NotFound";
import {
  Controller,
  IResponse,
} from "../../../../shared/interfaces/IController";
import { DeleteUserUseCase } from "../../application/DeleteUserUseCase";

export class DeleteUserController implements Controller {
  constructor(private readonly deleteUserUseCase: DeleteUserUseCase) {}

  async handle(
    request: FastifyRequest<{ Params: { id: string } }>
  ): Promise<IResponse> {
    try {
      const { id } = request.params;

      const result = await this.deleteUserUseCase.execute(id);

      return {
        statusCode: 200,
        body: result,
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
