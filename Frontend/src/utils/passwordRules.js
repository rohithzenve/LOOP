export function getPasswordChecks(password) {
  return [
    { label: "At least 8 characters", passed: password.length >= 8 },
    { label: "One uppercase letter", passed: /[A-Z]/.test(password) },
    { label: "One lowercase letter", passed: /[a-z]/.test(password) },
    { label: "One number", passed: /[0-9]/.test(password) },
    { label: "One special character", passed: /[^A-Za-z0-9]/.test(password) },
  ];
}

export function countPassed(checks) {
  let count = 0;

  for (let i = 0; i < checks.length; i++) {
    if (checks[i].passed) {
      count += 1;
    }
  }

  return count;
}

export function getStrength(score) {
  if (score <= 2) {
    return { label: "Weak", color: "bg-red-500", text: "text-red-400" };
  }
  if (score <= 4) {
    return { label: "Medium", color: "bg-yellow-500", text: "text-yellow-400" };
  }
  return { label: "Strong", color: "bg-green-500", text: "text-green-400" };
}