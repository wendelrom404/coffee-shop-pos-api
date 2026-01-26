import { z } from 'zod';
/**
 * Standard CUID2 validator for Prisma-style IDs.
 * Enforces CUID2 format and the standard 24-character length.
 */
export const cuid2Schema = z.cuid2().length(25);
