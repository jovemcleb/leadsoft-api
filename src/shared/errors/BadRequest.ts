export class BadRequest extends Error {
  constructor(message: string = "Requisição inválida") {
    super(message);
    this.name = "BadRequest";
  }
}
