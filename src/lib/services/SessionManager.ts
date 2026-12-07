import type { User } from '$lib/domain/User';
import type { Session, SupabaseClient } from '@supabase/supabase-js';

// Need to replace the Supabase User type with user domain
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
		if (error || !data.user) {
			return null;
		}

		return {
			id: data.user.id,
			fullName: data.user.user_metadata.full_name || '',
			email: data.user.email || '',
			createdAt: data.user.created_at || '',
			isActive: true
		};
	}

	async terminateSession(): Promise<void> {
		const { error } = await this.supabase.auth.signOut();
		if (error) {
			throw error;
		}
	}
}
