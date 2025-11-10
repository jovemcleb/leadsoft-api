import "fastify";
import DocumentStore from "ravendb";
import { UserRole } from "../../users/domain/entities/User";

declare module "fastify" {
  interface FastifyInstance {
    ravenDBStore: DocumentStore;

    authenticate: (
      request: FastifyRequest,
      reply: FastifyReply
    ) => Promise<void>;
    authorize: (
      allowedRoles: UserRole[]
    ) => (request: FastifyRequest, reply: FastifyReply) => Promise<void>;
  }
}

declare module "@fastify/jwt" {
  interface FastifyJWT {
    payload: {
      account: {
        id: string;
        role: UserRole[];
      };
    };
    user: {
      account: {
        id: string;
        role: UserRole[];
      };
      iat: number;
      exp: number;
    };
  }
}
