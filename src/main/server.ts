import "dotenv/config";
import { fastify } from "./app";

try {
  fastify.listen({ port: 3000, host: "0.0.0.0" }).then(() => {
    console.log("HTTP server running on http://localhost:3000");
  });
} catch (error) {
  fastify.log.error(error);
  process.exit(1);
}
