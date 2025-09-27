export type User = {
  id?: string;
  name: string;
  email: string;
  password: string;
  document: string;
  phone: string;
  role?: "admin" | "user";
};