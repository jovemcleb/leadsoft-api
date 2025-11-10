import { FastifyInstance } from "fastify";
import { CommentRepositoryAdapter } from "../CommentRepositoryAdapter";

export function makeCommentRepository({ ravenDBStore }: FastifyInstance) {
  return new CommentRepositoryAdapter(ravenDBStore);
}
