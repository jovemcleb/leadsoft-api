import { FastifyRequest } from "fastify";

import { ImageUploadAdapter } from "../../../../shared/adapters/ImageUploadAdapter";
import { BadRequest } from "../../../../shared/errors/BadRequest";
import { UserAlreadyExists } from "../../../../shared/errors/UserAlreadyExists";
import {
  Controller,
  IResponse,
} from "../../../../shared/interfaces/IController";

import { MultipartFile } from "@fastify/multipart";
import { ZodError } from "zod";
import { CreateUserUseCase } from "../../application/CreateUserUseCase";
import { createUserSchema } from "../schemas/createUserSchema";

export class CreateAdminUserController implements Controller {
  constructor(
    private readonly createUserUseCase: CreateUserUseCase,
    private readonly imageUploadAdapter: ImageUploadAdapter
  ) {}

  async handle(request: FastifyRequest): Promise<IResponse> {
    try {
      const parts = request.parts();

      const formData: Record<string, any> = {};
      let imageBuffer: Buffer | null = null;
      let imageFilename: string = "";

      for await (const part of parts) {
        if (part.type === "field") {
          formData[part.fieldname] = part.value;
        } else if (part.type === "file" && part.fieldname === "image") {
          const file = part as MultipartFile;
          imageBuffer = await file.toBuffer();
          imageFilename = file.filename;
        }
      }

      // Validação com schema (inclui role)
      const validationResult = createUserSchema.safeParse(formData);

      if (!validationResult.success) {
        const errors = validationResult.error.issues
          .map((err) => `${err.path.join(".")}: ${err.message}`)
          .join(", ");
        throw new BadRequest(`Erro de validação: ${errors}`);
      }

      const validatedData = validationResult.data;

      let processedImage: { buffer: Buffer; mimeType?: string; filename?: string } | undefined;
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
