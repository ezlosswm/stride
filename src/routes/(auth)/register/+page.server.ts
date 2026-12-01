import { fail, message, superValidate } from 'sveltekit-superforms';
import type { PageServerLoad } from './$types';
import { regitrationFormSchema } from '$lib/schemas/registration';
import { zod4 } from 'sveltekit-superforms/adapters';
import { redirect, type Actions } from '@sveltejs/kit';
import { createAuthService } from '$lib/server/auth';
import {
	BAD_FORMAT,
	BAD_REQUEST,
	INTERNAL_ERROR,
	SEE_OTHER,
	TOO_MANY_REQUESTS
} from '$lib/constants/httpErrors';

export const load: PageServerLoad = async () => {
	return {
		form: await superValidate(zod4(regitrationFormSchema))
	};
};

export const actions: Actions = {
	registerWithPassword: async (event) => {
		const form = await superValidate(event, zod4(regitrationFormSchema));

		if (!form.valid) {
			return fail(INTERNAL_ERROR, { form });
		}

		const { firstName, lastName, email, password } = form.data;

		const authService = createAuthService(event.locals.supabase);

		let result;

		try {
			result = await authService.register({
				firstName,
				lastName,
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
				result.reason === 'USER_ALREADY_EXISTS'
					? BAD_FORMAT
					: result.reason === 'RATE_LIMITED'
						? TOO_MANY_REQUESTS
						: result.reason === 'WEAK_PASSWORD'
							? BAD_REQUEST
							: INTERNAL_ERROR;

			return message(form, result.message, { status });
		}

		redirect(SEE_OTHER, '/onboarding');
	},
	loginWithGoogle: async (event) => {
		const authService = createAuthService(event.locals.supabase);

		let result;
		try {
			result = await authService.signInWithOAuth(
				`${event.url.origin}/auth/callback?next=/dashboard`
			);
		} catch (err) {
			console.error('Unexpected error with Google OAuth');

			return fail(INTERNAL_ERROR, { message: 'Unable to sign in with Google.' });
		}

		if (!result.ok) {
			console.error('Signing in with Google failed: ', result.message);

			return fail(INTERNAL_ERROR, {
				message: 'Unable to sign in with Google.'
			});
		}

		redirect(SEE_OTHER, result.url);
	}
};
