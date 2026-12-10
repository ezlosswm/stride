import type { SupabaseClient } from '@supabase/supabase-js';
import { ProfileRepository } from '$lib/infrastructure/repository/ProfileRepository';
import { ProfileService } from '$lib/services/ProfileService';

export function createProfileService(supabase: SupabaseClient) {
	const profileRepository = new ProfileRepository(supabase);
	return new ProfileService(profileRepository);
}
