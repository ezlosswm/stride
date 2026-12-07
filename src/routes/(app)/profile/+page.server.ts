import { zod4 } from 'sveltekit-superforms/adapters';
import { fail, superValidate } from 'sveltekit-superforms';
import { profileSchema } from '$lib/schemas/profile';
import type { PageServerLoad } from './$types';
import { redirect, type Actions } from '@sveltejs/kit';
import { SessionManager } from '$lib/services/SessionManager';
import { BAD_REQUEST, INTERNAL_ERROR, SEE_OTHER } from '$lib/constants/httpErrors';
import { createProfileService } from '$lib/server/profile';

export const load: PageServerLoad = async ({ parent, locals }) => {
	const { user } = await parent();
	if (!user) {
		redirect(SEE_OTHER, '/login');
	}

	const profileService = createProfileService(locals.supabase);

	const hasProfile = await profileService.hasProfile(user.id);
	if (!hasProfile) {
		redirect(SEE_OTHER, '/onboarding');
	}

	const profileResult = await profileService.getProfileById(user.id);
	if (!profileResult.ok) {
		console.error('Error retrieving profile:', profileResult.message);
		return fail(INTERNAL_ERROR, {
			message: 'Unable to retrieve your profile. Please try again later.'
		});
	}

	if (!profileResult.profile) {
		return fail(INTERNAL_ERROR, {
			message: 'Profile data is missing. Please try again later.'
		});
	}

	const profile = profileResult.profile;

	return {
		profile,
		form: await superValidate(zod4(profileSchema))
	};
};

export const actions: Actions = {
	save: async (event) => {
		const form = await superValidate(event, zod4(profileSchema));
		if (!form.valid) {
			return fail(BAD_REQUEST, {
				form
			});
		}

		const { fullName, email, gender, shoeSize } = form.data;

		console.log('Full name: ', fullName);
		console.log('Email: ', email);
		console.log('Gender: ', gender);
		console.log('Shoe size: ', shoeSize);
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
