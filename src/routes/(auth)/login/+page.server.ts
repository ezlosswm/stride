import { fail, message, superValidate } from 'sveltekit-superforms';
import type { PageServerLoad } from './$types';
import { zod4 } from 'sveltekit-superforms/adapters';
import { loginFormSchema } from '$lib/schemas/login';
import { redirect, type Actions } from '@sveltejs/kit';
import { BAD_FORMAT, BAD_REQUEST, INTERNAL_ERROR, SEE_OTHER } from '$lib/constants/httpErrors';
import { createAuthService } from '$lib/server/auth';

export const load: PageServerLoad = async () => {
	return {
		form: await superValidate(zod4(loginFormSchema))
	};
};

export const actions: Actions = {
	default: async (event) => {
		const form = await superValidate(event, zod4(loginFormSchema));

		if (!form.valid) {
			return fail(INTERNAL_ERROR, { form });
		}

		const { email, password } = form.data;

		const authService = createAuthService(event.locals.supabase);

		let result;
		try {
			result = await authService.login({
				email,
				password
			});
		} catch (error) {
			console.error('Unexpected registration error:', error);

			return message(form, 'Something went wrong during registration.', {
				status: INTERNAL_ERROR
			});
		}

		if (!result.ok) {
			console.error('Registration failed:', result.reason);

			const status =
				result.reason === 'AUTH_ERROR'
					? INTERNAL_ERROR
					: result.reason === 'USER_DOES_NOT_EXIST'
						? BAD_REQUEST
						: result.reason === 'INCORRECT_PASSWORD'
							? BAD_FORMAT
							: INTERNAL_ERROR;

			return message(form, result.message, { status });
		}

		redirect(SEE_OTHER, '/onboarding');
	}
};
