import type { SneakerSearchProps, SneakerSearchProvider } from '../SearchProvider';

export class StockXProvider implements SneakerSearchProvider {
	private apiKey: string;
	private baseUrl = 'https://api.kicks.dev/v3/stockx';

	constructor(apiKey: string) {
		this.apiKey = apiKey;
	}

	async search(props: SneakerSearchProps): Promise<[]> {
		const params = new URLSearchParams({
			query: props.query.trim(),
			currency: 'USD',
			'display[prices]': 'true',
			'display[variants]': 'true',
			filters: `product_type = "sneakers" AND gender = ${props.gender}`,
			limit: props.limit.toString(),
			page: props.page.toString()
		});

		const result = await fetch(`${this.baseUrl}/products?${params.toString()}`, {
			headers: { Authorization: `${this.apiKey}` }
		});

		const stockXData = await result.json();
		if (!result.ok) {
			console.error('StockX search error: ', stockXData);

			return [];
		}

		return stockXData.data ?? [];
	}
}
