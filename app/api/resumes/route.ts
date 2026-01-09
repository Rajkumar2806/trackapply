import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';
import { requireAuth } from '@/lib/middleware';
import { saveResume } from '@/lib/fileStorage';

export async function GET(request: NextRequest) {
  try {
    const userId = requireAuth(request);

    const stmt = db.prepare(`
      SELECT id, original_filename, filename, uploaded_at, notes
      FROM resumes
      WHERE user_id = ?
      ORDER BY uploaded_at DESC
    `);
    const resumes = stmt.all(userId);

    return NextResponse.json({ resumes });
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    console.error('Get resumes error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const userId = requireAuth(request);
    const formData = await request.formData();
    const file = formData.get('file') as File;
    const notes = formData.get('notes') as string | null;

    if (!file) {
      return NextResponse.json(
        { error: 'File is required' },
        { status: 400 }
      );
    }

    // Validate file type
    const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: 'Only PDF and DOCX files are allowed' },
        { status: 400 }
      );
    }

    // Validate file size (10MB max)
    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json(
        { error: 'File size must be less than 10MB' },
        { status: 400 }
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const { filePath, hash } = saveResume(userId, buffer, file.name);

    // Check for duplicates
    const duplicateStmt = db.prepare('SELECT id FROM resumes WHERE user_id = ? AND file_hash = ?');
    const duplicate = duplicateStmt.get(userId, hash);
    if (duplicate) {
      return NextResponse.json(
        { error: 'This resume file already exists in your library' },
        { status: 400 }
      );
    }

    // Save to database
    const stmt = db.prepare(`
      INSERT INTO resumes (user_id, filename, original_filename, file_path, file_hash, notes)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    const result = stmt.run(
      userId,
      file.name,
      file.name,
      filePath,
      hash,
      notes || null
    );

    return NextResponse.json(
      {
        message: 'Resume uploaded successfully',
        resume: {
          id: result.lastInsertRowid,
          original_filename: file.name,
        },
      },
      { status: 201 }
    );
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    console.error('Upload resume error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
