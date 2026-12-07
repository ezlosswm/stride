import z from 'zod/v4';
import { shoeSizes } from '$lib/constants/shoeSizes';

export const profileSchema = z
	.object({
		fullName: z.string().min(1, 'Full name is required.'),
		email: z.email('Invalid email address.'),
		gender: z.enum(['men', 'women', 'unisex'], 'Please select a sizing category.'),
		shoeSize: z.string().min(1, 'Please select your shoe size.')
	})
	.superRefine((data, ctx) => {
		// Don't produce a second error when the size is empty.
		if (!data.shoeSize) return;

		const validSizes = shoeSizes.some((size) => {
			if (data.gender === 'women') {
				return size.female === data.shoeSize;
			}

			return size.male === data.shoeSize;
		});

		if (!validSizes) {
			ctx.addIssue({
				code: 'custom',
				path: ['shoeSize'],
				message: `Invalid shoe size for ${data.gender} sizing.`
			});
		}
	});

export type ProfileSchema = z.infer<typeof profileSchema>;
