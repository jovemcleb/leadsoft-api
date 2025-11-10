import { FastifyRequest } from "fastify";
import {
  Controller,
  IResponse,
} from "../../../../shared/interfaces/IController";
import { LoginUseCase } from "../../application/LoginUseCase";
import { InvalidCredentials } from "../../domain/errors/InvalidCredentials";
import { LoginBody } from "../schemas/loginSchema";

export class LoginController implements Controller {
  constructor(private readonly loginUseCase: LoginUseCase) {}

  async handle(
    request: FastifyRequest<{ Body: LoginBody }>
  ): Promise<IResponse> {
    try {
      const body = request.body;

      const result = await this.loginUseCase.execute({
        email: body.email,
        password: body.password,
      });

      return {
        statusCode: 200,
        body: result,
      };
    } catch (error) {
      if (error instanceof InvalidCredentials) {
        return {
          statusCode: 401,
          body: { error: error.message },
        };
      }
      throw error;
    }
  }
}
