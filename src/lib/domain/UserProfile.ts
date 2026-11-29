export class UserProfileProps {
	constructor(
		public gender: string,
		public shoeSize: string
	) {}
}
export class UserProfile extends UserProfileProps {
	constructor(
		public readonly id: string,
		gender: string,
		shoeSize: string
	) {
		super(gender, shoeSize);
	}
}
