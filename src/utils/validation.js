export function isRequired(value) {
  return value.trim().length > 0;
}

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function isPasswordConfirmed(password, confirmPassword) {
  return password === confirmPassword;
}
