/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function seed(knex) {
  // Deletes ALL existing entries
  await knex("users").del();
  await knex("users").insert([
    {
      id: 1,
      username: "alan",
      hash: "$2b$10$Wo9PNbC3pQIwMXZ.IBQXMOcUbSug9shDpEcPj6zB9nWuBF1/BRFh6",
      email: "farlanf61@gmail.com",
    },
  ]);
}
