import { NextRequest, NextResponse } from 'next/server';
import { testConnection, getUsers } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    // Test the database connection
    const connectionTest = await testConnection();
    
    if (!connectionTest.success) {
      return NextResponse.json(
        { error: 'Database connection failed', details: connectionTest.error },
        { status: 500 }
      );
    }

    // Try to fetch users
    const users = await getUsers(5);
    
    return NextResponse.json({
      message: 'Database connection successful!',
      serverTime: connectionTest.data,
      users: users,
      timestamp: new Date().toISOString()
    });
    
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { error: 'Internal server error', details: error },
      { status: 500 }
    );
  }
}
