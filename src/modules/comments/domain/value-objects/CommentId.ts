import { EntityId } from "../../../../shared/domain/EntityId";

export class CommentId extends EntityId {
  private constructor(value?: string) {
    super(value);
  }

  static create(value?: string): CommentId {
    return new CommentId(value);
  }

  static fromString(value: string): CommentId {
    return new CommentId(value);
  }
}
