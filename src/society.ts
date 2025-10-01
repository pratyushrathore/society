import { Aspect } from "./aspect";
import { AspectImportance, Human, Relation } from "./human";
import { RNG } from "./utils";

export class CompletelyConnected{
	num_people_: number;
	rng_: RNG;
	humans_: Human[] = [];
	relations_: Relation[] = [];
	constructor(num_people: number, rng: RNG) {
		this.num_people_ = num_people;
		this.rng_ = rng;
		for(let i = 0; i < num_people; i += 1) {
			const human = new Human(this.rng_.random_integer(100), this.generate_aspect_randomly(), i.toString());
			this.humans_.push(human);
			for(let j = 0; j < i; j += 1) {
				const to = new Relation(human, this.humans_[j]);
				const from = new Relation(this.humans_[j], human);
				this.relations_.push(to);
				this.relations_.push(from);
			}
		}
	}
	private generate_aspect_randomly(): AspectImportance[] {
		const aspects = Aspect.all_aspects;
		const n = aspects.length;

		// Step 1: distribute 100 points randomly among aspects
		let remaining = 100;
		const importance_arr = Array(n).fill(0);

		// give 1 point each to ensure nonzero if you want (optional)
		for (let i = 0; i < n; i++) {
			const allocation = i < n - 1 ? this.rng_.random_integer(remaining + 1) : remaining;
			importance_arr[i] = allocation;
			remaining -= allocation;
		}

		// Step 2: build aspect_importance array
		return aspects.map((aspect, i) => {
			const chosenValue =
				aspect.values.length > 0
					? aspect.values[this.rng_.random_integer(aspect.values.length)]
					: "";

					return new AspectImportance(aspect, chosenValue, importance_arr[i], this.rng_.random_normal(0.3, 0.2));;
		});
	}
	interact() {
		for(const relation of this.relations_) {
			relation.influence();
		}
	}
	toString() {
		let str = "";
		for(const human of this.humans_) {
			str += human.toString() + "\n";
		}
		return str;
	}
}
