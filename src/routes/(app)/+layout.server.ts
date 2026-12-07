import { SessionManager } from '$lib/services/SessionManager';
import { redirect } from '@sveltejs/kit';
import type { LayoutServerLoad } from '../$types';
import { SEE_OTHER } from '$lib/constants/httpErrors';

export const load: LayoutServerLoad = async ({ locals }) => {
	const sessionManager = new SessionManager(locals.supabase);

	const user = await sessionManager.getCurrentUser();
	if (!user) {
		redirect(SEE_OTHER, '/login');
	}

	console.log('User info:', user);

	return {
		user
	};
};
