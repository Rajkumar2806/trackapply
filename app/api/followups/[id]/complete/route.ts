import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';
import { requireAuth } from '@/lib/middleware';

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const userId = requireAuth(request);
    const followUpId = parseInt(params.id);

    // Verify ownership through application
    const checkStmt = db.prepare(`
      SELECT f.id FROM follow_ups f
      JOIN applications a ON f.application_id = a.id
      WHERE f.id = ? AND a.user_id = ?
    `);
    const followUp = checkStmt.get(followUpId, userId);

    if (!followUp) {
      return NextResponse.json(
        { error: 'Follow-up not found' },
        { status: 404 }
      );
    }

    const updateStmt = db.prepare(`
      UPDATE follow_ups
      SET completed_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `);
    updateStmt.run(followUpId);

    return NextResponse.json({ message: 'Follow-up marked as completed' });
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    console.error('Complete follow-up error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
