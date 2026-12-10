import { json } from '@sveltejs/kit';

export async function GET({ url }) {
	const query = url.searchParams.get('q')?.trim();

	if (!query) {
		return json([]);
	}

	return json('empty');
}
