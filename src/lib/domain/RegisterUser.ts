export class RegisterUserProps {
	constructor(
		public fullName: string,
		public readonly email: string,
		readonly password: string
	) {}
}
