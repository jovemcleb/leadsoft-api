import { SignPayloadType } from "@fastify/jwt";

export interface IJwtAdapter {
  sign(
    payload: SignPayloadType,
    options?: { expiresIn?: string | number }
  ): string;
}
