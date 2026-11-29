import { redirect } from '@sveltejs/kit';
import type { LayoutServerLoad } from './$types';
import { createProfileService } from '$lib/server/profile';
import { SEE_OTHER } from '$lib/constants/httpErrors';

export const load: LayoutServerLoad = async ({ locals }) => {
	const {
		data: { user }
	} = await locals.supabase.auth.getUser();

	if (!user) {
		redirect(SEE_OTHER, '/login');
	}

	const profileService = createProfileService(locals.supabase);

	const hasProfile = await profileService.hasProfile(user.id);
	if (hasProfile) {
		redirect(SEE_OTHER, '/dashboard');
	}

	return { user };
};
