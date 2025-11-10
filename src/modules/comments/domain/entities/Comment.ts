import { CommentId } from "../value-objects/CommentId";
import { CreateCommentInput } from "../../application/dto/CreateCommentInput";
import { CommentData } from "../../application/dto/CommentData";

export class Comment {
  private constructor(
    private readonly _id: CommentId,
    private readonly _userId: string,
    private readonly _targetUserId: string,
    private readonly _createdAt: Date,
    private _content: string,
    private _updatedAt: Date
  ) {}

  static create(input: CreateCommentInput): Comment {
    return new Comment(
      CommentId.create(),
      input.userId,
      input.targetUserId,
      new Date(),
      input.content,
      new Date()
    );
  }

  static restore(data: CommentData): Comment {
    return new Comment(
      CommentId.fromString(data.id),
      data.userId,
      data.targetUserId,
      data.createdAt,
      data.content,
      data.updatedAt
    );
  }

  get id(): CommentId {
    return this._id;
  }

  get userId(): string {
    return this._userId;
  }

  get targetUserId(): string {
    return this._targetUserId;
  }

  get content(): string {
    return this._content;
  }

  get createdAt(): Date {
    return this._createdAt;
  }

  get updatedAt(): Date {
    return this._updatedAt;
  }

  updateContent(newContent: string): void {
    this._content = newContent;
    this._updatedAt = new Date();
  }

  toPublicDTO() {
    return {
      id: this._id.value,
      userId: this._userId,
      targetUserId: this._targetUserId,
      content: this._content,
      createdAt: this._createdAt,
      updatedAt: this._updatedAt,
    };
  }
}
