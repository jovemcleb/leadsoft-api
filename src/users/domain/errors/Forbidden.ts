export class Forbidden extends Error {
  constructor(message: string = "Você não tem permissão para realizar esta ação") {
    super(message);
    this.name = "Forbidden";
  }
}
