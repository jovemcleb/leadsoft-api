import { LoginBody } from "../../presentation/schemas/loginSchema";

// The application layer only needs email and password for authentication.
export type LoginInput = Pick<LoginBody, "email" | "password">;
