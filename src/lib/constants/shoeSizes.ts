interface ShoeSizePair {
	male: string;
	female: string;
	value: string;
}

export const shoeSizes: ShoeSizePair[] = [
	{ male: '7', female: '8.5', value: 'US M 7 / W 8.5' },
	{ male: '7.5', female: '9', value: 'US M 7.5 / W 9' },
	{ male: '8', female: '9.5', value: 'US M 8 / W 9.5' },
	{ male: '8.5', female: '10', value: 'US M 8.5 / W 10' },
	{ male: '9', female: '10.5', value: 'US M 9 / W 10.5' },
	{ male: '9.5', female: '11', value: 'US M 9.5 / W 11' },
	{ male: '10', female: '11.5', value: 'US M 10 / W 11.5' },
	{ male: '10.5', female: '12', value: 'US M 10.5 / W 12' },
	{ male: '11', female: '12.5', value: 'US M 11 / W 12.5' },
	{ male: '11.5', female: '13', value: 'US M 11.5 / W 13' },
	{ male: '12', female: '13.5', value: 'US M 12 / W 13.5' },
	{ male: '13', female: '14.5', value: 'US M 13 / W 14.5' }
] as const;
