export type UserDocument = {
  id: string;
  name: string;
  cpf: string;
  email: string;
  password: string;
  birthdate: string;
  description: string;
  role: "candidate" | "admin";
  pathImage?: string;
  createdAt: string;
  updatedAt: string;
};
