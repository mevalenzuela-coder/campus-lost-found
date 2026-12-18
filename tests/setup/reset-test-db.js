const mysql = require('mysql2/promise');
const bcrypt = require('bcrypt');

module.exports = async function setup() {
  if (process.env.DB_NAME !== 'campus_system_test') {
    throw new Error(
      `Refusing to reset ${process.env.DB_NAME} — tests must use campus_system_test`
    );
  }

  const conn = await mysql.createConnection({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    multipleStatements: true,
  });

  // Clear existing rows in child-to-parent order
  await conn.query('SET FOREIGN_KEY_CHECKS = 0');
  await conn.query('TRUNCATE TABLE claims');
  await conn.query('TRUNCATE TABLE items');
  await conn.query('TRUNCATE TABLE users');
  await conn.query('SET FOREIGN_KEY_CHECKS = 1');

  const hash = await bcrypt.hash('test-password', 10);

  await conn.query(
    `INSERT INTO users (id, name, email, password, role) VALUES
      (1, 'Ana Reyes',        's1@my.cspc.edu.ph',  ?, 'user'),
      (2, 'Marco Villanueva', 's2@my.cspc.edu.ph',  ?, 'user'),
      (3, 'Liza Bautista',    'admin@cspc.edu.ph',  ?, 'admin')`,
    [hash, hash, hash]
  );

  // Item 7 is owned by user 1 (Pending) for cross-account & ownership tests
  await conn.query(
    `INSERT INTO items
      (id, user_id, item_name, description, category, location, date_lost_or_found, report_type, status)
     VALUES
      (7, 1, 'Black Hydroflask', 'Left at the library', 'Accessories', 'Main Library', '2026-12-18', 'Lost', 'Pending'),
      (12, 2, 'Blue Umbrella', 'Found near gate 1', 'Accessories', 'Gate 1', '2026-12-18', 'Found', 'Approved')`
  );

  await conn.end();
};