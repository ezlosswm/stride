export class UserProfileProps {
	constructor(
		public gender: string,
		public shoeSize: number
	) {}
}
export class UserProfile extends UserProfileProps {
	constructor(
		public readonly id: string,
		gender: string,
		shoeSize: number
	) {
		super(gender, shoeSize);
	}
}
