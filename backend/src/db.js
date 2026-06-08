import dotenv from "dotenv";
import pg from "pg";

dotenv.config();

const { Pool } = pg;

const pool = new Pool({
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT) || 5432,
  user: process.env.DB_USER || "postgres",
  password: String(process.env.DB_PASSWORD || "@sh31244"),
  database: process.env.DB_NAME || "foodapp",
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

export const initDB = async () => {
  let client;
  try {
    client = await pool.connect();

    await client.query(`
      CREATE TABLE IF NOT EXISTS fooditems (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        description TEXT,
        price DECIMAL(10,2) NOT NULL,
        category VARCHAR(100),
        calories INT,
        image_url VARCHAR(500),
        available BOOLEAN DEFAULT TRUE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    console.log("✅ Database initialized");
  } catch (error) {
    console.error("❌ Database init error:", error);
  } finally {
    if (client) client.release();
  }
};

try {
  const client = await pool.connect();
  console.log("✅ PostgreSQL Connected");
  client.release();
} catch (error) {
  console.error("❌ PostgreSQL Connection Error:", error);
}

export default pool;
