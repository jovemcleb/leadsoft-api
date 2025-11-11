import { FastifyRequest } from "fastify";

import { ImageUploadAdapter } from "../../../../shared/adapters/ImageUploadAdapter";
import { verifyRecaptcha } from "../../../../shared/adapters/RecaptchaAdapter";
import { BadRequest } from "../../../../shared/errors/BadRequest";
import { UserAlreadyExists } from "../../../../shared/errors/UserAlreadyExists";
import {
  Controller,
  IResponse,
} from "../../../../shared/interfaces/IController";
import { IJwtAdapter } from "../../../../shared/interfaces/IJwtAdapter";

import { MultipartFile } from "@fastify/multipart";
import { ZodError } from "zod";
import { CreateUserUseCase } from "../../application/CreateUserUseCase";
import { createUserSchema } from "../schemas/createUserSchema";

export class CreateUserController implements Controller {
  constructor(
    private readonly createUserUseCase: CreateUserUseCase,
    private readonly imageUploadAdapter: ImageUploadAdapter,
    private readonly jwtAdapter: IJwtAdapter
  ) {}

  async handle(request: FastifyRequest): Promise<IResponse> {
    try {
      const parts = request.parts();

      const formData: Record<string, any> = {};
      let imageBuffer: Buffer | null = null;
      let imageFilename: string = "";
      let recaptchaToken: string | null = null;

      for await (const part of parts) {
        if (part.type === "field") {
          if (part.fieldname === "recaptchaToken") {
            recaptchaToken = String(part.value);
          } else {
            formData[part.fieldname] = part.value;
          }
        } else if (part.type === "file" && part.fieldname === "image") {
          const file = part as MultipartFile;
          imageBuffer = await file.toBuffer();
          imageFilename = file.filename;
        }
      }

      if (!recaptchaToken) {
        return {
          statusCode: 400,
          body: { error: "reCAPTCHA token is required" },
        };
      }

      const recaptchaResult = await verifyRecaptcha(recaptchaToken, "register");
      if (!recaptchaResult.success) {
        return {
          statusCode: 403,
          body: {
            error: `reCAPTCHA verification failed: ${recaptchaResult.error}`,
          },
        };
      }

      const validationResult = createUserSchema.safeParse(formData);

      if (!validationResult.success) {
        const errors = validationResult.error.issues
          .map((err) => `${err.path.join(".")}: ${err.message}`)
          .join(", ");
        throw new BadRequest(`Erro de validação: ${errors}`);
      }

      const validatedData = validationResult.data;

      let processedImage:
        | { buffer: Buffer; mimeType?: string; filename?: string }
        | undefined;
      if (imageBuffer) {
        const processed = await this.imageUploadAdapter.validateAndProcessImage(
          imageBuffer,
          imageFilename
        );
        processedImage = {
          buffer: processed.buffer,
          mimeType: processed.mimeType,
          filename: processed.filename,
        };
      }

      const created = await this.createUserUseCase.execute(
        validatedData,
        processedImage
      );

      // Gerar token JWT para login automático
      const token = this.jwtAdapter.sign(
        {
          account: {
            id: created.id,
            role: [validatedData.role || "candidate"],
          },
        },
        { expiresIn: "1d" }
      );

      return {
        statusCode: 201,
        body: {
          id: created.id,
          token,
        },
      };
    } catch (error) {
      if (error instanceof UserAlreadyExists) {
        return {
          statusCode: 409,
          body: { error: error.message },
        };
      }

      if (error instanceof BadRequest) {
        return {
          statusCode: 400,
          body: { error: error.message },
        };
      }

      if (error instanceof ZodError) {
        const errors = error.issues
          .map((err) => `${err.path.join(".")}: ${err.message}`)
          .join(", ");
        return {
          statusCode: 400,
          body: { error: `Erro de validação: ${errors}` },
        };
      }

      throw error;
    }
  }
}
