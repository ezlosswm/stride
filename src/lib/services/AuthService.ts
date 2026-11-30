import { RegisterUserProps } from '$lib/domain/RegisterUser';
import { UserReposity } from '$lib/repository/UserRepository';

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

	async login() {}
}
