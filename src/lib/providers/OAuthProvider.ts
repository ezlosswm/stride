import type { SupabaseClient } from '@supabase/supabase-js';

export interface IOAuthProvider {
	signIn(redirectTo: string): Promise<
		| {
				ok: true;
				url: string;
		  }
		| {
				ok: false;
				message: string;
		  }
	>;
}

export class GoogleOAuthProvider implements IOAuthProvider {
	constructor(private readonly supabase: SupabaseClient) {}

	async signIn(redirectTo: string) {
		const { data, error } = await this.supabase.auth.signInWithOAuth({
			provider: 'google',
			options: {
				queryParams: {
					access_type: 'offline',
					prompt: 'consent'
				},
				redirectTo
			}
		});

		if (error || !data.url) {
			return {
				ok: false as const,
				message: 'Unable to initiate Google authentication.'
			};
		}

		return {
			ok: true as const,
			url: data.url
		};
	}
}
