import { FastifyRequest } from "fastify";
import { Controller, IResponse } from "../../../shared/interfaces/IController";
import { UpdateUserUseCase } from "../../application/UpdateUserUseCase";
import { UpdateUserBody } from "../schemas/updateUserSchema";
import { NotFound } from "../../../shared/errors/NotFound";
import { Forbidden } from "../../domain/errors/Forbidden";

export class UpdateUserController implements Controller {
  constructor(private readonly updateUserUseCase: UpdateUserUseCase) {}

  async handle(
    request: FastifyRequest<{ Params: { id: string }; Body: UpdateUserBody }>
  ): Promise<IResponse> {
    try {
      const { id } = request.params;
      const body = request.body;
      const currentUser = request.user;

      const result = await this.updateUserUseCase.execute({
        id,
        currentUserId: currentUser.account.id,
        ...body,
      });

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
      if (error instanceof Forbidden) {
        return {
          statusCode: 403,
          body: { error: error.message },
        };
      }
      throw error;
    }
  }
}
