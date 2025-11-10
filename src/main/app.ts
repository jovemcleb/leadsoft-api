import fastifySwagger from "@fastify/swagger";
import scalarAPIReference from "@scalar/fastify-api-reference";
import fastifyMultipart from "@fastify/multipart";
import { fastify as Fastify } from "fastify";
import {
  jsonSchemaTransform,
  serializerCompiler,
  validatorCompiler,
  ZodTypeProvider,
} from "fastify-type-provider-zod";
import { ravenDBPlugin } from "./plugins/raven";
import { authenticationPlugin } from "./plugins/authenticate";
import { authorizationPlugin } from "./plugins/authorization";
import { routes } from "./routes";

const fastify = Fastify({
  logger:
    process.env.NODE_ENV !== "test"
      ? {
          transport: {
            target: "pino-pretty",
            options: {
              colorize: true,
              translateTime: "HH:MM:ss Z",
              ignore: "pid,hostname",
            },
          },
        }
      : false,
}).withTypeProvider<ZodTypeProvider>();

if (process.env.NODE_ENV === "development") {
  fastify.register(fastifySwagger, {
    openapi: {
      info: {
        title: "Lead Soft API",
        version: "1.0.0",
      },
    },
    transform: jsonSchemaTransform,
  });

  fastify.register(scalarAPIReference, {
    routePrefix: "/docs",
    configuration: {
      theme: "kepler",
    },
  });
}

fastify.setValidatorCompiler(validatorCompiler);
fastify.setSerializerCompiler(serializerCompiler);

fastify.register(fastifyMultipart, {
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB
  },
});

fastify.register(ravenDBPlugin);
fastify.register(authenticationPlugin);
fastify.register(authorizationPlugin);

fastify.register(routes);

export { fastify };
