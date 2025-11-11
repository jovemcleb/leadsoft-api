import { CreateUserInput } from "../../application/dto/CreateUserInput";
import { CreateUserOutput } from "../../application/dto/CreateUserOutput";
import { UpdateUserInput } from "../../application/dto/UpdateUserInput";

import { User } from "../entities/User";

// Estrutura para representar imagem com metadados
export interface ImageData {
  buffer: Buffer;
  mimeType?: string;
  filename?: string;
}

export abstract class UserRepository {
  abstract create(
    user: CreateUserInput,
    image?: Buffer | ImageData
  ): Promise<CreateUserOutput>;
  abstract findById(id: string): Promise<User | null>;
  abstract findByEmail(email: string): Promise<User | null>;
  abstract findByCpf(cpf: string): Promise<User | null>;
  abstract update(user: UpdateUserInput): Promise<void>;
  abstract delete(id: string): Promise<void>;
  abstract findAll(): Promise<User[]>;
  abstract updateImage(
    userId: string,
    image: Buffer | ImageData
  ): Promise<void>;
  abstract getImageBuffer(
    userId: string
  ): Promise<{ buffer: Buffer; contentType?: string } | null>;
}
