import { db } from "../../db/index.js";

/**
 *
 * @param {Object} data
 */
export async function createUser(data) {
  try {
    return await db("users").insert(data);
  } catch (error) {
    throw error;
  }
}

export async function getUser(username) {
  try {
    return await db("users").where({ username }).first();
  } catch (error) {
    throw error;
  }
}
