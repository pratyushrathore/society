import { CompletelyConnected } from "./society";
import { Aspect } from "./aspect";
import { RNG } from "./utils";

Aspect.setup_aspects('/home/pratyush/Simulations/src/aspects/SingleAspect.json'); 
const society = new CompletelyConnected(5, new RNG('pratyush'));
let previous_state = society.toString(); 
console.log(previous_state);
const num_years = 100;
for(let i = 0; i < num_years; i += 1) {
	society.interact();
	const current_state = society.toString();
	if(current_state === previous_state) {
		console.log('Equilibrium reached');
		break;
	} else {
		console.log(current_state);
		previous_state = current_state;
	}
}
