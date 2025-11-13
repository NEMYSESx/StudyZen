import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import * as bcrypt from 'bcryptjs';

// User type definition
interface User {
  id: string;
  email: string;
  name: string | null;
  hashed_password: string;
  email_verified: Date | null;
  image: string | null;
  created_at: Date;
  updated_at: Date;
}

export async function POST(request: Request) {
  try {
    const { email, password, name } = await request.json();

    // Validate input
    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      );
    }

    // Check if user already exists
    const { rows: existingUsers } = await query<User>(
      'SELECT * FROM users WHERE email = $1',
      [email]
    );

    if (existingUsers.length > 0) {
      return NextResponse.json(
        { error: 'User already exists' },
        { status: 400 }
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    const now = new Date();

    // Create user
    const { rows: newUsers } = await query<User>(
      `INSERT INTO users (email, name, hashed_password, email_verified, created_at, updated_at)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [email, name, hashedPassword, now, now, now]
    );
    const newUser = newUsers[0];

    return NextResponse.json(
      { user: { email: newUser.email, name: newUser.name } },
      { status: 201 }
    );
  } catch (error) {
    console.error('Signup error:', error);
    return NextResponse.json(
      { error: 'An error occurred during signup' },
      { status: 500 }
    );
  }
}
