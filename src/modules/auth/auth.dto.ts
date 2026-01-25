import * as z from 'zod';

export const LoginDto = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

export const RegisterDto = z.object({
  email: z.email(),
  password: z.string().min(8),
  confirmPassword: z.string().min(8),
  firstName: z.string().min(1),
  lastName: z.string().min(1),
});

export type LoginDtoType = z.infer<typeof LoginDto>;
export type RegisterDtoType = z.infer<typeof RegisterDto>;
export type RegisterDataType = Omit<RegisterDtoType, 'confirmPassword'>; // Exclude confirmPassword for registration logic