import type { LoginUserProps } from '$lib/domain/LoginUser';
import type { RegisterUserProps } from '$lib/domain/RegisterUser';
import type { SupabaseClient, User } from '@supabase/supabase-js';

export type RegisterResult =
	| {
			ok: true;
			user: User;
	  }
	| {
			ok: false;
			reason: 'USER_ALREADY_EXISTS' | 'WEAK_PASSWORD' | 'AUTH_ERROR' | 'RATE_LIMITED';
			message: string;
	  };

export type LoginResult =
	| {
			ok: true;
			user: User;
	  }
	| {
			ok: false;
			reason: 'USER_DOES_NOT_EXIST' | 'AUTH_ERROR' | 'INCORRECT_PASSWORD';
			message: string;
	  };

export class UserReposity {
	constructor(private supabase: SupabaseClient) {}

	async save(user: RegisterUserProps): Promise<RegisterResult> {
		try {
			const { data, error } = await this.supabase.auth.signUp({
				email: user.email,
				password: user.password,
				options: {
					data: {
						first_name: user.firstName,
						last_name: user.lastName
					}
				}
			});

			if (error) {
				console.error('Supabase Auth Error:', error);

				switch (error.code) {
					case 'email_exists':
					case 'user_already_exists':
						return {
							ok: false,
							reason: 'USER_ALREADY_EXISTS',
							message: 'An account with this email already exists.'
						};

					case 'weak_password':
						return {
							ok: false,
							reason: 'WEAK_PASSWORD',
							message: 'Your password does not meet the security requirements.'
						};

					case 'over_email_send_rate_limit':
						return {
							ok: false,
							reason: 'RATE_LIMITED',
							message:
								'Too many registration attempts. Please wait a few minutes before trying again.'
						};

					default:
						return {
							ok: false,
							reason: 'AUTH_ERROR',
							message: 'Something went wrong while creating your account. Please try again.'
						};
				}
			}
			// when email confirmation is enabled, an existing user returns with no identities
			// TODO: Add implementation for email confirmation

			if (!data.user) {
				return {
					ok: false,
					reason: 'AUTH_ERROR',
					message: 'Supabase did not return a registered user.'
				};
			}

			return {
				ok: true,
				user: data.user
			};
		} catch (err) {
			console.error('Supabase registration error: ', err);

			return {
				ok: false,
				reason: 'AUTH_ERROR',
				message: 'An unexpected error occurred.'
			};
		}
	}

	async signInWithPassword(loginUserProps: LoginUserProps): Promise<LoginResult> {
		try {
			const { data, error } = await this.supabase.auth.signInWithPassword({
				email: loginUserProps.email,
				password: loginUserProps.password
			});

			if (error) {
				console.error('Supabase Auth error: ', error);

				switch (error.code) {
					case 'incorrect_password':
						return {
							ok: false,
							reason: 'INCORRECT_PASSWORD',
							message: 'Email and/or password is invalid.'
						};
					default:
						return {
							ok: false,
							reason: 'AUTH_ERROR',
							message: 'Something went wrong while logging in. Please try again.'
						};
				}
			}

			return {
				ok: true,
				user: data.user
			};
		} catch (err) {
			console.error('Supabase login error: ', err);

			return {
				ok: false,
				reason: 'AUTH_ERROR',
				message: 'An unexpected error occurred.'
			};
		}
	}
}
