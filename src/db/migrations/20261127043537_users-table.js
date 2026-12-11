/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function up(knex) {
  await knex.schema.createTableIfNotExists("users", (table) => {
    table.increments("id").primary();
    table.string("username", 36).notNullable().unique();
    table.string("hash").notNullable();
    table.string("email");
  });
}

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function down(knex) {
  return await knex.schema.dropTableIfExists("users");
}
