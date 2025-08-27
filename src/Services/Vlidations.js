export const EMAIL_VALIDATION = {
  required: "Email is required",
  pattern: {
    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
    message: "Email not valid , please enter valid email",
  },
};

export const PASSWORD_VALIDATION = {
  required: "Password is required"
};

export const SEED_VALIDATION = {
  required: "OTP is required"
};
