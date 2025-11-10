export class InvalidCredentials extends Error {
  constructor(message: string = "Email ou senha inválidos") {
    super(message);
    this.name = "InvalidCredentials";
  }
}
