import type { SneakerSearchProps, SneakerSearchProvider } from './SearchProvider';

export class MarketplaceSearchService {
	constructor(private stockxProvider: SneakerSearchProvider) {}

	async search(input: SneakerSearchProps) {
		console.log('In marketplace search service \n');

		return await this.stockxProvider.search(input);
	}
}
