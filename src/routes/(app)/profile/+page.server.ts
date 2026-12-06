import { zod4 } from 'sveltekit-superforms/adapters';
import { fail, superValidate } from 'sveltekit-superforms';
import { profileSchema } from '$lib/schemas/profile';
import type { PageServerLoad } from './$types';
import { redirect, type Actions } from '@sveltejs/kit';
import { SessionManager } from '$lib/services/SessionManager';
import { INTERNAL_ERROR, SEE_OTHER } from '$lib/constants/httpErrors';

export const load: PageServerLoad = async () => {
	return {
		form: await superValidate(zod4(profileSchema))
	};
};

export const actions: Actions = {
	logout: async ({ locals }) => {
		const sessionManager = new SessionManager(locals.supabase);
		try {
			await sessionManager.terminateSession();
		} catch (error) {
			console.error('Logout failed:', error);

			return fail(INTERNAL_ERROR, {
				message: 'Unable to log out. Please try again.'
			});
		}

		redirect(SEE_OTHER, '/login');
	}
};
