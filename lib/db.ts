import { Pool, PoolClient, QueryResult } from 'pg';

// Database configuration
const dbConfig = {
  connectionString: process.env.DATABASE_URL || 'postgresql://neondb_owner:npg_b5nc0StoYKpf@ep-sweet-hill-adg7upps-pooler.c-2.us-east-1.aws.neon.tech/neondb?sslmode=require',
  ssl: {
    rejectUnauthorized: false, // Required for Neon
  },
};

// Create a single pool for the whole application
const pool = new Pool(dbConfig);

// Test database connection
export async function testConnection() {
  try {
    const client = await pool.connect();
    const res = await client.query('SELECT NOW()');
    client.release();
    console.log('✅ Connected to database. Server time:', res.rows[0].now);
    return { success: true, data: res.rows[0] };
  } catch (error) {
    const dbError = error as Error & { code?: string };
    console.error('❌ Database connection error:', dbError.message, dbError.code);
    return { success: false, error: dbError };
  }
}

// Generic query function
export async function query<T extends Record<string, any> = any>(
  text: string,
  params?: any[]
): Promise<QueryResult<T>> {
  const client = await pool.connect();
  try {
    const result = await client.query<T>(text, params);
    return result;
  } finally {
    client.release();
  }
}

// Get database client for transactions
export async function getClient(): Promise<PoolClient> {
  const client = await pool.connect();
  return client;
}

// Initialize database connection
testConnection().catch(console.error);

export default {
  query,
  getClient,
  testConnection,
};
