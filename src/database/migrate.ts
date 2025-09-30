import fs from 'fs';
import path from 'path';
import pool from '../config/database';

async function runMigration() {
  try {
    const migrationFiles = fs
      .readdirSync(path.join(__dirname, 'migrations'))
      .sort();

    for (const file of migrationFiles) {
      if (file.endsWith('.sql')) {
        const migration = fs.readFileSync(
          path.join(__dirname, 'migrations', file),
          'utf8'
        );
        await pool.query(migration);
        console.log(`✅ Migration ${file} completed successfully`);
      }
    }
  } catch (error) {
    console.error('❌ Migration failed:', error);
    process.exit(1);
  } finally {
    await pool.end();
  }
}
runMigration();
