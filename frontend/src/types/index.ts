export type Role = "USER" | "ADMIN";

export interface User {
  id: string;
  _id?: string;
  name: string;
  email: string;
  role: "USER" | "ADMIN";
}

export interface AuthResponse {
  access_token: string;
  data: User;
}

export interface Message {
  _id: string;
  message: string;
  sender: {
    _id?: string;
    id?: string;
    name: string;
  };
  createdAt: string;
}

export interface ChatStats {
  totalUsers: number;
  totalMessages: number;
}
