import { NextRequest } from 'next/server';
import { getUserById } from './auth';

export function getUserId(request: NextRequest): number | null {
  const userId = request.cookies.get('userId')?.value;
  if (!userId) {
    return null;
  }
  const user = getUserById(parseInt(userId));
  return user ? user.id : null;
}

export function requireAuth(request: NextRequest): number {
  const userId = getUserId(request);
  if (!userId) {
    throw new Error('Unauthorized');
  }
  return userId;
}
