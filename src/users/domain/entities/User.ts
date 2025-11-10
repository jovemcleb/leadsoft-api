import { CreateUserInput } from "../../application/dto/CreateUserInput";
import { UserId } from "../value-objects/UserId";

export type UserRole = "candidate" | "admin";

export class User {
  private readonly _id: UserId;
  private _name: string;
  private _cpf: string;
  private _email: string;
  private _password: string;
  private _birthdate: Date;
  private _description: string;
  private _pathImage?: string;
  private _role: UserRole;

  constructor(
    id: UserId,
    name: string,
    cpf: string,
    email: string,
    password: string,
    birthdate: Date,
    description: string,
    role: UserRole = "candidate",
    pathImage?: string
  ) {
    this._id = id;
    this._name = name;
    this._cpf = cpf;
    this._email = email;
    this._password = password;
    this._birthdate = birthdate;
    this._description = description;
    this._role = role;
    this._pathImage = pathImage;
  }

  get id(): UserId {
    return this._id;
  }

  get name(): string {
    return this._name;
  }

  get cpf(): string {
    return this._cpf;
  }

  get email(): string {
    return this._email;
  }

  get password(): string {
    return this._password;
  }

  get birthdate(): Date {
    return this._birthdate;
  }

  get description(): string {
    return this._description;
  }

  get role(): UserRole {
    return this._role;
  }

  get pathImage(): string | undefined {
    return this._pathImage;
  }

  toPublicDTO() {
    return {
      id: this._id.value,
      name: this._name,
      cpf: this._cpf,
      email: this._email,
      birthdate: this._birthdate.toISOString(),
      description: this._description,
      role: this._role,
      pathImage: this._pathImage,
    };
  }

  static create(user: CreateUserInput): User {
    return new User(
      UserId.create(),
      user.name,
      user.cpf,
      user.email,
      user.password,
      user.birthdate,
      user.description,
      user.role || "candidate",
      user.pathImage
    );
  }
}
