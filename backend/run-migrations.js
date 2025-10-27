import { AppDataSource } from './config/data-source.js';

async function run() {
  try {
    await AppDataSource.initialize();
    console.log('DataSource initialized, running migrations...');
    const res = await AppDataSource.runMigrations();
    console.log('Migrations complete:', res.map(r => r.name));
    await AppDataSource.destroy();
    process.exit(0);
  } catch (err) {
    console.error('Migration error:', err);
    process.exit(1);
  }
}

run();
