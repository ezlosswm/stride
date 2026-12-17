export type SneakerSearchProps = {
	query: string;
	page: number;
	limit: number;
	shoeSize?: string;
	gender?: string;
};

export type ProviderSearchResults = {
	provider: string;
	providerProductId: string;
	name: string;
	brand?: string;
	slug?: string;
	sku?: string;
	colorway?: string;
	imageUrl?: string;
	url?: string;
	price?: number;
	currency?: string;
	updatedAt: string;
};

export interface SneakerSearchProvider {
	// When connected properly
	// search(input: SneakerSearchProps): Promise<ProviderSearchResults>;

	search(input: SneakerSearchProps): Promise<[]>;
}
