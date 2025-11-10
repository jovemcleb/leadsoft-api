export abstract class EntityId {
  protected readonly _value: string;

  protected constructor(value?: string) {
    this._value = value || crypto.randomUUID();
  }

  get value(): string {
    return this._value;
  }

  toString(): string {
    return this._value;
  }

  equals(other: EntityId): boolean {
    return this._value === other._value;
  }
}
