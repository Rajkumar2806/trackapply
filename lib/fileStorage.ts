import fs from 'fs';
import path from 'path';
import crypto from 'crypto';

const dataDir = path.join(process.cwd(), 'data');

export function ensureUserDirectory(userId: number): string {
  const userDir = path.join(dataDir, 'users', userId.toString());
  if (!fs.existsSync(userDir)) {
    fs.mkdirSync(userDir, { recursive: true });
  }
  return userDir;
}

export function saveResume(userId: number, file: Buffer, originalFilename: string): { filePath: string; hash: string } {
  const userDir = ensureUserDirectory(userId);
  const resumesDir = path.join(userDir, 'resumes');
  if (!fs.existsSync(resumesDir)) {
    fs.mkdirSync(resumesDir, { recursive: true });
  }

  const hash = crypto.createHash('md5').update(file).digest('hex');
  const timestamp = Date.now();
  const ext = path.extname(originalFilename);
  const filename = `${timestamp}_${originalFilename}`;
  const filePath = path.join(resumesDir, filename);

  fs.writeFileSync(filePath, file);

  return { filePath, hash };
}

export function lockResumeForApplication(
  userId: number,
  applicationId: number,
  resumeFilePath: string
): string {
  const userDir = ensureUserDirectory(userId);
  const appDir = path.join(userDir, 'applications', applicationId.toString());
  if (!fs.existsSync(appDir)) {
    fs.mkdirSync(appDir, { recursive: true });
  }

  const lockedPath = path.join(appDir, 'resume_locked.pdf');
  fs.copyFileSync(resumeFilePath, lockedPath);

  return lockedPath;
}

export function getResumeFile(filePath: string): Buffer | null {
  if (!fs.existsSync(filePath)) {
    return null;
  }
  return fs.readFileSync(filePath);
}

export function deleteResumeFile(filePath: string): void {
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
  }
}
