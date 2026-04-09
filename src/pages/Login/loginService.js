export async function loginRequest({ userName, password }) {
  await new Promise((resolve) => setTimeout(resolve, 2000));
  if (userName === "admin" && password === "123456") {
    return { token: "fake-token" };
  }
  throw new Error("Invalid username or password.");
}
