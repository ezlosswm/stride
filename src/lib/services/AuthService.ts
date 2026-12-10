import type { LoginUserProps } from '$lib/domain/LoginUser';
import { RegisterUserProps } from '$lib/domain/RegisterUser';
import type { IOAuthProvider } from '$lib/providers/OAuthProvider';
import { UserReposity } from '$lib/infrastructure/repository/UserRepository';

type OAuthProvider = 'google';
export class AuthService {
	constructor(
		private userRepository: UserReposity,
		private oauthProvider: IOAuthProvider
	) {}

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

	async signInWithPassword(loginUserProps: LoginUserProps) {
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

	async signInWithOAuth(redirectTo: string) {
		return this.oauthProvider.signIn(redirectTo);
	}
}
