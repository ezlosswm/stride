import z from 'zod/v4';

export const searchFormSchema = z.object({
	query: z.string().min(1, 'Please type in your query.')
});

export type SearchFormSchema = z.infer<typeof searchFormSchema>;
