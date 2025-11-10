import { hash } from "argon2";
import { NotFound } from "../../../shared/errors/NotFound";
import { Forbidden } from "../domain/errors/Forbidden";
import { UserRepository } from "../domain/ports/UserRepository";
import { UpdateUserInput } from "./dto/UpdateUserInput";

export class UpdateUserUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(input: UpdateUserInput) {
    const user = await this.userRepository.findById(input.id);

    if (!user) {
      throw new NotFound("Usuário não encontrado");
    }

    if (input.currentUserId !== user.id.value) {
      throw new Forbidden("Você só pode atualizar seu próprio perfil");
    }

    if (input.password) {
      input.password = await hash(input.password);
    }

    await this.userRepository.update(input);

    return { message: "Usuário atualizado com sucesso" };
  }
}
