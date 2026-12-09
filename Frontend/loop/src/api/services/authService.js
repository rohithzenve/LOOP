import { API_BASE_URL } from "../config";
import { ENDPOINTS } from "../endpoints";

async function postJson(path, body) {
  const response = await fetch(API_BASE_URL + path, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    let message = "Something went wrong. Please try again.";
    if (data && data.message) {
      message = data.message;
    }
    throw new Error(message);
  }

  return data;
}

export function login(email, password, rememberMe) {
  return postJson(ENDPOINTS.AUTH.LOGIN, {
    email: email,
    password: password,
    rememberMe: rememberMe,
  });
}

export function register(details) {
  return postJson(ENDPOINTS.AUTH.REGISTER, {
    fullName: details.fullName,
    email: details.email,
    mobile: details.mobile,
    password: details.password,
  });
}

export function requestOtp(email) {
  return postJson(ENDPOINTS.AUTH.FORGOT_PASSWORD, { email: email });
}

export function verifyOtp(email, otp) {
  return postJson(ENDPOINTS.AUTH.VERIFY_OTP, { email: email, otp: otp });
}

export function resetPassword(email, otp, newPassword) {
  return postJson(ENDPOINTS.AUTH.RESET_PASSWORD, {
    email: email,
    otp: otp,
    newPassword: newPassword,
  });
}

export function getGoogleLoginUrl() {
  return API_BASE_URL + ENDPOINTS.AUTH.GOOGLE;
}