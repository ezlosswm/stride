export class User {
	constructor(
		public readonly email: string,
		public createdAt: string,
		protected isActive: boolean = true
	) {}
}
