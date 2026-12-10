export class Sneaker {
	constructor(
		readonly id: string,
		public brand: string,
		public name: string,
		public imageUrl: string,
		public price: number,
		public releaseDate: Date,
		public colorway: string,
		public gender: string,
		public sku: string,
		public isFavorite: boolean,
		readonly slug: string
	) {}
}

export interface Sneaker {}
