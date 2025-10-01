import * as fs from "fs";
export class Aspect {
	id: string; // unique id for graph purposes
	name: string; // optional name (e.g., "Religion", "Race")
	num_values: number; // multiple possible values (e.g., ["Hindu", "Christian"], or ["English", "Hindi"])
	values: string[];

	constructor(id: string, name: string, num_values_: number, values: string[] = []) {
		this.num_values = num_values_;
		this.name = name;
		this.id = id;
		this.values = values;
	}
	static fromJSON(json: any): Aspect {
		return new Aspect(
			json.id,
			json.name,
			json.num_values,
			json.values ?? [] // default to empty array if missing
		);
	}
	static all_aspects: Aspect[];
	static setup_aspects(filePath: string): Aspect[] {
		const raw = fs.readFileSync(filePath, "utf-8");
		const data = JSON.parse(raw);

		Aspect.all_aspects = data.map((item: any) =>  Aspect.fromJSON(item));
		return Aspect.all_aspects;
	}
}
