import type { UserProfileProps } from '$lib/domain/UserProfile';
import type { ProfileRepository } from '$lib/repository/ProfileRepository';

export class ProfileService {
	constructor(private profileRepository: ProfileRepository) {}

	async hasProfile(userId: string) {
		const result = await this.profileRepository.exists(userId);
		if (!result.ok) {
			throw new Error(result.message);
		}

		return result.exists;
	}

	async saveProfile(userId: string, profile: UserProfileProps) {
		try {
			const savedProfile = await this.profileRepository.save(userId, profile);

			return {
				ok: true as const,
				profile: savedProfile
			};
		} catch (error) {
			console.error('ProfileService error:', error);

			return {
				ok: false as const,
				reason: 'PROFILE_ERROR' as const,
				message: 'Unable to create your profile.'
			};
		}
	}

	async getProfileById(userId: string) {
		try {
			const userProfile = await this.profileRepository.findProfileById(userId);

			return {
				ok: true as const,
				profile: userProfile
			};
		} catch (error) {
			console.error('ProfileService get profile error: ', error);

			return {
				ok: false as const,
				reason: 'PROFILE_ERROR' as const,
				message: 'Unable to retrieve profile.'
			};
		}
	}
}
