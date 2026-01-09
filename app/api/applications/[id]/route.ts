import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';
import { requireAuth } from '@/lib/middleware';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const userId = requireAuth(request);
    const applicationId = parseInt(params.id);

    const stmt = db.prepare(`
      SELECT 
        a.*,
        ar.locked_file_path as resume_path,
        r.original_filename as resume_filename,
        r.id as resume_id
      FROM applications a
      LEFT JOIN application_resumes ar ON a.id = ar.application_id
      LEFT JOIN resumes r ON ar.resume_id = r.id
      WHERE a.id = ? AND a.user_id = ?
    `);
    const application = stmt.get(applicationId, userId);

    if (!application) {
      return NextResponse.json(
        { error: 'Application not found' },
        { status: 404 }
      );
    }

    // Get status history
    const historyStmt = db.prepare(`
      SELECT * FROM status_history
      WHERE application_id = ?
      ORDER BY changed_at DESC
    `);
    const history = historyStmt.all(applicationId);

    // Get follow-ups
    const followUpStmt = db.prepare(`
      SELECT id, scheduled_date, completed_at, notes FROM follow_ups
      WHERE application_id = ?
      ORDER BY scheduled_date DESC
    `);
    const followUps = followUpStmt.all(applicationId);

    return NextResponse.json({
      application: { ...application, history, followUps },
    });
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    console.error('Get application error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const userId = requireAuth(request);
    const applicationId = parseInt(params.id);
    const body = await request.json();

    // Verify ownership
    const checkStmt = db.prepare('SELECT id, status FROM applications WHERE id = ? AND user_id = ?');
    const app = checkStmt.get(applicationId, userId) as { id: number; status: string } | undefined;

    if (!app) {
      return NextResponse.json(
        { error: 'Application not found' },
        { status: 404 }
      );
    }

    // Only allow updating status and notes (immutable fields protection)
    const updates: string[] = [];
    const values: any[] = [];

    if (body.status !== undefined && body.status !== app.status) {
      updates.push('status = ?');
      values.push(body.status);

      // Log status change
      const historyStmt = db.prepare(`
        INSERT INTO status_history (application_id, old_status, new_status)
        VALUES (?, ?, ?)
      `);
      historyStmt.run(applicationId, app.status, body.status);
    }

    if (body.notes !== undefined) {
      updates.push('notes = ?');
      values.push(body.notes);
    }

    if (updates.length === 0) {
      return NextResponse.json({ message: 'No changes' });
    }

    updates.push('updated_at = CURRENT_TIMESTAMP');
    values.push(applicationId);

    const updateStmt = db.prepare(`
      UPDATE applications
      SET ${updates.join(', ')}
      WHERE id = ?
    `);
    updateStmt.run(...values);

    return NextResponse.json({ message: 'Application updated' });
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    console.error('Update application error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
