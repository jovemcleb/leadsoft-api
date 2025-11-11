import { hash } from "argon2";
import { UserAlreadyExists } from "../../../shared/errors/UserAlreadyExists";
import { ImageData, UserRepository } from "../domain/ports/UserRepository";
import { CreateUserInput } from "./dto/CreateUserInput";

export class CreateUserUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(user: CreateUserInput, image?: Buffer | ImageData) {
    const emailExists = await this.userRepository.findByEmail(user.email);

    if (emailExists) {
      throw new UserAlreadyExists("Email já cadastrado");
    }

    const cpfExists = await this.userRepository.findByCpf(user.cpf);

    if (cpfExists) {
      throw new UserAlreadyExists("CPF já cadastrado");
    }

    const hashedPassword = await hash(user.password);

    const newUser = await this.userRepository.create(
      {
        ...user,
        password: hashedPassword,
      },
      image
    );

    return newUser;
  }
}
