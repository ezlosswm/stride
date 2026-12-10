import { AuthService } from '$lib/services/AuthService';
import { UserReposity } from '$lib/infrastructure/repository/UserRepository';
import type { SupabaseClient } from '@supabase/supabase-js';
import { GoogleOAuthProvider } from '$lib/providers/OAuthProvider';

export function createAuthService(supabase: SupabaseClient) {
	const userRepository = new UserReposity(supabase);
	const googleOAuthProvider = new GoogleOAuthProvider(supabase);

	return new AuthService(userRepository, googleOAuthProvider);
}
