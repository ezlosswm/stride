interface GenderCategory {
	value: string;
	label: string;
	description: string;
}

export const genderCategories: GenderCategory[] = [
	{
		value: 'men',
		label: "Men's",
		description: "Standard US Men's scale"
	},
	{
		value: 'women',
		label: "Women's",
		description: "Standard US Women's scale"
	},
	{
		value: 'unisex',
		label: 'Unisex',
		description: "Show Men's & Women's eq."
	}
] as const;
