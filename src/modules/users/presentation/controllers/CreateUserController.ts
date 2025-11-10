import { FastifyRequest } from "fastify";
import { UserAlreadyExists } from "../../../../shared/errors/UserAlreadyExists";
import {
  Controller,
  IResponse,
} from "../../../../shared/interfaces/IController";
import { CreateUserUseCase } from "../../application/CreateUserUseCase";
import { CreateUserBody } from "../schemas/createUserSchema";

export class CreateUserController implements Controller {
  constructor(private readonly createUserUseCase: CreateUserUseCase) {}

  async handle(
    request: FastifyRequest<{ Body: CreateUserBody }>
  ): Promise<IResponse> {
    try {
      const body = request.body;

      const created = await this.createUserUseCase.execute(body);

      return {
        statusCode: 201,
        body: created,
      };
    } catch (error) {
      if (error instanceof UserAlreadyExists) {
        return {
          statusCode: 409,
          body: { error: error.message },
        };
      }
      throw error;
    }
  }
}
