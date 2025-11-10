import { EntityId } from "../../../../shared/domain/EntityId";

export class UserId extends EntityId {
  private constructor(value?: string) {
    super(value);
  }

  static create(value?: string): UserId {
    return new UserId(value);
  }

  static fromString(value: string): UserId {
    return new UserId(value);
  }
}
