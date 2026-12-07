import type { UserProfile, UserProfileProps } from '$lib/domain/UserProfile';
import type { SupabaseClient } from '@supabase/supabase-js';

const ERROR_CODE_ALREADY_EXISTS = '23505';

export type ProfileSaveResults =
	| {
			ok: true;
			profile: UserProfile;
	  }
	| {
			ok: false;
			reason: 'PROFILE_ALREADY_EXISTS' | 'PROFILE_ERROR';
			message: string;
	  };

export type ProfileExistsResults =
	| {
			ok: true;
			exists: boolean;
	  }
	| {
			ok: false;
			reason: 'PROFILE_ERROR';
			message: string;
	  };

export type ProfileSearchResults =
	| {
			ok: true;
			profile: UserProfile;
	  }
	| {
			ok: false;
			reason: 'PROFILE_NOT_FOUND' | 'PROFILE_ERROR';
			message: string;
	  };

export class ProfileRepository {
	constructor(private supabase: SupabaseClient) {}

	async exists(userId: string): Promise<ProfileExistsResults> {
		try {
			const { data, error } = await this.supabase
				.from('profiles')
				.select('id')
				.eq('id', userId)
				.maybeSingle();

			if (error) {
				return {
					ok: false,
					reason: 'PROFILE_ERROR',
					message: 'Unable to check user profile.'
				};
			}

			return {
				ok: true,
				exists: data !== null
			};
		} catch (err) {
			console.error('Profile existence error: ', err);

			return {
				ok: false,
				reason: 'PROFILE_ERROR',
				message: 'An unexpected error occurred.'
			};
		}
	}

	async findProfileById(userId: string): Promise<ProfileSearchResults> {
		try {
			const { data, error } = await this.supabase
				.from('profiles')
				.select('*')
				.eq('id', userId)
				.single();

			if (error) {
				return {
					ok: false,
					reason: 'PROFILE_NOT_FOUND',
					message: 'Profile not found.'
				};
			}

			const userProfile = {
				id: data.id,
				gender: data.gender,
				shoeSize: data.shoe_size
			};

			return {
				ok: true,
				profile: userProfile
			};
		} catch (error) {
			console.error('Error retrieving user profile', error);

			return {
				ok: false,
				reason: 'PROFILE_ERROR',
				message: 'An unexpected error occurred.'
			};
		}
	}

	async save(userId: string, profile: UserProfileProps): Promise<ProfileSaveResults> {
		try {
			const { data, error } = await this.supabase
				.from('profiles')
				.insert({
					id: userId,
					gender: profile.gender,
					shoe_size: profile.shoeSize
				})
				.select()
				.single();

			if (error) {
				if (error.code === ERROR_CODE_ALREADY_EXISTS) {
					return {
						ok: false,
						reason: 'PROFILE_ALREADY_EXISTS',
						message: 'A profile already exists for this user.'
					};
				}
				console.error('Error in Profile Repository: ', error);

				return {
					ok: false,
					reason: 'PROFILE_ERROR',
					message: 'Unable to save user profile.'
				};
			}

			const savedProfile = {
				id: userId,
				gender: data.gender,
				shoeSize: data.shoe_size
			};

			return {
				ok: true,
				profile: savedProfile
			};
		} catch (err) {
			console.error('Unexpected profile repository error: ', err);

			return {
				ok: false,
				reason: 'PROFILE_ERROR',
				message: 'An unexpected error occurred.'
			};
		}
	}
}
