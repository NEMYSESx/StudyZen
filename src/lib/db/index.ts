import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';

export * from './schema';

declare global {
  var dbClient: ReturnType<typeof postgres> | undefined;
}

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL is not set in environment variables');
}

const connectionString = process.env.DATABASE_URL;

// Disable prefetch as it is not supported for "Transaction" pool mode
const client = global.dbClient || postgres(connectionString, { 
  prepare: false,
  ssl: 'require'
});

if (process.env.NODE_ENV !== 'production') {
  global.dbClient = client;
}

const db = drizzle(client, { schema });

export { db, client };
