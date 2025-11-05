import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

// Criando pool de conexões
export const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 30,
  queueLimit: 0,
});

// Testando a conexão
(async () => {
  try {
    const connection = await pool.getConnection();
    console.log('Conexão com o banco de dados bem-sucedida');
    connection.release();
  } catch (err) {
    console.error('Erro ao conectar ao banco de dados:', err);
    process.exit(1);
  }
})();
