import z from 'zod/v4';
import { shoeSizes } from '$lib/constants/shoeSizes';

export const onboardingFormSchema = z
	.object({
		gender: z.enum(['men', 'women', 'unisex'], 'Please select a sizing category.'),
		shoeSize: z.string().min(1, 'Please select your shoe size.')
	})
	.superRefine((data, ctx) => {
		if (!data.shoeSize) return;

		const validSize = shoeSizes.some((size) => {
			if (data.gender === 'women') {
				return size.female === data.shoeSize;
			}

			return size.male === data.shoeSize;
		});

		if (!validSize) {
			ctx.addIssue({
				code: 'custom',
				path: ['shoeSize'],
				message: `Invalid shoe size for ${data.gender} sizing.`
			});
		}
	});

export type OnboardingFormSchema = z.infer<typeof onboardingFormSchema>;
