export type Speaker = {
	name: string;
	title: string;
	specialty: string;
	restaurant: string;
	location: string;
	headshot: string;
	awards: string[];
	content: string;
	slug: string;
};

export type Talk = {
	title: string;
	speaker: string;
	duration: string;
	image: string;
	content: string;
	topics: string[];
	slug: string;
};
