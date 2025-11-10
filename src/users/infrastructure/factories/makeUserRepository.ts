import { FastifyInstance } from "fastify";
import { UserRepositoryAdapter } from "../UserRepositoryAdapter";

export function makeUserRepository({ ravenDBStore }: FastifyInstance) {
  const userRepository = new UserRepositoryAdapter(ravenDBStore);
  return userRepository;
}
