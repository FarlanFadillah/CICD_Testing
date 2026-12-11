import * as authRepo from "./auth.repository.js";
import * as crypt from "../../shared/utils/bcrypt.js";
import * as jwt from "../../shared/utils/jwt.js";

export async function createUser(data) {
  try {
    const { username, password } = data;

    const hash = crypt.generateHash(password);

    return await authRepo.createUser({ username, hash });
  } catch (error) {
    throw error;
  }
}

export async function genJWT(data) {
  try {
    const { username, password } = data;

    const user = await authRepo.getUser(username);
    if (!user) throw new Error("User not found!");
    console.log(password);
    const match = await crypt.compareHash(password, user.hash);

    if (!match) throw new Error("Password Missmatch!");

    return await jwt.genToken({ username });
  } catch (error) {
    throw error;
  }
}
