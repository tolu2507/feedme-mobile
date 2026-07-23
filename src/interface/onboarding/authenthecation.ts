export interface Register {
  email: string;
  userName: string;
  firstName: string;
  lastName: string;
  password: string;
  confirmPassword: string;
  acceptTerms: boolean;
  phoneNumber: string;
  device: string;
}

export interface Login {
  email: string;
  password: string;
}

export interface VerifyEmail {
  token: string;
}

export interface Forgotpassword {
  email: string;
}
