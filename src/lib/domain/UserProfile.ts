export interface UserProfileProps {
	gender: string;
	shoeSize: number;
}
export interface UserProfile extends UserProfileProps {
	readonly id: string;
	gender: string;
	shoeSize: number;
}
