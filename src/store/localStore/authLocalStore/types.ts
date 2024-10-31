export type ResetPasswordPayload = {
  username: string;
};

export type ResumeResetPassPayload = {
  requestId: string;
  key: string;
  password: string;
  passwordConfirmed: string;
  clazz: string;
};
