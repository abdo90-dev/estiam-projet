import { api } from "./api";
import { User } from "../models/User";

export const loginRequest = async (
  email: string,
  password: string
): Promise<User> => {
  const { data } = await api.post("/login", { email, password });
  return data.user;
};
