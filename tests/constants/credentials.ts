export interface UserCredentials {
  readonly username: string;
  readonly password: string;
}

export const VALID_USER: UserCredentials = {
  username: "John Doe",
  password: "ThisIsNotAPassword",
} as const;

export const INVALID_USERS = {
  wrongPassword: {
    username: "John Doe",
    password: "wrongpassword",
  },
  wrongUsername: {
    username: "InvalidUser",
    password: "ThisIsNotAPassword",
  },
} as const satisfies Record<string, UserCredentials>;
