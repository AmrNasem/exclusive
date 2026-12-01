export type LoginCredentials = {
  username: string;
  password: string;
  expiresInMins?: number;
};
export type SignupCredentials = LoginCredentials & {
  name: string;
};

export type AuthUser = {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  gender: string;
  image: string;
};

export type AuthResponse = AuthUser & {
  accessToken: string;
  refreshToken: string;
};
