import type { Session, SupabaseClient, User } from '@supabase/supabase-js';

export interface ISessionManager {
	hasActiveSession(): Promise<boolean>;
	getSession(): Promise<Session | null>;
	getCurrentUser(): Promise<User | null>;
	terminateSession(): Promise<void>;
}
export class SessionManager implements ISessionManager {
	constructor(private readonly supabase: SupabaseClient) {}

	async hasActiveSession(): Promise<boolean> {
		try {
			const { data, error } = await this.supabase.auth.getClaims();

			if (error || !data?.claims) {
				return false;
			}

			return true;
		} catch (error) {
			console.error('Session verification failed: ', error);
			return false;
		}
	}

	async getSession(): Promise<Session | null> {
		const { data, error } = await this.supabase.auth.getSession();
		if (error) {
			throw error;
		}

		return data.session;
	}

	async getCurrentUser(): Promise<User | null> {
		const { data, error } = await this.supabase.auth.getUser();
		if (error) {
			return null;
		}

		return data.user;
	}

	async terminateSession(): Promise<void> {
		const { error } = await this.supabase.auth.signOut();
		if (error) {
			throw error;
		}
	}
}
