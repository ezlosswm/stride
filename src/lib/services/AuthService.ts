import type { LoginUserProps } from '$lib/domain/LoginUser';
import { RegisterUserProps } from '$lib/domain/RegisterUser';
import { UserReposity } from '$lib/repository/UserRepository';
import { error } from '@sveltejs/kit';

export class AuthService {
	constructor(private userRepository: UserReposity) {}

	async register(registerUserProps: RegisterUserProps) {
		const result = await this.userRepository.save(registerUserProps);
		if (!result.ok) {
			return result;
		}

		return {
			ok: true as const,
			user: result.user
		};
	}

	async login(loginUserProps: LoginUserProps) {
		const result = await this.userRepository.signInWithPassword(loginUserProps);

		if (!result.ok) {
			return result;
		}

		if (!result.user) {
			return result;
		}

		return {
			ok: true as const,
			user: result.user
		};
	}
}
