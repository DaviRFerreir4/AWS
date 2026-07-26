import { Client } from 'pg';

const config = {
  host: 'rocketseat-postgres.c9swg8cq011o.sa-east-1.rds.amazonaws.com',
  port: 5432,
  user: 'postgres',
  password: 'adminadmin',
  database: 'rocketseat',
  ssl: { rejectUnauthorized: false },
};

(async () => {
  const client = new Client(config);

  try {
    await client.connect();
    const { rows } = await client.query('SELECT now() AS connected_at');

    console.log('Conectado ao rds em', rows[0].connected_at);

    await client.query(`
      CREATE TABLE IF NOT EXISTS health_check(
        id SERIAL PRIMARY KEY,
        created_at TIMESTAMP DEFAULT now()
      );
    `);

    await client.query(`
      INSERT INTO health_check DEFAULT VALUES;
    `);

    const r = await client.query(`
      SELECT * FROM health_check ORDER BY id DESC LIMIT 1;
    `);

    console.log('Último registro no health check', r.rows[0]);
  } catch (error) {
    console.error('Erro:', error.message);
    process.exit(1);
  } finally {
    await client.end();
  }
})();
