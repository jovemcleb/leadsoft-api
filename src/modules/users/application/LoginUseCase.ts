import { verify } from "argon2";
import { IJwtAdapter } from "../../../shared/interfaces/IJwtAdapter";
import { InvalidCredentials } from "../domain/errors/InvalidCredentials";
import { UserRepository } from "../domain/ports/UserRepository";
import { LoginInput } from "./dto/LoginInput";

export class LoginUseCase {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly jwtAdapter: IJwtAdapter
  ) {}

  async execute(input: LoginInput) {
    const user = await this.userRepository.findByEmail(input.email);

    if (!user) {
      throw new InvalidCredentials();
    }

    const isValidPassword = await verify(user.password, input.password);

    if (!isValidPassword) {
      throw new InvalidCredentials();
    }

    const token = this.jwtAdapter.sign(
      {
        account: {
          id: user.id.value,
          role: [user.role],
        },
      },
      { expiresIn: "1d" }
    );

    return { token };
  }
}
