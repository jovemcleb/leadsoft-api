export type UpdateUserInput = {
  id: string;
  currentUserId: string;
  name?: string;
  email?: string;
  password?: string;
  birthdate?: Date;
  description?: string;
  pathImage?: string;
};
