import { KICKS_API_KEY } from '$env/static/private';
import { StockXProvider } from '$lib/infrastructure/marketplaces/stockx-provider/stockx-provider';
import { MarketplaceSearchService } from '$lib/infrastructure/marketplaces/MarketplaceSearchService';

export function createMarketplaceService(): MarketplaceSearchService {
	const stockxProvider = new StockXProvider(KICKS_API_KEY);

	return new MarketplaceSearchService(stockxProvider);
}
