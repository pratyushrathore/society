import seedrandom from 'seedrandom';
export class RNG{
	seed_: string;
	rng_: seedrandom.PRNG;
	constructor(seed: string) {
		this.seed_ = seed;
		this.rng_ = seedrandom(seed);
	}
	
	random_integer(n: number) {
		return Math.floor(this.rng_() * n);
	}
	random_normal(mean = 0.5, stdDev = 0.15): number {
		let u = 0, v = 0;
		while (u === 0) u = this.rng_(); // avoid 0
		while (v === 0) v = this.rng_();
		const num = Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
		return Math.floor(Math.min(Math.max(mean + stdDev * num, 0), 1) * 100); // clamp to [0,1]
	}
};
