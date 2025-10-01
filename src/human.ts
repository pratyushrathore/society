// Human.ts
import { Aspect } from "./aspect";
export class AspectImportance {
	aspect_: Aspect;
	value_: string;   // e.g. "Red" for Color
	importance_: number; // part of the 100 budget
	competence_: number;//Most people are incompetent at everything
	constructor(aspect: Aspect, value: string, importance: number, competence: number) {
		this.aspect_ = aspect;
		this.value_ = value;
		this.importance_ = importance;
		this.competence_ = competence;
	}
	toString(): string {
		return this.aspect_.id + " - " + this.value_ + " - " + this.importance_ + " - " + this.competence_;
	}
};
export class Human {
	id_: string;
	susceptibility_: number; // how strongly weights transfer from the highest to the others
	aspects_: AspectImportance[] = []; 
	total_weight_: number = 2000; // total weight 5000 -> for grown ups. For kids, we will start with 1
	constructor(
		susceptibility: number,
		aspects: AspectImportance[],
		id: string
	) {
		this.id_ = id;
		this.susceptibility_ = susceptibility;
		this.aspects_ = aspects;
	}
	color(aspect: number, weight: number, value: string) {
		// If this aspect isn't important 
		if(this.aspects_[aspect].value_ === value && weight > this.aspects_[aspect].importance_) {
			this.steal_importance(aspect, weight);
		} else {
			// If I believe them enough and their recommendation is strong enough, change value
			if(weight > this.aspects_[aspect].importance_) {
				this.aspects_[aspect].value_ = value;
			}
		}
	}

	steal_importance(aspect:number, weight: number) {
		if(this.total_weight_ < 5000)
			this.total_weight_ += weight;
		const importance_to_steal = Math.floor(weight / this.total_weight_ * 100); 
		const important_enough_aspects = this.aspects_.map((a, i) => ((a.importance_ > importance_to_steal && i !== aspect ) ? i : -1)).filter(i => i !== -1);
		
		if(important_enough_aspects.length > 0) {
			const index_to_steal_from = Math.floor(Math.random() * important_enough_aspects.length);
			this.aspects_[index_to_steal_from].importance_ -= importance_to_steal;
			this.aspects_[aspect].importance_ += importance_to_steal;
		}
	}
	toString() {
		let str = this.id_ + ":" + this.susceptibility_ + ":";
		for(const aspect of this.aspects_) {
			str += aspect.toString() + " --- ";
		}
		return str;
	}
}

export class Relation {
	audience_: Human;
	influencer_: Human;
	influence_weights_: number[] = [];
	uninfluenced_weights_: number[] = [];
	constructor(audience: Human, influencer: Human) {
		this.audience_ = audience;
		this.influencer_ = influencer;
		this.uninfluenced_weights_ = this.influencer_.aspects_.map(x => x.competence_);
		//normalize weights
		const max = this.uninfluenced_weights_.length > 0? Math.max(...this.uninfluenced_weights_): 0;
		for(let i = 0; i < this.uninfluenced_weights_.length; i += 1) {
			this.influence_weights_[i] = Math.floor(Math.max((this.audience_.susceptibility_ * max/ 100), this.uninfluenced_weights_[i]));
		}
	}
	influence() {
		for(let i = 0; i < this.uninfluenced_weights_.length; i += 1) {
			this.audience_.color(i, this.influence_weights_[i], this.influencer_.aspects_[i].value_);
		}
	}
}
