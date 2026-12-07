import z from 'zod/v4';

export const loginFormSchema = z.object({
	email: z.email('Invalid email address.'),
	password: z.string().min(8, 'Password must be at least 8 characters.').max(50)
});

export type LoginFormSchema = z.infer<typeof loginFormSchema>;
