import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';
import { requireAuth } from '@/lib/middleware';
import { lockResumeForApplication } from '@/lib/fileStorage';

export async function GET(request: NextRequest) {
  try {
    const userId = requireAuth(request);
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const search = searchParams.get('search');
    const resumeId = searchParams.get('resume_id');

    let query = `
      SELECT 
        a.*,
        ar.locked_file_path as resume_path,
        r.original_filename as resume_filename,
        f.scheduled_date as follow_up_date,
        f.completed_at as follow_up_completed
      FROM applications a
      LEFT JOIN application_resumes ar ON a.id = ar.application_id
      LEFT JOIN resumes r ON ar.resume_id = r.id
      LEFT JOIN follow_ups f ON a.id = f.application_id AND f.completed_at IS NULL
      WHERE a.user_id = ?
    `;
    const params: any[] = [userId];

    if (status) {
      query += ' AND a.status = ?';
      params.push(status);
    }

    if (search) {
      query += ' AND (a.company LIKE ? OR a.role LIKE ? OR r.original_filename LIKE ?)';
      params.push(`%${search}%`, `%${search}%`, `%${search}%`);
    }

    if (resumeId) {
      query += ' AND ar.resume_id = ?';
      params.push(parseInt(resumeId));
    }

    query += ' ORDER BY a.application_date DESC, a.created_at DESC';

    const stmt = db.prepare(query);
    const applications = stmt.all(...params);

    return NextResponse.json({ applications });
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    console.error('Get applications error:', error);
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
    const {
      company,
      role,
      source,
      job_url,
      job_description,
      resume_id,
      follow_up_days = 7,
    } = body;

    if (!company || !role) {
      return NextResponse.json(
        { error: 'Company and role are required' },
        { status: 400 }
      );
    }

    // Create application
    const appStmt = db.prepare(`
      INSERT INTO applications 
      (user_id, company, role, source, job_url, application_date, status, job_description)
      VALUES (?, ?, ?, ?, ?, DATE('now'), 'Applied', ?)
    `);
    const appResult = appStmt.run(
      userId,
      company,
      role,
      source || null,
      job_url || null,
      job_description || null
    );
    const applicationId = appResult.lastInsertRowid as number;

    // Lock resume if provided
    if (resume_id) {
      const resumeStmt = db.prepare('SELECT file_path FROM resumes WHERE id = ? AND user_id = ?');
      const resume = resumeStmt.get(resume_id, userId) as { file_path: string } | undefined;

      if (resume) {
        const lockedPath = lockResumeForApplication(userId, applicationId, resume.file_path);
        const lockStmt = db.prepare(`
          INSERT INTO application_resumes (application_id, resume_id, locked_file_path)
          VALUES (?, ?, ?)
        `);
        lockStmt.run(applicationId, resume_id, lockedPath);
      }
    }

    // Create follow-up
    const followUpDate = new Date();
    followUpDate.setDate(followUpDate.getDate() + follow_up_days);
    const followUpStmt = db.prepare(`
      INSERT INTO follow_ups (application_id, scheduled_date)
      VALUES (?, ?)
    `);
    followUpStmt.run(applicationId, followUpDate.toISOString().split('T')[0]);

    // Log status change
    const statusStmt = db.prepare(`
      INSERT INTO status_history (application_id, old_status, new_status)
      VALUES (?, NULL, 'Applied')
    `);
    statusStmt.run(applicationId);

    return NextResponse.json(
      { message: 'Application created', applicationId },
      { status: 201 }
    );
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    console.error('Create application error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
