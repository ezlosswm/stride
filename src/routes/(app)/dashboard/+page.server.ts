import { createProfileService } from '$lib/server/profile';
import { fail, redirect, type Actions } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { INTERNAL_ERROR, SEE_OTHER } from '$lib/constants/httpErrors';
import { SessionManager } from '$lib/services/SessionManager';
import { superValidate } from 'sveltekit-superforms';
import { zod4 } from 'sveltekit-superforms/adapters';
import { searchFormSchema } from '$lib/schemas/search';

export const load: PageServerLoad = async ({ parent, locals }) => {
	const { user } = await parent();

	const profileService = createProfileService(locals.supabase);

	const userProfile = await profileService.getProfileById(user.id);
	if (!userProfile.ok) {
		redirect(SEE_OTHER, '/onboarding');
	}

	console.log('User profile: ', userProfile.profile);

	return {
		userProfile: { ...userProfile.profile },
		form: await superValidate(zod4(searchFormSchema))
	};
};

export const actions: Actions = {
	search: async (event) => {
		const form = await superValidate(event, zod4(searchFormSchema));

		if (!form.valid) {
			return fail(INTERNAL_ERROR, { form });
		}

		const { query } = form.data;

		console.log('Query: ', query);
	},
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
