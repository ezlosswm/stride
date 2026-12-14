import { createProfileService } from '$lib/server/profile';
import { fail, redirect, type Actions } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { INTERNAL_ERROR, SEE_OTHER } from '$lib/constants/httpErrors';
import { SessionManager } from '$lib/services/SessionManager';
import { superValidate } from 'sveltekit-superforms';
import { zod4 } from 'sveltekit-superforms/adapters';
import { searchFormSchema } from '$lib/schemas/search';
import { createMarketplaceService } from '$lib/server/marketplace';

export const load: PageServerLoad = async ({ parent, locals }) => {
	const { user } = await parent();

	const profileService = createProfileService(locals.supabase);

	const userProfile = await profileService.getProfileById(user.id);
	if (!userProfile.ok) {
		redirect(SEE_OTHER, '/onboarding');
	}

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

		const sessionManager = new SessionManager(event.locals.supabase);
		const user = await sessionManager.getCurrentUser();
		if (!user) {
			redirect(SEE_OTHER, '/login');
		}

		const profileService = createProfileService(event.locals.supabase);
		const hasProfile = await profileService.hasProfile(user.id);
		if (!hasProfile) {
			redirect(SEE_OTHER, '/onboarding');
		}

		const profileResult = await profileService.getProfileById(user.id);
		if (!profileResult.ok) {
			return fail(INTERNAL_ERROR, {
				form,
				message: profileResult.message
			});
		}

		const { query } = form.data;

		const profile = profileResult.profile;

		const marketplaceSearchService = createMarketplaceService();

		const results = await marketplaceSearchService.search({
			query: query,
			shoeSize: profile.shoeSize.toString(),
			gender: profile.gender,
			limit: 10,
			page: 1
		});

		return {
			form: await superValidate(zod4(searchFormSchema)),
			products: results
		};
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
