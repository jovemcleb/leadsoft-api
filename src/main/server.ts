import "dotenv/config";
import { fastify } from "./app";

try {
  fastify.listen({ port: 3000, host: "0.0.0.0" }).then(() => {
    fastify.log.info("HTTP server running on http://localhost:3000");
    fastify.log.info("Read docs at http://localhost:3000/docs");
  });
} catch (error) {
  fastify.log.error(error);
  process.exit(1);
}
