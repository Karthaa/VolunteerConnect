import { PrismaClient } from '../generated/prisma';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';
import path from 'path';
import fs from 'fs';

function getDbPath(): string {
  // Use DATABASE_URL env var if set (e.g. for Vercel with a cloud DB)
  if (process.env.DATABASE_URL) {
    return process.env.DATABASE_URL;
  }

  // Default: project-local DB file
  const localPath = path.join(process.cwd(), 'prisma', 'dev.db');

  // On Vercel (or any read-only FS), the Lambda's /var/task is read-only.
  // Copy the seed DB to /tmp so better-sqlite3 can write lock files.
  if (process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME) {
    const tmpPath = '/tmp/dev.db';
    if (!fs.existsSync(tmpPath) && fs.existsSync(localPath)) {
      try {
        fs.copyFileSync(localPath, tmpPath);
      } catch {
        // If copy fails, fall back to the local path (reads may still work)
        return `file:${localPath}`;
      }
    }
    return `file:${tmpPath}`;
  }

  return `file:${localPath}`;
}

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient };

function createPrismaClient() {
  const adapter = new PrismaBetterSqlite3({ url: getDbPath() });
  return new PrismaClient({ adapter } as ConstructorParameters<typeof PrismaClient>[0]);
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;

export default prisma;
