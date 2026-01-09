import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';
import { requireAuth } from '@/lib/middleware';

export async function GET(request: NextRequest) {
  try {
    const userId = requireAuth(request);
    const { searchParams } = new URL(request.url);
    const pending = searchParams.get('pending') === 'true';

    let query = `
      SELECT 
        f.*,
        a.company,
        a.role,
        a.status as application_status
      FROM follow_ups f
      JOIN applications a ON f.application_id = a.id
      WHERE a.user_id = ?
    `;

    if (pending) {
      query += ' AND f.completed_at IS NULL AND f.scheduled_date <= DATE("now")';
    }

    query += ' ORDER BY f.scheduled_date ASC';

    const stmt = db.prepare(query);
    const followUps = stmt.all(userId);

    return NextResponse.json({ followUps });
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    console.error('Get follow-ups error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const userId = requireAuth(request);
    const body = await request.json();
    const { application_id, scheduled_date, notes } = body;

    if (!application_id || !scheduled_date) {
      return NextResponse.json(
        { error: 'Application ID and scheduled date are required' },
        { status: 400 }
      );
    }

    // Verify ownership
    const checkStmt = db.prepare('SELECT id FROM applications WHERE id = ? AND user_id = ?');
    const app = checkStmt.get(application_id, userId);
    if (!app) {
      return NextResponse.json(
        { error: 'Application not found' },
        { status: 404 }
      );
    }

    const stmt = db.prepare(`
      INSERT INTO follow_ups (application_id, scheduled_date, notes)
      VALUES (?, ?, ?)
    `);
    const result = stmt.run(application_id, scheduled_date, notes || null);

    return NextResponse.json(
      { message: 'Follow-up scheduled', id: result.lastInsertRowid },
      { status: 201 }
    );
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    console.error('Create follow-up error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
