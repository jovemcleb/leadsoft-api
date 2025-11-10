export class CommentNotFound extends Error {
  constructor(message: string = "Comentário não encontrado") {
    super(message);
    this.name = "CommentNotFound";
  }
}
