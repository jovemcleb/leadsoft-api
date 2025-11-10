import { env } from "../../../../main/config/env";
import { CreateUserInput } from "../../application/dto/CreateUserInput";
import { UserId } from "../value-objects/UserId";

export type UserRole = "candidate" | "admin";

export class User {
  private readonly _id: UserId;
  private readonly _cpf: string;
  private readonly _role: UserRole;
  private readonly _createdAt: Date;
  private _name: string;
  private _email: string;
  private _password: string;
  private _birthdate: Date;
  private _description: string;
  private _pathImage?: string;
  private _updatedAt: Date;

  constructor(
    id: UserId,
    name: string,
    cpf: string,
    email: string,
    password: string,
    birthdate: Date,
    description: string,
    role: UserRole = "candidate",
    pathImage?: string,
    createdAt?: Date,
    updatedAt?: Date
  ) {
    this._id = id;
    this._cpf = cpf;
    this._role = role;
    this._createdAt = createdAt || new Date();
    this._name = name;
    this._email = email;
    this._password = password;
    this._birthdate = birthdate;
    this._description = description;
    this._pathImage = pathImage;
    this._updatedAt = updatedAt || new Date();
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

  get createdAt(): Date {
    return this._createdAt;
  }

  get updatedAt(): Date {
    return this._updatedAt;
  }

  updateName(newName: string): void {
    this._name = newName;
    this._updatedAt = new Date();
  }

  updateEmail(newEmail: string): void {
    this._email = newEmail;
    this._updatedAt = new Date();
  }

  updatePassword(newPassword: string): void {
    this._password = newPassword;
    this._updatedAt = new Date();
  }

  updateBirthdate(newBirthdate: Date): void {
    this._birthdate = newBirthdate;
    this._updatedAt = new Date();
  }

  updateDescription(newDescription: string): void {
    this._description = newDescription;
    this._updatedAt = new Date();
  }

  updatePathImage(newPathImage: string | undefined): void {
    this._pathImage = newPathImage;
    this._updatedAt = new Date();
  }

  toPublicDTO() {
    const apiBaseUrl = env.API_BASE_URL;

    return {
      id: this._id.value,
      name: this._name,
      cpf: this._cpf,
      email: this._email,
      birthdate: this._birthdate.toISOString(),
      description: this._description,
      role: this._role,
      pathImage: this._pathImage
        ? `${apiBaseUrl}/users/${this._id.value}/image`
        : null,
      createdAt: this._createdAt.toISOString(),
      updatedAt: this._updatedAt.toISOString(),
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
