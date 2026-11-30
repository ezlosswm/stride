import { superValidate } from 'sveltekit-superforms';
import type { PageServerLoad } from './$types';
import { zod4 } from 'sveltekit-superforms/adapters';
import { loginFormSchema } from '$lib/schemas/login';

export const load: PageServerLoad = async () => {
	return {
		form: await superValidate(zod4(loginFormSchema))
	};
};

// export const actions: Actions = {
// 	default: async (event) => {
// 		const form = await superValidate(event, zod4(regitrationFormSchema));

// 		if (!form.valid) {
// 			return fail(INTERNAL_ERROR, { form });
// 		}

// 		const { firstName, lastName, email, password } = form.data;

// 		const authService = createAuthService(event.locals.supabase);

// 		let result;

// 		try {
// 			result = await authService.register({
// 				firstName,
// 				lastName,
// 				email,
// 				password
// 			});
// 		} catch (error) {
// 			console.error('Unexpected registration error:', error);

// 			return message(form, 'Something went wrong during registration.', {
// 				status: INTERNAL_ERROR
// 			});
// 		}

// 		if (!result.ok) {
// 			console.error('Registration failed:', result.reason);

// 			const status =
// 				result.reason === 'USER_ALREADY_EXISTS'
// 					? BAD_FORMAT
// 					: result.reason === 'RATE_LIMITED'
// 						? TOO_MANY_REQUESTS
// 						: result.reason === 'WEAK_PASSWORD'
// 							? BAD_REQUEST
// 							: INTERNAL_ERROR;

// 			return message(form, result.message, { status });
// 		}

// 		redirect(SEE_OTHER, '/onboarding');
// 	}
// };
