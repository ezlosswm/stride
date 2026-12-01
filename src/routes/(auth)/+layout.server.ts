import { SessionManager } from '$lib/services/SessionManager';
import { redirect } from '@sveltejs/kit';
import type { LayoutServerLoad } from '../$types';
import { SEE_OTHER } from '$lib/constants/httpErrors';

export const load: LayoutServerLoad = async ({ locals }) => {
	const sessionManager = new SessionManager(locals.supabase);

	const hasSession = await sessionManager.hasActiveSession();

	const user = await sessionManager.getCurrentUser();

	if (hasSession && user) {
		console.log('Already logged in');
		redirect(SEE_OTHER, '/dashboard');
	}
};
