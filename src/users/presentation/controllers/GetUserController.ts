import { FastifyRequest } from "fastify";
import { Controller, IResponse } from "../../../shared/interfaces/IController";
import { GetUserByIdUseCase } from "../../application/GetUserByIdUseCase";
import { NotFound } from "../../../shared/errors/NotFound";

export class GetUserController implements Controller {
  constructor(private readonly getUserByIdUseCase: GetUserByIdUseCase) {}

  async handle(
    request: FastifyRequest<{ Params: { id: string } }>
  ): Promise<IResponse> {
    try {
      const params = request.params;
      const user = await this.getUserByIdUseCase.execute(params.id);

      const payload = {
        id: user.id.value,
        name: user.name,
        cpf: user.cpf,
        email: user.email,
        password: user.password,
        birthdate: user.birthdate.toISOString(),
        description: user.description,
        role: user.role,
        pathImage: user.pathImage,
      };

      return {
        statusCode: 200,
        body: payload,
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
