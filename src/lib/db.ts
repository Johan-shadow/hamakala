import type { Prisma } from '@prisma/client';
import { prisma } from '@/lib/prisma';

function isRetryable(error: unknown): boolean {
  return (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    (error as { code?: string }).code === 'P2034'
  );
}

export async function withSerializableTransaction<T>(
  handler: (tx: Prisma.TransactionClient) => Promise<T>,
  retries = 3
): Promise<T> {
  let lastError: unknown;

  for (let attempt = 0; attempt < retries; attempt += 1) {
    try {
      return await prisma.$transaction(handler, {
        isolationLevel: 'Serializable',
        maxWait: 5_000,
        timeout: 15_000,
      });
    } catch (error) {
      lastError = error;
      if (!isRetryable(error)) throw error;
    }
  }

  throw lastError;
}
