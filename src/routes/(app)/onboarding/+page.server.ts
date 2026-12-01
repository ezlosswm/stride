import { onboardingFormSchema } from '$lib/schemas/onboarding';
import { fail, message, superValidate } from 'sveltekit-superforms';
import { zod4 } from 'sveltekit-superforms/adapters';
import { BAD_FORMAT, BAD_REQUEST, SEE_OTHER, INTERNAL_ERROR } from '$lib/constants/httpErrors';
import type { PageServerLoad } from './$types';
import { redirect, type Actions } from '@sveltejs/kit';
import { createProfileService } from '$lib/server/profile';
import { SessionManager } from '$lib/services/SessionManager';

export const load: PageServerLoad = async () => {
	return {
		form: await superValidate(zod4(onboardingFormSchema))
	};
};

export const actions: Actions = {
	default: async (event) => {
		const form = await superValidate(event, zod4(onboardingFormSchema));
		if (!form.valid) {
			return fail(BAD_REQUEST, {
				form
			});
		}

		const { sizeCategory, shoeSize } = form.data;
		let size = Number(shoeSize);
		if (Number.isNaN(size)) {
			return message(form, 'Invalid number provided.');
		}

		const sessionManager = new SessionManager(event.locals.supabase);
		const user = await sessionManager.getCurrentUser();
		if (!user) {
			redirect(SEE_OTHER, '/login');
		}

		const profileService = createProfileService(event.locals.supabase);

		let result;
		try {
			result = await profileService.saveProfile(user.id, {
				gender: sizeCategory,
				shoeSize: size
			});
		} catch (err) {
			console.error('Unexpected profile creation error: ', err);

			return message(form, 'Something went wrong while creating your profile. Please try again.', {
				status: INTERNAL_ERROR
			});
		}

		if (!result.ok) {
			const status = result.reason === 'PROFILE_ERROR' ? BAD_FORMAT : INTERNAL_ERROR;

			return message(form, result.message, { status });
		}

		redirect(303, '/dashboard');
	}
};
