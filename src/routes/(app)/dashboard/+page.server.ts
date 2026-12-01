import { UserProfile } from '$lib/domain/UserProfile';
import { createProfileService } from '$lib/server/profile';
import { fail, redirect, type Actions } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { INTERNAL_ERROR, SEE_OTHER } from '$lib/constants/httpErrors';
import { SessionManager } from '$lib/services/SessionManager';

export const load: PageServerLoad = async ({ parent, locals }) => {
	const { user } = await parent();

	const profileService = createProfileService(locals.supabase);

	const userProfile = await profileService.getProfileById(user.id);
	if (!userProfile.ok) {
		redirect(SEE_OTHER, '/onboarding');
	}

	// console.log('User profile: ', userProfile);

	// return {
	// 	sampleProfile: { ...userProfile.profile }
	// };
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
