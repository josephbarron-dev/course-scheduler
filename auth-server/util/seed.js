require('dotenv').config()
const bcrypt = require('bcrypt')
const pool   = require('./database')

async function seed() {
  const hash = async pw => bcrypt.hash(pw, 10)
  await pool.query("DELETE FROM users")
  await pool.query(
    "INSERT INTO users (username, password_hash) VALUES ?",
    [[
      ["student1", await hash("password123")],
      ["student2", await hash("password123")],
      ["student3", await hash("password123")]
    ]]
  )
  console.log("Users seeded.")
  process.exit(0)
}
seed()
