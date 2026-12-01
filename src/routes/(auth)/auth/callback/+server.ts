import { SEE_OTHER } from '$lib/constants/httpErrors.js';
import { redirect } from '@sveltejs/kit';

export const GET = async (event) => {
	const {
		url,
		locals: { supabase }
	} = event;
	const code = url.searchParams.get('code') as string;
	const next = url.searchParams.get('next') ?? '/';

	if (code) {
		const { error } = await supabase.auth.exchangeCodeForSession(code);
		if (error) {
			console.error(error);
			throw redirect(SEE_OTHER, '/auth/auth-code-error');
		}
	}

	const search = new URLSearchParams(url.search);
	search.delete('code');
	search.delete('next');

	throw redirect(SEE_OTHER, `/${next.slice(1)}?${search.toString()}`);
};
