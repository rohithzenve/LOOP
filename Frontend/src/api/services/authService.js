import client from "../client";
import { API_BASE_URL } from "../config";
import { ENDPOINTS } from "../endpoints";

export async function login(email, password) {
  const { data } = await client.post(ENDPOINTS.AUTH.LOGIN, {
    email: email.trim().toLowerCase(),
    password,
  });

  return data;
}

export async function register(details) {
  const { data } = await client.post(ENDPOINTS.AUTH.REGISTER, {
    fullName: details.fullName.trim(),
    email: details.email.trim().toLowerCase(),
    password: details.password,
    confirmPassword: details.confirmPassword,
  });

  return data;
}

export async function requestOtp(email) {
  const { data } = await client.post(ENDPOINTS.AUTH.FORGOT_PASSWORD, {
    email: email.trim().toLowerCase(),
  });

  return data;
}

export async function verifyOtp(email, otp) {
  const { data } = await client.post(ENDPOINTS.AUTH.VERIFY_OTP, {
    email: email.trim().toLowerCase(),
    otp,
  });

  return data;
}

export async function resetPassword(email, otp, newPassword) {
  const { data } = await client.post(ENDPOINTS.AUTH.RESET_PASSWORD, {
    email: email.trim().toLowerCase(),
    otp,
    newPassword,
  });

  return data;
}
export async function getCurrentUser() {
  const { data } = await client.get(ENDPOINTS.AUTH.ME);

  return data;
}

export async function logout() {
  const { data } = await client.post(ENDPOINTS.AUTH.LOGOUT);
  return data;
}
export function getGoogleLoginUrl() {
  return `${API_BASE_URL.replace(/\/$/, "")}${ENDPOINTS.AUTH.GOOGLE}`;
}
